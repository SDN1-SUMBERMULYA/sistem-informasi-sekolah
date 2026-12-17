
let html5QrCode = null;
let scannerRunning = false;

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

        setScanStatus("Mencari kamera...", "loading");

        const devices = await Html5Qrcode.getCameras();

        if (!devices || devices.length === 0) {
            setScanStatus("Kamera tidak ditemukan.", "error");
            return;
        }

        // Pilih kamera terakhir
        const cameraId = devices[devices.length - 1].id;

        setScanStatus("Mengaktifkan kamera...", "loading");

        await html5QrCode.start(
            cameraId,
            {
                fps: 10,
                qrbox: {
                    width: 250,
                    height: 250
                }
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
function onScanSuccess(decodedText, decodedResult) {

    console.log("QR berhasil dibaca:", decodedText);

    // Mencegah pemrosesan QR berulang
    if (!decodedText) return;

    // Hentikan sementara scanner jika diperlukan
    // scannerRunning = true;

    setScanStatus("QR berhasil dipindai. Memproses data...", "loading");

    // Proses data QR
    console.log("Isi QR:", decodedText);

    // Lanjutkan proses absensi di sini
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

