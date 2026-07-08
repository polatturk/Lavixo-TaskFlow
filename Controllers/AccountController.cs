using Lavixo_TaskFlow.Data;
using Lavixo_TaskFlow.Enums;
using Lavixo_TaskFlow.Helpers;
using Lavixo_TaskFlow.Helpers;
using Lavixo_TaskFlow.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Security.Claims;

namespace Lavixo_TaskFlow.Controllers
{
    public class AccountController : Controller
    {
        // Sadece adminlerin bileceği davet kodu
        private const string SECRET_ADMIN_CODE = "";

        private readonly AppDbContext _context;

        public AccountController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult Register()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Register(string name, string surname, string username, string email, string password, UserRole role, string admin_code)
        {
            // --- 1. VERİTABANI KONTROLLERİ ---

            // Kullanıcı adı veya e-posta daha önce alınmış mı?
            bool userExists = _context.Users.Any(u => u.Email == email || u.Username == username);
            if (userExists)
            {
                ModelState.AddModelError("", "Bu e-posta adresi veya kullanıcı adı zaten kullanımda!");
                return View();
            }

            // --- 2. ROL VE GÜVENLİK KONTROLLERİ ---

            if (role == UserRole.Admin)
            {
                if (admin_code != SECRET_ADMIN_CODE)
                {
                    ModelState.AddModelError("admin_code", "Hatalı yönetici davet kodu girdiniz!");
                    return View();
                }
            }
            else
            {
                role = UserRole.Employee;
            }

            // --- 3. YENİ KULLANICIYI OLUŞTUR ---

            var newUser = new User
            {
                Name = name,
                Surname = surname,
                Username = username,
                Email = email,
                Role = role,
                PasswordHash = SecurityHelper.HashPassword(password)
            };

            // --- 4. VERİTABANINA EKLE VE KAYDET ---

            _context.Users.Add(newUser);
            _context.SaveChanges();

            // Başarılıysa giriş sayfasına yönlendir
            return RedirectToAction("Login");
        }

        [HttpGet]
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public async Task<IActionResult> Login(string username, string password)
        {
            var user = _context.Users.FirstOrDefault(u => u.Username == username);

            if (user != null && SecurityHelper.HashPassword(password) == user.PasswordHash)
            {
                // Rolünü string'e çevir (1 -> Admin, 2 -> Employee)
                var roleName = user.Role.ToString();

                var claims = new List<Claim>
        {
            new Claim(ClaimTypes.Name, user.Username),
            new Claim(ClaimTypes.Role, roleName),
            new Claim("FullName", user.Name + " " + user.Surname) // Özel claim
        };

                var claimsIdentity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
                await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, new ClaimsPrincipal(claimsIdentity));

                return RedirectToAction("Index", "Home");
            }

            ModelState.AddModelError("", "Invalid username or password.");
            return View();
        }

        [HttpGet]
        public async Task<IActionResult> Logout()
        {
            // 1. Çerezi sil (Oturumu sonlandır)
            await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);

            // 2. Giriş sayfasına yönlendir
            return RedirectToAction("Login", "Account");
        }

        [HttpGet]
        public async Task<IActionResult> Edit()
        {
           return View();
        }
    }
}