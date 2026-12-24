using System;

namespace VehicleRentalSystem
{
    public class Bike : Vehicle
    {
        public const decimal HELMET_CHARGE = 100m;

        public int EngineCapacity { get; set; } // in cc
        public bool HelmetAvailable { get; set; }
        public double Mileage { get; set; } // km/l

        public override string VehicleType => "Bike";

        public Bike(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber,
            string vehicleColor,
            int engineCapacity,
            bool helmetAvailable,
            double mileage)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            RegistrationNumber = registrationNumber;
            VehicleColor = vehicleColor;
            EngineCapacity = engineCapacity;
            HelmetAvailable = helmetAvailable;
            Mileage = mileage;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + HELMET_CHARGE;
        }

        public override decimal GetFixedExtraCharge() => HELMET_CHARGE;

        public override string GetExtraChargeLabel() => "Helmet Charge";

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Engine Capacity     : {EngineCapacity} cc");
            Console.WriteLine($"Helmet Available    : {(HelmetAvailable ? "Yes" : "No")}");
            Console.WriteLine($"Mileage             : {Mileage:N1} km/l");
            Console.WriteLine("========================================");
        }
    }
}
