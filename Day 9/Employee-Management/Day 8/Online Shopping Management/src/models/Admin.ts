
import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";
import { Storage } from "../generics/Storage";

export class Admin extends User implements ProductOperations {

    constructor(
        userId: number,
        name: string,
        email: string,
        private productStorage: Storage<Product>
    ) {
        super(userId, name, email);
    }

    public displayRole(): void {
        console.log("Role: Admin");
        console.log("Admin Email: " + this.email);
    }

    public addProduct(product: Product): void {
        const exists = this.productStorage.getAllItems().some(
            p => p.getProductId() === product.getProductId()
        );

        if (exists) {
            console.log("Product ID already exists.");
            return;
        }

        this.productStorage.addItem(product);

        console.log(
            product.getProductName() + " added successfully."
        );
    }

    public updateProduct(
        productId: number,
        productName: string,
        price: number
    ): void {

        const product = this.productStorage.getAllItems().find(
            p => p.getProductId() === productId
        );

        if (product) {
            product.setPrice(price);
            product.setProductName(productName);

            console.log("Product updated successfully.");
        } else {
            console.log("Product not found.");
        }
    }

    public deleteProduct(productId: number): void {

        const index = this.productStorage.getAllItems().findIndex(
            p => p.getProductId() === productId
        );

        if (index !== -1) {
            this.productStorage.removeItem(index);

            console.log("Product deleted successfully.");
        } else {
            console.log("Product not found.");
        }
    }
}
