using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using RealEstateParkingSystem.Domain.Entities;

namespace RealEstateParkingSystem.Infrastructure.Persistence
{
    public static class DbInitializer
    {
        public static async Task SeedData(ApplicationDbContext context, UserManager<User> userManager, RoleManager<Role> roleManager)
        {
            // 1. Ensure Database is created and migrations are applied
            // Using MigrateAsync is safer than EnsureCreated when using Migrations
            await context.Database.MigrateAsync();

            // 2. Seed Roles
            string[] roleNames = { "Admin", "User", "Manager" };
            foreach (var roleName in roleNames)
            {
                if (!await roleManager.RoleExistsAsync(roleName))
                {
                    await roleManager.CreateAsync(new Role { Name = roleName });
                }
            }

            // 3. Seed Admin User
            var adminEmail = "admin@realestate.com";
            var existingUser = await userManager.FindByEmailAsync(adminEmail);
            
            if (existingUser == null)
            {
                var adminUser = new User
                {
                    UserName = adminEmail,
                    Email = adminEmail,
                    EmailConfirmed = true
                    // FullName removed to prevent CS0117 build error
                };

                // Create user with a default password
                var result = await userManager.CreateAsync(adminUser, "Admin@123");
                
                if (result.Succeeded)
                {
                    // Assign Admin role
                    await userManager.AddToRoleAsync(adminUser, "Admin");
                }
            }
        }
    }
}