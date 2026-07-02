document.addEventListener("DOMContentLoaded", () => {
    // Örnek Veri Seti
    const tasks = [
        {
            id: 1,
            title: "Zoom Lisans Kurulumu ve Koordinasyon",
            assignee: "Konstantinos",
            device: "MacBook Pro",
            status: "pending",
            statusText: "Bekliyor"
        },
        {
            id: 2,
            title: "Q3 Finansal Raporlama Entegrasyonu",
            assignee: "Ayşe Yılmaz",
            device: "Dell XPS 15",
            status: "completed",
            statusText: "Tamamlandı"
        },
        {
            id: 3,
            title: "MicroSIP Yazılım Güncellemesi",
            assignee: "IT Destek",
            device: "Tüm Windows PC'ler",
            status: "completed",
            statusText: "Tamamlandı"
        },
        {
            id: 4,
            title: "Eski Sunucu Donanım Yenilemesi",
            assignee: "Sistem Admini",
            device: "Sunucu Odası",
            status: "canceled",
            statusText: "İptal Edildi"
        }
    ];

    // İstatistikleri Hesapla
    const pendingCount = tasks.filter(t => t.status === "pending").length;
    const completedCount = tasks.filter(t => t.status === "completed").length;
    const canceledCount = tasks.filter(t => t.status === "canceled").length;
    const totalEmployees = 42; // Örnek çalışan sayısı

    // DOM Elemanlarına Yazdır
    document.getElementById("pending-count").innerText = pendingCount;
    document.getElementById("completed-count").innerText = completedCount;
    document.getElementById("canceled-count").innerText = canceledCount;
    document.getElementById("employee-count").innerText = totalEmployees;

    // Tabloyu Doldur
    const taskList = document.getElementById("task-list");

    tasks.forEach(task => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td><strong>${task.title}</strong></td>
            <td>${task.assignee}</td>
            <td>${task.device}</td>
            <td><span class="status ${task.status}">${task.statusText}</span></td>
        `;

        taskList.appendChild(row);
    });
});