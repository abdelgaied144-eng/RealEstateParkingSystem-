using System.Threading.Tasks;

namespace RealEstateParkingSystem.Application.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string body);
    }

    public interface IQRCodeService
    {
        byte[] GenerateQRCode(string data);
    }

    public interface IPaymentService
    {
        Task<string> CreatePaymentIntentAsync(decimal amount, string currency);
        Task<bool> ConfirmPaymentAsync(string paymentIntentId);
    }
}
