"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Admin_1 = require("./models/Admin");
const Customer_1 = require("./models/Customer");
const Product_1 = require("./models/Product");
const Storage_1 = require("./generics/Storage");
const ShoppingUtils_1 = require("./utils/ShoppingUtils");
// Generic Storage
const productStorage = new Storage_1.Storage();
const customerStorage = new Storage_1.Storage();
const orderStorage = new Storage_1.Storage();
console.log("====================================");
console.log(" ONLINE SHOPPING MANAGEMENT SYSTEM");
console.log("====================================");
// Creating Admin
const admin = new Admin_1.Admin(1, "Admin", "admin@shopping.com", productStorage);
// Creating Customer
const customer = new Customer_1.Customer(101, "Liyakhat", "customer@shopping.com", productStorage, orderStorage);
customerStorage.addItem(customer);
// Runtime Polymorphism
console.log("\n--- USER LOGIN AND ROLES ---");
const users = [admin, customer];
users.forEach(user => {
    user.login();
    user.displayRole();
});
// Creating Products
const product1 = new Product_1.Product(1, "Laptop", 50000);
const product2 = new Product_1.Product(2, "Smartphone", 20000);
const product3 = new Product_1.Product(3, "Headphones", 2000);
const product4 = new Product_1.Product(4, "Keyboard", 1500);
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
}
catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
console.log("Current Price: Rs." + product1.getPrice());
// Generic Storage
console.log("\n--- GENERIC STORAGE ---");
console.log("Total Products: " + productStorage.getAllItems().length);
console.log("Total Customers: " + customerStorage.getAllItems().length);
console.log("Total Orders: " + orderStorage.getAllItems().length);
console.log("First Product: " +
    productStorage.getItem(0).getProductName());
console.log("First Customer: " +
    customerStorage.getItem(0).name);
// Display All Orders
console.log("\n--- ALL ORDERS ---");
orderStorage.getAllItems().forEach(order => {
    console.log(order.orderId +
        " | " + order.productName +
        " | Quantity: " + order.quantity +
        " | Total: Rs." + order.total);
});
// Namespace Demonstration
console.log("\n--- SHOPPING UTILITIES ---");
console.log("10% Discount on Rs.1000: Rs." +
    ShoppingUtils_1.ShoppingUtils.calculateDiscount(1000, 10));
console.log("Total for 3 items of Rs.500: Rs." +
    ShoppingUtils_1.ShoppingUtils.calculateTotal(500, 3));
console.log("Generated Order ID: " +
    ShoppingUtils_1.ShoppingUtils.generateOrderId());
console.log("\nApplication executed successfully.");
