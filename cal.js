// ====================================
// KONFIGURASI KALENDER
// ====================================

const monthNames = [
    "Januari", "Februari", "Maret",
    "April", "Mei", "Juni",
    "Juli", "Agustus", "September",
    "Oktober", "November", "Desember"
];

const dayNames = [
    "Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"
];

let holidayData = {};
let editingHolidayDate = null;
let calendarYear = new Date().getFullYear();
let editingHolidayId = null;


// ====================================
// FORMAT TANGGAL
// ====================================

function formatDateKey(year, month, day) {

    return [
        year,
        String(month + 1).padStart(2, "0"),
        String(day).padStart(2, "0")
    ].join("-");

}


// ====================================
// RENDER KALENDER
// ====================================

async function loadHolidayData() {

    const grid = document.getElementById("calendar-grid");

    grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-700">
                        <i class="animate-spin ph ph-arrows-clockwise mr-2"></i>
                        Memuat Data Kalender...
                    </div>`;
    try {
        const res = await fetchAPI('getHolidayData', {});
        if (!res || !res.success) {
            console.error("Gagal mengambil hari libur:", res ? res.message : "Respons kosong");
            holidayData = {};
            renderAnnualCalendar();
            showToast("Gagal mengambil hari libur.", "error");
            return;
        }

        // Masukkan data dari Google Sheets
        holidayData = res.data || {};

        // Render kalender
        renderAnnualCalendar();

        } catch(err) {

            console.error("Error:", err);

            holidayData = {};
            renderAnnualCalendar();

            showToast("Gagal mengambil data hari libur dari server.", "error");

        }
}


function renderAnnualCalendar() {

    document.getElementById("calendar-year").textContent = calendarYear;

    document.getElementById("calendar-footer").textContent =
        'Menampilkan Kalender Tahun: ' + calendarYear;

    const grid = document.getElementById("calendar-grid");

    grid.innerHTML = "";

    const today = new Date();

    for (let month = 0; month < 12; month++) {

        const firstDay = new Date(calendarYear, month, 1).getDay();
        const lastDatePrevMonth = new Date(calendarYear, month, 0).getDate();
        const lastDay = new Date(calendarYear, month + 1, 0).getDay();
        const totalDays = new Date(calendarYear, month + 1, 0).getDate();

        const isCurrentMonth =
            today.getFullYear() === calendarYear &&
            today.getMonth() === month;

        let daysHTML = "";

        // ====================================
        // HEADER HARI
        // ====================================

        dayNames.forEach(day => {
            dayClass = day === 'Min' ? 'text-red-500' :
                    day === 'Jum' ? 'text-green-600' : 'text-gray-900';

            daysHTML += `
                <div class="text-center text-xs font-semibold py-1 ${dayClass}">
                    ${day}
                </div>
            `;

        });

        // ====================================
        // SPASI SEBELUM TANGGAL 1
        // ====================================
        for (let i = firstDay - 1; i >= 0; i--) {
            const prevDay = lastDatePrevMonth - i;

            daysHTML += `
                <div class="flex items-center justify-center rounded-full text-xs transition text-gray-300">
                    ${prevDay}
                </div>
            `;
        }
        // for (let i = 0; i < firstDay; i++) {

        //     daysHTML += `<div></div>`;

        // }

        // ====================================
        // TANGGAL
        // ====================================

        for (let day = 1; day <= totalDays; day++) {

            const dateKey = formatDateKey(calendarYear, month, day);
            const dateObj = new Date(calendarYear, month, day);
            const isSunday = dateObj.getDay() === 0;
            const isFriday = dateObj.getDay() === 5;
            const isToday =
                today.getFullYear() === calendarYear &&
                today.getMonth() === month &&
                today.getDate() === day;

            // Ambil semua hari libur pada tanggal ini
            const holidays = holidayData[dateKey] || [];

            const hasHoliday = holidays.length > 0;

            // Gabungkan nama hari libur untuk tooltip
            const holidayTitle = hasHoliday
                ? holidays.map(h => h.name).join(" | ")
                : "Klik untuk mengatur hari libur";

            // Warna tanggal
            let style = "text-gray-700 hover:bg-gray-200";

            if (hasHoliday) {

                style = "bg-red-100 text-red-700 hover:bg-red-200";

            } else if (isSunday) {

                style = "text-red-600 hover:bg-red-100";

            } else if (isFriday) {

                style = "text-green-600 hover:bg-green-200";

            } else if (isToday) {

                style = "bg-green-700 text-white";

            }
            if (isToday) {
                style += " ring-1 ring-green-900 ring-inset";
            }

            daysHTML += `
                <div class="flex items-center justify-center group relative">

                    <button
                        type="button"
                        onclick="openHolidayModal('${dateKey}')"
                        title="${holidayTitle}"
                        class="w-7 h-7 flex items-center justify-center rounded-full text-xs transition ${style}">

                        ${day}

                    </button>

                </div>
            `;

        }

        // ====================================
        // SPASI SESUDAH TANGGAL 31
        // ====================================
        for (let i = 1; i <= 6 - lastDay; i++) {
            daysHTML += `
                <div class="flex items-center justify-center rounded-full text-xs transition text-gray-300">
                    ${i}
                </div>
            `;
        }
        // ====================================
        // DAFTAR HARI LIBUR BULAN INI
        // ====================================

        const monthlyHolidays = [];

        // Cari semua tanggal yang memiliki hari libur
        const holidayDates = Object.keys(holidayData)

            .filter(date => {

                return date.startsWith(
                    `${calendarYear}-${String(month + 1).padStart(2, "0")}`
                );

            })

            .sort();

        // Mencegah hari libur yang sama muncul berulang kali
        const processedHolidays = new Set();

        holidayDates.forEach(date => {

            // Ambil semua hari libur pada tanggal tersebut
            const holidays = holidayData[date] || [];

            // Periksa setiap hari libur
            holidays.forEach(holiday => {

                // Identitas unik setiap hari libur
                const holidayKey =
                    `${holiday.id}_${holiday.startDate}_${holiday.endDate}`;

                // Jika sudah ditampilkan, lewati
                if (processedHolidays.has(holidayKey)) return;

                processedHolidays.add(holidayKey);

                // ====================================
                // FORMAT TANGGAL
                // ====================================

                const startDate = new Date(
                    holiday.startDate + "T00:00:00"
                );

                const endDate = new Date(
                    holiday.endDate + "T00:00:00"
                );

                const formatDay = date => {

                    return date.toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long"
                    });

                };

                let dateLabel;

                if (holiday.startDate === holiday.endDate) {

                    dateLabel = formatDay(startDate);

                } else {

                    dateLabel =
                        `${formatDay(startDate)} - ${formatDay(endDate)}`;

                }

                // Masukkan ke daftar hari libur
                monthlyHolidays.push({

                    date: dateLabel,
                    name: holiday.name,
                    source: holiday.source || ""

                });

            });

        });

        // ====================================
        // HTML DAFTAR HARI LIBUR
        // ====================================

        let holidayListHTML = "";

        if (monthlyHolidays.length > 0) {

            holidayListHTML = `

                <div class="px-3 pb-1">

                    <div class="border-t border-gray-100 pt-2">

                        <div class="space-y-1.5">

                            ${monthlyHolidays.map(item => `

                                <div class="flex items-start gap-2 text-[11px]">

                                    <span class="text-red-600 font-semibold whitespace-nowrap">
                                        ${item.date}
                                    </span>

                                    <span class="text-gray-600">
                                        ${item.name}
                                    </span>

                                </div>

                            `).join("")}

                        </div>

                    </div>

                </div>

            `;

        }

        // ====================================
        // KARTU BULAN
        // ====================================

        const monthCard = document.createElement("div");

        monthCard.className = `
            border rounded-xl overflow-hidden
            ${isCurrentMonth
                ? 'hover:border-green-300 border-green-800'
                : 'hover:border-green-300 border-gray-200'}
            hover:shadow-sm transition
        `;

        monthCard.innerHTML = `

            <div class="px-3 py-2.5 flex items-center justify-between
                ${isCurrentMonth ? 'bg-green-800' : 'bg-gray-50'}
                border-b border-gray-100">

                <h4 class="text-sm font-semibold
                    ${isCurrentMonth ? 'text-white' : 'text-gray-800'}">

                    ${monthNames[month]}

                </h4>

                <span class="text-xs font-semibold
                    ${isCurrentMonth ? 'text-white' : 'text-gray-800'}">

                    ${calendarYear}

                </span>

            </div>

            <div class="p-3 pb-1">

                <div class="grid grid-cols-7 gap-y-1">

                    ${daysHTML}

                </div>

            </div>

            ${holidayListHTML}

        `;

        grid.appendChild(monthCard);

    }

}

// ====================================
// NAVIGASI TAHUN
// ====================================

function changeCalendarYear(value) {

    calendarYear += value;

    renderAnnualCalendar();

}


function resetCalendarYear() {

    calendarYear = new Date().getFullYear();

    renderAnnualCalendar();

}


// ====================================
// BUKA MODAL
// ====================================
function openHolidayModal(dateKey) {

    const holidays = holidayData[dateKey] || [];

    // Ambil hari libur pertama jika ada
    const holiday = holidays.length > 0 ? holidays[0] : null;

    editingHolidayId = holiday ? holiday.id : null;

    document.getElementById("holiday-start").value = holiday ? holiday.startDate : dateKey;
    document.getElementById("holiday-end").value = holiday ? holiday.endDate : dateKey;
    document.getElementById("holiday-name").value = holiday ? holiday.name : "";
    document.getElementById("holiday-error").classList.add("hidden");
    document.getElementById("btn-delete-holiday").classList.toggle("hidden", !holiday);
    const modal = document.getElementById("holiday-modal");
    modal.classList.remove("hidden");
    modal.classList.add("flex");
}

// ====================================
// TUTUP MODAL
// ====================================

function closeHolidayModal() {

    const modal = document.getElementById("holiday-modal");

    modal.classList.add("hidden");
    modal.classList.remove("flex");

    editingHolidayId = null;

}


// ====================================
// SIMPAN HARI LIBUR
// ====================================


async function saveHoliday() {

    const name = document.getElementById("holiday-name").value.trim();
    const startDate = document.getElementById("holiday-start").value;
    const endDate = document.getElementById("holiday-end").value;

    if (!name) {
        showToast("Nama hari libur harus diisi.", "error");
        return;
    }

    if (!startDate || !endDate) {
        showToast("Tanggal mulai dan selesai harus diisi.", "error");
        return;
    }

    if (startDate > endDate) {
        showToast("Tanggal selesai tidak boleh sebelum tanggal mulai.", "error");
        return;
    }

    const btn = document.getElementById("btn-save-holiday");

    btn.disabled = true;
    btn.textContent = "Menyimpan...";

    const payload = {
        id: editingHolidayId,
        startDate: startDate,
        endDate: endDate,
        name: name
    };

    try {
        const res = await fetchAPI('saveHolidayToSheet', {token: TOKEN, data: payload});
        btn.disabled = false;
        btn.textContent = "Simpan";

        if (!res || !res.success) {
            showToast(res ? res.message : "Gagal menyimpan hari libur.", "error");
            return;
        }
        closeHolidayModal();
        loadHolidayData();

    } catch (err) {
        btn.disabled = false;
        btn.textContent = "Simpan";
        showToast(err.message || "Terjadi kesalahan server.", "error");
    }
}



// ====================================
// HAPUS HARI LIBUR
// ====================================
function deleteHoliday() {

    if (!editingHolidayId) return;
    const btn = document.getElementById("btn-delete-holiday");
    btn.disabled = true;
    btn.innerHTML = '<i class="ph ph-trash mr-1"></i> Menghapus...';
    showAlert({
      type: "question",
      title: "Hapus hari libur",
      message: 'Yakin ingin menghapus hari libur ini?',
      okText: "Hapus",
      cancelText: "Batal",
      showCancel: true,

      onOk: async function () {
        try {
            const res = await fetchAPI('deleteHolidayFromSheet', {token:TOKEN, id:editingHolidayId});
            if (res.success) {
                loadHolidayData();
                closeHolidayModal();
            } else {
                showToast('Terjadi kesalahan','error');
            }
        } catch (err) {
            showToast('Terjadi kesalahan pada server','error');
        } finally {
            btn.disabled = false;
            btn.innerHTML = '<i class="ph ph-trash mr-1"></i> Hapus';
        }
      },

      onCancel: function () {
        btn.disabled = false;
        btn.innerHTML = '<i class="ph ph-trash mr-1"></i> Hapus';
      }
    });
}

// ====================================
// CEK HARI LIBUR
// ====================================
async function cekStatusHariLibur(tanggal) {
  
    try {
        const res = await fetchAPI('cekHariLibur', {token: TOKEN, tanggal: tanggal});
        if (res.libur) {
            showAlert({
                type: "warning",
                title: "Hari Ini Libur Sekolah",
                message: `
                <div class="text-left">
                    <ul class="list-disc list-inside space-y-1 font-semibold">
                        ${res.nama.map(nama => `<li>${nama}</li>`).join("")}
                    </ul>
                </div>`,
                okText: "OK",
                showCancel: false,
                onOk: function () {}
            });
        } else {
            // showAlert({
            //     type: "info",
            //     title: "Welcome!",
            //     message: "<b>Selamat Datang</b>",
            //     okText: "OK",
            //     showCancel: false,
            //     onOk: function () {}
            // });
        }

    } catch (err) {
        console.log("Gagal mengecek hari libur:", err);
        showToast("Terjadi kesalahan server.", "error");
    }
}

