"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Customer = void 0;
const User_1 = require("./User");
const ShoppingUtils_1 = require("../utils/ShoppingUtils");
class Customer extends User_1.User {
    constructor(userId, name, email, productStorage, orderStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
        this.orderStorage = orderStorage;
    }
    displayRole() {
        console.log("Role: Customer");
        console.log("Customer Email: " + this.email);
    }
    viewProducts() {
        console.log("\nAvailable Products:");
        this.productStorage.getAllItems().forEach(product => product.displayProduct());
    }
    // Method Implementation
    placeOrder(productName, quantity = 1, couponCode = "") {
        const product = this.productStorage.getAllItems().find(p => p.getProductName() === productName);
        if (!product) {
            console.log("Product not found.");
            return;
        }
        if (!Number.isInteger(quantity) || quantity <= 0) {
            console.log("Invalid quantity.");
            return;
        }
        let total = ShoppingUtils_1.ShoppingUtils.calculateTotal(product.getPrice(), quantity);
        let discount = 0;
        if (couponCode === "SAVE10") {
            discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 10);
        }
        else if (couponCode === "SAVE20") {
            discount = ShoppingUtils_1.ShoppingUtils.calculateDiscount(total, 20);
        }
        else if (couponCode !== "") {
            console.log("Invalid coupon code.");
            return;
        }
        total = total - discount;
        const order = {
            orderId: ShoppingUtils_1.ShoppingUtils.generateOrderId(),
            customerId: this.userId,
            productName: productName,
            quantity: quantity,
            couponCode: couponCode,
            total: total
        };
        this.orderStorage.addItem(order);
        console.log("\nOrder Placed Successfully!");
        console.log("Order ID: " + order.orderId);
        console.log("Customer: " + this.name);
        console.log("Product: " + productName);
        console.log("Quantity: " + quantity);
        console.log("Coupon: " + (couponCode || "None"));
        console.log("Discount: Rs." + discount);
        console.log("Final Total: Rs." + total);
    }
}
exports.Customer = Customer;
