using Microsoft.AspNetCore.Mvc;

namespace VSU.Controllers
{
    public class SettingsController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }
        public IActionResult RoleList()
        {
            return View();
        }
        public IActionResult MenuList()
        {
            return View();
        }
        public IActionResult SubmenuList()
        {
            return View();
        }
        public IActionResult AddDepartment()
        {
            return View();
        }
        public IActionResult RolePermission()
        {
            return View();
        }
    }
}
