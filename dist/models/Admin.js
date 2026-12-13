"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Admin = void 0;
const User_1 = require("./User");
class Admin extends User_1.User {
    constructor(userId, name, email, productStorage) {
        super(userId, name, email);
        this.productStorage = productStorage;
    }
    displayRole() {
        console.log("Role: Admin");
        console.log("Admin Email: " + this.email);
    }
    addProduct(product) {
        const exists = this.productStorage.getAllItems().some(p => p.getProductId() === product.getProductId());
        if (exists) {
            console.log("Product ID already exists.");
            return;
        }
        this.productStorage.addItem(product);
        console.log(product.getProductName() + " added successfully.");
    }
    updateProduct(productId, productName, price) {
        const product = this.productStorage.getAllItems().find(p => p.getProductId() === productId);
        if (product) {
            product.setPrice(price);
            product.setProductName(productName);
            console.log("Product updated successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
    deleteProduct(productId) {
        const index = this.productStorage.getAllItems().findIndex(p => p.getProductId() === productId);
        if (index !== -1) {
            this.productStorage.removeItem(index);
            console.log("Product deleted successfully.");
        }
        else {
            console.log("Product not found.");
        }
    }
}
exports.Admin = Admin;
