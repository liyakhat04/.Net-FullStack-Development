using System;

namespace VehicleRentalSystem
{
    public class Rental
    {
        public int BookingId { get; }
        public string CustomerName { get; }
        public Vehicle Vehicle { get; }
        public int RentalDays { get; }
        public bool InsuranceRequired { get; }
        public decimal AdditionalCharges { get; }
        public decimal DiscountPercentage { get; }
        public DateTime BookingDate { get; }

        public Rental(
            int bookingId,
            string customerName,
            Vehicle vehicle,
            int rentalDays,
            bool insuranceRequired,
            decimal additionalCharges,
            decimal discountPercentage)
        {
            BookingId = bookingId;
            CustomerName = customerName;
            Vehicle = vehicle;
            RentalDays = rentalDays;
            InsuranceRequired = insuranceRequired;
            AdditionalCharges = additionalCharges;
            DiscountPercentage = discountPercentage;
            BookingDate = DateTime.Now;
        }

        // Computed Properties (expression-bodied)
        public decimal TotalRentalAmount => Vehicle.RentalPricePerDay * RentalDays;
        public decimal FixedExtraCharge => Vehicle.GetFixedExtraCharge();
        public decimal Subtotal => Vehicle.CalculateRental(RentalDays) + AdditionalCharges;
        public decimal DiscountAmount => Subtotal * DiscountPercentage / 100m;
        public decimal TaxableAmount => Subtotal - DiscountAmount;
        public decimal GSTAmount => TaxableAmount * Vehicle.GST_RATE / 100m;
        public decimal FinalRentalAmount => TaxableAmount + GSTAmount;

        public void DisplayInvoice()
        {
            Console.WriteLine("========================================");
            Console.WriteLine("             RENTAL INVOICE");
            Console.WriteLine("========================================");
            Console.WriteLine($"Booking ID           : {BookingId}");
            Console.WriteLine($"Customer Name        : {CustomerName}");
            Console.WriteLine($"Vehicle Name         : {Vehicle.VehicleName} ({Vehicle.VehicleType})");
            Console.WriteLine($"Rental Days          : {RentalDays}");
            Console.WriteLine($"Base Rental Amount   : Rs. {TotalRentalAmount:N2}");
            Console.WriteLine($"{Vehicle.GetExtraChargeLabel(),-20} : Rs. {FixedExtraCharge:N2}");
            if (AdditionalCharges > 0)
            {
                Console.WriteLine($"Additional Charges   : Rs. {AdditionalCharges:N2}");
            }
            Console.WriteLine($"Subtotal             : Rs. {Subtotal:N2}");
            Console.WriteLine($"Discount ({DiscountPercentage:0.##}%)       : Rs. {DiscountAmount:N2}");
            Console.WriteLine($"Taxable Amount       : Rs. {TaxableAmount:N2}");
            Console.WriteLine($"GST ({Vehicle.GST_RATE:0}%)             : Rs. {GSTAmount:N2}");
            Console.WriteLine($"Final Rental Amount  : Rs. {FinalRentalAmount:N2}");
            Console.WriteLine("========================================");
        }
    }
}
