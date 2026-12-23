using System;

namespace BankingManagement
{
    public class Transaction
    {
        public int TransactionId { get; }
        public string TransactionType { get; }
        public decimal TransactionAmount { get; }
        public DateTime TransactionDate { get; }
        public decimal RemainingBalance { get; }

        public Transaction(
            int transactionId,
            string transactionType,
            decimal transactionAmount,
            DateTime transactionDate,
            decimal remainingBalance)
        {
            TransactionId = transactionId;
            TransactionType = transactionType;
            TransactionAmount = transactionAmount;
            TransactionDate = transactionDate;
            RemainingBalance = remainingBalance;
        }
    }
}
