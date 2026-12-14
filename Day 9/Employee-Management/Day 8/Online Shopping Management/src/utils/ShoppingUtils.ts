
export namespace ShoppingUtils {
    let orderCounter: number = 1000;

    export function calculateDiscount(
        amount: number,
        discountPercentage: number
    ): number {
        return (amount * discountPercentage) / 100;
    }

    export function calculateTotal(
        price: number,
        quantity: number
    ): number {
        return price * quantity;
    }

    export function generateOrderId(): string {
        orderCounter++;
        return "ORD" + orderCounter;
    }
}
