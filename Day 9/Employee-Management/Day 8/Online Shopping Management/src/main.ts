
import { User } from "./models/User";
import { Admin } from "./models/Admin";
import { Customer, Order } from "./models/Customer";
import { Product } from "./models/Product";
import { Storage } from "./generics/Storage";
import { ShoppingUtils } from "./utils/ShoppingUtils";

// Generic Storage

const productStorage = new Storage<Product>();
const customerStorage = new Storage<Customer>();
const orderStorage = new Storage<Order>();

console.log("====================================");
console.log(" ONLINE SHOPPING MANAGEMENT SYSTEM");
console.log("====================================");

// Creating Admin

const admin = new Admin(
    1,
    "Admin",
    "admin@shopping.com",
    productStorage
);

// Creating Customer

const customer = new Customer(
    101,
    "Liyakhat",
    "customer@shopping.com",
    productStorage,
    orderStorage
);

customerStorage.addItem(customer);

// Runtime Polymorphism

console.log("\n--- USER LOGIN AND ROLES ---");

const users: User[] = [admin, customer];

users.forEach(user => {
    user.login();
    user.displayRole();
});

// Creating Products

const product1 = new Product(1, "Laptop", 50000);
const product2 = new Product(2, "Smartphone", 20000);
const product3 = new Product(3, "Headphones", 2000);
const product4 = new Product(4, "Keyboard", 1500);

// Admin Operations

console.log("\n--- ADMIN OPERATIONS ---");

admin.addProduct(product1);
admin.addProduct(product2);
admin.addProduct(product3);
admin.addProduct(product4);

// Update Product

admin.updateProduct(2, "Smartphone", 18000);

// Delete Product

admin.deleteProduct(4);

// Customer Views Products

console.log("\n--- CUSTOMER OPERATIONS ---");

customer.viewProducts();

// Method Overloading

console.log("\n--- METHOD OVERLOADING ---");

// Order with product name

customer.placeOrder("Laptop");

// Order with product name and quantity

customer.placeOrder("Smartphone", 2);

// Order with product name, quantity and coupon

customer.placeOrder("Headphones", 3, "SAVE10");

// Encapsulation

console.log("\n--- ENCAPSULATION ---");

console.log("Product ID: " + product1.getProductId());
console.log("Product Name: " + product1.getProductName());
console.log("Product Price: Rs." + product1.getPrice());

try {
    product1.setPrice(-500);
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}

console.log("Current Price: Rs." + product1.getPrice());

// Generic Storage

console.log("\n--- GENERIC STORAGE ---");

console.log(
    "Total Products: " + productStorage.getAllItems().length
);

console.log(
    "Total Customers: " + customerStorage.getAllItems().length
);

console.log(
    "Total Orders: " + orderStorage.getAllItems().length
);

console.log(
    "First Product: " +
    productStorage.getItem(0).getProductName()
);

console.log(
    "First Customer: " +
    customerStorage.getItem(0).name
);

// Display All Orders

console.log("\n--- ALL ORDERS ---");

orderStorage.getAllItems().forEach(order => {
    console.log(
        order.orderId +
        " | " + order.productName +
        " | Quantity: " + order.quantity +
        " | Total: Rs." + order.total
    );
});

// Namespace Demonstration

console.log("\n--- SHOPPING UTILITIES ---");

console.log(
    "10% Discount on Rs.1000: Rs." +
    ShoppingUtils.calculateDiscount(1000, 10)
);

console.log(
    "Total for 3 items of Rs.500: Rs." +
    ShoppingUtils.calculateTotal(500, 3)
);

console.log(
    "Generated Order ID: " +
    ShoppingUtils.generateOrderId()
);

console.log("\nApplication executed successfully.");
