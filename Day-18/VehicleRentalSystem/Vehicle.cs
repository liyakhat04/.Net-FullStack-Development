using System;

namespace VehicleRentalSystem
{
    public class Vehicle
    {
        // Instance fields (separate copy per Vehicle object)
        private readonly int vehicleId;
        private string vehicleName = string.Empty;
        private decimal rentalPricePerDay;
        protected bool isAvailable;

        // Static fields (shared across all Vehicle objects)
        public static string companyName;
        public static int totalVehicles;
        public static int totalBookings;
        public static decimal totalRevenue;

        // Constant fields
        public const decimal GST_RATE = 18m;
        public const int MAX_RENTAL_DAYS = 30;

        // Readonly field (initialized in constructor)
        public readonly DateTime registrationDate;

        // Static Constructor (executes exactly once when Vehicle class is first accessed)
        static Vehicle()
        {
            companyName = "DriveEase Vehicle Rentals";
            totalVehicles = 0;
            totalBookings = 0;
            totalRevenue = 0m;
            Console.WriteLine($"[Static Constructor] Vehicle class initialized for {companyName}.");
        }

        // 1. Parameterless Constructor (Constructor Chaining via this())
        public Vehicle() : this(100, "Standard Vehicle", 500m)
        {
            Console.WriteLine("  -> Vehicle() parameterless constructor executed.");
        }

        // 2. Two-Parameter Constructor (Constructor Chaining via this())
        public Vehicle(int vehicleId, string vehicleName) : this(vehicleId, vehicleName, 500m)
        {
            Console.WriteLine($"  -> Vehicle(id, name) constructor executed for {vehicleName}.");
        }

        // 3. Parameterized Constructor (Single initialization point using 'this' keyword)
        public Vehicle(int vehicleId, string vehicleName, decimal rentalPricePerDay)
        {
            this.vehicleId = vehicleId;
            this.vehicleName = vehicleName;
            this.VehicleName = vehicleName;
            this.RentalPricePerDay = rentalPricePerDay > 0 ? rentalPricePerDay : 500m;
            this.isAvailable = true;
            this.registrationDate = DateTime.Now;
            this.VehicleColor = "Silver";
            this.RegistrationNumber = $"AP39VR{vehicleId}";

            totalVehicles++; // Incremented only once per created object
            Console.WriteLine($"  -> Vehicle(id, name, price) constructor executed for ID #{this.vehicleId}.");
        }

        // 4. Copy Constructor (copies configuration with a new unique vehicleId)
        public Vehicle(Vehicle existing, int newVehicleId)
            : this(newVehicleId, existing.VehicleName, existing.RentalPricePerDay)
        {
            this.VehicleColor = existing.VehicleColor;
            this.RegistrationNumber = $"AP39CP{newVehicleId}";
            Console.WriteLine($"  -> Copy constructor cloned '{existing.VehicleName}' as ID #{newVehicleId}.");
        }

        // Read-Only Property
        public int VehicleId => this.vehicleId;

        // Read-Write Property with validation
        public decimal RentalPricePerDay
        {
            get => this.rentalPricePerDay;
            set
            {
                if (value <= 0)
                {
                    Console.WriteLine("Validation Error: Rental price per day must be greater than zero.");
                    return;
                }
                this.rentalPricePerDay = value;
            }
        }

        // Auto-Implemented Properties
        public string VehicleName
        {
            get => this.vehicleName;
            set => this.vehicleName = value;
        }

        public string VehicleColor { get; set; }

        // Init-Only Property
        public string RegistrationNumber { get; init; }

        public bool IsAvailable => this.isAvailable;

        public virtual string VehicleType => "Vehicle";

        // ====================================================================
        // Static Methods
        // ====================================================================

        public static void DisplayCompanyDetails()
        {
            Console.WriteLine("========================================");
            Console.WriteLine($"        {companyName.ToUpper()}");
            Console.WriteLine("========================================");
            Console.WriteLine($"GST Rate         : {GST_RATE}%");
            Console.WriteLine($"Max Rental Days  : {MAX_RENTAL_DAYS} days");
            RentalConfiguration.GetInstance().DisplayConfig();
            Console.WriteLine("========================================");
        }

        public static void DisplayStatistics()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("           COMPANY STATISTICS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Company Name     : {companyName}");
            Console.WriteLine($"Total Vehicles   : {totalVehicles}");
            Console.WriteLine($"Total Bookings   : {totalBookings}");
            Console.WriteLine($"Total Revenue    : Rs. {totalRevenue:N2}");
            Console.WriteLine("========================================");
        }

        public static decimal CalculateGST(decimal amount)
        {
            return amount * GST_RATE / 100m;
        }

        public static bool ValidateRentalDays(int days)
        {
            return days >= 1 && days <= MAX_RENTAL_DAYS;
        }

        // ====================================================================
        // Non-Static & Virtual Methods
        // ====================================================================

        // 'in' parameter: read-only reference (cannot be reassigned inside method)
        public void DisplayRentalPrice(in decimal price)
        {
            // price = 9999m; // Compile-time error because 'price' is an 'in' (readonly) parameter
            Console.WriteLine($"[in Parameter] Daily Rental Price for {this.VehicleName}: Rs. {price:N2}");
        }

        public virtual decimal CalculateRental(int days)
        {
            return this.rentalPricePerDay * days;
        }

        public virtual decimal GetFixedExtraCharge()
        {
            return 0m;
        }

        public virtual string GetExtraChargeLabel()
        {
            return "Extra Charge";
        }

        public void RentVehicle()
        {
            this.isAvailable = false;
        }

        public void ReturnVehicle()
        {
            this.isAvailable = true;
        }

        public void UpdateRentalPrice(decimal price)
        {
            this.RentalPricePerDay = price;
        }

        public virtual void DisplayVehicleDetails()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("            VEHICLE DETAILS");
            Console.WriteLine("========================================");
            Console.WriteLine($"Vehicle ID          : {this.VehicleId}");
            Console.WriteLine($"Vehicle Name        : {this.VehicleName}");
            Console.WriteLine($"Vehicle Type        : {this.VehicleType}");
            Console.WriteLine($"Color               : {this.VehicleColor}");
            Console.WriteLine($"Registration Number : {this.RegistrationNumber}");
            Console.WriteLine($"Registered On       : {this.registrationDate:dd-MM-yyyy}");
            Console.WriteLine($"Rental Price/Day    : Rs. {this.RentalPricePerDay:N2}");
            Console.WriteLine($"Availability        : {(this.isAvailable ? "Available" : "Rented")}");
        }
    }
}
