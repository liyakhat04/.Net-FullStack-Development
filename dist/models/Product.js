"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
class Product {
    constructor(productId, productName, price) {
        this.price = 0;
        this.productId = productId;
        this.productName = productName;
        this.setPrice(price);
    }
    getProductId() {
        return this.productId;
    }
    setProductId(productId) {
        this.productId = productId;
    }
    getProductName() {
        return this.productName;
    }
    setProductName(productName) {
        this.productName = productName;
    }
    getPrice() {
        return this.price;
    }
    setPrice(price) {
        if (!Number.isFinite(price) || price < 0) {
            throw new Error("Product price cannot be negative or invalid.");
        }
        this.price = price;
    }
    displayProduct() {
        console.log("ID: " + this.productId +
            " | Product: " + this.productName +
            " | Price: Rs." + this.price);
    }
}
exports.Product = Product;
