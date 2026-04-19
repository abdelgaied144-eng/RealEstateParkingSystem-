using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.ChangeTracking;
using RealEstateParkingSystem.Domain.Entities; // <--- MAKE SURE THIS IS EXACTLY LIKE THIS

namespace RealEstateParkingSystem.Infrastructure.Persistence
{
    public class ApplicationDbContext : IdentityDbContext<User, Role, Guid>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Property> Properties => Set<Property>();
        public DbSet<PropertyVisitBooking> PropertyVisitBookings => Set<PropertyVisitBooking>();
        public DbSet<ParkingSpot> ParkingSpots => Set<ParkingSpot>();
        public DbSet<ParkingReservation> ParkingReservations => Set<ParkingReservation>();
        public DbSet<Payment> Payments => Set<Payment>();
        public DbSet<Review> Reviews => Set<Review>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // 1. Fix Decimal Precision (Warnings)
            foreach (var property in modelBuilder.Model.GetEntityTypes()
                .SelectMany(t => t.GetProperties())
                .Where(p => p.ClrType == typeof(decimal) || p.ClrType == typeof(decimal?)))
            {
                property.SetPrecision(18);
                property.SetScale(2);
            }

            // 2. Setup List Comparer (Warnings)
            var stringListComparer = new ValueComparer<List<string>>(
                (c1, c2) => c1 != null && c2 != null && c1.SequenceEqual(c2),
                c => c.Aggregate(0, (a, v) => HashCode.Combine(a, v.GetHashCode())),
                c => c.ToList());

            // --- Relationships ---
            modelBuilder.Entity<User>()
                .HasMany(u => u.OwnedProperties)
                .WithOne(p => p.Owner)
                .HasForeignKey(p => p.OwnerId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<Property>()
                .HasMany(p => p.VisitBookings)
                .WithOne(pb => pb.Property)
                .HasForeignKey(pb => pb.PropertyId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Property>()
                .HasMany(p => p.ParkingSpots)
                .WithOne(ps => ps.Property)
                .HasForeignKey(ps => ps.PropertyId)
                .OnDelete(DeleteBehavior.SetNull);

            modelBuilder.Entity<ParkingSpot>()
                .HasMany(ps => ps.Reservations)
                .WithOne(pr => pr.Spot)
                .HasForeignKey(pr => pr.SpotId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<User>()
                .HasMany(u => u.Payments)
                .WithOne(p => p.User)
                .HasForeignKey(p => p.UserId)
                .OnDelete(DeleteBehavior.Restrict);

            modelBuilder.Entity<ParkingReservation>()
                .HasOne(pr => pr.Payment)
                .WithOne(p => p.ParkingReservation)
                .HasForeignKey<Payment>(p => p.ReservationId)
                .IsRequired(false);

            modelBuilder.Entity<PropertyVisitBooking>()
                .HasOne(pb => pb.Payment)
                .WithOne(p => p.PropertyVisitBooking)
                .HasForeignKey<Payment>(p => p.VisitId)
                .IsRequired(false);

            modelBuilder.Entity<Property>()
                .HasMany(p => p.Reviews)
                .WithOne(r => r.Property)
                .HasForeignKey(r => r.PropertyId)
                .OnDelete(DeleteBehavior.Cascade);

            // --- Property List Conversions ---
            modelBuilder.Entity<Property>(entity =>
            {
                entity.Property(p => p.Images)
                    .HasConversion(v => string.Join(",", v), v => v.Split(",", StringSplitOptions.RemoveEmptyEntries).ToList())
                    .Metadata.SetValueComparer(stringListComparer);

                entity.Property(p => p.ThreeSixtyImages)
                    .HasConversion(v => string.Join(",", v), v => v.Split(",", StringSplitOptions.RemoveEmptyEntries).ToList())
                    .Metadata.SetValueComparer(stringListComparer);

                entity.Property(p => p.Amenities)
                    .HasConversion(v => string.Join(",", v), v => v.Split(",", StringSplitOptions.RemoveEmptyEntries).ToList())
                    .Metadata.SetValueComparer(stringListComparer);
            });

            // --- Enum Conversions ---
            modelBuilder.Entity<Property>().Property(p => p.Type).HasConversion<string>();
            modelBuilder.Entity<Property>().Property(p => p.Status).HasConversion<string>();
            modelBuilder.Entity<PropertyVisitBooking>().Property(p => p.Status).HasConversion<string>();
            modelBuilder.Entity<ParkingSpot>().Property(p => p.Status).HasConversion<string>();
            modelBuilder.Entity<ParkingReservation>().Property(p => p.ReservationType).HasConversion<string>();
            modelBuilder.Entity<Payment>().Property(p => p.Status).HasConversion<string>();
        }
    }
}