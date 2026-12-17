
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

        setScanStatus("Memeriksa kamera...", "loading");

        // Bersihkan instance sebelumnya
        if (html5QrCode) {
            try {
                await html5QrCode.stop();
            } catch (e) {
                console.log("Scanner sebelumnya tidak aktif.");
            }

            try {
                await html5QrCode.clear();
            } catch (e) {
                console.log("Gagal membersihkan scanner lama.");
            }

            html5QrCode = null;
        }

        // Buat instance baru
        html5QrCode = new Html5Qrcode("reader");

        const devices = await Html5Qrcode.getCameras();

        if (!devices || devices.length === 0) {
            setScanStatus("Kamera tidak ditemukan.", "error");
            return;
        }

        console.log("Daftar kamera:", devices);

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
                },
                aspectRatio: 1.0
            },
            onScanSuccess,
            onScanFailure
        );

        scannerRunning = true;

        setScanStatus(
            "Kamera aktif. Silakan scan QR siswa.",
            "success"
        );

        document.getElementById("btnStartScan").disabled = true;
        document.getElementById("btnStopScan").disabled = false;

    } catch (err) {

        console.error("Gagal mengaktifkan kamera:", err);

        scannerRunning = false;

        setScanStatus(
            "Gagal mengaktifkan kamera. Tutup aplikasi lain yang menggunakan kamera, kemudian coba kembali.",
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

