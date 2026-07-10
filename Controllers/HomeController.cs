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

            ViewBag.Employees = _context.Users.ToList();

            // 1. Urgent Tasks (Priority 3) - CreatedByUser dahil edildi
            ViewBag.UrgentTasks = _context.Tasks
                .Include(t => t.Assignments).ThenInclude(a => a.User)
                .Include(t => t.CreatedByUser) // Kullanıcı ismi için eklendi
                .Where(t => (int)t.Priority == 3)
                .ToList();

            // 2. Assigned to Me - Task'in kendisi ve CreatedByUser dahil edildi
            // 2. Assigned to Me
            if (ViewBag.Role != "Admin" && user != null)
            {
                ViewBag.MyTasks = _context.TaskAssignments
                    .Where(ta => ta.UserId == user.Id)
                    .Include(ta => ta.Task)              // Önce Task'i dahil et
                    .ThenInclude(t => t.CreatedByUser)   // Ardından Task'in içindeki kullanıcıyı dahil et
                    .Select(ta => ta.Task)               // Sonra Task'e dönüş yap
                    .ToList();
            }
            else
            {
                ViewBag.MyTasks = new List<Lavixo_TaskFlow.Models.Task>();
            }

            // 3. All Tasks - CreatedByUser dahil edildi
            ViewBag.AllTasks = _context.Tasks
                .Include(t => t.Assignments).ThenInclude(a => a.User)
                .Include(t => t.CreatedByUser) // Kullanıcı ismi için eklendi
                .OrderByDescending(t => t.CreatedDate)
                .ToList();

            return View();
        }
    }
}