using Microsoft.AspNetCore.Mvc;
using VSU.Models;

namespace VSU.Controllers
{
    public class AccountController : Controller
    {
        public IActionResult Login()
        {

            return View();
        }

        [HttpPost]
        public IActionResult Login(Login model)
        {
            // Dummy login (abhi)
            if (model.Email == "admin@gmail.com" && model.Password == "123")
            {
                HttpContext.Session.SetString("User", model.Email);
                return RedirectToAction("Index", "AdminDashboard");
            } else if (model.Email == "center@gmail.com" && model.Password == "123")
                {
                HttpContext.Session.SetString("User", model.Email);
                return RedirectToAction("Index", "CenterDashboard");
            }
            else if (model.Email == "biomatric@gmail.com" && model.Password == "123")
            {
                HttpContext.Session.SetString("User", model.Email);
                return RedirectToAction("Index", "BiomatricDashboard");
            }
            else if (model.Email == "client@gmail.com" && model.Password == "123")
            {
                HttpContext.Session.SetString("User", model.Email);
                return RedirectToAction("Index", "AgencyDashboard");
            }



            ViewBag.Error = "Invalid Login";
            return View();
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login");
        }
    }

}
