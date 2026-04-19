using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using RealEstateParkingSystem.Domain.Entities;
using RealEstateParkingSystem.Infrastructure.Persistence;

namespace RealEstateParkingSystem.WebAPI.Controllers
{
    [Authorize(Roles = "Admin")]
    [ApiController]
    [Route("api/[controller]")]
    public class AdminController : ControllerBase
    {
        private readonly UserManager<User> _userManager;
        private readonly ApplicationDbContext _context;

        public AdminController(UserManager<User> userManager, ApplicationDbContext context)
        {
            _userManager = userManager;
            _context = context;
        }

        // ✅ GET USERS
        [HttpGet("users")]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userManager.Users.ToListAsync();
            return Ok(users);
        }

        // ✅ DELETE USER 🔥
        [HttpDelete("users/{id}")]
        public async Task<IActionResult> DeleteUser(string id)
        {
            // 🔒 منع الأدمن يمسح نفسه
            var currentUserId = _userManager.GetUserId(User);
            if (currentUserId == id)
                return BadRequest(new { message = "You cannot delete yourself" });

            var user = await _userManager.FindByIdAsync(id);

            if (user == null)
                return NotFound(new { message = "User not found" });

            // ❌ منع حذف Admin تاني (اختياري)
            if (await _userManager.IsInRoleAsync(user, "Admin"))
                return BadRequest(new { message = "Cannot delete another admin" });

            var result = await _userManager.DeleteAsync(user);

            if (!result.Succeeded)
                return BadRequest(result.Errors);

            return Ok(new { message = "User deleted successfully" });
        }

        // ✅ DASHBOARD
        [HttpGet("dashboard-stats")]
        public async Task<IActionResult> GetDashboardStats()
        {
            var totalUsers = await _userManager.Users.CountAsync();
            var totalProperties = await _context.Properties.CountAsync();
            var totalParkingSpots = await _context.ParkingSpots.CountAsync();
            var totalReservations = await _context.ParkingReservations.CountAsync();
            var totalRevenue = await _context.Payments
                .Where(p => p.Status == Domain.Enums.PaymentStatus.Succeeded)
                .SumAsync(p => p.Amount);

            return Ok(new
            {
                TotalUsers = totalUsers,
                TotalProperties = totalProperties,
                TotalParkingSpots = totalParkingSpots,
                TotalReservations = totalReservations,
                TotalRevenue = totalRevenue
            });
        }

        // ✅ TRANSACTIONS
        [HttpGet("transactions")]
        public async Task<IActionResult> GetAllTransactions()
        {
            var transactions = await _context.Payments
                .Include(p => p.User)
                .OrderByDescending(p => p.PaymentDate)
                .ToListAsync();

            return Ok(transactions);
        }
    }
}