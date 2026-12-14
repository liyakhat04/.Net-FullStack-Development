class Person {
    constructor(
        public name: string,
        public age: number
    ) {}

    displayPerson(): void {
        console.log("Name: " + this.name);
        console.log("Age: " + this.age);
    }
}

class Student extends Person {
    constructor(
        name: string,
        age: number,
        public rollNo: number,
        public course: string
    ) {
        super(name, age);
    }

    attendClass(): void {
        console.log(this.name + " is attending " + this.course + " class.");
        console.log("Roll Number: " + this.rollNo);
    }
}

class GraduateStudent extends Student {
    constructor(
        name: string,
        age: number,
        rollNo: number,
        course: string,
        public researchTopic: string
    ) {
        super(name, age, rollNo, course);
    }

    submitThesis(): void {
        console.log("Thesis submitted on " + this.researchTopic);
    }

    publishPaper(): void {
        console.log("Research paper published on " + this.researchTopic);
    }
}

const person = new Person("Rahul", 25);
person.displayPerson();

const student = new Student("Arjun", 20, 101, "CSE");
student.displayPerson();
student.attendClass();

const graduate = new GraduateStudent(
    "Liyakhat", 22, 102, "CSE", "Artificial Intelligence"
);

graduate.displayPerson();
graduate.attendClass();
graduate.submitThesis();
graduate.publishPaper();

export {};