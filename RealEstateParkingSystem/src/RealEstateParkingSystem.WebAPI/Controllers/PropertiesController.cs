using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using RealEstateParkingSystem.Application.DTOs;
using RealEstateParkingSystem.Application.Services;
using RealEstateParkingSystem.Domain.Enums;
using System.Security.Claims;

namespace RealEstateParkingSystem.WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PropertiesController(IPropertyService propertyService) : ControllerBase
    {
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PropertyDto>>> GetAll()
        {
            var properties = await propertyService.GetAllPropertiesAsync();
            return Ok(properties);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<PropertyDto>> GetById(Guid id)
        {
            var property = await propertyService.GetPropertyByIdAsync(id);
            if (property == null) return NotFound();
            return Ok(property);
        }

        [HttpGet("search")]
        public async Task<ActionResult<IEnumerable<PropertyDto>>> Search(
            [FromQuery] string? city,
            [FromQuery] decimal? minPrice,
            [FromQuery] decimal? maxPrice,
            [FromQuery] PropertyType? type,
            [FromQuery] int? minRooms,
            [FromQuery] decimal? minArea)
        {
            var properties = await propertyService.SearchPropertiesAsync(city, minPrice, maxPrice, type, minRooms, minArea);
            return Ok(properties);
        }

        [Authorize(Roles = "Owner,Admin")]
        [HttpPost]
        public async Task<ActionResult<PropertyDto>> Create(CreatePropertyDto createPropertyDto)
        {
            var userIdStr = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userIdStr)) return Unauthorized();
            
            var userId = Guid.Parse(userIdStr);
            var property = await propertyService.CreatePropertyAsync(createPropertyDto, userId);
            return CreatedAtAction(nameof(GetById), new { id = property.Id }, property);
        }

        [Authorize]
        [HttpPost("{id}/buy")]
        public async Task<IActionResult> BuyProperty(Guid id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (string.IsNullOrEmpty(userId)) return Unauthorized();
            
            var success = await propertyService.ProcessPropertyPurchaseAsync(id, userId);
            
            if (!success) return BadRequest("Property is no longer available.");
            return Ok(new { message = "Property purchased successfully!" });
        }

        [Authorize(Roles = "Owner,Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(Guid id, CreatePropertyDto updatePropertyDto)
        {
            var success = await propertyService.UpdatePropertyAsync(id, updatePropertyDto);
            if (!success) return NotFound();
            return NoContent();
        }

        [Authorize(Roles = "Owner,Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            var success = await propertyService.DeletePropertyAsync(id);
            if (!success) return NotFound();
            return NoContent();
        }
    }
}
