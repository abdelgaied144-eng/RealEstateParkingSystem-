using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using AutoMapper;
using RealEstateParkingSystem.Application.DTOs;
using RealEstateParkingSystem.Domain.Entities;
using RealEstateParkingSystem.Domain.Enums;
using RealEstateParkingSystem.Domain.Repositories;

namespace RealEstateParkingSystem.Application.Services
{
    public interface IPropertyService
    {
        Task<PropertyDto?> GetPropertyByIdAsync(Guid id);
        Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync();
        Task<PropertyDto> CreatePropertyAsync(CreatePropertyDto createPropertyDto, Guid ownerId);
        Task<bool> UpdatePropertyAsync(Guid id, CreatePropertyDto updatePropertyDto);
        Task<bool> DeletePropertyAsync(Guid id);
        Task<IEnumerable<PropertyDto>> SearchPropertiesAsync(string? city, decimal? minPrice, decimal? maxPrice, PropertyType? type, int? minRooms, decimal? minArea);
        Task<bool> ProcessPropertyPurchaseAsync(Guid propertyId, string userId);
    }

    public class PropertyService : IPropertyService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;

        public PropertyService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        public async Task<PropertyDto?> GetPropertyByIdAsync(Guid id)
        {
            var property = await _unitOfWork.Repository<Property>().GetByIdAsync(id);
            return _mapper.Map<PropertyDto>(property);
        }

        public async Task<IEnumerable<PropertyDto>> GetAllPropertiesAsync()
        {
            var properties = await _unitOfWork.Repository<Property>().GetAllAsync();
            return _mapper.Map<IEnumerable<PropertyDto>>(properties);
        }

        public async Task<PropertyDto> CreatePropertyAsync(CreatePropertyDto createPropertyDto, Guid ownerId)
        {
            var property = _mapper.Map<Property>(createPropertyDto);
            property.OwnerId = ownerId;
            property.Rooms = createPropertyDto.Rooms; 

            await _unitOfWork.Repository<Property>().AddAsync(property);
            await _unitOfWork.CompleteAsync();
            
            return _mapper.Map<PropertyDto>(property);
        }

        public async Task<bool> UpdatePropertyAsync(Guid id, CreatePropertyDto updatePropertyDto)
        {
            var property = await _unitOfWork.Repository<Property>().GetByIdAsync(id);
            if (property == null) return false;

            _mapper.Map(updatePropertyDto, property);
            property.UpdatedAt = DateTime.UtcNow;
            _unitOfWork.Repository<Property>().Update(property);
            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<bool> DeletePropertyAsync(Guid id)
        {
            var property = await _unitOfWork.Repository<Property>().GetByIdAsync(id);
            if (property == null) return false;

            _unitOfWork.Repository<Property>().Remove(property);
            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<IEnumerable<PropertyDto>> SearchPropertiesAsync(string? city, decimal? minPrice, decimal? maxPrice, PropertyType? type, int? minRooms, decimal? minArea)
        {
            var properties = await _unitOfWork.Repository<Property>().FindAsync(p =>
                (string.IsNullOrEmpty(city) || p.City.Contains(city)) &&
                (!minPrice.HasValue || p.Price >= minPrice.Value) &&
                (!maxPrice.HasValue || p.Price <= maxPrice.Value) &&
                (!type.HasValue || p.Type == type.Value) &&
                (!minRooms.HasValue || p.Rooms >= minRooms.Value) &&
                (!minArea.HasValue || p.Area >= minArea.Value)
            );
            return _mapper.Map<IEnumerable<PropertyDto>>(properties);
        }

        public async Task<bool> ProcessPropertyPurchaseAsync(Guid propertyId, string userId)
        {
            var property = await _unitOfWork.Repository<Property>().GetByIdAsync(propertyId);
            if (property == null) return false;

            property.OwnerId = Guid.Parse(userId);
            property.UpdatedAt = DateTime.UtcNow;
            _unitOfWork.Repository<Property>().Update(property);
            await _unitOfWork.CompleteAsync();
            return true;
        }
    }

    public interface IParkingService
    {
        Task<ParkingSpotDto?> GetParkingSpotByIdAsync(Guid id);
        Task<IEnumerable<ParkingSpotDto>> GetAllParkingSpotsAsync();
        Task<IEnumerable<ParkingSpotDto>> GetAvailableParkingSpotsAsync();
        Task<ParkingReservationDto> CreateReservationAsync(CreateParkingReservationDto createReservationDto, Guid userId);
        Task<bool> CancelReservationAsync(Guid reservationId);
        Task<IEnumerable<ParkingReservationDto>> GetUserReservationsAsync(Guid userId);
        Task<ParkingSpotDto> CreateParkingSpotAsync(CreateParkingSpotDto createParkingSpotDto);
        Task<bool> DeleteParkingSpotAsync(Guid id); // Fixed DTO
    }

    public class ParkingService : IParkingService
    {
        private readonly IUnitOfWork _unitOfWork;
        private readonly IMapper _mapper;
        public async Task<bool> DeleteParkingSpotAsync(Guid id)
    {
        var spot = await _unitOfWork.Repository<ParkingSpot>().GetByIdAsync(id);
        if (spot == null) return false;

        _unitOfWork.Repository<ParkingSpot>().Remove(spot);
        await _unitOfWork.CompleteAsync();
        return true;
    }

        public ParkingService(IUnitOfWork unitOfWork, IMapper mapper)
        {
            _unitOfWork = unitOfWork;
            _mapper = mapper;
        }

        // Implementation of GetParkingSpotByIdAsync
        public async Task<ParkingSpotDto?> GetParkingSpotByIdAsync(Guid id)
        {
            var spot = await _unitOfWork.Repository<ParkingSpot>().GetByIdAsync(id);
            return _mapper.Map<ParkingSpotDto>(spot);
        }

        // Implementation of CreateParkingSpotAsync
        public async Task<ParkingSpotDto> CreateParkingSpotAsync(CreateParkingSpotDto dto)
        {
            var spot = _mapper.Map<ParkingSpot>(dto);
            spot.Status = ParkingSpotStatus.Available;

            await _unitOfWork.Repository<ParkingSpot>().AddAsync(spot);
            await _unitOfWork.CompleteAsync();
            
            return _mapper.Map<ParkingSpotDto>(spot);
        }

        public async Task<IEnumerable<ParkingSpotDto>> GetAllParkingSpotsAsync()
        {
            var spots = await _unitOfWork.Repository<ParkingSpot>().GetAllAsync();
            return _mapper.Map<IEnumerable<ParkingSpotDto>>(spots);
        }

        public async Task<IEnumerable<ParkingSpotDto>> GetAvailableParkingSpotsAsync()
        {
            var spots = await _unitOfWork.Repository<ParkingSpot>().FindAsync(s => s.Status == ParkingSpotStatus.Available);
            return _mapper.Map<IEnumerable<ParkingSpotDto>>(spots);
        }

        public async Task<ParkingReservationDto> CreateReservationAsync(CreateParkingReservationDto createReservationDto, Guid userId)
        {
            var spot = await _unitOfWork.Repository<ParkingSpot>().GetByIdAsync(createReservationDto.SpotId);
            if (spot == null || spot.Status != ParkingSpotStatus.Available)
                throw new InvalidOperationException("Parking spot is not available.");

            var overlaps = await _unitOfWork.Repository<ParkingReservation>().FindAsync(r => 
                r.SpotId == createReservationDto.SpotId && 
                r.StartTime < createReservationDto.EndTime && 
                r.EndTime > createReservationDto.StartTime);

            if (overlaps.Any())
                throw new InvalidOperationException("Parking spot is already reserved for this time period.");

            var reservation = _mapper.Map<ParkingReservation>(createReservationDto);
            reservation.UserId = userId;
            reservation.QRCodeData = Guid.NewGuid().ToString(); 

            var duration = createReservationDto.EndTime - createReservationDto.StartTime;
            if (createReservationDto.ReservationType == ReservationType.Hourly)
                reservation.Amount = (decimal)duration.TotalHours * spot.HourlyRate;
            else if (createReservationDto.ReservationType == ReservationType.Daily)
                reservation.Amount = (decimal)duration.TotalDays * spot.DailyRate;
            else
                reservation.Amount = spot.MonthlyRate;

            await _unitOfWork.Repository<ParkingReservation>().AddAsync(reservation);
            
            if (reservation.StartTime <= DateTime.UtcNow && reservation.EndTime >= DateTime.UtcNow)
            {
                spot.Status = ParkingSpotStatus.Occupied;
                _unitOfWork.Repository<ParkingSpot>().Update(spot);
            }

            await _unitOfWork.CompleteAsync();
            return _mapper.Map<ParkingReservationDto>(reservation);
        }

        public async Task<bool> CancelReservationAsync(Guid reservationId)
        {
            var reservation = await _unitOfWork.Repository<ParkingReservation>().GetByIdAsync(reservationId);
            if (reservation == null) return false;

            _unitOfWork.Repository<ParkingReservation>().Remove(reservation);
            
            var spot = await _unitOfWork.Repository<ParkingSpot>().GetByIdAsync(reservation.SpotId);
            if (spot != null && spot.Status == ParkingSpotStatus.Occupied)
            {
                spot.Status = ParkingSpotStatus.Available;
                _unitOfWork.Repository<ParkingSpot>().Update(spot);
            }

            await _unitOfWork.CompleteAsync();
            return true;
        }

        public async Task<IEnumerable<ParkingReservationDto>> GetUserReservationsAsync(Guid userId)
        {
            var reservations = await _unitOfWork.Repository<ParkingReservation>().FindAsync(r => r.UserId == userId);
            return _mapper.Map<IEnumerable<ParkingReservationDto>>(reservations);
        }
    }
}