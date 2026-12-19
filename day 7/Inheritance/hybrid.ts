class Person {
    constructor(
        public name: string,
        public age: number
    ) {}

    displayDetails(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

class Student extends Person {
    constructor(
        name: string,
        age: number,
        public rollNo: number
    ) {
        super(name, age);
    }

    attendClass(): void {
        console.log(this.name + " is attending class.");
        console.log("Roll Number: " + this.rollNo);
    }
}

class Teacher extends Person {
    constructor(
        name: string,
        age: number,
        public subject: string
    ) {
        super(name, age);
    }

    teach(): void {
        console.log(this.name + " is teaching " + this.subject);
    }
}

interface Researcher {
    conductResearch(): void;
}

class ResearchStudent extends Student implements Researcher {
    constructor(
        name: string,
        age: number,
        rollNo: number,
        public researchTopic: string
    ) {
        super(name, age, rollNo);
    }

    conductResearch(): void {
        console.log("Conducting research on " + this.researchTopic);
    }

    submitThesis(): void {
        console.log("Thesis submitted on " + this.researchTopic);
    }
}

const person = new Person("Rahul", 25);
person.displayDetails();

const student = new Student("Arjun", 20, 101);
student.displayDetails();
student.attendClass();

const teacher = new Teacher("Ravi", 40, "Computer Science");
teacher.displayDetails();
teacher.teach();

const researcher = new ResearchStudent(
    "Liyakhat", 22, 102, "Machine Learning"
);

researcher.displayDetails();
researcher.attendClass();
researcher.conductResearch();
researcher.submitThesis();

class User {
    constructor(
        public userId: number,
        public name: string
    ) {}

    login(): void {
        console.log(this.name + " logged in.");
    }

    logout(): void {
        console.log(this.name + " logged out.");
    }
}

class Customer extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    placeOrder(): void {
        console.log(this.name + " placed an order.");
    }

    viewOrders(): void {
        console.log(this.name + " is viewing orders.");
    }
}

class Seller extends User {
    constructor(userId: number, name: string) {
        super(userId, name);
    }

    addProduct(): void {
        console.log(this.name + " added a product.");
    }

    manageProducts(): void {
        console.log(this.name + " is managing products.");
    }
}

class PremiumCustomer extends Customer {
    constructor(
        userId: number,
        name: string,
        public discount: number
    ) {
        super(userId, name);
    }

    applyDiscount(): void {
        console.log("Discount applied: " + this.discount + "%");
    }
}

interface Payable {
    makePayment(): void;
}

class PremiumBuyer extends PremiumCustomer implements Payable {
    constructor(
        userId: number,
        name: string,
        discount: number,
        public membership: string
    ) {
        super(userId, name, discount);
    }

    buyProduct(): void {
        console.log(this.name + " purchased a product.");
        console.log("Membership: " + this.membership);
    }

    makePayment(): void {
        console.log("Payment completed successfully.");
    }
}

const user = new User(1, "Rahul");
user.login();
user.logout();

const customer = new Customer(2, "Arjun");
customer.login();
customer.placeOrder();
customer.viewOrders();
customer.logout();

const seller = new Seller(3, "Ravi");
seller.login();
seller.addProduct();
seller.manageProducts();
seller.logout();

const premium = new PremiumCustomer(4, "Kiran", 10);
premium.login();
premium.placeOrder();
premium.viewOrders();
premium.applyDiscount();
premium.logout();

const buyer = new PremiumBuyer(5, "Liyakhat", 20, "Gold");

buyer.login();
buyer.placeOrder();
buyer.viewOrders();
buyer.applyDiscount();
buyer.buyProduct();
buyer.makePayment();
buyer.logout();

export {};