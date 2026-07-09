using Lavixo_TaskFlow.Data;
using Lavixo_TaskFlow.Enums;
using Lavixo_TaskFlow.Helpers;
using Lavixo_TaskFlow.Models;
using Microsoft.AspNetCore.Authorization; 
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Data;
using System.Linq;
using System.Security.Claims;
using Task = Lavixo_TaskFlow.Models.Task;

namespace Lavixo_TaskFlow.Controllers
{
    public class TaskController : Controller
    {

        private readonly AppDbContext _context;

        public TaskController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AddTask(string title, string description, TaskPriority Priority, List<Guid> selectedEmployees)
        {
            var username = User.Identity.Name;
            var currentUser = _context.Users.FirstOrDefault(u => u.Username == username);

            if (currentUser == null) return BadRequest("Kullanıcı bulunamadı.");

            // 1. Görevi oluştur
            var newTask = new Lavixo_TaskFlow.Models.Task
            {
                Title = title,
                Description = description,
                Priority = Priority,
                Status = Lavixo_TaskFlow.Enums.TaskStatus.Active,
                CreatedByUserId = currentUser.Id,
            };

            // 2. Görevi ekle ve ID'nin oluşmasını bekle
            _context.Tasks.Add(newTask);
            await _context.SaveChangesAsync(); // <-- newTask.Id artık veritabanı tarafından üretildi!

            // 3. Atamaları yap (Döngü içerisinde Add işlemi yapıyoruz)
            if (selectedEmployees != null && selectedEmployees.Any())
            {
                foreach (var empId in selectedEmployees)
                {
                    var taskAssignee = new TaskAssignment
                    {
                        TaskId = newTask.Id, // Az önce oluşan yeni ID'yi burada kullanıyoruz
                        UserId = empId
                    };
                    _context.TaskAssignments.Add(taskAssignee);
                }

                // DİKKAT: Tüm atamaları döngü bittikten sonra tek seferde kaydet
                await _context.SaveChangesAsync();
            }

            return RedirectToAction("Index", "Home");
        }

        public IActionResult GetDetails(Guid id)
        {
            var task = _context.Tasks
                .Include(t => t.Assignments)
                .ThenInclude(a => a.User)
                .FirstOrDefault(t => t.Id == id);

            if (task == null) return Content("Task not found.");

            // Mevcut kullanıcının ID'sini View'a gönder (Düzenleme yetkisi için)
            var userName = User.Identity.Name;
            var currentUser = _context.Users.FirstOrDefault(u => u.Username == userName);
            if (currentUser != null)
            {
                ViewBag.CurrentUserId = currentUser.Id;
            }

            return PartialView("_TaskDetailPartial", task);
        }
    }
}
