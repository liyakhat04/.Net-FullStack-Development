
export abstract class User {
    constructor(
        public userId: number,
        public name: string,
        protected email: string
    ) {}

    abstract displayRole(): void;

    public login(): void {
        console.log(this.name + " logged in successfully.");
    }
}
