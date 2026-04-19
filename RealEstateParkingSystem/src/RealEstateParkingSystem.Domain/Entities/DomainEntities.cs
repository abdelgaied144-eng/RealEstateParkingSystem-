using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Identity;
using RealEstateParkingSystem.Domain.Enums;


using RealEstateParkingSystem.Domain.Common;

namespace RealEstateParkingSystem.Domain.Entities
{
    public class User : IdentityUser<Guid>
    {
        public string Name { get; set; } = string.Empty;
        public string Role { get; set; } = "User";
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        public ICollection<Property> OwnedProperties { get; set; } = new List<Property>();
        public ICollection<PropertyVisitBooking> VisitBookings { get; set; } = new List<PropertyVisitBooking>();
        public ICollection<ParkingReservation> ParkingReservations { get; set; } = new List<ParkingReservation>();
        public ICollection<Review> Reviews { get; set; } = new List<Review>();
        public ICollection<Payment> Payments { get; set; } = new List<Payment>();
    }

    public class Role : IdentityRole<Guid>
    {
    }

    public class Property : BaseEntity
    {
        public Guid OwnerId { get; set; }
        public User Owner { get; set; } = null!;
        public string Title { get; set; } = string.Empty;
        public string Description { get; set; } = string.Empty;
        public PropertyType Type { get; set; }
        public string City { get; set; } = string.Empty;
        public decimal Price { get; set; }
        public int Rooms { get; set; }
        public decimal Area { get; set; }
        public string LocationMapUrl { get; set; } = string.Empty;
        public PropertyStatus Status { get; set; }
        public List<string> Images { get; set; } = new List<string>();
        public List<string> ThreeSixtyImages { get; set; } = new List<string>();
        public List<string> Amenities { get; set; } = new List<string>();

        public ICollection<PropertyVisitBooking> VisitBookings { get; set; } = new List<PropertyVisitBooking>();
        public ICollection<ParkingSpot> ParkingSpots { get; set; } = new List<ParkingSpot>();
        public ICollection<Review> Reviews { get; set; } = new List<Review>();
    }

    public class PropertyVisitBooking : BaseEntity
    {
        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
        public Guid PropertyId { get; set; }
        public Property Property { get; set; } = null!;
        public DateTime VisitDate { get; set; }
        public BookingStatus Status { get; set; }
        public Guid? PaymentId { get; set; }
        public Payment? Payment { get; set; }
    }

    public class ParkingSpot : BaseEntity
    {
        public Guid? PropertyId { get; set; }
        public Property? Property { get; set; }
        public string SpotNumber { get; set; } = string.Empty;
        public ParkingSpotStatus Status { get; set; }
        public decimal HourlyRate { get; set; }
        public decimal DailyRate { get; set; }
        public decimal MonthlyRate { get; set; }

        public ICollection<ParkingReservation> Reservations { get; set; } = new List<ParkingReservation>();
    }

    public class ParkingReservation : BaseEntity
    {
        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
        public Guid SpotId { get; set; }
        public ParkingSpot Spot { get; set; } = null!;
        public DateTime StartTime { get; set; }
        public DateTime EndTime { get; set; }
        public decimal Amount { get; set; }
        public ReservationType ReservationType { get; set; }
        public string QRCodeData { get; set; } = string.Empty;
        public Guid? PaymentId { get; set; }
        public Payment? Payment { get; set; }
    }

    public class Payment : BaseEntity
    {
        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
        public decimal Amount { get; set; }
        public string Currency { get; set; } = "USD";
        public PaymentStatus Status { get; set; }
        public string TransactionId { get; set; } = string.Empty;
        public DateTime PaymentDate { get; set; }
        
        public Guid? ReservationId { get; set; }
        public ParkingReservation? ParkingReservation { get; set; }
        public Guid? VisitId { get; set; }
        public PropertyVisitBooking? PropertyVisitBooking { get; set; }
    }

    public class Review : BaseEntity
    {
        public Guid UserId { get; set; }
        public User User { get; set; } = null!;
        public Guid PropertyId { get; set; }
        public Property Property { get; set; } = null!;
        public int Rating { get; set; }
        public string Comment { get; set; } = string.Empty;
    }
}
