using System;
using System.Collections.Generic;

namespace BankingManagement
{
    internal class Program
    {
        private static readonly List<BankAccount> accounts = new List<BankAccount>();

        private static void Main(string[] args)
        {
            Console.Clear();
            BankAccount.DisplayBankName();

            // Demonstrate Console.Read() (reads a single character and shows its integer code)
            Console.Write("Press any single letter key and Enter to start the session: ");
            int charCode = Console.Read();
            Console.ReadLine(); // flush remaining newline
            Console.WriteLine($"Session started (Input character '{(char)charCode}' -> ASCII/Unicode value: {charCode}).");

            Console.WriteLine("\nNote: Create at least 2 accounts to test separate instance data, shared static stats, and fund transfers.");
            PauseAndClear();

            int choice = 0;

            // do-while loop: displays the menu at least once until Exit (10)
            do
            {
                BankAccount.DisplayMenu();

                if (!int.TryParse(Console.ReadLine(), out choice))
                {
                    Console.WriteLine("\nInvalid input. Please enter a number between 1 and 10.");
                    PauseAndClear();
                    continue;
                }

                Console.WriteLine();

                switch (choice)
                {
                    case 1:
                        HandleCreateAccount();
                        break;

                    case 2:
                        HandleDeposit();
                        break;

                    case 3:
                        HandleWithdraw();
                        break;

                    case 4:
                        HandleCheckBalance();
                        break;

                    case 5:
                        HandleDisplayAccountDetails();
                        break;

                    case 6:
                        HandleDisplayTransactions();
                        break;

                    case 7:
                        HandleCalculateInterestAndLoan();
                        break;

                    case 8:
                        HandleFundTransfer();
                        break;

                    case 9:
                        BankAccount.DisplayBankStatistics();
                        break;

                    case 10:
                        Console.WriteLine("Thank you for using ABC Bank Management System. Goodbye!");
                        break;

                    default:
                        Console.WriteLine("Invalid menu option. Please select a valid choice (1 - 10).");
                        break;
                }

                if (choice == 10)
                {
                    break; // break statement to exit banking menu
                }

                PauseAndClear();
            } while (choice != 10);

            Console.WriteLine("\nPress any key to close...");
            Console.ReadKey();
        }

        private static BankAccount? FindAccountPrompt(string promptMessage)
        {
            if (accounts.Count == 0)
            {
                Console.WriteLine("No bank accounts exist yet. Please create an account first (Option 1).");
                return null;
            }

            Console.WriteLine("Available Accounts:");
            foreach (BankAccount acc in accounts)
            {
                Console.WriteLine($"  - {acc.accountNumber} ({acc.accountHolderName}, {acc.accountType})");
            }

            Console.Write(promptMessage);
            if (!long.TryParse(Console.ReadLine(), out long accNo) || !BankAccount.ValidateAccountNumber(accNo))
            {
                Console.WriteLine("Invalid account number format.");
                return null;
            }

            foreach (BankAccount acc in accounts)
            {
                if (acc.accountNumber == accNo)
                {
                    return acc;
                }
            }

            Console.WriteLine($"Account {accNo} not found.");
            return null;
        }

        private static void HandleCreateAccount()
        {
            BankAccount newAccount = new BankAccount();
            newAccount.CreateAccount();

            // Prevent duplicate account numbers
            foreach (BankAccount existing in accounts)
            {
                if (existing.accountNumber == newAccount.accountNumber)
                {
                    BankAccount.totalAccounts--;
                    Console.WriteLine("Error: An account with this account number already exists.");
                    return;
                }
            }

            accounts.Add(newAccount);
        }

        private static void HandleDeposit()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number for Deposit: ");
            if (account == null) return;

            Console.WriteLine("1. Single Deposit");
            Console.WriteLine("2. Multiple Deposits (skips invalid amounts using continue)");
            Console.Write("Choose deposit mode (1 or 2): ");
            string? mode = Console.ReadLine();

            if (mode == "2")
            {
                Console.Write("How many deposit entries do you want to process? ");
                if (!int.TryParse(Console.ReadLine(), out int count) || count <= 0)
                {
                    Console.WriteLine("Invalid count.");
                    return;
                }

                decimal[] depositEntries = new decimal[count];
                for (int i = 0; i < count; i++)
                {
                    Console.Write($"Enter deposit amount #{i + 1}: ");
                    if (!decimal.TryParse(Console.ReadLine(), out decimal amt))
                    {
                        depositEntries[i] = -1m; // mark invalid to skip
                    }
                    else
                    {
                        depositEntries[i] = amt;
                    }
                }

                // continue statement: skip invalid amounts and process remaining valid deposits
                foreach (decimal entry in depositEntries)
                {
                    if (entry <= 0)
                    {
                        Console.WriteLine($"Skipping invalid deposit amount: {entry}");
                        continue;
                    }
                    account.Deposit(entry);
                }
            }
            else
            {
                Console.Write("Enter Deposit Amount: Rs. ");
                if (decimal.TryParse(Console.ReadLine(), out decimal amount))
                {
                    account.Deposit(amount);
                }
                else
                {
                    Console.WriteLine("Invalid numeric amount.");
                }
            }
        }

        private static void HandleWithdraw()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number for Withdrawal: ");
            if (account == null) return;

            if (!account.VerifyPin()) return;

            Console.Write("Enter Withdrawal Amount: Rs. ");
            if (decimal.TryParse(Console.ReadLine(), out decimal amount))
            {
                account.Withdraw(amount);
            }
            else
            {
                Console.WriteLine("Invalid numeric amount.");
            }
        }

        private static void HandleCheckBalance()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number to Check Balance: ");
            if (account == null) return;

            decimal currentBalance = account.CheckBalance();
            Console.WriteLine($"Account Holder  : {account.accountHolderName}");
            Console.WriteLine($"Current Balance : Rs. {currentBalance:N2}");
            Console.WriteLine($"Customer Tier   : {account.GetCustomerCategory()}");
        }

        private static void HandleDisplayAccountDetails()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number to View Details: ");
            if (account == null) return;

            account.DisplayAccountDetails();
        }

        private static void HandleDisplayTransactions()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number for Transaction History: ");
            if (account == null) return;

            account.DisplayTransactions();
        }

        private static void HandleCalculateInterestAndLoan()
        {
            BankAccount? account = FindAccountPrompt("Enter Account Number for Interest Calculation: ");
            if (account != null)
            {
                account.CalculateInterest();
            }

            Console.Write("\nWould you also like to run the Loan Calculator (out parameters demo)? (Y/N): ");
            string? runLoan = Console.ReadLine();
            if (!string.IsNullOrWhiteSpace(runLoan) && char.ToUpper(runLoan.Trim()[0]) == 'Y')
            {
                Console.Write("Enter Loan Amount (Rs.): ");
                bool validAmt = decimal.TryParse(Console.ReadLine(), out decimal loanAmount) && loanAmount > 0;
                Console.Write("Enter Annual Interest Rate (%): ");
                bool validRate = decimal.TryParse(Console.ReadLine(), out decimal rate) && rate > 0;
                Console.Write("Enter Loan Duration (Years): ");
                bool validYears = int.TryParse(Console.ReadLine(), out int years) && years > 0;

                if (!validAmt || !validRate || !validYears)
                {
                    Console.WriteLine("Invalid loan inputs. All values must be positive numbers.");
                    return;
                }

                // out parameter demonstration
                BankAccount.CalculateLoanDetails(
                    loanAmount,
                    rate,
                    years,
                    out decimal totalInterest,
                    out decimal totalRepayment,
                    out decimal monthlyInstallment);

                Console.WriteLine("====================================");
                Console.WriteLine("       LOAN DETAILS (OUT DEMO)");
                Console.WriteLine("====================================");
                Console.WriteLine($"Loan Amount         : Rs. {loanAmount:N2}");
                Console.WriteLine($"Interest Rate       : {rate}%");
                Console.WriteLine($"Duration            : {years} Years");
                Console.WriteLine($"Total Interest      : Rs. {totalInterest:N2}");
                Console.WriteLine($"Total Repayment     : Rs. {totalRepayment:N2}");
                Console.WriteLine($"Monthly Installment : Rs. {monthlyInstallment:N2}");
                Console.WriteLine("====================================");
            }
        }

        private static void HandleFundTransfer()
        {
            if (accounts.Count < 2)
            {
                Console.WriteLine("At least two bank accounts are required to perform a fund transfer.");
                return;
            }

            BankAccount? sender = FindAccountPrompt("Enter Sender Account Number: ");
            if (sender == null) return;

            if (!sender.VerifyPin()) return;

            BankAccount? receiver = FindAccountPrompt("Enter Receiver Account Number: ");
            if (receiver == null) return;

            Console.Write("Enter Transfer Amount: Rs. ");
            if (decimal.TryParse(Console.ReadLine(), out decimal amount))
            {
                sender.TransferAmount(receiver, amount);
            }
            else
            {
                Console.WriteLine("Invalid numeric transfer amount.");
            }
        }

        private static void PauseAndClear()
        {
            Console.WriteLine("\nPress any key to continue...");
            Console.ReadKey();
            Console.Clear();
        }
    }
}
