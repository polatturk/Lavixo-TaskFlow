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
    element.style.background = 'rgba(79, 70, 229, 0.05)'; // Hafif mor arkaplan
    element.style.borderLeftColor = 'var(--primary-color)';

    // Gerçek sistemde bu yorum satırını kaldırıp fetch'i aktif et
    /*
    fetch(`/Task/GetDetails/${taskId}`)
        .then(res => res.text())
        .then(html => {
            document.getElementById('task-detail-panel').innerHTML = html;
        });
    */

    // TEST İÇİN SAHTE DETAY EKRANI (Fetch çalışana kadar görseli test etmen için)
    document.getElementById('task-detail-panel').innerHTML = `
    <div style="animation: fadeIn 0.3s ease; display: flex; flex-direction: column; gap: 24px;">
        
        <!-- ÜST KISIM: Başlık ve Butonlar -->
        <div style="display: flex; justify-content: space-between; align-items: flex-start;">
            <div>
                <h2 style="font-size: 26px; color: var(--text-main); margin-bottom: 12px; font-weight: 600;">Server Maintenance & Update</h2>
                <div style="display: flex; gap: 12px; align-items: center;">
                    <span class="status active" style="padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; background: rgba(16, 185, 129, 0.1); color: #10b981; border: 1px solid rgba(16, 185, 129, 0.2);">
                        Active
                    </span>
                    <span style="font-size: 13px; color: var(--text-muted); display: flex; align-items: center; gap: 6px;">
                        <i class="fas fa-flag" style="color: #ef4444;"></i> High Priority
                    </span>
                </div>
            </div>
            <div style="display: flex; gap: 10px;">
                <button class="btn-outline" style="padding: 8px 16px; border-radius: 6px; border: 1px solid var(--border-color); background: transparent; color: var(--text-main); cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 13px; transition: 0.2s;" onmouseover="this.style.background='var(--bg-color)'" onmouseout="this.style.background='transparent'">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn-primary" style="padding: 8px 16px; border-radius: 6px; background: #10b981; color: white; border: none; cursor: pointer; display: flex; align-items: center; gap: 8px; font-size: 13px; transition: 0.2s;">
                    <i class="fas fa-check"></i> Complete
                </button>
            </div>
        </div>

        <!-- ORTA KISIM: Açıklama -->
        <div style="padding: 24px; background: var(--bg-color); border-radius: 12px; border: 1px solid var(--border-color);">
            <h4 style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 600;"><i class="fas fa-align-left" style="margin-right: 6px;"></i> Description</h4>
            <p style="color: var(--text-main); line-height: 1.7; font-size: 14px;">
                The main server (SRV-01) requires an urgent optimization to handle the upcoming traffic spike. 
                <br><br>
                Please ensure that the database indexes are rebuilt and the old log files are cleared before the weekend. Do not forget to notify the DevOps team once the process is initialized.
            </p>
        </div>

        <!-- ALT KISIM: Atananlar ve Detaylar (Grid Yapısı) -->
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 24px;">
            
            <!-- Sol Kutu: Assigned To -->
            <div style="padding: 20px; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 12px;">
                <h4 style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px; font-weight: 600;"><i class="fas fa-users" style="margin-right: 6px;"></i> Assigned To</h4>
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    
                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 36px; height: 36px; border-radius: 50%; background: #4f46e5; color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 14px;">
                            PT
                        </div>
                        <div>
                            <div style="font-size: 14px; color: var(--text-main); font-weight: 500;">Polat Turk</div>
                            <div style="font-size: 12px; color: var(--text-muted);">System Administrator</div>
                        </div>
                    </div>

                    <div style="display: flex; align-items: center; gap: 12px;">
                        <div style="width: 36px; height: 36px; border-radius: 50%; background: #f59e0b; color: white; display: flex; align-items: center; justify-content: center; font-weight: 600; font-size: 14px;">
                            AY
                        </div>
                        <div>
                            <div style="font-size: 14px; color: var(--text-main); font-weight: 500;">Ayse Yilmaz</div>
                            <div style="font-size: 12px; color: var(--text-muted);">DevOps Engineer</div>
                        </div>
                    </div>

                </div>
            </div>

            <!-- Sağ Kutu: Task Info -->
            <div style="padding: 20px; background: var(--bg-color); border: 1px solid var(--border-color); border-radius: 12px;">
                <h4 style="font-size: 13px; color: var(--text-muted); margin-bottom: 16px; font-weight: 600;"><i class="fas fa-info-circle" style="margin-right: 6px;"></i> Task Info</h4>
                <div style="display: flex; flex-direction: column; gap: 14px; font-size: 13px;">
                    
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--text-muted);"><i class="far fa-calendar-alt" style="margin-right: 6px;"></i> Created:</span>
                        <span style="color: var(--text-main); font-weight: 500;">09 Jul 2026, 14:30</span>
                    </div>
                    
                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--text-muted);"><i class="far fa-clock" style="margin-right: 6px;"></i> Due Date:</span>
                        <span style="color: #ef4444; font-weight: 600;">12 Jul 2026</span>
                    </div>

                    <div style="width: 100%; height: 1px; background: var(--border-color); margin: 4px 0;"></div>

                    <div style="display: flex; justify-content: space-between; align-items: center;">
                        <span style="color: var(--text-muted);"><i class="far fa-user" style="margin-right: 6px;"></i> Reporter:</span>
                        <span style="color: var(--text-main); font-weight: 500;">Konstantinos</span>
                    </div>

                </div>
            </div>

        </div>
    </div>
`;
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
