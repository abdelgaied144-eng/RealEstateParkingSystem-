using System;
using System.Collections.Generic;
using RealEstateParkingSystem.Domain.Enums;

namespace RealEstateParkingSystem.Application.DTOs
{
    public record UserDto(Guid Id, string Name, string Email, string Role);
    
    public record PropertyDto(
        Guid Id, 
        string Title, 
        string Description, 
        PropertyType Type, 
        string City, 
        decimal Price, 
        int Rooms, 
        decimal Area, 
        PropertyStatus Status, 
        List<string> Images, 
        List<string> Amenities,
        Guid OwnerId
    );

    public record CreatePropertyDto(
        string Title, 
        string Description, 
        PropertyType Type, 
        string City, 
        decimal Price, 
        int Rooms, 
        decimal Area, 
        PropertyStatus Status, 
        List<string> Images, 
        List<string> Amenities
    );

    public record ParkingSpotDto(
        Guid Id, 
        string SpotNumber, 
        ParkingSpotStatus Status, 
        decimal HourlyRate, 
        decimal DailyRate, 
        decimal MonthlyRate,
        Guid? PropertyId
    );

    public record ParkingReservationDto(
        Guid Id, 
        Guid UserId, 
        Guid SpotId, 
        DateTime StartTime, 
        DateTime EndTime, 
        decimal Amount, 
        ReservationType ReservationType, 
        string QRCodeData
    );

    public record CreateParkingReservationDto(
        Guid SpotId, 
        DateTime StartTime, 
        DateTime EndTime, 
        ReservationType ReservationType
    );

    public record PropertyVisitBookingDto(
        Guid Id, 
        Guid UserId, 
        Guid PropertyId, 
        DateTime VisitDate, 
        BookingStatus Status
    );

    public record CreatePropertyVisitBookingDto(
        Guid PropertyId, 
        DateTime VisitDate
    );
}
