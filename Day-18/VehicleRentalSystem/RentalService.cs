using System;
using System.Collections.Generic;

namespace VehicleRentalSystem
{
    public class RentalService
    {
        private readonly List<Vehicle> vehicles = new List<Vehicle>();
        private readonly List<Customer> customers = new List<Customer>();
        private readonly List<Rental> bookings = new List<Rental>();
        private int nextBookingId = 1001;
        private int nextVehicleId = 107;

        public RentalService()
        {
            SeedInitialVehicles();
        }

        // Creates at least two objects of each subclass (Car, Bike, Truck) using Upcasting
        private void SeedInitialVehicles()
        {
            vehicles.Add(new Car(101, "Hyundai Creta", 1500m, "AP39AB1234", "White", 5, "Petrol", true));
            vehicles.Add(new Car(102, "Toyota Innova Crysta", 2400m, "AP39CD5678", "Silver", 7, "Diesel", true));

            vehicles.Add(new Bike(103, "Royal Enfield Classic 350", 500m, "AP39EF2345", "Black", 349, true, 35.5));
            vehicles.Add(new Bike(104, "Honda Activa 6G", 350m, "AP39GH6789", "Blue", 110, true, 50.0));

            vehicles.Add(new Truck(105, "Tata Ace Gold", 3000m, "AP39JK3456", "White", 1.5, 4, 1500));
            vehicles.Add(new Truck(106, "Ashok Leyland Dost", 3800m, "AP39LM7890", "Yellow", 2.5, 6, 2500));
        }

        public int GetNextVehicleId() => nextVehicleId++;

        public void AddVehicle(Vehicle vehicle)
        {
            vehicles.Add(vehicle);
        }

        public List<Vehicle> GetAllVehicles() => vehicles;

        public List<Vehicle> GetAvailableVehicles()
        {
            List<Vehicle> available = new List<Vehicle>();
            foreach (Vehicle v in vehicles)
            {
                if (v.IsAvailable)
                {
                    available.Add(v);
                }
            }
            return available;
        }

        // ====================================================================
        // Method Parameters: out, params, Named Arguments, Optional Parameters
        // ====================================================================

        // 1. out Parameter (void return type)
        public static void CalculateRentalBill(
            decimal rentalPricePerDay,
            int rentalDays,
            out decimal baseRentalAmount,
            out decimal gstAmount,
            out decimal finalRentalAmount)
        {
            baseRentalAmount = rentalPricePerDay * rentalDays;
            gstAmount = Vehicle.CalculateGST(baseRentalAmount);
            finalRentalAmount = baseRentalAmount + gstAmount;
        }

        // 2. Named Arguments target method
        public Customer RegisterCustomer(
            string customerName,
            string email,
            string phoneNumber,
            int age,
            string city)
        {
            Customer customer = new Customer
            {
                CustomerName = customerName,
                CustomerEmail = email,
                PhoneNumber = phoneNumber,
                Age = age,
                City = city
            };
            customers.Add(customer);
            return customer;
        }

        // 3. params Parameter
        public static decimal CalculateTotalAdditionalCharges(params decimal[] charges)
        {
            decimal total = 0m;
            foreach (decimal charge in charges)
            {
                if (charge > 0)
                {
                    total += charge;
                }
            }
            return total;
        }

        // 4. Optional Parameters (can also be combined with Named Arguments)
        public Rental? BookVehicle(
            int vehicleId,
            string customerName,
            int rentalDays = 1,
            bool insuranceRequired = false,
            decimal discountPercentage = 0m)
        {
            Vehicle? vehicle = SearchVehicle(vehicleId);
            if (vehicle == null)
            {
                Console.WriteLine($"Error: Vehicle ID #{vehicleId} not found.");
                return null;
            }

            if (!vehicle.IsAvailable)
            {
                Console.WriteLine($"Error: '{vehicle.VehicleName}' is currently not available.");
                return null;
            }

            if (!Vehicle.ValidateRentalDays(rentalDays))
            {
                Console.WriteLine($"Error: Rental days must be between 1 and {Vehicle.MAX_RENTAL_DAYS}.");
                return null;
            }

            if (discountPercentage < 0 || discountPercentage > 50)
            {
                Console.WriteLine("Error: Discount percentage must be between 0% and 50%.");
                return null;
            }

            decimal extraInsurance = insuranceRequired ? 250m : 0m;
            Rental rental = new Rental(
                nextBookingId++,
                customerName,
                vehicle,
                rentalDays,
                insuranceRequired,
                extraInsurance,
                discountPercentage);

            vehicle.RentVehicle();
            bookings.Add(rental);
            Vehicle.totalBookings++;
            Vehicle.totalRevenue += rental.FinalRentalAmount;

            rental.DisplayInvoice();
            Console.WriteLine("Vehicle Booked Successfully!");
            return rental;
        }

        public bool ReturnVehicle(int vehicleId)
        {
            Vehicle? vehicle = SearchVehicle(vehicleId);
            if (vehicle == null)
            {
                Console.WriteLine($"Error: Vehicle ID #{vehicleId} not found.");
                return false;
            }

            if (vehicle.IsAvailable)
            {
                Console.WriteLine($"'{vehicle.VehicleName}' is already marked as Available.");
                return false;
            }

            vehicle.ReturnVehicle();
            Console.WriteLine($"'{vehicle.VehicleName}' (ID #{vehicleId}) returned successfully and is now Available.");
            return true;
        }

        public void DisplayBookingHistory()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("            BOOKING HISTORY");
            Console.WriteLine("========================================");
            if (bookings.Count == 0)
            {
                Console.WriteLine("No bookings recorded yet.");
                Console.WriteLine("========================================");
                return;
            }

            foreach (Rental r in bookings)
            {
                Console.WriteLine(
                    $"Booking #{r.BookingId} | Customer: {r.CustomerName} | " +
                    $"Vehicle: {r.Vehicle.VehicleName} | Days: {r.RentalDays} | " +
                    $"Total: Rs. {r.FinalRentalAmount:N2} | Date: {r.BookingDate:dd-MM-yyyy}");
            }
            Console.WriteLine("========================================");
        }

        // ====================================================================
        // Method Overloading (Compile-Time Polymorphism)
        // ====================================================================

        // 1. Variation in Number of Parameters (Static Overloading)
        public static decimal CalculateBill(decimal price)
        {
            return price;
        }

        public static decimal CalculateBill(decimal price, int days)
        {
            return price * days;
        }

        public static decimal CalculateBill(decimal price, int days, decimal discount)
        {
            decimal gross = price * days;
            return gross - (gross * discount / 100m);
        }

        // 2. Variation in Data Types (Non-Static Overloading)
        public Vehicle? SearchVehicle(int vehicleId)
        {
            foreach (Vehicle v in vehicles)
            {
                if (v.VehicleId == vehicleId)
                {
                    return v;
                }
            }
            return null;
        }

        public List<Vehicle> SearchVehicle(string vehicleName)
        {
            List<Vehicle> matches = new List<Vehicle>();
            foreach (Vehicle v in vehicles)
            {
                if (v.VehicleName.Contains(vehicleName, StringComparison.OrdinalIgnoreCase))
                {
                    matches.Add(v);
                }
            }
            return matches;
        }

        public List<Vehicle> SearchVehicle(decimal maximumRentalPrice)
        {
            List<Vehicle> matches = new List<Vehicle>();
            foreach (Vehicle v in vehicles)
            {
                if (v.RentalPricePerDay <= maximumRentalPrice)
                {
                    matches.Add(v);
                }
            }
            return matches;
        }

        // 3. Variation in Order of Parameters (Non-Static Overloading)
        public void DisplayBooking(int bookingId, string customerName)
        {
            Console.WriteLine($"[Overload: (int, string)] Booking ID: #{bookingId} -> Customer: {customerName}");
        }

        public void DisplayBooking(string customerName, int bookingId)
        {
            Console.WriteLine($"[Overload: (string, int)] Customer: {customerName} -> Booking ID: #{bookingId}");
        }

        // ====================================================================
        // Comprehensive Mandatory Concepts Demonstration
        // ====================================================================

        public void RunConceptsDemo()
        {
            Console.WriteLine("\n================ MANDATORY C# CONCEPTS DEMO ================");

            // 1. Implicit Type Casting
            Console.WriteLine("\n--- 1. Implicit Type Casting ---");
            byte smallSeats = 5;
            int seatsAsInt = smallSeats;
            long seatsAsLong = seatsAsInt;
            double seatsAsDouble = seatsAsInt;
            char grade = 'A';
            int gradeAscii = grade;
            Console.WriteLine($"byte ({smallSeats}) -> int ({seatsAsInt}) -> long ({seatsAsLong}) -> double ({seatsAsDouble:F1})");
            Console.WriteLine($"char ('{grade}') -> int ({gradeAscii})");

            // 2. Explicit Type Casting
            Console.WriteLine("\n--- 2. Explicit Type Casting ---");
            double mileageVal = 35.85;
            int truncatedMileage = (int)mileageVal;
            decimal billVal = 5310.75m;
            int truncatedBill = (int)billVal;
            long bigNumber = 250000L;
            int narrowedInt = (int)bigNumber;
            int code = 66;
            char codeChar = (char)code;
            Console.WriteLine($"double ({mileageVal}) -> int ({truncatedMileage}) [fractional truncation]");
            Console.WriteLine($"decimal ({billVal}) -> int ({truncatedBill}) [fractional truncation]");
            Console.WriteLine($"long ({bigNumber}) -> int ({narrowedInt})");
            Console.WriteLine($"int ({code}) -> char ('{codeChar}')");

            // 3. Upcasting & Runtime Polymorphism + Downcasting with 'is' pattern matching
            Console.WriteLine("\n--- 3. Upcasting, Runtime Polymorphism & Safe Downcasting ---");
            Vehicle[] fleetSample = new Vehicle[] { vehicles[0], vehicles[2], vehicles[4] };
            foreach (Vehicle v in fleetSample)
            {
                decimal twoDayRent = v.CalculateRental(2);
                Console.WriteLine($"Upcast Vehicle ref -> {v.VehicleName} ({v.VehicleType}): 2-day total = Rs. {twoDayRent:N2}");

                if (v is Car car)
                {
                    Console.WriteLine($"  Downcast to Car   -> Seats: {car.NumberOfSeats}, Fuel: {car.FuelType}, AC: {car.IsACAvailable}");
                }
                else if (v is Bike bike)
                {
                    Console.WriteLine($"  Downcast to Bike  -> Engine: {bike.EngineCapacity}cc, Mileage: {bike.Mileage} km/l");
                }
                else if (v is Truck truck)
                {
                    Console.WriteLine($"  Downcast to Truck -> Capacity: {truck.LoadingCapacity} Tons, Wheels: {truck.NumberOfWheels}");
                }
            }

            // 4. Constructor Chaining, Copy Constructor & Private Constructor
            Console.WriteLine("\n--- 4. Constructors (Chaining, Copy, Private) ---");
            Vehicle chainedDemo = new Vehicle(990, "Chained Demo Vehicle");
            Vehicle clonedDemo = new Vehicle(chainedDemo, 991);
            decimal demoPrice = clonedDemo.RentalPricePerDay;
            clonedDemo.DisplayRentalPrice(in demoPrice);
            RentalConfiguration.GetInstance().DisplayConfig();

            // 5. Method Overloading (Static & Non-Static)
            Console.WriteLine("\n--- 5. Method Overloading ---");
            Console.WriteLine($"CalculateBill(1500)           = Rs. {CalculateBill(1500m):N2}");
            Console.WriteLine($"CalculateBill(1500, 3)        = Rs. {CalculateBill(1500m, 3):N2}");
            Console.WriteLine($"CalculateBill(1500, 3, 10%)   = Rs. {CalculateBill(1500m, 3, 10m):N2}");
            DisplayBooking(1001, "Ravi Kumar");
            DisplayBooking("Ravi Kumar", 1001);

            // 6. params Parameter (0, 2, 3, and 5 arguments)
            Console.WriteLine("\n--- 6. params Parameter ---");
            Console.WriteLine($"0 args -> Rs. {CalculateTotalAdditionalCharges():N2}");
            Console.WriteLine($"2 args -> Rs. {CalculateTotalAdditionalCharges(100m, 500m):N2}");
            Console.WriteLine($"3 args -> Rs. {CalculateTotalAdditionalCharges(100m, 500m, 200m):N2}");
            Console.WriteLine($"5 args -> Rs. {CalculateTotalAdditionalCharges(100m, 500m, 200m, 150m, 50m):N2}");

            // 7. Named Arguments in Different Orders
            Console.WriteLine("\n--- 7. Named Arguments ---");
            Customer c1 = RegisterCustomer(
                city: "Vijayawada",
                customerName: "Ravi Kumar",
                age: 26,
                phoneNumber: "9876543210",
                email: "ravi.kumar@gmail.com");
            c1.CustomerPin = 4567; // Write-only property
            c1.DisplayCustomerDetails();

            // 8. out Parameter
            Console.WriteLine("\n--- 8. out Parameter (CalculateRentalBill) ---");
            CalculateRentalBill(1000m, 5, out decimal baseAmt, out decimal gstAmt, out decimal finalAmt);
            Console.WriteLine($"Price/Day: Rs. 1000 | Days: 5 -> Base: Rs. {baseAmt:N2}, GST: Rs. {gstAmt:N2}, Final: Rs. {finalAmt:N2}");

            Console.WriteLine("============================================================\n");
        }
    }
}
