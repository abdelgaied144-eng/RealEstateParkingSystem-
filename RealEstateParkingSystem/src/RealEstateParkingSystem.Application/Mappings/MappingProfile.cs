using AutoMapper;
using RealEstateParkingSystem.Application.DTOs;
using RealEstateParkingSystem.Domain.Entities;

namespace RealEstateParkingSystem.Application.Mappings
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<User, UserDto>();
            
            CreateMap<Property, PropertyDto>();
            CreateMap<CreatePropertyDto, Property>();
            CreateMap<CreateParkingSpotDto, ParkingSpot>();
            CreateMap<ParkingSpot, ParkingSpotDto>();
            
            CreateMap<ParkingReservation, ParkingReservationDto>();
            CreateMap<CreateParkingReservationDto, ParkingReservation>();
            
            CreateMap<PropertyVisitBooking, PropertyVisitBookingDto>();
            CreateMap<CreatePropertyVisitBookingDto, PropertyVisitBooking>();
        }
    }
}
