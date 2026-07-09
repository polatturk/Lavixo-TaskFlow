using Lavixo_TaskFlow.Data; 
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore; 

namespace Lavixo_TaskFlow.Controllers
{
    public class HomeController : Controller
    {
        private readonly AppDbContext _context;

        // Veritabanına erişmek için context'i enjekte ediyoruz
        public HomeController(AppDbContext context)
        {
            _context = context;
        }

        public IActionResult Index()
        {
            var userName = User.Identity.Name;
            var user = _context.Users.FirstOrDefault(u => u.Username == userName);

            if (user != null)
            {
                ViewBag.FullName = user.Name + " " + user.Surname;
                ViewBag.Role = user.Role.ToString();
            }

            // 1. Tüm çalışanlar
            ViewBag.Employees = _context.Users.ToList();

            // 2. Urgent Tasks (Priority 3)
            ViewBag.UrgentTasks = _context.Tasks
                .Include(t => t.Assignments)
                .ThenInclude(a => a.User)
                .Where(t => (int)t.Priority == 3)
                .ToList();

            // 3. Assigned to Me
            if (ViewBag.Role != "Admin" && user != null)
            {
                ViewBag.MyTasks = _context.TaskAssignments
                    .Where(ta => ta.UserId == user.Id)
                    .Select(ta => ta.Task)
                    .ToList();
            }
            else
            {
                ViewBag.MyTasks = new List<Lavixo_TaskFlow.Models.Task>();
            }

            // 4. All Tasks (Dinamik Liste)
            var allTasks = _context.Tasks
                .Include(t => t.Assignments)
                .ThenInclude(a => a.User)
                .OrderByDescending(t => t.CreatedDate)
                .ToList();

            // Veritabanı boşsa örnek veri oluştur
                ViewBag.AllTasks = new List<Lavixo_TaskFlow.Models.Task>
                {
                    new Lavixo_TaskFlow.Models.Task { Id = Guid.NewGuid(), Title = "Server Maintenance", Status = Lavixo_TaskFlow.Enums.TaskStatus.Active, CreatedDate = DateTime.Now },
                    new Lavixo_TaskFlow.Models.Task { Id = Guid.NewGuid(), Title = "Slack Bot Integration", Status = Lavixo_TaskFlow.Enums.TaskStatus.Active, CreatedDate = DateTime.Now.AddHours(-2) },
                    new Lavixo_TaskFlow.Models.Task { Id = Guid.NewGuid(), Title = "MacBook Pro Setup", Status = Lavixo_TaskFlow.Enums.TaskStatus.Active, CreatedDate = DateTime.Now.AddDays(-1) },
                    new Lavixo_TaskFlow.Models.Task { Id = Guid.NewGuid(), Title = "API Documentation", Status = Lavixo_TaskFlow.Enums.TaskStatus.Completed, CreatedDate = DateTime.Now.AddDays(-3) },
                    new Lavixo_TaskFlow.Models.Task { Id = Guid.NewGuid(), Title = "Bug Fix: Login Error", Status = Lavixo_TaskFlow.Enums.TaskStatus.Cancelled, CreatedDate = DateTime.Now.AddDays(-5) }
                };

            return View();
        }
    }
}