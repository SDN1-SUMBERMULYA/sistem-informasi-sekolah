
// ===============================================
// GLOBAL VARIABLES
// ===============================================
let TOKEN = null;
let chartAbsensi = null;
let chartJumlahSiswa = null;
let dataSemuaSiswa = [];
let sheetPengaturan = {};
let jumlahTotalSiswa = 0;
let dataSiswaGlobal = [];
let halamanSaatIni = 1;
let siswaPerHalaman = 10;
const qrCache = {};
// scan
let html5QrCode = null;
let scannerRunning = false;
let scanLock = false;
let audioContext;
let beepBuffer;

async function initBeep() {
    try {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();

        const response = await fetch('beep_short.ogg');
        const arrayBuffer = await response.arrayBuffer();

        beepBuffer = await audioContext.decodeAudioData(arrayBuffer);

    } catch (err) {
        console.error('Gagal memuat audio:', err);
    }
}

function playBeep() {
    if (!audioContext || !beepBuffer) return;

    if (audioContext.state === 'suspended') {
        audioContext.resume();
    }

    const source = audioContext.createBufferSource();
    source.buffer = beepBuffer;
    source.connect(audioContext.destination);
    source.start(0);
}

function speakResult(text) {
    if (!('speechSynthesis' in window)) {
        console.log('Browser tidak mendukung Text-to-Speech');
        return;
    }

    // Hentikan suara sebelumnya
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = 'id-ID';
    utterance.rate = 1.1;
    utterance.pitch = 1.1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
}

function setScanStatus(message, type = "normal") {
    const el = document.getElementById("scan-status");
    if (!el) return;

    const colors = {
        normal: "text-gray-500",
        success: "text-green-600",
        error: "text-red-600",
        loading: "text-blue-600"
    };

    el.className = "mt-3 text-center text-sm " + (colors[type] || colors.normal);
    el.textContent = message;
}

// ==========================================
// START SCANNER
// ==========================================

async function startScanner() {
    await initBeep();
    if (scannerRunning) return;

    try {

        html5QrCode = new Html5Qrcode("reader");

        setScanStatus("Mengaktifkan kamera...", "loading");

        await html5QrCode.start(
            {
                facingMode: "user"
            },
            {
                fps: 10,
                qrbox: {
                    width: 250,
                    height: 250
                },
                aspectRatio: 1.0
            },
            onScanSuccess
        );

        scannerRunning = true;
        document.getElementById('btnStartScan').classList.add('hidden');
        document.getElementById('btnStopScan').classList.remove('hidden');
        setScanStatus("Kamera aktif. Silakan scan QR siswa.","success");
        document.getElementById("btnStartScan").disabled = true;
        document.getElementById("btnStopScan").disabled = false;

    } catch (err) {
        scannerRunning = false;
        console.error("Gagal mengaktifkan scanner:", err);
        setScanStatus("Gagal mengaktifkan kamera: " + err,"error");
    }
}
// const beepSound = new Audio("/beep_short.ogg");
async function onScanSuccess(decodedText) {
    if (scanLock) return;
    scanLock = true;
    playBeep();
    const tbody = document.getElementById('tableSudahAbsen');

    // Buat ID unik untuk elemen loading (berjaga-jaga)
    const loadingId = 'loading-' + Date.now();
    const divScan = document.getElementById("scanning");
    divScan.classList.remove('opacity-0');
    divScan.innerHTML = `
        <div id="${loadingId}" class="flex flex-col items-center justify-center py-16">
            <div class="h-8 w-8 animate-spin rounded-full border-4 border-green-900 border-t-transparent mb-2"></div>
            <p class="text-sm text-green-900">Processing...</p>
        </div>`;
    const loadingEl = document.getElementById(loadingId);

    try {
        const res = await fetchAPI('recordAbsensi', {token: TOKEN, qrValue: decodedText});

        // Hapus elemen loading setelah server merespons
        if (loadingEl) loadingEl.remove();

        let html = "";

        if (res.success) {
            speakResult(`${res.nama}. Kelas ${res.kelas}. ${res.status}`);
            const statusClass = x.status.toLowerCase() === 'hadir' ? 'bg-green-100 text-green-700' : x.status.toLowerCase() === 'alfa' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700';
            html = `<tr class="hover:bg-gray-50 !border-b">
            <td class="p-2 text-left text-sm font-medium text-gray-700 border-r border-gray-100">${res.nama}</td>
            <td class="p-2 text-center text-sm font-medium text-gray-700 border-r border-gray-100">${res.kelas}</td>
            <td class="p-2 text-center text-sm font-medium text-gray-700 border-r border-gray-100">
                <span class="p-2 rounded-full ${statusClass} text-xs">
                    ${res.status}
                </span>
            </td></tr>`;
        } else if (res.duplicate) {
            speakResult(`${res.message.nama} sudah melakukan absensi.`);
            showToast(`${res.message.nama} sudah melakukan absensi.`, 'warning');
            // html = `
            //     <div class="bg-yellow-100 border border-yellow-200 rounded-xl  m-1 !my-0.5 py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
            //       <div class="flex items-center gap-2">
            //         <div class="bg-yellow-900 border-2 border-yellow-900 flex h-8 items-center justify-center rounded-full w-8">
            //           <i class="ph ph-warning-circle text-white font-bold"></i>
            //         </div>
            //         <div>
            //           <p class="font-bold text-yellow-900">${res.message.nama}</p>
            //           <p class="text-xs">${res.message.pesan}</p>
            //         </div>
            //       </div>
            //     </div>`;
        } else {
            speakResult('QR tidak valid. Silakan coba kembali.');
            showToast('QR tidak valid. Silakan coba kembali.', 'error');
            // html = `
            //     <div class="bg-red-200 border border-red-300 rounded-xl  m-1 !my-0.5 py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
            //       <div class="flex items-center gap-2">
            //         <div class="bg-red-900 border-2 border-red-900 flex h-8 items-center justify-center rounded-full w-8">
            //           <i class="ph ph-x-circle text-white font-bold"></i>
            //         </div>
            //         <div>
            //           <p class="font-bold text-red-900">Terjadi kesalahan!</p>
            //           <p class="text-xs">${res.message}</p>
            //         </div>
            //       </div>
            //     </div>`;
        }

        tbody.insertAdjacentHTML("afterbegin", html);

    } catch (err) {

        // resultBox.insertAdjacentHTML("afterbegin", `
        //     <div class="bg-red-200 border border-red-300 rounded-xl  m-1 !my-0.5 py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
        //           <div class="flex items-center gap-2">
        //             <div class="bg-red-900 border-2 border-red-900 flex h-8 items-center justify-center rounded-full w-8">
        //               <i class="ph ph-warning-diamond text-white font-bold"></i>
        //             </div>
        //             <div>
        //               <p class="font-bold text-red-900">Gagal menghubungi server!</p>
        //               <p class="text-xs">${res.message}</p>
        //             </div>
        //           </div>
        //         </div>
        // `);
    } finally {
        // Hapus elemen loading jika terjadi error
        if (loadingEl) loadingEl.remove();
        divScan.classList.add('opacity-0');
        loadSiswaAbsen();
        loadSiswaBelumAbsen();
    }

    setTimeout(() => {
        scanLock = false;
    }, 3000);
}

// ==========================================
// STOP SCANNER
// ==========================================

async function stopScanner() {

    if (!html5QrCode || !scannerRunning) return;

    try {
        await html5QrCode.stop();

        scannerRunning = false;

        // Tampilkan placeholder kamera
        document.getElementById("reader").innerHTML = `
            <div class="flex flex-col items-center justify-center py-16 text-gray-400">
                <i class="ph ph-camera-slash text-6xl mb-3"></i>
                <p class="text-sm">Kamera belum diaktifkan</p>
            </div>`;

        setScanStatus("Kamera dihentikan.", "normal");
        document.getElementById('btnStartScan').classList.remove('hidden');
        document.getElementById('btnStopScan').classList.add('hidden');
        document.getElementById("btnStartScan").disabled = false;
        document.getElementById("btnStopScan").disabled = true;

    } catch (err) {
        setScanStatus("Gagal menghentikan scanner.", "error");
        console.error("Gagal menghentikan scanner:", err);
    }
}
