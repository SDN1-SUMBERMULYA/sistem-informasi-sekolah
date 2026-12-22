// ====================================
// KONFIGURASI KALENDER
// ====================================

let calendarYear = new Date().getFullYear();

const monthNames = [
    "Januari", "Februari", "Maret",
    "April", "Mei", "Juni",
    "Juli", "Agustus", "September",
    "Oktober", "November", "Desember"
];

const dayNames = [
    "Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"
];

// Data hari libur disimpan berdasarkan tanggal
let holidayData = {};

let editingHolidayDate = null;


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

    grid.innerHTML = `<div class="col-span-full text-center py-10 text-gray-500">
                        <i class="ph ph-caret-right animate-spin mr-2"></i>
                        Memuat data hari libur...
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
    document.getElementById("calendar-footer").textContent = 'Menampilkan Kalender Tahun: ' + calendarYear;

    const grid = document.getElementById("calendar-grid");

    grid.innerHTML = "";

    const today = new Date();

    for (let month = 0; month < 12; month++) {

        const firstDay = new Date(calendarYear, month, 1).getDay();

        const totalDays = new Date(calendarYear, month + 1, 0).getDate();

        const isCurrentMonth =
            today.getFullYear() === calendarYear &&
            today.getMonth() === month;

        let daysHTML = "";

        // HEADER HARI
        dayNames.forEach(day => {

            daysHTML += `
                <div class="text-center text-[10px] font-semibold text-gray-400 py-1">
                    ${day}
                </div>
            `;

        });

        // SPASI SEBELUM TANGGAL 1
        for (let i = 0; i < firstDay; i++) {

            daysHTML += `<div></div>`;

        }

        
        // TANGGAL
        for (let day = 1; day <= totalDays; day++) {

            const dateKey = formatDateKey(calendarYear, month, day);

            const dateObj = new Date(calendarYear, month, day);
            const isSunday = dateObj.getDay() === 0;

            const isToday =
                today.getFullYear() === calendarYear &&
                today.getMonth() === month &&
                today.getDate() === day;

            const holiday = holidayData[dateKey];

            let style = "text-gray-700 hover:bg-green-50";

            if (holiday) {
                style = "bg-red-100 text-red-700 hover:bg-red-200";
            } else if (isSunday) {
                style = "text-red-600 hover:bg-red-50";
            } else if (isToday) {
                style = "bg-green-700 text-white";
            }

            daysHTML += `
                <div class="flex items-center justify-center group relative">

                    <button
                        type="button"
                        onclick="openHolidayModal('${dateKey}')"
                        title="${holiday ? holiday.name : 'Klik untuk mengatur hari libur'}"
                        class="w-7 h-7 flex items-center justify-center rounded-full text-xs transition ${style}">

                        ${day}

                    </button>

                </div>
            `;
        }

        // ====================================
        // DAFTAR HARI LIBUR BULAN INI
        // ====================================

        const monthlyHolidays = [];

        const holidayDates = Object.keys(holidayData)
            .filter(date => {
                return date.startsWith(
                    `${calendarYear}-${String(month + 1).padStart(2, "0")}`
                );
            })
            .sort();

        const processedHolidays = new Set();

        holidayDates.forEach(date => {

            const holiday = holidayData[date];

            if (!holiday) return;

            // Hindari menampilkan libur yang sama berulang kali
            const holidayKey = `${holiday.startDate}_${holiday.endDate}_${holiday.name}`;

            if (processedHolidays.has(holidayKey)) return;

            processedHolidays.add(holidayKey);

            const startDate = new Date(holiday.startDate + "T00:00:00");
            const endDate = new Date(holiday.endDate + "T00:00:00");

            const formatDay = date =>
                date.toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long"
                });

            let dateLabel;

            if (holiday.startDate === holiday.endDate) {
                dateLabel = formatDay(startDate);
            } else {
                dateLabel = `${formatDay(startDate)} - ${formatDay(endDate)}`;
            }

            monthlyHolidays.push({
                date: dateLabel,
                name: holiday.name
            });

        });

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


        // KARTU BULAN
        const monthCard = document.createElement("div");

        monthCard.className = `border rounded-xl overflow-hidden ${isCurrentMonth ? 'hover:border-green-300 border-green-800' : 'hover:border-green-300 border-gray-200'}">${monthNames[month]} hover:shadow-sm transition`;
        monthCard.innerHTML = `
            <div class="px-3 py-2.5 flex items-center justify-between ${isCurrentMonth ? 'bg-green-800' : 'bg-gray-50'} border-b border-gray-100">
                <h4 class="text-sm font-semibold ${isCurrentMonth ? 'text-white' : 'text-gray-800'}">${monthNames[month]}</h4>

                <span class="text-xs font-semibold ${isCurrentMonth ? 'text-white' : 'text-gray-800'}">${monthNames[month]}">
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

    editingHolidayDate = dateKey;

    const holiday = holidayData[dateKey];

    document.getElementById("holiday-start").value = dateKey;

    document.getElementById("holiday-end").value =
        holiday ? holiday.endDate : dateKey;

    document.getElementById("holiday-name").value =
        holiday ? holiday.name : "";

    document.getElementById("holiday-error").classList.add("hidden");

    document.getElementById("btn-delete-holiday")
        .classList.toggle("hidden", !holiday);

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

    editingHolidayDate = null;

}


// ====================================
// SIMPAN HARI LIBUR
// ====================================

function saveHoliday() {

    const name = document.getElementById("holiday-name").value.trim();

    const startDate = document.getElementById("holiday-start").value;

    const endDate = document.getElementById("holiday-end").value;

    const error = document.getElementById("holiday-error");

    function showError(message) {

        error.textContent = message;

        error.classList.remove("hidden");

    }

    if (!name) {

        showError("Nama hari libur harus diisi.");

        return;

    }

    if (!startDate || !endDate) {

        showError("Tanggal mulai dan selesai harus diisi.");

        return;

    }

    if (startDate > endDate) {

        showError("Tanggal selesai tidak boleh sebelum tanggal mulai.");

        return;

    }

    // Hapus data lama pada rentang yang sedang diedit
    if (editingHolidayDate) {

        Object.keys(holidayData).forEach(date => {

            const item = holidayData[date];

            if (
                item.startDate === editingHolidayDate ||
                (
                    date >= editingHolidayDate &&
                    date <= (item.endDate || date)
                )
            ) {

                delete holidayData[date];

            }

        });

    }

    // Simpan semua tanggal dalam rentang
    const start = new Date(startDate + "T00:00:00");

    const end = new Date(endDate + "T00:00:00");

    const current = new Date(start);

    while (current <= end) {

        const key = [
            current.getFullYear(),
            String(current.getMonth() + 1).padStart(2, "0"),
            String(current.getDate()).padStart(2, "0")
        ].join("-");

        holidayData[key] = {
            name: name,
            startDate: startDate,
            endDate: endDate
        };

        current.setDate(current.getDate() + 1);

    }

    // Simpan ke browser
    localStorage.setItem(
        "school_holidays",
        JSON.stringify(holidayData)
    );

    closeHolidayModal();

    renderAnnualCalendar();

}


// ====================================
// HAPUS HARI LIBUR
// ====================================

function deleteHoliday() {

    if (!editingHolidayDate) return;

    const holiday = holidayData[editingHolidayDate];

    if (!holiday) return;

    Object.keys(holidayData).forEach(date => {

        const item = holidayData[date];

        if (
            item.startDate === holiday.startDate &&
            item.endDate === holiday.endDate
        ) {

            delete holidayData[date];

        }

    });

    localStorage.setItem(
        "school_holidays",
        JSON.stringify(holidayData)
    );

    closeHolidayModal();

    renderAnnualCalendar();

}


// ====================================
// JALANKAN KALENDER
// ====================================

loadHolidayData();

