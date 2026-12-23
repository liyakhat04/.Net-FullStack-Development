using System;
using System.Collections.Generic;

namespace BankingManagement
{
    public class BankAccount
    {
        // Instance variables (separate copy per BankAccount object)
        public long accountNumber;
        public string accountHolderName = string.Empty;
        public decimal balance;
        public string accountType = "Savings Account";
        public int age;
        public char gender;
        public bool isActive;

        // Private instance fields
        private int accountPin = 1234;
        private readonly List<Transaction> transactions = new List<Transaction>();

        // Static variables (shared across all BankAccount objects)
        public static string bankName = "ABC Bank";
        public static int totalAccounts = 0;
        public static int totalTransactions = 0;

        // Constant and readonly fields
        public const decimal MINIMUM_BALANCE = 500m;
        public const decimal MAXIMUM_WITHDRAWAL = 25000m;
        public readonly DateTime accountCreatedDate;

        public BankAccount()
        {
            accountCreatedDate = DateTime.Now;
            isActive = true;
        }

        // ====================================================================
        // Static Methods
        // ====================================================================

        public static void DisplayBankName()
        {
            Console.WriteLine("====================================");
            Console.WriteLine($"           {bankName.ToUpper()}");
            Console.WriteLine("====================================");
        }

        public static void DisplayBankStatistics()
        {
            Console.WriteLine("====================================");
            Console.WriteLine("          BANK STATISTICS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name          : {bankName}");
            Console.WriteLine($"Total Accounts     : {totalAccounts}");
            Console.WriteLine($"Total Transactions : {totalTransactions}");
            Console.WriteLine($"Minimum Balance    : Rs. {MINIMUM_BALANCE:N2}");
            Console.WriteLine($"Max Withdrawal     : Rs. {MAXIMUM_WITHDRAWAL:N2}");
            Console.WriteLine("====================================");
        }

        public static bool ValidateAccountNumber(long number)
        {
            // Accept positive 6 to 12 digit account numbers
            return number >= 100000 && number <= 999999999999;
        }

        public static void DisplayMenu()
        {
            Console.WriteLine("====================================");
            Console.WriteLine("      BANKING MANAGEMENT SYSTEM");
            Console.WriteLine("====================================");
            Console.WriteLine("1. Create Bank Account");
            Console.WriteLine("2. Deposit Amount");
            Console.WriteLine("3. Withdraw Amount");
            Console.WriteLine("4. Check Balance");
            Console.WriteLine("5. Display Account Details");
            Console.WriteLine("6. Display Transaction History");
            Console.WriteLine("7. Calculate Interest");
            Console.WriteLine("8. Transfer Amount");
            Console.WriteLine("9. Display Bank Statistics");
            Console.WriteLine("10. Exit");
            Console.WriteLine("====================================");
            Console.Write("Enter your choice: ");
        }

        // ====================================================================
        // Method Parameter Demonstrations (Pass by Value, ref, out)
        // ====================================================================

        // 1. Pass by Value: original balance in caller stays unchanged
        public static decimal CalculateAnnualInterest(decimal currentBalance, decimal interestRate)
        {
            decimal interestAmount = (currentBalance * interestRate) / 100m;
            // Modify local copy to prove caller's variable is unaffected
            currentBalance += interestAmount;
            return interestAmount;
        }

        // 2. ref Parameter: directly updates the caller's balance variable
        public static void UpdateBalance(ref decimal currentBalance, decimal transactionAmount)
        {
            currentBalance += transactionAmount;
        }

        // 3. out Parameter: returns multiple calculated loan metrics
        public static void CalculateLoanDetails(
            decimal loanAmount,
            decimal annualInterestRate,
            int durationYears,
            out decimal totalInterest,
            out decimal totalRepayment,
            out decimal monthlyInstallment)
        {
            totalInterest = (loanAmount * annualInterestRate * durationYears) / 100m;
            totalRepayment = loanAmount + totalInterest;
            monthlyInstallment = totalRepayment / (durationYears * 12);
        }

        // ====================================================================
        // Instance Methods
        // ====================================================================

        public void CreateAccount()
        {
            Console.WriteLine("\n--- Create New Bank Account ---");

            // Account Number with validation
            while (true)
            {
                Console.Write("Enter Account Number (6-12 digits): ");
                string? accInput = Console.ReadLine();
                if (long.TryParse(accInput, out long parsedAccNo) && ValidateAccountNumber(parsedAccNo))
                {
                    accountNumber = parsedAccNo;
                    break;
                }
                Console.WriteLine("Invalid account number. Please enter a 6 to 12 digit positive number.");
            }

            // Account Holder Name
            while (true)
            {
                Console.Write("Enter Account Holder Name: ");
                string? nameInput = Console.ReadLine();
                if (!string.IsNullOrWhiteSpace(nameInput) && nameInput.Trim().Length >= 2)
                {
                    accountHolderName = nameInput.Trim();
                    break;
                }
                Console.WriteLine("Name cannot be empty (minimum 2 characters).");
            }

            // Age
            while (true)
            {
                Console.Write("Enter Age (18 - 100): ");
                if (int.TryParse(Console.ReadLine(), out int parsedAge) && parsedAge >= 18 && parsedAge <= 100)
                {
                    age = parsedAge;
                    break;
                }
                Console.WriteLine("Invalid age. Applicant must be between 18 and 100.");
            }

            // Gender (char)
            while (true)
            {
                Console.Write("Enter Gender (M/F/O): ");
                string? genderInput = Console.ReadLine();
                if (!string.IsNullOrWhiteSpace(genderInput))
                {
                    char g = char.ToUpper(genderInput.Trim()[0]);
                    if (g == 'M' || g == 'F' || g == 'O')
                    {
                        gender = g;
                        break;
                    }
                }
                Console.WriteLine("Invalid gender. Please enter M, F, or O.");
            }

            // Account Type using switch statement
            while (true)
            {
                Console.WriteLine("Select Account Type:");
                Console.WriteLine("  1. Savings Account");
                Console.WriteLine("  2. Current Account");
                Console.WriteLine("  3. Salary Account");
                Console.Write("Enter choice (1-3): ");

                if (int.TryParse(Console.ReadLine(), out int typeChoice))
                {
                    bool validType = true;
                    switch (typeChoice)
                    {
                        case 1:
                            accountType = "Savings Account";
                            break;
                        case 2:
                            accountType = "Current Account";
                            break;
                        case 3:
                            accountType = "Salary Account";
                            break;
                        default:
                            validType = false;
                            Console.WriteLine("Invalid selection. Choose 1, 2, or 3.");
                            break;
                    }

                    if (validType)
                    {
                        break;
                    }
                }
                else
                {
                    Console.WriteLine("Please enter a valid number (1-3).");
                }
            }

            // Initial Deposit
            while (true)
            {
                Console.Write($"Enter Initial Deposit (minimum Rs. {MINIMUM_BALANCE}): ");
                if (decimal.TryParse(Console.ReadLine(), out decimal initialDeposit) && initialDeposit >= MINIMUM_BALANCE)
                {
                    balance = initialDeposit;
                    break;
                }
                Console.WriteLine($"Initial deposit must be at least Rs. {MINIMUM_BALANCE}.");
            }

            // 4-Digit Account PIN
            while (true)
            {
                Console.Write("Set a 4-digit Account PIN (e.g., 1234): ");
                if (int.TryParse(Console.ReadLine(), out int parsedPin) && parsedPin >= 1000 && parsedPin <= 9999)
                {
                    accountPin = parsedPin;
                    break;
                }
                Console.WriteLine("PIN must be a 4-digit number between 1000 and 9999.");
            }

            isActive = true;
            totalAccounts++;

            Console.WriteLine("\nBank Account Created Successfully!");
            DisplayAccountDetails();
        }

        // while loop + break for PIN verification (max 3 attempts)
        public bool VerifyPin()
        {
            // if statement checking active status
            if (!isActive)
            {
                Console.WriteLine("Warning: This account is inactive or temporarily locked.");
                return false;
            }

            int attempts = 0;
            const int maxAttempts = 3;

            while (attempts < maxAttempts)
            {
                Console.Write($"Enter 4-digit PIN (Attempt {attempts + 1}/{maxAttempts}): ");
                if (int.TryParse(Console.ReadLine(), out int enteredPin) && enteredPin == accountPin)
                {
                    Console.WriteLine("PIN verified successfully.");
                    break;
                }

                attempts++;
                if (attempts < maxAttempts)
                {
                    Console.WriteLine("Incorrect PIN. Please try again.");
                }
            }

            if (attempts == maxAttempts)
            {
                isActive = false;
                Console.WriteLine("Account Temporarily Locked after 3 failed PIN attempts.");
                return false;
            }

            return true;
        }

        // if + if-else + ref UpdateBalance
        public bool Deposit(decimal amount)
        {
            if (!isActive)
            {
                Console.WriteLine("Warning: Cannot deposit. Account is inactive.");
                return false;
            }

            if (amount > 0)
            {
                decimal previousBalance = balance;
                UpdateBalance(ref balance, amount);
                totalTransactions++;

                transactions.Add(new Transaction(
                    totalTransactions,
                    "Deposit",
                    amount,
                    DateTime.Now,
                    balance));

                Console.WriteLine("====================================");
                Console.WriteLine("        TRANSACTION DETAILS");
                Console.WriteLine("====================================");
                Console.WriteLine($"Transaction Type : Deposit");
                Console.WriteLine($"Deposit Amount   : Rs. {amount:N2}");
                Console.WriteLine($"Previous Balance : Rs. {previousBalance:N2}");
                Console.WriteLine($"Updated Balance  : Rs. {balance:N2}");
                Console.WriteLine("Transaction Completed Successfully!");
                Console.WriteLine("====================================");
                return true;
            }
            else
            {
                Console.WriteLine("Error: Deposit amount must be greater than zero.");
                return false;
            }
        }

        // Nested if-else withdrawal validation
        public bool Withdraw(decimal amount)
        {
            if (isActive)
            {
                if (amount > 0)
                {
                    if (amount <= MAXIMUM_WITHDRAWAL)
                    {
                        if (amount <= balance)
                        {
                            if (balance - amount >= MINIMUM_BALANCE)
                            {
                                decimal previousBalance = balance;
                                UpdateBalance(ref balance, -amount);
                                totalTransactions++;

                                transactions.Add(new Transaction(
                                    totalTransactions,
                                    "Withdrawal",
                                    amount,
                                    DateTime.Now,
                                    balance));

                                Console.WriteLine("====================================");
                                Console.WriteLine("        TRANSACTION DETAILS");
                                Console.WriteLine("====================================");
                                Console.WriteLine($"Transaction Type  : Withdrawal");
                                Console.WriteLine($"Withdrawal Amount : Rs. {amount:N2}");
                                Console.WriteLine($"Previous Balance  : Rs. {previousBalance:N2}");
                                Console.WriteLine($"Updated Balance   : Rs. {balance:N2}");
                                Console.WriteLine("Transaction Completed Successfully!");
                                Console.WriteLine("====================================");
                                return true;
                            }
                            else
                            {
                                Console.WriteLine($"Withdrawal denied: Minimum balance of Rs. {MINIMUM_BALANCE} must be maintained.");
                            }
                        }
                        else
                        {
                            Console.WriteLine("Withdrawal denied: Insufficient balance.");
                        }
                    }
                    else
                    {
                        Console.WriteLine($"Withdrawal denied: Exceeds maximum limit of Rs. {MAXIMUM_WITHDRAWAL}.");
                    }
                }
                else
                {
                    Console.WriteLine("Withdrawal denied: Amount must be greater than zero.");
                }
            }
            else
            {
                Console.WriteLine("Warning: Account is inactive. Withdrawal not permitted.");
            }

            return false;
        }

        public decimal CheckBalance()
        {
            return balance;
        }

        // else-if ladder for customer categorization
        public string GetCustomerCategory()
        {
            if (balance >= 100000m)
            {
                return "Platinum";
            }
            else if (balance >= 50000m)
            {
                return "Gold";
            }
            else if (balance >= 10000m)
            {
                return "Silver";
            }
            else
            {
                return "Regular";
            }
        }

        public void DisplayAccountDetails()
        {
            if (!isActive)
            {
                Console.WriteLine("Warning: This account is currently inactive.");
            }

            Console.WriteLine("====================================");
            Console.WriteLine("        BANK ACCOUNT DETAILS");
            Console.WriteLine("====================================");
            Console.WriteLine($"Bank Name      : {bankName}");
            Console.WriteLine($"Account Number : {accountNumber}");
            Console.WriteLine($"Account Holder : {accountHolderName}");
            Console.WriteLine($"Age / Gender   : {age} / {gender}");
            Console.WriteLine($"Account Type   : {accountType}");
            Console.WriteLine($"Created Date   : {accountCreatedDate:dd-MM-yyyy}");
            Console.WriteLine($"Balance        : Rs. {balance:N2}");
            Console.WriteLine($"Account Status : {(isActive ? "Active" : "Inactive")}");
            Console.WriteLine($"Customer Type  : {GetCustomerCategory()}");
            Console.WriteLine("====================================");
        }

        // foreach loop for transaction history
        public void DisplayTransactions()
        {
            Console.WriteLine("====================================");
            Console.WriteLine($"  TRANSACTION HISTORY - {accountNumber}");
            Console.WriteLine("====================================");

            if (transactions.Count == 0)
            {
                Console.WriteLine("No transactions recorded yet.");
                Console.WriteLine("====================================");
                return;
            }

            foreach (Transaction txn in transactions)
            {
                Console.WriteLine(
                    $"ID: TXN-{txn.TransactionId:D4} | {txn.TransactionType,-10} | " +
                    $"Amount: Rs. {txn.TransactionAmount,10:N2} | " +
                    $"Date: {txn.TransactionDate:dd-MM-yyyy HH:mm:ss} | " +
                    $"Balance: Rs. {txn.RemainingBalance:N2}");
            }
            Console.WriteLine("====================================");
        }

        // switch expression + Pass by Value + for loop (5-year compound projection)
        public void CalculateInterest()
        {
            if (!isActive)
            {
                Console.WriteLine("Warning: Account is inactive.");
                return;
            }

            // switch expression for annual interest rate
            decimal annualRate = accountType switch
            {
                "Savings Account" => 4.0m,
                "Current Account" => 0.0m,
                "Salary Account" => 3.5m,
                _ => 0.0m
            };

            // Pass by Value demonstration
            decimal annualInterest = CalculateAnnualInterest(balance, annualRate);

            Console.WriteLine("====================================");
            Console.WriteLine("        INTEREST CALCULATION");
            Console.WriteLine("====================================");
            Console.WriteLine($"Account Type     : {accountType}");
            Console.WriteLine($"Interest Rate    : {annualRate}%");
            Console.WriteLine($"Interest Amount  : Rs. {annualInterest:N2}");
            Console.WriteLine($"Original Balance : Rs. {balance:N2} (unchanged - Pass by Value)");
            Console.WriteLine("\n5-Year Compound Interest Projection:");

            decimal projectedBalance = balance;
            for (int year = 1; year <= 5; year++)
            {
                decimal yearlyInterest = (projectedBalance * annualRate) / 100m;
                projectedBalance += yearlyInterest;
                Console.WriteLine($"  Year {year}: Interest = Rs. {yearlyInterest:N2} | Projected Balance = Rs. {projectedBalance:N2}");
            }
            Console.WriteLine("====================================");
        }

        // Fund Transfer between two BankAccount objects
        public bool TransferAmount(BankAccount receiver, decimal amount)
        {
            if (receiver == null)
            {
                Console.WriteLine("Transfer failed: Receiver account not found.");
                return false;
            }

            if (receiver.accountNumber == this.accountNumber)
            {
                Console.WriteLine("Transfer failed: Cannot transfer to the same account.");
                return false;
            }

            if (!this.isActive || !receiver.isActive)
            {
                Console.WriteLine("Transfer failed: Both sender and receiver accounts must be active.");
                return false;
            }

            if (amount <= 0)
            {
                Console.WriteLine("Transfer failed: Transfer amount must be greater than zero.");
                return false;
            }

            if (amount > this.balance)
            {
                Console.WriteLine("Transfer failed: Insufficient balance in sender account.");
                return false;
            }

            if (this.balance - amount < MINIMUM_BALANCE)
            {
                Console.WriteLine($"Transfer failed: Sender must maintain a minimum balance of Rs. {MINIMUM_BALANCE}.");
                return false;
            }

            // Deduct from sender and credit receiver
            this.balance -= amount;
            receiver.balance += amount;

            totalTransactions++;
            this.transactions.Add(new Transaction(
                totalTransactions,
                "Transfer",
                amount,
                DateTime.Now,
                this.balance));

            totalTransactions++;
            receiver.transactions.Add(new Transaction(
                totalTransactions,
                "Transfer",
                amount,
                DateTime.Now,
                receiver.balance));

            Console.WriteLine("====================================");
            Console.WriteLine("       FUND TRANSFER RECEIPT");
            Console.WriteLine("====================================");
            Console.WriteLine($"From Account     : {this.accountNumber} ({this.accountHolderName})");
            Console.WriteLine($"To Account       : {receiver.accountNumber} ({receiver.accountHolderName})");
            Console.WriteLine($"Transfer Amount  : Rs. {amount:N2}");
            Console.WriteLine($"Sender Balance   : Rs. {this.balance:N2}");
            Console.WriteLine($"Receiver Balance : Rs. {receiver.balance:N2}");
            Console.WriteLine("Fund Transfer Completed Successfully!");
            Console.WriteLine("====================================");
            return true;
        }
    }
}
