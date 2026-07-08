using Lavixo_TaskFlow.Data; 
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Security.Claims;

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
            var user = _context.Users.FirstOrDefault(u => u.Username == User.Identity.Name);

            if (user != null)
            {
                ViewBag.FullName = user.Name + " " + user.Surname;
                // Enum değerini (1 veya 2) string ifadeye çeviriyoruz
                ViewBag.Role = user.Role.ToString();
            }
            return View();
        }
    }
}