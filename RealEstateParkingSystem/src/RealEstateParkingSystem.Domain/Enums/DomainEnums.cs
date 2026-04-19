namespace RealEstateParkingSystem.Domain.Enums
{
    public enum PropertyType
    {
        Apartment,
        House,
        Villa,
        Office,
        Land
    }

    public enum PropertyStatus
    {
        ForSale,
        ForRent,
        Sold,
        Rented
    }

    public enum BookingStatus
    {
        Pending,
        Approved,
        Rejected,
        Cancelled,
        Completed
    }

    public enum ParkingSpotStatus
    {
        Available,
        Occupied,
        Maintenance,
        Reserved
    }

    public enum PaymentStatus
    {
        Pending,
        Succeeded,
        Failed,
        Refunded
    }

    public enum ReservationType
    {
        Hourly,
        Daily,
        Monthly
    }
}
