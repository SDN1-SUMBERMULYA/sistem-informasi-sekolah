<!DOCTYPE html>
<html lang="id">
<head>
    <base target="_top">
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Absensi Sekolah QR Code</title>
    
    <!-- External Libraries -->
    <script src="https://unpkg.com/html5-qrcode"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.0/chart.umd.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
    <link rel="stylesheet" href="https://cdn.datatables.net/2.1.8/css/dataTables.dataTables.min.css">
    <script src="https://cdn.datatables.net/2.1.8/js/dataTables.min.js"></script>
    <script src="https://unpkg.com/@phosphor-icons/web"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
    
    <!-- Tailwind Configuration -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: { sans: ['Inter', 'sans-serif'] },
                    colors: {
                        green: { 900: '#14532d', 800: '#166534', 950: '#052e16' }
                    }
                }
            }
        }
    </script>
    
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    
    <!-- Custom Styles -->
    <style>
        body { font-family: 'Inter', sans-serif; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #14532d; }
        ::-webkit-scrollbar-thumb { background: #50C878; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #00A550; }
        
        @keyframes loading {
            0% { background-position: 200% 0; }
            100% { background-position: -200% 0; }
        }
        .id-card {
            background-image: url('https://sdn1-sumbermulya.github.io/images/bg_kartu.jpg');
            background-size: cover;
            background-position: center;
        }
    </style>
</head>

<body class="bg-gray-100 font-sans text-gray-900">
    <!-- Loading Screen -->
    <div id="loader" class="fixed inset-0 flex flex-col items-center justify-center bg-slate-900 z-[60] transition-opacity duration-500">
        <div class="w-24 h-24 rounded-full bg-green-500 flex items-center justify-center animate-pulse shadow-2xl" style="animation-duration:0.9s">
            <i class="ph-fill ph-qr-code text-7xl text-white"></i>
        </div>
        <div class="mt-8 w-64 h-2 bg-green-500 rounded-full overflow-hidden">
            <div class="h-full w-full rounded-full bg-gradient-to-r from-gray-100 via-green-900 to-gray-100 bg-[length:200%_100%] animate-[loading_1.7s_linear_infinite]"></div>
        </div>
    </div>

    <!-- Login Screen -->
    <div id="login-screen" class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative z-50 bg-gray-100 hidden">
        <div class="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-gray-100">
            <div>
                <div class="mx-auto h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
                    <i class="ph-fill ph-qr-code text-3xl text-green-900"></i>
                </div>
                <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">AbsensiQR</h2>
                <p class="mt-2 text-center text-sm text-gray-600">Masuk ke dashboard Anda</p>
            </div>
            <div class="mt-8 space-y-6">
                <div class="rounded-md shadow-sm space-y-4">
                    <div>
                        <input id="namauser" type="text" required class="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-green-900 focus:border-green-900 sm:text-sm" placeholder="Username">
                    </div>
                    <div>
                        <input id="passuser" type="password" required class="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-green-900 focus:border-green-900 sm:text-sm" placeholder="Password">
                    </div>
                </div>
                <div>
                    <button id="login-btn" onclick="handleLogin()" class="w-full flex justify-center py-2 px-4 border border-transparent font-medium rounded-lg text-white bg-green-900 hover:bg-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-900 transition-colors shadow-sm">
                        <i id="login-icon" class="ph ph-sign-in text-lg mr-3"></i>
                        <span id="login-text">Masuk Sekarang</span>
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Dashboard Wrapper -->
    <div id="dashboard-wrapper" class="w-full h-screen overflow-hidden hidden">
        <!-- Sidebar -->
        <aside id="sidebar" class="bg-green-900 text-white w-64 flex-shrink-0 hidden md:flex flex-col transition-all duration-300 z-20 h-full fixed md:relative">
            <div class="h-16 flex items-center px-6 border-b border-green-800">
                <i class="ph-fill ph-qr-code text-2xl text-green-400 mr-3"></i>
                <span class="text-xl font-bold tracking-wider">AbsensiQR</span>
            </div>
            <div class="flex-1 overflow-y-auto py-4" role="tablist">
                <nav class="space-y-1 px-3">
                    <button role="tab" aria-selected="true" aria-controls="panel-dashboard" id="tab-dashboard" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors bg-green-800 text-white hover:bg-green-800 border-l-4 border-green-400 shadow-sm">
                        <i class="ph ph-gauge text-xl mr-3"></i>Beranda
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-reports" id="tab-reports" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-barcode text-xl mr-3"></i>Scan QR Absensi
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-set" id="tab-set" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-user-circle-check text-xl mr-3"></i>Absensi Manual
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-rekap" id="tab-rekap" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-chart-line text-xl mr-3"></i>Rekap Absensi
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-users" id="tab-users" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-users-three text-xl mr-3"></i>Data Siswa
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-kalender" id="tab-kalender" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-calendar-dots text-xl mr-3"></i>Kalender
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-guru" id="tab-guru" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-users text-xl mr-3"></i>Guru
                    </button>
                    <button role="tab" aria-selected="false" aria-controls="panel-settings" id="tab-settings" class="tab-btn w-full flex items-center px-3 py-3 rounded-lg text-sm font-medium transition-colors text-green-100 hover:bg-green-800 border-l-4 border-transparent">
                        <i class="ph ph-gear text-xl mr-3"></i>Pengaturan
                    </button>
                </nav>
            </div>
            <div class="border-t border-green-800 p-4">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="w-10 h-10 rounded-full bg-green-700 flex items-center justify-center font-bold" id="user-avatar">XD</div>
                        <div class="ml-3 capitalize">
                            <p id="user-name-display" class="text-sm font-medium">XD</p>
                            <p id="user-role-display" class="text-xs text-green-300">XD</p>
                        </div>
                    </div>
                    <button onclick="showLogoutConfirm()" class="p-2 text-green-400 hover:text-red-600 hover:bg-green-800 rounded-lg transition-colors">
                        <i class="ph ph-power text-xl"></i>
                    </button>
                </div>
            </div>
        </aside>

        <!-- Overlay for Mobile -->
        <div id="mobile-overlay" class="fixed inset-0 bg-gray-900 bg-opacity-50 z-10 hidden md:hidden" onclick="toggleSidebar()"></div>

        <!-- Main Content -->
        <div class="flex-1 flex flex-col w-full h-screen overflow-hidden">
            <header class="h-16 bg-white shadow-sm flex items-center justify-between px-4 sm:px-6 z-10 relative">
                <div class="flex items-center">
                    <button onclick="toggleSidebar()" class="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100">
                        <i class="ph ph-list text-2xl"></i>
                    </button>
                    <div class="flex flex-col ml-2">
                        <span class="text-xl font-bold text-gray-800" id="header-title">Beranda Overview</span>
                        <span class="text-xs text-gray-500" id="subheader">Selamat datang kembali!</span>
                    </div>
                </div>
                <div class="flex items-center space-x-4">
                    <div class="border border-green-500 flex font-mono gap-1.5 items-center px-2 rounded-md text-[10px] text-green-800">
                        <span class="animate-ping bg-green-500 h-1.5 rounded-full w-1.5"></span>
                        <span>Online</span>
                    </div>
                </div>
            </header>

            <main class="flex-1 relative overflow-y-auto p-4 sm:p-6 lg:p-8 bg-gray-50">
                <!-- PANEL 1: DASHBOARD -->
                <div id="panel-dashboard" role="tabpanel" class="tab-panel fade-in block">
                    <div class="grid grid-cols-1 gap-5 sm:grid-cols-1 mb-8">
                        <div class="sm:col-span-2">
                            <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
                                <div class="bg-green-800 px-6 py-2">
                                    <h2 class="text-lg font-bold text-white">Informasi Sekolah</h2>
                                    <p id="ttahunAjar" class="text-sm text-green-100">Data profil sekolah</p>
                                </div>
                                <div class="divide-y divide-gray-100">
                                    <div class="grid grid-cols-1 gap-1 px-6 py-2 sm:grid-cols-3 sm:gap-4">
                                        <div class="sm:flex justify-between font-semibold text-gray-600">
                                            <span>Nama Sekolah</span><span class="sm:block hidden">:</span>
                                        </div>
                                        <div id="tnamaSekolah" class="sm:col-span-2 font-semibold text-gray-900">-</div>
                                    </div>
                                    <div class="grid grid-cols-1 gap-1 px-6 py-2 sm:grid-cols-3 sm:gap-4">
                                        <div class="sm:flex justify-between font-semibold text-gray-600">
                                            <span>NPSN</span><span class="sm:block hidden">:</span>
                                        </div>
                                        <div id="tnpsn" class="sm:col-span-2 font-semibold text-gray-900">-</div>
                                    </div>
                                    <div class="grid grid-cols-1 gap-1 px-6 py-2 sm:grid-cols-3 sm:gap-4">
                                        <div class="sm:flex justify-between font-semibold text-gray-600">
                                            <span>Kepala Sekolah</span><span class="sm:block hidden">:</span>
                                        </div>
                                        <div id="tkepalaSekolah" class="sm:col-span-2 font-semibold text-gray-900">-</div>
                                    </div>
                                    <div class="grid grid-cols-1 gap-1 px-6 py-2 sm:grid-cols-3 sm:gap-4">
                                        <div class="sm:flex justify-between font-semibold text-gray-600">
                                            <span>NIP</span><span class="sm:block hidden">:</span>
                                        </div>
                                        <div id="tnip" class="sm:col-span-2 font-semibold text-gray-900">-</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 mb-8">
                        <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
                            <div class="px-6 py-5 border-b border-gray-200">
                                <h3 class="text-lg leading-6 font-medium text-gray-900">Jumlah Siswa Per Kelas</h3>
                            </div>
                            <canvas id="ChartJumlahSiswa"></canvas>
                        </div>
                        <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
                            <div class="px-6 py-5 border-b border-gray-200">
                                <h3 class="text-lg leading-6 font-medium text-gray-900">Absensi Hari Ini</h3>
                            </div>
                            <div class="sm:!w-[250px] sm:!h-[250px] mx-auto my-2">
                                <canvas id="chartAbsensi"></canvas>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Activity Stats Section -->
                    <div class="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
                        <div class="bg-white border border-r-4 border-green-500 overflow-hidden rounded-xl shadow-sm p-3">
                            <div class="flex items-center">
                                <i class="ph ph-checks text-3xl text-green-500 bg-green-50 p-2 rounded-lg"></i>
                                <div class="ml-3">
                                    <p class="text-xs text-gray-500">Hadir</p>
                                    <h3 class="text-lg font-bold text-gray-900" id="jumlahHadir">0</h3>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white border border-r-4 border-orange-500 overflow-hidden rounded-xl shadow-sm p-3">
                            <div class="flex items-center">
                                <i class="ph ph-warning text-3xl text-orange-500 bg-orange-50 p-2 rounded-lg"></i>
                                <div class="ml-3">
                                    <p class="text-xs text-gray-500">Terlambat</p>
                                    <h3 class="text-lg font-bold text-gray-900" id="jumlahTerlambat">0</h3>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white border border-r-4 border-yellow-500 overflow-hidden rounded-xl shadow-sm p-3">
                            <div class="flex items-center">
                                <i class="ph ph-stethoscope text-3xl text-yellow-500 bg-yellow-50 p-2 rounded-lg"></i>
                                <div class="ml-3">
                                    <p class="text-xs text-gray-500">Sakit</p>
                                    <h3 class="text-lg font-bold text-gray-900" id="jumlahSakit">0</h3>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white border border-r-4 border-blue-500 overflow-hidden rounded-xl shadow-sm p-3">
                            <div class="flex items-center">
                                <i class="ph ph-envelope text-3xl text-blue-500 bg-blue-50 p-2 rounded-lg"></i>
                                <div class="ml-3">
                                    <p class="text-xs text-gray-500">Izin</p>
                                    <h3 class="text-lg font-bold text-gray-900" id="jumlahIzin">0</h3>
                                </div>
                            </div>
                        </div>
                        <div class="bg-white border border-r-4 border-red-500 overflow-hidden rounded-xl shadow-sm p-3">
                            <div class="flex items-center">
                                <i class="ph ph-empty text-3xl text-red-500 bg-red-50 p-2 rounded-lg"></i>
                                <div class="ml-3">
                                    <p class="text-xs text-gray-500">Alfa</p>
                                    <h3 class="text-lg font-bold text-gray-900" id="jumlahAlfa">0</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- PANEL 2: DATA SISWA -->
                <div id="panel-users" role="tabpanel" class="tab-panel hidden fade-in">
                    <div class="lg:flex items-center justify-between mb-6">
                        <div class="mb-6">
                            <h1 class="text-xl font-semibold text-gray-900">Kode QR Siswa</h1>
                            <p class="mt-2 text-sm text-gray-700">Download Kode QR Dan Kartu Pelajar Siswa.</p>
                        </div>
                        <div class="m-1 flex justify-between">
                            <button id="tampilSemuaQR" type="button" onclick="tampilkanSemuaQR()" class="w-full inline-flex items-center justify-center rounded-lg bg-green-900 px-4 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-green-800 transition-colors hidden">
                                <i class="ph ph-identification-card mr-2 text-lg"></i>Cetak Kartu Massal
                            </button>
                        </div>
                    </div>
                    <div class="flex flex-wrap gap-3 mb-4">
                        <div class="relative flex-1 min-w-[200px]">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <i class="ph ph-magnifying-glass text-gray-400"></i>
                            </div>
                            <input id="cariSiswa" type="text" class="block w-full pl-10 pr-3 py-2 border border-gray-300 bg-white sm:text-sm rounded-lg" placeholder="Cari Nama atau NISN...">
                        </div>
                        <select id="filter-kelas" class="block px-3 py-2 border border-gray-300 bg-white sm:text-sm rounded-lg w-full sm:w-auto">
                            <option value="">Semua Kelas</option>
                        </select>
                    </div>
                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden relative">
                        <div class="overflow-x-auto min-h-[300px]">
                            <table id="dataSiswa" class="min-w-full divide-y divide-gray-300"></table>
                            <div id="loadtabel" class="absolute inset-0 bg-white/50 backdrop-blur-[2px] flex items-center justify-center hidden z-10">
                                <div class="flex flex-col items-center">
                                    <div class="h-8 w-8 animate-spin rounded-full border-4 border-green-900 border-t-transparent mb-2"></div>
                                    <p class="text-green-900 text-xs font-bold">Memuat Data...</p>
                                </div>
                            </div>
                        </div>
                        <!-- Pagination Container (Auto Generated in JS) -->
                        <div id="paginationContainer"></div>
                    </div>
                </div>
                <!-- PANEL 3: SCAN QR -->
                <div id="panel-reports" role="tabpanel" class="tab-panel hidden fade-in">

                    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4">

                        <!-- KOLOM KIRI: SCAN QR -->
                        <div class="lg:col-span-2">
                            <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">

                                <div class="px-4 py-4 border-b border-gray-100 flex items-center justify-between">
                                    <div>
                                        <h3 class="text-base font-semibold text-gray-900">
                                            <i class="ph ph-qr-code text-green-700 mr-1"></i>
                                            Scan QR Siswa
                                        </h3>
                                        <p id="attendance-date" class="text-xs text-gray-500 mt-1"></p>
                                    </div>
                                    <span class="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700">
                                        Scanner
                                    </span>
                                </div>

                                <div class="p-4">

                                    <!-- AREA KAMERA -->
                                    <div class="relative">
                                        <div id="reader" class="w-full overflow-hidden rounded-xl bg-gray-50 border border-gray-200 min-h-[250px]">
                                            <div class="flex flex-col items-center justify-center py-16 text-gray-400">
                                                <i class="ph ph-camera text-6xl mb-3"></i>
                                                <p class="text-sm">Kamera belum diaktifkan</p>
                                            </div>
                                        </div>
                                        <div id="scanning" class="absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-white/70 opacity-0"></div>
                                    </div>

                                    <!-- STATUS SCAN -->
                                    <div id="scan-status" class="mt-3 text-center text-sm text-gray-500">
                                        Siap melakukan pemindaian
                                    </div>

                                    <!-- TOMBOL SCAN grid grid-cols-2 gap-2 -->
                                    <div class="mt-4">
                                        <button onclick="startScanner()" id="btnStartScan" class="flex items-center w-full fade-in justify-center gap-2 px-3 py-1.5 bg-green-800 hover:bg-green-900 text-white rounded-lg text-sm font-medium transition">
                                            <i class="ph ph-camera text-2x1"></i> Mulai Scan
                                        </button>

                                        <button onclick="stopScanner()" id="btnStopScan" class="flex items-center w-full fade-in justify-center gap-2 px-3 py-1.5 bg-red-800 hover:bg-red-900 text-white rounded-lg text-sm font-medium transition hidden">
                                            <i class="ph ph-camera-slash text-2x1"></i> Stop Scan
                                        </button>
                                    </div>

                                </div>
                            </div>
                        </div>


                        <!-- KOLOM KANAN: HASIL ABSENSI -->
                        <div class="lg:col-span-3">
                            <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">

                                <!-- HEADER -->
                                <div class="px-4 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                                    <div>
                                        <h3 class="text-base font-semibold text-gray-900">
                                            <i class="ph ph-clipboard-text text-green-700 mr-1"></i>
                                            Hasil Absensi Siswa
                                        </h3>
                                        <p class="text-xs text-gray-500 mt-1">Siswa sudah absensi <b id="total-scanned">0</b></p>
                                    </div>

                                    <button onclick="loadSiswaAbsen()" class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-green-800 bg-green-50 hover:bg-green-100 rounded-lg">
                                        <i class="ph ph-arrows-clockwise"></i>
                                        Refresh
                                    </button>
                                </div>

                                <!-- HASIL -->
                                
                                <div class="overflow-x-auto bg-white rounded-xl border border-gray-100">
                                    <div class="h-screen space-y-3">
                                        <table id="scan-result" class="min-w-full divide-y divide-gray-300">
                                            <thead class="bg-gray-100">
                                                <tr class="h-10">
                                                    <th class="p-2 text-left text-sm font-semibold text-gray-800 border-r border-gray-200">Nama Siswa</th>
                                                    <th class="p-2 text-center text-sm font-semibold text-gray-800">kelas</th>
                                                    <th class="p-2 text-center text-sm font-semibold text-gray-800">Status</th>
                                                </tr>
                                            </thead>
                                            <tbody id="tableSudahAbsen" class="divide-y divide-gray-200 bg-white"></tbody>
                                        </table>
                                    </div>
                                </div>


                                <!-- FOOTER -->
                                <div class="px-4 py-3 border-t border-gray-100 flex justify-between items-center">
                                    <span class="text-xs text-gray-400" id="attendance-info">
                                        Menampilkan data absensi hari ini
                                    </span>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
                <!-- PANEL 4: ABSENSI MANUAL -->
                <div id="panel-set" role="tabpanel" class="tab-panel hidden fade-in">
                    <div class="lg:flex items-center justify-between mb-6">
                        <div class="mb-6">
                            <h1 class="text-xl font-semibold text-gray-900">Input Absen Secara Manual</h1>
                        </div>
                        <div class="m-1 flex justify-between">
                            <button onclick="konfirmasiAlfaMassal()" id="btnAlfa" class="w-full inline-flex items-center justify-center rounded-lg bg-red-700 px-4 py-1.5 m-1 text-sm font-medium text-white shadow-sm hover:bg-red-800 transition-colors hidden">
                                <i class="ph ph-empty mr-2 text-lg"></i>Tandai Sisa Sebagai Alfa
                            </button>
                        </div>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 mb-4">
                        <input id="manual-tanggal" type="date" class="block px-3 py-2 border border-gray-300 rounded-lg sm:text-sm w-full sm:w-auto">
                        <select id="filterManual" class="block px-3 py-2 border border-gray-300 rounded-lg sm:text-sm w-full sm:w-auto">
                            <option value="">Semua Kelas</option>
                        </select>
                        <button id="btnfilter" type="button" class="bg-green-900 hover:bg-green-800 text-white px-4 py-2 rounded-lg text-sm transition-colors flex items-center w-full sm:w-auto justify-center">
                            <i class="ph ph-funnel mr-2"></i>Filter
                        </button>
                    </div>
                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden relative">
                        <div class="overflow-x-auto min-h-[200px]">
                            <table id="dataManual" class="min-w-full divide-y divide-gray-300"></table>
                            <div id="loadmanual" class="absolute inset-0 bg-white/70 backdrop-blur-[2px] flex items-center justify-center hidden z-10">
                                <div class="flex flex-col items-center">
                                    <div class="h-8 w-8 animate-spin rounded-full border-4 border-green-900 border-t-transparent mb-2"></div>
                                    <p class="text-green-900 text-xs font-bold">Memuat Data...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- PANEL 5: REKAP ABSENSI -->
                <div id="panel-rekap" role="tabpanel" class="tab-panel hidden fade-in">
                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden min-h-screen">
                        <div class="py-5">
                            <h3 class="font-bold leading-6 px-6 py-2 text-gray-900 text-lg">Rekap Absensi</h3>
                        </div>
                        <div class="m-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                                <div class="flex flex-col gap-1.5">
                                    <label for="kelas" class="text-sm font-medium text-gray-600">Kelas</label>
                                    <select id="kelas" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:ring-green-900 focus:border-green-900">
                                        <option value="">Semua Kelas</option>
                                    </select>
                                </div>
                                <div class="flex flex-col gap-1.5">
                                    <label for="filter" class="text-sm font-medium text-gray-600">Periode</label>
                                    <select id="filter" onchange="ubahFilter()" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 focus:ring-green-900 focus:border-green-900">
                                        <option value="harian">Harian</option>
                                        <option value="mingguan">Mingguan</option>
                                        <option value="bulanan">Bulanan</option>
                                        <option value="tahunan">Tahunan</option>
                                    </select>
                                </div>
                                <div id="boxTanggal" class="flex flex-col gap-1.5">
                                    <label for="tanggal" class="text-sm font-medium text-gray-600">Tanggal</label>
                                    <input type="date" id="tanggal" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:ring-green-900 focus:border-green-900">
                                </div>
                                <div id="boxBulan" class="hidden flex-col gap-1.5">
                                    <label for="bulan" class="text-sm font-medium text-gray-600">Bulan</label>
                                    <select id="bulan" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700">
                                        <option value="1">Januari</option>
                                        <option value="2">Februari</option>
                                        <option value="3">Maret</option>
                                        <option value="4">April</option>
                                        <option value="5">Mei</option>
                                        <option value="6">Juni</option>
                                        <option value="7">Juli</option>
                                        <option value="8">Agustus</option>
                                        <option value="9">September</option>
                                        <option value="10">Oktober</option>
                                        <option value="11">November</option>
                                        <option value="12">Desember</option>
                                    </select>
                                </div>
                                <div id="boxTahun" class="hidden flex-col gap-1.5">
                                    <label for="tahun" class="text-sm font-medium text-gray-600">Tahun</label>
                                    <select id="tahun" class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700">
                                        <option value="2026">2026</option>
                                        <option value="2025">2025</option>
                                    </select>
                                </div>
                                <div class="flex flex-col justify-end">
                                    <button type="button" onclick="loadAbsensi()" class="w-full flex items-center justify-center gap-2 rounded-lg bg-green-900 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 transition-colors shadow-sm">
                                        <i class="ph ph-eye text-lg"></i> Tampilkan
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div id="downloadRekap" class="hidden grid justify-center">
                            <p class="mt-4 text-green-900 text-xs font-bold justify-center text-center">Fitur download hanya tersedia pada periode Bulanan.</p>
                            <div class="mt-2 flex flex-wrap gap-3">
                                <button type="button" onclick="downloadAttendanceReport('xlsx')" id="btn-report-excel" class="flex items-center bg-green-700 hover:bg-green-800 text-white px-4 rounded-lg text-sm font-semibold">
                                    <i class="ph ph-file-xls mr-1 text-3xl"></i>
                                    Download Excel
                                </button>
                                <button type="button" onclick="downloadAttendanceReport('pdf')" id="btn-report-pdf" class="flex items-center bg-red-600 hover:bg-red-700 text-white px-4 rounded-lg text-sm font-semibold">
                                    <i class="ph ph-file-pdf mr-1 text-3xl"></i>
                                    Download PDF
                                </button>
                            </div>
                            <div id="report-loading" class="hidden flex gap-2 items-center my-2 text-gray-600 text-sm justify-center">
                                <div class="h-6 w-6 animate-spin rounded-full border-4 border-green-900 border-t-transparent mb-2"></div>
                                <p class="text-green-900 text-xs font-bold">Sedang membuat laporan...</p>
                            </div>
                        </div>
                        <div id="hasilAbsensi" class="mt-4 mx-4 pb-6">
                        </div>
                        
                    </div>
                </div>
                <!-- PANEL 6: kalender -->
                <div id="panel-kalender" role="tabpanel" class="tab-panel hidden fade-in">
                    <!-- KOLOM KANAN: HASIL ABSENSI -->
                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">

                        <!-- HEADER -->
                        <div class="px-4 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 class="text-base font-semibold text-gray-900">
                                    <i class="ph ph-clipboard-text text-green-700 mr-1"></i>
                                    Kalender Akademik
                                </h3>
                                <div class="px-5 py-3 flex flex-wrap gap-4 text-xs">
                                    <div class="flex items-center gap-2">
                                        <span class="w-3 h-3 rounded-full bg-green-700"></span>
                                        Hari ini
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <span class="w-3 h-3 rounded-full bg-red-500"></span>
                                        Hari libur
                                    </div>
                                </div>
                            </div>
                            <div class="flex flex-wrap items-center justify-between gap-2">
                                <div class="flex items-center gap-2">
                                    <button onclick="changeCalendarYear(-1)" class="px-2 p-1 rounded-lg bg-gray-100 hover:bg-gray-200">
                                        <i class="ph ph-caret-left"></i>
                                    </button>

                                    <span id="calendar-year" class="text-lg font-bold text-green-800 min-w-[65px] text-center"></span>

                                    <button onclick="changeCalendarYear(1)" class="px-2 p-1 rounded-lg bg-gray-100 hover:bg-gray-200">
                                        <i class="ph ph-caret-right"></i>
                                    </button>
                                </div>
                                <button onclick="resetCalendarYear()" class="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-green-800 bg-green-50 hover:bg-green-100 rounded-lg">
                                <i class="ph ph-arrows-clockwise"></i>Tahun Sekarang</button>
                            </div>
                        </div>

                        <!-- HASIL -->
                        
                        <div class="overflow-x-auto bg-white rounded-xl border border-gray-100">
                            <div class="p-2">
                                <div id="calendar-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"></div>
                            </div>
                        </div>


                        <!-- FOOTER -->
                        <div class="px-4 py-3 border-t border-gray-100 flex justify-between items-center">
                            <p class="text-xs text-gray-400">
                                <span class="text-gray-700 font-bold" id="calendar-footer"></span>
                            </p>
                        </div>
                    </div>
                </div>
                <!-- PANEL 7: Guru -->
                <div id="panel-guru" role="tabpanel" class="tab-panel hidden fade-in">
                    <div class="grid grid-cols-1 gap-5 sm:grid-cols-1 mb-8">
                        <div class="sm:col-span-2">
                            <div class="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
                                <div class="bg-green-800 px-6 py-2">
                                    <h2 class="text-lg font-bold text-white">Data Guru dan Pengguna</h2>
                                </div>
                                <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 m-3">
                                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
                                        <div class="bg-green-900 border-b-2 border-gray-200 p-3">
                                            <h3 class="text-lg leading-6 font-medium text-white">List Guru dan Pengguna</h3>
                                        </div>
                                        <table id="dataGuru" class="min-w-full divide-y divide-gray-300">
                                            <thead class="bg-green-800 text-white">
                                                <tr class="h-10">
                                                    <th scope="col" class="px-4 py-2 text-center text-sm font-semibold border-r border-green-700">NO</th>
                                                    <th scope="col" class="px-4 py-2 text-left text-sm font-semibold border-r border-green-700">Nama Lengkap</th>
                                                    <th scope="col" class="px-4 py-2 text-left text-sm font-semibold border-r border-green-700">Role</th>
                                                    <th scope="col" class="px-4 py-2 text-left text-sm font-semibold">Aksi</th>
                                                </tr>
                                            </thead>
                                            <tbody id="guruTableBody" class="divide-y divide-gray-200 bg-white"></tbody>
                                        </table>
                                    </div>
                                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
                                        <div class="px-6 py-5 border-b border-gray-200">
                                            <h3 class="text-lg leading-6 font-medium text-gray-900">Tambah / Edit Guru dan Pengguna</h3>
                                        </div>
                                        <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 max-w-xl mx-auto">
                                            <input type="hidden" name="userid" id="userid">
                                            <div class="mb-4">
                                                <label for="userlogin" class="block text-sm font-medium text-gray-700 mb-1">Username login</label>
                                                <input type="text" placeholder="Username" id="userlogin" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                            </div>
                                            <div class="mb-4">
                                                <label for="userpass" class="block text-sm font-medium text-gray-700 mb-1">Password login</label>
                                                <input type="text" placeholder="Password" id="userpass" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                            </div>
                                            <div class="mb-4">
                                                <label for="usernama" class="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap</label>
                                                <input type="text" placeholder="Dr. H. Agung Kahono, S. Kom" id="usernama" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                            </div>
                                            <div class="mb-4">
                                                <label for="role-kelas" class="block text-sm font-medium text-gray-700 mb-1">Wali Kelas</label>
                                                <select id="role-kelas" class="block px-3 py-2 border border-gray-300 bg-white sm:text-sm rounded-lg w-full sm:w-auto">
                                                    <option value="">Semua Kelas</option>
                                                </select>
                                            </div>
                                            <button type="button" class="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-900 hover:bg-green-800 transition">
                                                Simpan
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <!-- PANEL 8: PENGATURAN -->
                <div id="panel-settings" role="tabpanel" class="tab-panel hidden fade-in">
                    <div class="mb-6">
                        <h1 class="text-xl font-semibold text-gray-900">Pengaturan Sistem</h1>
                        <p class="mt-2 text-sm text-gray-700">Konfigurasikan preferensi dashboard dan profil sekolah.</p>
                    </div>
                    <div class="bg-white shadow-sm rounded-xl border border-gray-100 overflow-hidden">
                        <div class="p-6 md:p-8 space-y-8 divide-y divide-gray-200">
                            <div class="space-y-6 sm:space-y-5">
                                <div>
                                    <h3 class="text-lg font-medium text-gray-900">Profil Sekolah</h3>
                                    <p class="mt-1 max-w-2xl text-sm text-gray-500">Informasi ini akan ditampilkan pada dokumen resmi (Kartu, Laporan).</p>
                                </div>
                                <div class="space-y-6 sm:space-y-5">
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="namaSekolah" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">Nama Sekolah</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="text" id="namaSekolah" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="npsn" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">NPSN</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="number" id="npsn" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="kepalaSekolah" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">Kepala Sekolah</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="text" id="kepalaSekolah" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="nip" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">NIP</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="text" id="nip" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="pt-8 space-y-6 sm:pt-10 sm:space-y-5">
                                <div>
                                    <h3 class="text-lg font-medium text-gray-900">Lain-lain</h3>
                                </div>
                                <div class="space-y-6 sm:space-y-5">
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="tahunAjar" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">Tahun Pelajaran</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="text" placeholder="2026/2027" id="tahunAjar" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                    <div class="sm:grid sm:grid-cols-3 sm:gap-4 sm:items-start sm:border-t sm:border-gray-200 sm:pt-5">
                                        <label for="batasTelat" class="block text-sm font-medium text-gray-700 sm:mt-px sm:pt-2">Batas Jam Telat</label>
                                        <div class="mt-1 sm:mt-0 sm:col-span-2">
                                            <input type="time" placeholder="07.30" id="batasTelat" class="block w-full max-w-lg rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-green-900 focus:ring-green-900">
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div class="pt-5">
                                <div class="flex justify-end">
                                    <button type="button" onclick="simpanSetting()" id="btnSaveSetting" class="inline-flex justify-center py-2 px-6 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-green-900 hover:bg-green-800 transition">
                                        Simpan Pengaturan
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div> <!-- /Dashboard Wrapper -->

    <!-- ==================== MODALS & COMPONENTS ==================== -->
    <div id="toast-message"></div>

    <!-- Modal QR Satuan -->
    <div id="modalQR" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 hidden backdrop-blur-sm transition-opacity duration-300">
        <div class="bg-white rounded-xl shadow-2xl p-6 w-80 text-center relative transform transition-transform">
            <button onclick="closeModalQR()" class="absolute top-3 right-4 text-gray-400 hover:text-red-500 text-xl"><i class="ph ph-x"></i></button>
            <h3 class="font-bold text-gray-800 mb-1 text-lg">Kartu QR Siswa</h3>
            <p class="text-xs text-gray-600 mb-4" id="qr-nama-siswa">Nama Siswa</p>
            <div id="qrcode-display" class="flex justify-center p-4 bg-white border-2 border-gray-100 rounded-lg mb-4"></div>
            <button onclick="downloadQR()" class="w-full bg-green-900 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-800 transition shadow-sm">
                <i class="ph ph-download-simple mr-1"></i> Unduh QR
            </button>
        </div>
    </div>

    <!-- Modal Cetak Semua QR -->
    <div id="modalSemuaQR" class="fixed inset-0 z-[60] hidden overflow-y-auto">
        <div class="fixed inset-0 bg-black/75 transition-opacity backdrop-blur-sm" onclick="tutupModalQR()"></div>
        <div class="relative flex min-h-screen items-center justify-center p-4 py-10">
            <div class="relative w-full max-w-[210mm] rounded-xl bg-white shadow-2xl overflow-hidden" onclick="event.stopPropagation()">
                <div class="flex items-center justify-between border-b px-5 py-4 bg-gray-50">
                    <div>
                        <h2 class="text-lg font-bold text-gray-900">Preview Cetak Kartu Pelajar</h2>
                        <p class="text-xs text-gray-500 mt-1">Gunakan kertas ukuran A4. Atur margin ke 'None' saat mencetak.</p>
                    </div>
                    <button type="button" onclick="tutupModalQR()" class="rounded-lg p-2 text-gray-500 hover:bg-gray-200 transition">
                        <i class="ph ph-x text-xl"></i>
                    </button>
                </div>
                <!-- Area Render ID Card -->
                <div id="containerSemuaQR" class="grid grid-cols-1 gap-8 p-8 sm:grid-cols-2 bg-white"></div>
                
                <div class="flex flex-wrap justify-end gap-2 border-t bg-gray-50 px-5 py-4">
                    <button type="button" onclick="printDiv('containerSemuaQR')" class="inline-flex items-center bg-gray-700 px-5 py-2 text-sm font-medium text-white rounded-lg hover:bg-gray-800 transition shadow-sm">
                        <i class="ph-fill ph-printer mr-2 text-lg"></i> Cetak ke Printer
                    </button>
                    <button id="downloadPDF" type="button" class="inline-flex items-center bg-green-900 px-5 py-2 text-sm font-medium text-white rounded-lg hover:bg-green-800 transition shadow-sm">
                        <i class="ph-fill ph-file-pdf mr-2 text-lg"></i> Download PDF
                    </button>
                    <button type="button" onclick="tutupModalQR()" class="inline-flex items-center bg-red-700 px-5 py-2 text-sm font-medium text-white rounded-lg hover:bg-red-800 transition shadow-sm">
                        Tutup
                    </button>
                </div>
            </div>
        </div>
    </div>

    <!-- Modal Konfirmasi Logout -->
    <div id="logout-confirm" class="fixed inset-0 bg-gray-900 bg-opacity-50 z-[70] hidden items-center justify-center transition-opacity duration-300 opacity-0 backdrop-blur-sm">
        <div class="bg-white rounded-xl shadow-2xl p-6 max-w-sm w-full mx-4 transform scale-95 transition-transform duration-300" id="logout-modal-content">
            <div class="flex items-center justify-center w-12 h-12 mx-auto bg-red-100 rounded-full mb-4">
                <i class="ph ph-sign-out text-2xl text-red-600"></i>
            </div>
            <h3 class="text-lg font-bold text-center text-gray-900 mb-2">Konfirmasi Keluar</h3>
            <p class="text-sm text-center text-gray-500 mb-6">Apakah Anda yakin ingin mengakhiri sesi saat ini?</p>
            <div class="flex space-x-3">
                <button onclick="hideLogoutConfirm()" class="flex-1 py-2.5 px-4 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition">Batal</button>
                <button onclick="executeLogout()" class="flex-1 py-2.5 px-4 border border-transparent rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition shadow-sm">Ya, Keluar</button>
            </div>
        </div>
    </div>

    <!-- Alert Universal Modal -->
    <div id="alertModal" class="fixed inset-0 z-[9999] hidden items-center justify-center bg-black/50 backdrop-blur-sm p-4 transition-opacity duration-200">
        <div id="alertBox" class="w-full max-w-md scale-95 rounded-2xl bg-white shadow-2xl transition-transform duration-200">
            <div class="flex items-center gap-4 border-b border-gray-100 px-6 py-5">
                <div id="alertIcon" class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full">
                    <i class="text-xl"></i>
                </div>
                <div class="flex-1">
                    <h3 id="alertTitle" class="text-lg font-bold text-gray-800">Informasi</h3>
                </div>
                <button onclick="closeAlert()" class="text-gray-400 hover:text-gray-700 transition">
                    <i class="ph ph-x text-xl"></i>
                </button>
            </div>
            <div class="px-6 py-5">
                <p id="alertMessage" class="text-sm leading-relaxed text-gray-600"></p>
            </div>
            <div class="flex justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50 rounded-b-2xl">
                <button id="alertCancel" onclick="closeAlert()" class="hidden rounded-lg border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition">Batal</button>
                <button id="alertOk" onclick="closeAlert()" class="rounded-lg px-6 py-2 text-sm font-semibold text-white transition shadow-sm">OK</button>
            </div>
        </div>
    </div>
    <div id="holiday-modal" class="fixed inset-0 z-[100] hidden items-center justify-center bg-black/50 p-4">

        <div class="bg-white w-full max-w-md rounded-xl shadow-xl overflow-hidden">

            <!-- HEADER MODAL -->
            <div class="px-5 py-4 border-b border-gray-100 flex justify-between items-center">

                <div>
                    <h3 class="font-semibold text-gray-900">
                        <i class="ph ph-calendar-x text-red-600 mr-1"></i>
                        Pengaturan Hari Libur
                    </h3>

                    <p class="text-xs text-gray-500 mt-1">
                        Tentukan tanggal dan nama hari libur
                    </p>
                </div>

                <button onclick="closeHolidayModal()"
                    class="text-gray-400 hover:text-gray-700">
                    <i class="ph ph-x text-xl"></i>
                </button>

            </div>

            <!-- FORM -->
            <div class="p-5 space-y-4">

                <div>
                    <label for="holiday-name" class="block text-sm font-medium text-gray-700 mb-1">
                        Nama Hari Libur
                    </label>

                    <input type="text" id="holiday-name" placeholder="Contoh: Libur Nasional" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500">
                </div>

                <div>
                    <label for="holiday-start" class="block text-sm font-medium text-gray-700 mb-1">
                        Tanggal Mulai
                    </label>

                    <input type="date" id="holiday-start" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500">
                </div>

                <div>
                    <label for="holiday-end" class="block text-sm font-medium text-gray-700 mb-1">
                        Tanggal Selesai
                    </label>

                    <input type="date" id="holiday-end" class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500">
                </div>

                <p class="text-xs text-gray-400">
                    Jika hanya satu hari, gunakan tanggal mulai dan selesai yang sama.
                </p>

                <div id="holiday-error"
                    class="hidden text-xs text-red-600 bg-red-50 p-2 rounded-lg">
                </div>

            </div>

            <!-- FOOTER MODAL -->
            <div class="px-5 py-4 bg-gray-50 border-t border-gray-100 flex justify-between gap-2">

                <button onclick="deleteHoliday()" id="btn-delete-holiday" class="bg-red-600 hover:bg-red-500 px-3 py-2 rounded-lg text-white text-sm hidden">
                    <i class="ph ph-trash mr-1"></i>
                    Hapus
                </button>

                <div class="flex gap-2 ml-auto">

                    <button onclick="closeHolidayModal()" class="px-4 py-2 text-sm text-gray-600 hover:bg-gray-100 bg-white border border-gray-200 rounded-lg">
                        Batal
                    </button>

                    <button onclick="saveHoliday()" id="btn-save-holiday" class="px-4 py-2 text-sm text-white bg-green-800 hover:bg-green-900 rounded-lg">
                        <i class="ph ph-floppy-disk mr-1"></i>
                        Simpan
                    </button>

                </div>

            </div>

        </div>
    </div>

    <!-- Load Eksternal Javascript File -->
    
    <script src="app.js"></script>
    <script src="scan.js"></script>
    <script src="cal.js"></script>
</body>
</html>
