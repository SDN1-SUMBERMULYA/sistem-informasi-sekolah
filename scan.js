
let html5QrCode = null;
let scannerRunning = false;

// ==========================================
// START SCANNER
// ==========================================

async function startScanner() {

    if (scannerRunning) return;

    try {

        if (!html5QrCode) {
            html5QrCode = new Html5Qrcode("reader");
        }

        setScanStatus("Mengaktifkan kamera...", "loading");

        await html5QrCode.start(
            { facingMode: "user" },
            {
                fps: 10,
                qrbox: {
                    width: 220,
                    height: 220
                },
                aspectRatio: 1
            },
            (decodedText) => {

                console.log("QR terbaca:", decodedText);

                // Nanti dihubungkan ke fungsi proses absensi

            },
            () => {}
        );

        scannerRunning = true;

        setScanStatus("Kamera aktif. Silakan scan QR siswa.", "success");

        document.getElementById("btnStartScan").disabled = true;
        document.getElementById("btnStopScan").disabled = false;

    } catch (error) {

        console.error("Scanner error:", error);

        setScanStatus(
            "Gagal membuka kamera: " + error,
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

        setScanStatus("Kamera berhasil dihentikan.", "normal");

        document.getElementById("btnStartScan").disabled = false;
        document.getElementById("btnStopScan").disabled = true;

    } catch (error) {

        console.error("Stop scanner error:", error);

        setScanStatus("Gagal menghentikan kamera.", "error");

    }

}
