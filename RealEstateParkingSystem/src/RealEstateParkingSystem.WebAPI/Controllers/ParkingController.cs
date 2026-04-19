using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RealEstateParkingSystem.Application.DTOs;
using RealEstateParkingSystem.Application.Services;
using System.Security.Claims;

namespace RealEstateParkingSystem.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ParkingController(IParkingService parkingService) : ControllerBase
    {
        // GET endpoints
        [HttpGet("spots")]
        public async Task<ActionResult<IEnumerable<ParkingSpotDto>>> GetAllSpots()
        {
            var spots = await parkingService.GetAllParkingSpotsAsync();
            return Ok(spots);
        }

        [HttpGet("spots/available")]
        public async Task<ActionResult<IEnumerable<ParkingSpotDto>>> GetAvailableSpots()
        {
            var spots = await parkingService.GetAvailableParkingSpotsAsync();
            return Ok(spots);
        }

        [Authorize]
        [HttpGet("my-reservations")]
        public async Task<ActionResult<IEnumerable<ParkingReservationDto>>> GetMyReservations()
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdStr)) return Unauthorized();
            
            var userId = Guid.Parse(userIdStr);
            var reservations = await parkingService.GetUserReservationsAsync(userId);
            return Ok(reservations);
        }

        // POST endpoints
        //[Authorize(Roles = "Admin")]
        [HttpPost("spots")]
        
        public async Task<IActionResult> CreateParkingSpot([FromBody] CreateParkingSpotDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            try
            {
                var spot = await parkingService.CreateParkingSpotAsync(dto);
                return Ok(spot);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [Authorize]
        [HttpPost("reserve")]
        public async Task<ActionResult<ParkingReservationDto>> CreateReservation(CreateParkingReservationDto createReservationDto)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdStr)) return Unauthorized();
            
            var userId = Guid.Parse(userIdStr);
            try
            {
                var reservation = await parkingService.CreateReservationAsync(createReservationDto, userId);
                return Ok(reservation);
            }
            catch (InvalidOperationException ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        // DELETE endpoints
        [Authorize]
        [HttpDelete("reserve/{id}")]
        public async Task<IActionResult> CancelReservation(Guid id)
        {
            var success = await parkingService.CancelReservationAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
        [Authorize(Roles = "Admin")]
            [HttpDelete("spots/{id}")]
public async Task<IActionResult> DeleteParkingSpot(Guid id)
{
    // You might need to add DeleteParkingSpotAsync to your IParkingService first!
    var success = await parkingService.DeleteParkingSpotAsync(id); 
    if (!success) return NotFound();
    return NoContent();
}
    }
}

