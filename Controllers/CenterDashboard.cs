using Microsoft.AspNetCore.Mvc;

namespace VSU.Controllers
{
    public class CenterDashboard : Controller
    {
        public IActionResult Index()
        {
            if (HttpContext.Session.GetString("User") == null)
            {
                return RedirectToAction("Login", "Account");
            }               

            return View();
            
        }

        public IActionResult Check(int id)
        {
            ViewBag.CopyId = id;
            ViewBag.PdfPath = "/pdfs/sample.pdf"; // wwwroot/pdfs/
            return View();
        }

        [HttpPost]
        public IActionResult FinishPaper()
        {
            // Yahan DB save logic aayega
            return Json("Paper Submitted Successfully");
        }
    }
}
