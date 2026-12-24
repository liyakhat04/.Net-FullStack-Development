using System;
using System.Collections.Generic;

namespace VehicleRentalSystem
{
    internal class Program
    {
        private static void Main(string[] args)
        {
            Console.Clear();
            Vehicle.DisplayCompanyDetails();

            RentalService rentalService = new RentalService();

            Console.Write("\nRun the Mandatory OOP, Type Casting, Constructors & Overloading Demo first? (Y/N): ");
            string? runDemo = Console.ReadLine();
            if (!string.IsNullOrWhiteSpace(runDemo) && char.ToUpper(runDemo.Trim()[0]) == 'Y')
            {
                rentalService.RunConceptsDemo();
                Pause();
            }

            int choice = 0;

            do
            {
                DisplayMenu();
                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("Invalid input. Please enter a number between 1 and 11.");
                    Pause();
                    continue;
                }

                Console.WriteLine();

                switch (choice)
                {
                    case 1:
                        HandleAddVehicle(rentalService);
                        break;
                    case 2:
                        HandleDisplayVehicles(rentalService.GetAllVehicles(), "ALL VEHICLES");
                        break;
                    case 3:
                        HandleDisplayVehicles(rentalService.GetAvailableVehicles(), "AVAILABLE VEHICLES");
                        break;
                    case 4:
                        HandleRegisterCustomer(rentalService);
                        break;
                    case 5:
                        HandleSearchVehicle(rentalService);
                        break;
                    case 6:
                        HandleBookVehicle(rentalService);
                        break;
                    case 7:
                        HandleReturnVehicle(rentalService);
                        break;
                    case 8:
                        HandleCalculateRentalBill();
                        break;
                    case 9:
                        rentalService.DisplayBookingHistory();
                        break;
                    case 10:
                        Vehicle.DisplayCompanyDetails();
                        Vehicle.DisplayStatistics();
                        break;
                    case 11:
                        Console.WriteLine("Thank you for using DriveEase Vehicle Rental Management System. Goodbye!");
                        break;
                    default:
                        Console.WriteLine("Invalid choice. Please select an option from 1 to 11.");
                        break;
                }

                if (choice == 11)
                {
                    break;
                }

                Pause();
            } while (choice != 11);
        }

        private static void DisplayMenu()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("        VEHICLE RENTAL MANAGEMENT");
            Console.WriteLine("========================================");
            Console.WriteLine("1. Add Vehicle");
            Console.WriteLine("2. Display All Vehicles");
            Console.WriteLine("3. Display Available Vehicles");
            Console.WriteLine("4. Register Customer");
            Console.WriteLine("5. Search Vehicle");
            Console.WriteLine("6. Book Vehicle");
            Console.WriteLine("7. Return Vehicle");
            Console.WriteLine("8. Calculate Rental Bill");
            Console.WriteLine("9. Display Booking History");
            Console.WriteLine("10. Display Company Statistics");
            Console.WriteLine("11. Exit");
            Console.WriteLine("========================================");
            Console.Write("Enter your choice: ");
        }

        private static void HandleAddVehicle(RentalService service)
        {
            Console.WriteLine("Select Vehicle Type: 1. Car | 2. Bike | 3. Truck");
            Console.Write("Choice: ");
            if (!int.TryParse(Console.ReadLine(), out int type) || type < 1 || type > 3)
            {
                Console.WriteLine("Invalid vehicle type.");
                return;
            }

            Console.Write("Vehicle Name: ");
            string name = (Console.ReadLine() ?? "").Trim();
            Console.Write("Registration Number (e.g., AP39XY1234): ");
            string regNo = (Console.ReadLine() ?? "").Trim();
            Console.Write("Color: ");
            string color = (Console.ReadLine() ?? "White").Trim();
            Console.Write("Rental Price Per Day (Rs.): ");
            if (!decimal.TryParse(Console.ReadLine(), out decimal price) || price <= 0)
            {
                Console.WriteLine("Invalid rental price.");
                return;
            }

            int id = service.GetNextVehicleId();

            if (type == 1)
            {
                Console.Write("Number of Seats: ");
                int.TryParse(Console.ReadLine(), out int seats);
                Console.Write("Fuel Type (Petrol/Diesel/EV): ");
                string fuel = (Console.ReadLine() ?? "Petrol").Trim();
                Console.Write("AC Available (Y/N): ");
                bool ac = (Console.ReadLine() ?? "Y").Trim().Equals("Y", StringComparison.OrdinalIgnoreCase);

                Car car = new Car(id, name, price, regNo, color, seats > 0 ? seats : 5, fuel, ac);
                service.AddVehicle(car);
                car.DisplayVehicleDetails();
            }
            else if (type == 2)
            {
                Console.Write("Engine Capacity (cc): ");
                int.TryParse(Console.ReadLine(), out int cc);
                Console.Write("Helmet Available (Y/N): ");
                bool helmet = (Console.ReadLine() ?? "Y").Trim().Equals("Y", StringComparison.OrdinalIgnoreCase);
                Console.Write("Mileage (km/l): ");
                double.TryParse(Console.ReadLine(), out double mileage);

                Bike bike = new Bike(id, name, price, regNo, color, cc > 0 ? cc : 150, helmet, mileage > 0 ? mileage : 45);
                service.AddVehicle(bike);
                bike.DisplayVehicleDetails();
            }
            else
            {
                Console.Write("Loading Capacity (Tons): ");
                double.TryParse(Console.ReadLine(), out double cap);
                Console.Write("Number of Wheels: ");
                int.TryParse(Console.ReadLine(), out int wheels);
                Console.Write("Maximum Load (kg): ");
                double.TryParse(Console.ReadLine(), out double maxLoad);

                Truck truck = new Truck(id, name, price, regNo, color, cap > 0 ? cap : 2.0, wheels > 0 ? wheels : 6, maxLoad > 0 ? maxLoad : 2000);
                service.AddVehicle(truck);
                truck.DisplayVehicleDetails();
            }

            Console.WriteLine("Vehicle added successfully!");
        }

        private static void HandleDisplayVehicles(List<Vehicle> list, string heading)
        {
            Console.WriteLine($"--- {heading} ({list.Count}) ---");
            if (list.Count == 0)
            {
                Console.WriteLine("No vehicles found.");
                return;
            }

            foreach (Vehicle v in list)
            {
                v.DisplayVehicleDetails();
            }
        }

        private static void HandleRegisterCustomer(RentalService service)
        {
            Console.Write("Customer Name: ");
            string name = (Console.ReadLine() ?? "").Trim();
            Console.Write("Email: ");
            string email = (Console.ReadLine() ?? "").Trim();
            Console.Write("Phone Number: ");
            string phone = (Console.ReadLine() ?? "").Trim();
            Console.Write("Age: ");
            int.TryParse(Console.ReadLine(), out int age);
            Console.Write("City: ");
            string city = (Console.ReadLine() ?? "").Trim();

            // Calling RegisterCustomer with Named Arguments
            Customer customer = service.RegisterCustomer(
                email: email,
                customerName: name,
                city: city,
                phoneNumber: phone,
                age: age);

            Console.Write("Set 4-digit Customer PIN: ");
            if (int.TryParse(Console.ReadLine(), out int pin))
            {
                customer.CustomerPin = pin; // Write-only property
            }

            customer.DisplayCustomerDetails();
        }

        private static void HandleSearchVehicle(RentalService service)
        {
            Console.WriteLine("Search By: 1. Vehicle ID | 2. Vehicle Name | 3. Max Price/Day");
            Console.Write("Choice: ");
            if (!int.TryParse(Console.ReadLine(), out int searchChoice))
            {
                Console.WriteLine("Invalid search choice.");
                return;
            }

            if (searchChoice == 1)
            {
                Console.Write("Enter Vehicle ID: ");
                if (int.TryParse(Console.ReadLine(), out int id))
                {
                    Vehicle? found = service.SearchVehicle(id);
                    if (found != null) found.DisplayVehicleDetails();
                    else Console.WriteLine("No vehicle found with that ID.");
                }
            }
            else if (searchChoice == 2)
            {
                Console.Write("Enter Vehicle Name keyword: ");
                string keyword = Console.ReadLine() ?? "";
                HandleDisplayVehicles(service.SearchVehicle(keyword), "SEARCH RESULTS");
            }
            else if (searchChoice == 3)
            {
                Console.Write("Enter Maximum Rental Price/Day (Rs.): ");
                if (decimal.TryParse(Console.ReadLine(), out decimal maxPrice))
                {
                    HandleDisplayVehicles(service.SearchVehicle(maxPrice), "SEARCH RESULTS");
                }
            }
            else
            {
                Console.WriteLine("Invalid option.");
            }
        }

        private static void HandleBookVehicle(RentalService service)
        {
            HandleDisplayVehicles(service.GetAvailableVehicles(), "AVAILABLE VEHICLES");
            Console.Write("Enter Vehicle ID to Book: ");
            if (!int.TryParse(Console.ReadLine(), out int vehicleId))
            {
                Console.WriteLine("Invalid Vehicle ID.");
                return;
            }

            Console.Write("Enter Customer Name: ");
            string customerName = (Console.ReadLine() ?? "Guest").Trim();

            Console.Write("Enter Rental Days (press Enter for default = 1): ");
            string? daysInput = Console.ReadLine();

            if (string.IsNullOrWhiteSpace(daysInput))
            {
                // Uses optional parameters with defaults
                service.BookVehicle(vehicleId, customerName);
                return;
            }

            if (!int.TryParse(daysInput, out int days))
            {
                Console.WriteLine("Invalid rental days.");
                return;
            }

            Console.Write("Add Extra Insurance Rs. 250? (Y/N): ");
            bool insurance = (Console.ReadLine() ?? "N").Trim().Equals("Y", StringComparison.OrdinalIgnoreCase);

            Console.Write("Discount Percentage (0 - 50, press Enter for 0): ");
            decimal.TryParse(Console.ReadLine(), out decimal discount);

            // Combines optional parameters with named arguments
            service.BookVehicle(
                vehicleId: vehicleId,
                customerName: customerName,
                rentalDays: days,
                discountPercentage: discount,
                insuranceRequired: insurance);
        }

        private static void HandleReturnVehicle(RentalService service)
        {
            Console.Write("Enter Vehicle ID to Return: ");
            if (int.TryParse(Console.ReadLine(), out int id))
            {
                service.ReturnVehicle(id);
            }
            else
            {
                Console.WriteLine("Invalid Vehicle ID.");
            }
        }

        private static void HandleCalculateRentalBill()
        {
            Console.Write("Enter Rental Price Per Day (Rs.): ");
            bool validPrice = decimal.TryParse(Console.ReadLine(), out decimal price) && price > 0;
            Console.Write("Enter Number of Rental Days: ");
            bool validDays = int.TryParse(Console.ReadLine(), out int days) && Vehicle.ValidateRentalDays(days);

            if (!validPrice || !validDays)
            {
                Console.WriteLine($"Invalid inputs. Price must be > 0 and days between 1 and {Vehicle.MAX_RENTAL_DAYS}.");
                return;
            }

            // Uses out parameters
            RentalService.CalculateRentalBill(
                price,
                days,
                out decimal baseAmt,
                out decimal gstAmt,
                out decimal finalAmt);

            Console.WriteLine("========================================");
            Console.WriteLine("       RENTAL BILL ESTIMATE (OUT)");
            Console.WriteLine("========================================");
            Console.WriteLine($"Rental Price Per Day : Rs. {price:N2}");
            Console.WriteLine($"Rental Days          : {days}");
            Console.WriteLine($"Base Rental Amount   : Rs. {baseAmt:N2}");
            Console.WriteLine($"GST ({Vehicle.GST_RATE:0}%)             : Rs. {gstAmt:N2}");
            Console.WriteLine($"Final Rental Amount  : Rs. {finalAmt:N2}");
            Console.WriteLine("========================================");
        }

        private static void Pause()
        {
            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
            Console.Clear();
        }
    }
}
