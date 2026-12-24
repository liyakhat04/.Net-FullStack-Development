using System;

namespace VehicleRentalSystem
{
    public class Truck : Vehicle
    {
        public const decimal LOADING_CHARGE = 1000m;

        public double LoadingCapacity { get; set; } // in tons
        public int NumberOfWheels { get; set; }
        public double MaximumLoad { get; set; } // in kg

        public override string VehicleType => "Truck";

        public Truck(
            int vehicleId,
            string vehicleName,
            decimal rentalPricePerDay,
            string registrationNumber,
            string vehicleColor,
            double loadingCapacity,
            int numberOfWheels,
            double maximumLoad)
            : base(vehicleId, vehicleName, rentalPricePerDay)
        {
            RegistrationNumber = registrationNumber;
            VehicleColor = vehicleColor;
            LoadingCapacity = loadingCapacity;
            NumberOfWheels = numberOfWheels;
            MaximumLoad = maximumLoad;
        }

        public override decimal CalculateRental(int days)
        {
            return base.CalculateRental(days) + LOADING_CHARGE;
        }

        public override decimal GetFixedExtraCharge() => LOADING_CHARGE;

        public override string GetExtraChargeLabel() => "Loading Charge";

        public override void DisplayVehicleDetails()
        {
            base.DisplayVehicleDetails();
            Console.WriteLine($"Loading Capacity    : {LoadingCapacity:N1} Tons");
            Console.WriteLine($"Number of Wheels    : {NumberOfWheels}");
            Console.WriteLine($"Maximum Load        : {MaximumLoad:N0} kg");
            Console.WriteLine("========================================");
        }
    }
}
