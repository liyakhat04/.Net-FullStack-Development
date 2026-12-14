class BankAccount {
    constructor(
        public accountNumber: number,
        public balance: number
    ) {}

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log("Deposited: " + amount);
            console.log("Balance: " + this.balance);
        }
    }

    withdraw(amount: number): void {
        if (amount > 0 && amount <= this.balance) {
            this.balance -= amount;
            console.log("Withdrawn: " + amount);
            console.log("Balance: " + this.balance);
        } else {
            console.log("Invalid amount or insufficient balance.");
        }
    }
}

class SavingsAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public interestRate: number
    ) {
        super(accountNumber, balance);
    }

    calculateInterest(): void {
        let interest = this.balance * this.interestRate / 100;
        console.log("Interest: " + interest);
    }
}

class CurrentAccount extends BankAccount {
    constructor(
        accountNumber: number,
        balance: number,
        public overdraftLimit: number
    ) {
        super(accountNumber, balance);
    }

    checkOverdraft(): void {
        console.log("Overdraft Limit: " + this.overdraftLimit);
        console.log("Available Funds: " +
            (this.balance + this.overdraftLimit));
    }
}

const bank = new BankAccount(1001, 10000);
bank.deposit(2000);
bank.withdraw(1000);

const savings = new SavingsAccount(1002, 20000, 5);
savings.deposit(5000);
savings.withdraw(2000);
savings.calculateInterest();

const current = new CurrentAccount(1003, 30000, 10000);
current.deposit(5000);
current.withdraw(10000);
current.checkOverdraft();

export {};