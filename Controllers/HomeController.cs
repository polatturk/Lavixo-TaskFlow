using Lavixo_TaskFlow.Models;
using Microsoft.AspNetCore.Mvc;
using System.Diagnostics;

namespace Lavixo_TaskFlow.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
    }
}
