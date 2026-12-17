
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

        setScanStatus("Mengaktifkan kamera...", "loading");

        // Buat instance scanner
        html5QrCode = new Html5Qrcode("reader");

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
            onScanSuccess,
            function () {}
        );

        scannerRunning = true;

        setScanStatus(
            "Kamera aktif. Silakan scan QR siswa.",
            "success"
        );

        document.getElementById("btnStartScan").disabled = true;
        document.getElementById("btnStopScan").disabled = false;

    } catch (err) {

        console.error("Detail error kamera:", err);

        scannerRunning = false;

        setScanStatus(
            "Gagal mengaktifkan kamera: " + err.name,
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

function onScanFailure(error) {
    // Tidak perlu menampilkan error setiap frame.
}

// ==========================================
// STOP SCANNER
// ==========================================

async function stopScanner() {

    if (!html5QrCode || !scannerRunning) return;

    try {

        await html5QrCode.stop();

        scannerRunning = false;

        document.getElementById("btnStartScan").disabled = false;
        document.getElementById("btnStopScan").disabled = true;

        setScanStatus("Kamera berhasil dihentikan.", "success");

    } catch (err) {

        console.error("Gagal menghentikan kamera:", err);

        setScanStatus("Gagal menghentikan kamera.", "error");
    }
}

