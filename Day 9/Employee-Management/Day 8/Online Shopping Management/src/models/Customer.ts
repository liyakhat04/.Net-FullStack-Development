
import { User } from "./User";
import { Product } from "./Product";
import { Storage } from "../generics/Storage";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface Order {
    orderId: string;
    customerId: number;
    productName: string;
    quantity: number;
    couponCode: string;
    total: number;
}

export class Customer extends User {

    constructor(
        userId: number,
        name: string,
        email: string,
        private productStorage: Storage<Product>,
        private orderStorage: Storage<Order>
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log("Role: Customer");
        console.log("Customer Email: " + this.email);
    }

    public viewProducts(): void {
        console.log("\nAvailable Products:");

        this.productStorage.getAllItems().forEach(
            product => product.displayProduct()
        );
    }

    // Method Overloading Signatures

    public placeOrder(productName: string): void;

    public placeOrder(
        productName: string,
        quantity: number
    ): void;

    public placeOrder(
        productName: string,
        quantity: number,
        couponCode: string
    ): void;

    // Method Implementation

    public placeOrder(
        productName: string,
        quantity: number = 1,
        couponCode: string = ""
    ): void {

        const product = this.productStorage.getAllItems().find(
            p => p.getProductName() === productName
        );

        if (!product) {
            console.log("Product not found.");
            return;
        }

        if (!Number.isInteger(quantity) || quantity <= 0) {
            console.log("Invalid quantity.");
            return;
        }

        let total = ShoppingUtils.calculateTotal(
            product.getPrice(),
            quantity
        );

        let discount = 0;

        if (couponCode === "SAVE10") {
            discount = ShoppingUtils.calculateDiscount(total, 10);
        } else if (couponCode === "SAVE20") {
            discount = ShoppingUtils.calculateDiscount(total, 20);
        } else if (couponCode !== "") {
            console.log("Invalid coupon code.");
            return;
        }

        total = total - discount;

        const order: Order = {
            orderId: ShoppingUtils.generateOrderId(),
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
