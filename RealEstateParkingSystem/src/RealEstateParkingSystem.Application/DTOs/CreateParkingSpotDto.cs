namespace RealEstateParkingSystem.Application.DTOs
{
    public class CreateParkingSpotDto
    {
        public string SpotNumber { get; set; } = string.Empty;
        public decimal HourlyRate { get; set; }
        public decimal DailyRate { get; set; }
        public decimal MonthlyRate { get; set; }
    }
}