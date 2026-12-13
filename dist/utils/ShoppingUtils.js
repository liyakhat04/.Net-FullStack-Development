"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShoppingUtils = void 0;
var ShoppingUtils;
(function (ShoppingUtils) {
    let orderCounter = 1000;
    function calculateDiscount(amount, discountPercentage) {
        return (amount * discountPercentage) / 100;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function generateOrderId() {
        orderCounter++;
        return "ORD" + orderCounter;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (exports.ShoppingUtils = ShoppingUtils = {}));
