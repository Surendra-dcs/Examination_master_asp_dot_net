using Microsoft.AspNetCore.Mvc;

namespace VSU.Controllers
{
    public class UsersController : Controller
    {
        public IActionResult UniversityAdmins()
        {
            return View();
        }
        public IActionResult CollegeAdmins()
        {
            return View();
        }
        public IActionResult ResetPassword()
        {
            return View();
        }
    }
}
