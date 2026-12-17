
let html5QrCode = null;
let scannerRunning = false;
let scanLock = false;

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

        setScanStatus(
            "Kamera aktif. Silakan scan QR siswa.",
            "success"
        );

        document.getElementById("btnStartScan").disabled = true;
        document.getElementById("btnStopScan").disabled = false;

    } catch (err) {

        console.error("Gagal mengaktifkan scanner:", err);

        scannerRunning = false;

        setScanStatus(
            "Gagal mengaktifkan kamera: " + err,
            "error"
        );
    }
}

async function onScanSuccess(decodedText) {
    if (scanLock) return;
    scanLock = true;

    const resultBox = document.getElementById('scan-result');

    // Buat ID unik untuk elemen loading (berjaga-jaga)
    const loadingId = 'loading-' + Date.now();

    // Tampilkan indikator loading sebelum memanggil API
    resultBox.insertAdjacentHTML("afterbegin", `
        <div id="${loadingId}" class="bg-green-50 rounded p-4 flex justify-center items-center animate-[pulse_0.5s_ease-in-out]">
          <div class="font-sans text-gray-800"><i class="fa fa-spinner animate-spin"></i> Memproses data...</div>
        </div>
    `);

    try {
        const res = await fetchAPI('recordAbsensi', {token: TOKEN, qrValue: decodedText});
        document.getElementById('empty-state').classList.add('hidden');

        // Hapus elemen loading setelah server merespons
        const loadingEl = document.getElementById(loadingId);
        if (loadingEl) loadingEl.remove();

        let html = "";

        if (res.success) {
            speakResult(`Absensi berhasil. ${res.nama}. Kelas ${res.kelas}. ${res.status}`);
            html = `
                <div class="bg-green-100 border border-green-200 rounded-xl py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
                  <div class="flex items-center gap-2">
                    <div class="bg-green-900 border-2 border-green-900 flex h-8 items-center justify-center rounded-full w-8">
                      <i class="fa fa-check text-white font-bold"></i>
                    </div>
                    <div>
                      <p class="font-bold text-green-900">${res.nama}</p>
                      <p class="text-xs">Kelas: ${res.kelas}</p>
                    </div>
                  </div>
                  <div class="text-right">
                    <span class="inline-block bg-green-900 text-white text-xs font-bold px-2 py-1 rounded-md mb-1">${res.status}</span>
                    <p class="text-xs">${res.jam}</p>
                  </div>
                </div>`;
        } else if (res.duplicate) {
            speakResult(`${res.message.nama}. Siswa sudah melakukan absensi.`);
            html = `
                <div class="bg-yellow-100 border border-yellow-200 rounded-xl py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
                  <div class="flex items-center gap-2">
                    <div class="bg-yellow-900 border-2 border-yellow-900 flex h-8 items-center justify-center rounded-full w-8">
                      <i class="fa fa-triangle-exclamation text-white font-bold"></i>
                    </div>
                    <div>
                      <p class="font-bold text-yellow-900">${res.message.nama}</p>
                      <p class="text-xs">${res.message.pesan}</p>
                    </div>
                  </div>
                </div>`;
        } else {
            speakResult('QR tidak valid. Silakan coba kembali.');
            html = `
                <div class="bg-red-200 border border-red-300 rounded-xl py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
                  <div class="flex items-center gap-2">
                    <div class="bg-red-900 border-2 border-red-900 flex h-8 items-center justify-center rounded-full w-8">
                      <i class="fa fa-xmark text-white font-bold"></i>
                    </div>
                    <div>
                      <p class="font-bold text-red-900">Terjadi kesalahan!</p>
                      <p class="text-xs">${res.message}</p>
                    </div>
                  </div>
                </div>`;
        }

        resultBox.insertAdjacentHTML("afterbegin", html);

    } catch (err) {
        // Hapus elemen loading jika terjadi error
        const loadingEl = document.getElementById(loadingId);
        if (loadingEl) loadingEl.remove();

        resultBox.insertAdjacentHTML("afterbegin", `
            <div class="bg-red-200 border border-red-300 rounded-xl py-1 px-4 flex justify-between items-center animate-[pulse_0.5s_ease-in-out]">
                  <div class="flex items-center gap-2">
                    <div class="bg-red-900 border-2 border-red-900 flex h-8 items-center justify-center rounded-full w-8">
                      <i class="fa fa-xmark text-white font-bold"></i>
                    </div>
                    <div>
                      <p class="font-bold text-red-900">Gagal menghubungi server!</p>
                      <p class="text-xs">${res.message}</p>
                    </div>
                  </div>
                </div>
        `);
    }

    setTimeout(() => {
        scanLock = false;
    }, 5000);
}


const beepSound = new Audio("/beep_short.ogg");
function speakResult(text) {
    // Fungsi fallback beep
    function playBeep() {
        if (beepSound) {
            beepSound.currentTime = 0;
            beepSound.play().catch(err => {
                console.log('Beep gagal diputar:', err);
            });
        }
    }

    // Jika browser tidak mendukung TTS
    if (!('speechSynthesis' in window)) {
        playBeep();
        console.log('Browser tidak mendukung Text-to-Speech');
        return;
    }

    // Hentikan suara sebelumnya
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = 'id-ID';
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Jika TTS gagal
    utterance.onerror = function () {
        playBeep();
    };

    // Jika TTS berhasil dimulai
    utterance.onstart = function () {
        console.log('TTS berhasil dijalankan');
    };

    try {
        window.speechSynthesis.speak(utterance);
    } catch (err) {
        console.log('TTS error:', err);
        playBeep();
    }
}


// ==========================================
// STOP SCANNER
// ==========================================

async function stopScanner() {

    if (!html5QrCode || !scannerRunning) return;

    html5QrCode.stop().then(function () {

        scannerRunning = false;

        setScanStatus("Kamera berhasil dihentikan.", "normal");

        document.getElementById("btnStartScan").disabled = false;
        document.getElementById("btnStopScan").disabled = true;

    }).catch(function (err) {

        console.error("Gagal menghentikan scanner:", err);

    });
}

