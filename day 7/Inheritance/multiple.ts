interface Camera {
    takePhoto(): void;
    recordVideo(): void;
}

interface MusicPlayer {
    playMusic(): void;
    stopMusic(): void;
}

class SmartPhone implements Camera, MusicPlayer {
    constructor(public brand: string) {}

    makeCall(): void {
        console.log(this.brand + " is making a call.");
    }

    takePhoto(): void {
        console.log("Taking a photo.");
    }

    recordVideo(): void {
        console.log("Recording a video.");
    }

    playMusic(): void {
        console.log("Playing music.");
    }

    stopMusic(): void {
        console.log("Music stopped.");
    }
}

const phone = new SmartPhone("Realme");

phone.makeCall();
phone.takePhoto();
phone.recordVideo();
phone.playMusic();
phone.stopMusic();

interface Printable {
    printReceipt(): void;
}

interface Refundable {
    processRefund(): void;
}

class Payment implements Printable, Refundable {
    constructor(
        public amount: number,
        public transactionId: string
    ) {}

    makePayment(): void {
        console.log("Payment successful: " + this.amount);
    }

    printReceipt(): void {
        console.log("Transaction ID: " + this.transactionId);
        console.log("Amount: " + this.amount);
    }

    processRefund(): void {
        console.log("Refund processed: " + this.amount);
    }
}

const payment = new Payment(2500, "TXN101");

payment.makePayment();
payment.printReceipt();
payment.processRefund();

export {};