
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

    html5QrCode = new Html5Qrcode('reader');

    Html5Qrcode.getCameras().then(function (devices) {

        if (devices && devices.length) {

            // Menggunakan kamera terakhir yang terdeteksi
            const cameraId = devices[devices.length - 1].id;

            setScanStatus("Mengaktifkan kamera...", "loading");

            html5QrCode.start(
                cameraId,
                {
                    fps: 10,
                    qrbox: {
                        width: 250,
                        height: 250
                    }
                },
                onScanSuccess
            ).then(function () {

                scannerRunning = true;

                setScanStatus(
                    "Kamera aktif. Silakan scan QR siswa.",
                    "success"
                );

                document.getElementById("btnStartScan").disabled = true;
                document.getElementById("btnStopScan").disabled = false;

            }).catch(function (err) {

                console.error("Gagal mengaktifkan scanner:", err);

                setScanStatus("Gagal mengaktifkan kamera.", "error");

            });

        } else {

            setScanStatus("Kamera tidak ditemukan.", "error");

        }

    }).catch(function (err) {

        console.error("Gagal mendapatkan kamera:", err);

        setScanStatus("Tidak dapat mengakses kamera.", "error");

    });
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

