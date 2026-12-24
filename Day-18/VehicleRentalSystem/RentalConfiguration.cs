using System;

namespace VehicleRentalSystem
{
    // Demonstrates Private Constructor (prevents direct instantiation from outside)
    public class RentalConfiguration
    {
        private static RentalConfiguration? instance;

        public string CurrencySymbol { get; }
        public string SupportEmail { get; }
        public DateTime LoadedAt { get; }

        private RentalConfiguration()
        {
            CurrencySymbol = "Rs.";
            SupportEmail = "support@driveeaserentals.in";
            LoadedAt = DateTime.Now;
        }

        public static RentalConfiguration GetInstance()
        {
            instance ??= new RentalConfiguration();
            return instance;
        }

        public void DisplayConfig()
        {
            Console.WriteLine($"[Config] Currency: {CurrencySymbol} | Support: {SupportEmail} | Loaded: {LoadedAt:dd-MM-yyyy HH:mm:ss}");
        }
    }
}
