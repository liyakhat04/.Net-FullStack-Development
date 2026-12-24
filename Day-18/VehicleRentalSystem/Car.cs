using System;

namespace VehicleRentalSystem
{
    public class Car : Vehicle
    {
        public const decimal INSURANCE_CHARGE = 500m;

        public int NumberOfSeats { get; set; }
        public string FuelType { get; set; }
        public bool IsACAvailable { get; set; }

        public override string VehicleType => "Car";

        public Car(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber,
            string vehicleColor,
            int numberOfSeats,
            string fuelType,
            bool isACAvailable)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            RegistrationNumber = registrationNumber;
            VehicleColor = vehicleColor;
            NumberOfSeats = numberOfSeats;
            FuelType = fuelType;
            IsACAvailable = isACAvailable;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + INSURANCE_CHARGE;
        }

        public override decimal GetFixedExtraCharge() => INSURANCE_CHARGE;

        public override string GetExtraChargeLabel() => "Insurance Charge";

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Number of Seats     : {NumberOfSeats}");
            Console.WriteLine($"Fuel Type           : {FuelType}");
            Console.WriteLine($"AC Available        : {(IsACAvailable ? "Yes" : "No")}");
            Console.WriteLine("========================================");
        }
    }
}
