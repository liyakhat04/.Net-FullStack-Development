using System;

namespace VehicleRentalSystem
{
    public class Customer
    {
        // Auto-Implemented Properties
        public string CustomerName { get; set; } = string.Empty;
        public string CustomerEmail { get; set; } = string.Empty;
        public string PhoneNumber { get; set; } = string.Empty;
        public int Age { get; set; }
        public string City { get; set; } = string.Empty;

        // Backing field for Write-Only Property
        private int customerPin;

        // Write-Only Property (no get accessor; never displayed in console)
        public int CustomerPin
        {
            set
            {
                if (value < 1000 || value > 9999)
                {
                    Console.WriteLine("Validation Error: Customer PIN must contain exactly 4 digits (1000-9999).");
                    return;
                }
                customerPin = value;
                Console.WriteLine("Customer PIN securely saved.");
            }
        }

        public bool VerifyPin(int pinToCheck)
        {
            return customerPin == pinToCheck;
        }

        public void DisplayCustomerDetails()
        {
            Console.WriteLine($"Customer: {CustomerName} | Email: {CustomerEmail} | Phone: {PhoneNumber} | Age: {Age} | City: {City}");
        }
    }
}
