
// ==========================================
// KONFIGURASI SCANNER
// ==========================================

let html5QrCode = null;
let scannerRunning = false;
let lastScannedCode = "";
let lastScannedTime = 0;
let scanProcessing = false;


// ==========================================
// STATUS SCANNER
// ==========================================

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
// MULAI SCANNER
// ==========================================

async function startScanner() {

    if (scannerRunning) return;

    const reader = document.getElementById("reader");

    try {

        if (!html5QrCode) {
            html5QrCode = new Html5Qrcode("reader");
        }

        setScanStatus("Meminta izin kamera...", "loading");

        const cameras = await Html5Qrcode.getCameras();

        if (!cameras || cameras.length === 0) {
            throw new Error("Kamera tidak ditemukan.");
        }

        // Prioritaskan kamera belakang
        let cameraId = cameras[0].id;

        const backCamera = cameras.find(cam =>
            /back|rear|environment/i.test(cam.label)
        );

        if (backCamera) {
            cameraId = backCamera.id;
        }

        await html5QrCode.start(
            cameraId,
            {
                fps: 10,
                qrbox: {
                    width: 220,
                    height: 220
                },
                aspectRatio: 1
            },
            async decodedText => {

                if (scanProcessing) return;

                const now = Date.now();

                // Cegah QR sama diproses berulang dalam 3 detik
                if (
                    decodedText === lastScannedCode &&
                    now - lastScannedTime < 3000
                ) {
                    return;
                }

                lastScannedCode = decodedText;
                lastScannedTime = now;

                scanProcessing = true;

                await processScannedQR(decodedText);
            },
            () => {}
        );

        scannerRunning = true;

        setScanStatus("Kamera aktif. Silakan scan QR siswa.", "success");

    } catch (error) {

        console.error(error);

        setScanStatus(
            "Gagal mengaktifkan kamera: " + error.message,
            "error"
        );

    }
}


// ==========================================
// STOP SCANNER
// ==========================================

async function stopScanner() {

    if (!html5QrCode || !scannerRunning) return;

    try {

        await html5QrCode.stop();

        scannerRunning = false;

        setScanStatus("Scanner dihentikan.", "normal");

    } catch (error) {

        console.error(error);

        setScanStatus("Gagal menghentikan kamera.", "error");

    }
}


// ==========================================
// PROSES HASIL QR
// ==========================================

async function processScannedQR(qrValue) {

    setScanStatus("Memproses data siswa...", "loading");

    try {

        const token = sessionStorage.getItem("token");

        if (!token) {
            throw new Error("Sesi login tidak ditemukan.");
        }

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                action: "scanAbsen",
                token: token,
                qr: qrValue
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Absensi gagal.");
        }

        setScanStatus(
            result.message || "Absensi berhasil.",
            "success"
        );

        // Muat ulang data absensi
        await loadTodayAttendance();

    } catch (error) {

        console.error(error);

        setScanStatus(error.message, "error");

    } finally {

        scanProcessing = false;

    }
}


// ==========================================
// MEMUAT ABSENSI HARI INI
// ==========================================

async function loadTodayAttendance() {

    const tbody = document.getElementById("attendance-list");

    tbody.innerHTML = `
        <tr>
            <td colspan="5" class="px-4 py-8 text-center text-gray-400">
                Memuat data absensi...
            </td>
        </tr>
    `;

    try {

        const token = sessionStorage.getItem("token");

        if (!token) {
            throw new Error("Sesi login berakhir.");
        }

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=utf-8"
            },
            body: JSON.stringify({
                action: "getAbsensiHariIni",
                token: token
            })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.message || "Gagal mengambil data.");
        }

        renderAttendance(result.data || []);

    } catch (error) {

        console.error(error);

        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="px-4 py-8 text-center text-red-500">
                    ${escapeHTML(error.message)}
                </td>
            </tr>
        `;

    }
}


// ==========================================
// MENAMPILKAN DATA ABSENSI
// ==========================================

function renderAttendance(data) {

    const tbody = document.getElementById("attendance-list");

    document.getElementById("total-scanned").textContent = data.length;

    const today = new Date();

    const tanggal = today.toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });

    document.getElementById("attendance-date").textContent = tanggal;
    document.getElementById("scan-date").textContent =
        "Daftar siswa yang sudah absen tanggal " + tanggal;

    if (!data.length) {

        tbody.innerHTML = `
            <tr>
                <td colspan="5" class="px-4 py-12 text-center text-gray-400">
                    <i class="ph ph-users text-4xl block mb-2"></i>
                    Belum ada siswa yang absen hari ini.
                </td>
            </tr>
        `;

        return;
    }

    tbody.innerHTML = data.map((siswa, index) => `

        <tr class="hover:bg-gray-50 transition">

            <td class="px-4 py-3 text-gray-500">
                ${index + 1}
            </td>

            <td class="px-4 py-3">
                <div class="font-medium text-gray-800">
                    ${escapeHTML(siswa.nama)}
                </div>
                <div class="text-xs text-gray-400">
                    ${escapeHTML(siswa.nis)}
                </div>
            </td>

            <td class="px-4 py-3 text-gray-600">
                ${escapeHTML(siswa.kelas)}
            </td>

            <td class="px-4 py-3 text-gray-600">
                ${escapeHTML(siswa.jam)}
            </td>

            <td class="px-4 py-3">
                <span class="inline-flex px-2 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700">
                    ${escapeHTML(siswa.status)}
                </span>
            </td>

        </tr>

    `).join("");

}


// ==========================================
// ESCAPE HTML
// ==========================================

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);

}


// ==========================================
// INISIALISASI PANEL
// ==========================================

function initAttendancePanel() {
    loadTodayAttendance();
}
