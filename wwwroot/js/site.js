// --- GLOBAL FONKSİYONLAR (Her yerden erişilebilir) ---
function toggleModal(show) {
    document.getElementById('task-modal').style.display = show ? 'flex' : 'none';
}

function toggleDropdown() {
    const dropdown = document.getElementById('employee-dropdown');
    dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
}


// --- SAYFA YÜKLENDİĞİNDE ÇALIŞACAK KODLAR ---
document.addEventListener("DOMContentLoaded", () => {

    // 1. PROFIL MENU (Dropdown)
    const profileContainer = document.querySelector('.profile-container');
    const dropdown = document.querySelector('.dropdown-menu');

    if (profileContainer) {
        profileContainer.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
        });
    }

    document.addEventListener('click', () => {
        if (dropdown) dropdown.style.display = 'none';
    });

    // Checkbox seçimlerini yakala
    document.querySelectorAll('#employee-dropdown input').forEach(checkbox => {
        checkbox.addEventListener('change', () => {
            const selected = Array.from(document.querySelectorAll('#employee-dropdown input:checked'))
                .map(cb => cb.value);

            const display = document.getElementById('selected-assignees');
            display.textContent = selected.length > 0 ? selected.join(', ') : 'Select employees...';
            display.style.color = selected.length > 0 ? 'var(--text-main)' : 'var(--text-muted)';
        });
    });

    // Modal dışında bir yere tıklayınca çalışan dropdown'ını kapat
    document.addEventListener('click', (e) => {
        const assigneeSelect = document.getElementById('assignee-select');
        const empDropdown = document.getElementById('employee-dropdown');

        if (assigneeSelect && empDropdown) {
            if (!e.target.closest('#assignee-select') && !e.target.closest('#employee-dropdown')) {
                empDropdown.style.display = 'none';
            }
        }
    });

    // 2. DASHBOARD TAB TRANSITIONS
    const tabTitles = document.querySelectorAll('.tab-title');
    const tableContainers = document.querySelectorAll('.table-container');

    tabTitles.forEach(tab => {
        tab.addEventListener('click', function () {
            tabTitles.forEach(t => t.classList.remove('active'));
            tableContainers.forEach(t => t.classList.remove('active'));

            this.classList.add('active');
            const targetId = this.getAttribute('data-target-table');
            const targetTable = document.getElementById(targetId);
            if (targetTable) targetTable.classList.add('active');
        });
    });

    // 3. DİL VE TEMA YÖNETİMİ
    const translations = {
        tr: {
            menuDashboard: "Dashboard", menuTasks: "Görevler", menuEmployees: "Çalışanlar", menuComputers: "Bilgisayarlar", menuSettings: "Ayarlar",
            adminPanel: "Yönetici Paneli", searchPlaceholder: "Sistemde arama yapın...",
            statPending: "Bekleyen Görevler", statCompleted: "Tamamlanan", statCanceled: "İptal Edilenler", statEmployees: "Aktif Çalışanlar",
            trendDown: "%2 geçen haftaya göre", trendUp: "%12 geçen haftaya göre", trendFlat: "Değişim yok", trendEmp: "2 yeni personel",
            dashTasksTitle: "Acil Görevler", dashMyTasks: "Bana Atananlar", btnAllTasks: "Tüm Görevlere Git", recentActivities: "Son Aktiviteler",
            thTask: "Görev Adı", thAssignee: "Atanan Kişi", thDateAssigned: "Veriliş Tarihi", thAssignedBy: "Görevi Atayan", thStatus: "Durum",
            tasksDesc: "Projelerin ve şirket içi operasyonların kart görünümünde detaylı takibi", newTask: "Yeni Görev",
            colActive: "Aktif Görevler", colCompleted: "Tamamlananlar", colCanceled: "İptal Edilenler",
            tagCompleted: "Tamamlandı", tagCanceled: "İptal Edildi",
            empDesc: "Şirket içi çalışan listesi ve departmanlar", newEmp: "Yeni Personel Ekle",
            compDesc: "Şirket zimmetindeki bilgisayar ve cihazların durumu", newComp: "Yeni Cihaz Kaydet",
            thModel: "Cihaz Modeli", thSerial: "Seri No / Etiket", thAssignee2: "Zimmetli Personel", thDate: "Satın Alma", thAction: "İşlem",
            settingsDesc: "Sistem dilini ve görünümünü buradan yönetebilirsiniz.", labelLanguage: "Sistem Dili", labelTheme: "Tema Görünümü",
            themeLight: "Aydınlık (Light)", themeDark: "Karanlık (Dark)", btnSave: "Ayarları Kaydet"
        },
        en: {
            menuDashboard: "Dashboard", menuTasks: "Tasks", menuEmployees: "Employees", menuComputers: "Computers", menuSettings: "Settings",
            adminPanel: "Admin Panel", searchPlaceholder: "Search in system...",
            statPending: "Pending Tasks", statCompleted: "Completed", statCanceled: "Canceled", statEmployees: "Active Employees",
            trendDown: "2% down from last week", trendUp: "12% up from last week", trendFlat: "No change", trendEmp: "2 new staff",
            dashTasksTitle: "Urgent Tasks", dashMyTasks: "Assigned to Me", btnAllTasks: "Go to All Tasks", recentActivities: "Recent Activities",
            thTask: "Task Name", thAssignee: "Assignee", thDateAssigned: "Date Assigned", thAssignedBy: "Assigned By", thStatus: "Status",
            tasksDesc: "Detailed tracking of projects and operations in card view", newTask: "New Task",
            colActive: "Active Tasks", colCompleted: "Completed", colCanceled: "Canceled",
            tagCompleted: "Completed", tagCanceled: "Canceled",
            empDesc: "Internal employee list and departments", newEmp: "Add New Employee",
            compDesc: "Status of company-assigned computers and devices", newComp: "Register New Device",
            thModel: "Device Model", thSerial: "Serial / Tag", thAssignee2: "Assigned To", thDate: "Purchase Date", thAction: "Action",
            settingsDesc: "Manage system language and appearance here.", labelLanguage: "System Language", labelTheme: "Theme Appearance",
            themeLight: "Light", themeDark: "Dark", btnSave: "Save Settings"
        }
    };

    const savedTheme = localStorage.getItem('theme') || 'dark';
    const savedLang = localStorage.getItem('lang') || 'en';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateLanguage(savedLang);

    const themeSelect = document.getElementById('theme-select');
    const langSelect = document.getElementById('language-select');
    if (themeSelect) themeSelect.value = savedTheme;
    if (langSelect) langSelect.value = savedLang;

    document.getElementById('save-settings-btn')?.addEventListener('click', () => {
        localStorage.setItem('theme', themeSelect.value);
        localStorage.setItem('lang', langSelect.value);
        document.documentElement.setAttribute('data-theme', themeSelect.value);
        updateLanguage(langSelect.value);
    });

    function updateLanguage(lang) {
        const dict = translations[lang];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (dict[key]) el.placeholder = dict[key];
        });
    }

    // 4. SPA MENU
    document.querySelectorAll('#main-menu a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelectorAll('.page-section').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('#main-menu li').forEach(li => li.classList.remove('active'));
            document.getElementById(this.getAttribute('data-target')).classList.add('active');
            this.parentElement.classList.add('active');
        });
    });
});

// 1. GÖREV DETAYINI GETİR
function loadTaskDetail(taskId, element) {
    // Tıklanan öğenin arka planını hafifçe parlat
    document.querySelectorAll('.mail-item').forEach(el => {
        el.style.background = '';
        el.style.borderLeftColor = 'transparent';
    });

    // Eğer element gelmişse CSS uygula (ilk yüklemede boş gelebilir diye kontrol ediyoruz)
    if (element) {
        element.style.background = 'rgba(79, 70, 229, 0.05)';
        element.style.borderLeftColor = 'var(--primary-color)';
    }

    // Yükleniyor animasyonu ekle (Kullanıcı verinin çekildiğini anlasın)
    document.getElementById('task-detail-panel').innerHTML = `
        <div style="text-align: center; color: var(--text-muted); margin-top: 150px;">
            <i class="fas fa-spinner fa-spin" style="font-size: 40px; margin-bottom: 20px;"></i>
            <p>Loading task details...</p>
        </div>`;

    // GERÇEK VERİTABANINDAN VERİYİ ÇEK!
    fetch(`/Task/GetDetails/${taskId}`)
        .then(response => {
            if (!response.ok) throw new Error("Ağ hatası");
            return response.text();
        })
        .then(html => {
            // Gelen partial view'ı sağ tarafa bas
            document.getElementById('task-detail-panel').innerHTML = html;
        })
        .catch(err => {
            console.error(err);
            document.getElementById('task-detail-panel').innerHTML = "<p style='color:#ef4444; text-align:center; margin-top:100px;'>Could not load task details.</p>";
        });
}

// 2. SEKMELERİ FİLTRELE (Active / Completed / Canceled)
function filterTasks(status, btnElement) {
    // Sekme renklerini ayarla
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.style.color = 'var(--text-muted)';
        btn.style.borderBottom = 'none';
        btn.style.fontWeight = '500';
        btn.classList.remove('active');
    });

    btnElement.style.color = 'var(--text-main)';
    btnElement.style.borderBottom = '2px solid var(--primary-color)';
    btnElement.style.fontWeight = '600';
    btnElement.classList.add('active');

    
}

    function openEditTaskModal(taskId) {
        // Gerçek bir sistemde bu fonksiyon AJAX ile görevin bilgilerini çeker
        // ve düzenleme formunu doldurarak ekranda gösterir.

        console.log("Edit Task ID:", taskId);

        // Şimdilik yönlendirme yapabiliriz veya mevcut modalı düzenleme modunda açabiliriz.
        // Eğer bir Edit sayfası varsa:
        // window.location.href = `/Task/Edit/${taskId}`;
        
        alert("Edit modal will open for task ID: " + taskId + "\n(You can implement a fetch request here to load data into the modal.)");
}

document.addEventListener("DOMContentLoaded", function () {
    // 1. Sekmeleri aktif et
    filterTasks('Active', document.querySelector('.tab-btn.active'));

    // 2. İlk görevi otomatik seç (Eğer liste boş değilse)
    setTimeout(() => {
        const firstTask = document.querySelector('.mail-item');
        if (firstTask) {
            firstTask.click(); // İlk öğeye otomatik tıklatır
        }
    }, 500); // Fetch'in tamamlanması için kısa bir bekleme süresi
});
