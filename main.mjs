// 4 Pillars of OOPs

// 1. Encapsulation
// 2. Abstraction
// 3. Inheritance
// 4. Polymorphism  


// 1. Encapsulation: It is the process of wrapping data and methods into a single unit called class. It helps to hide the internal details of the class and only expose the necessary information to the outside world.


// 1. ENCAPSULATION - Data hiding with private fields and validation
// Encapsulation ke liye data hiding (private fields) aur controlled access (getters/setters with validation) zaroori hai.

class Person {
    // Private fields (ES2022 - # symbol se private)
    #name;
    #age;

    constructor(name, age) {
        this.#name = name;
        this.#age = age;
    }

    // Getter (controlled access)
    getName() {
        return this.#name;
    }

    getAge() {
        return this.#age;
    }

    // Setter with validation (controlled modification)
    setAge(newAge) {
        if (newAge < 0 || newAge > 150) {
            throw new Error("Invalid age! Age must be between 0 and 150.");
        }
        if (typeof newAge !== 'number') {
            throw new Error("Age must be a number!");
        }
        this.#age = newAge;
        console.log(`Age updated to: ${this.#age}`);
    }

    setName(newName) {
        if (typeof newName !== 'string' || newName.trim() === '') {
            throw new Error("Invalid name! Name cannot be empty.");
        }
        this.#name = newName;
    }

    getDetails() {
        return `Name: ${this.#name}, Age: ${this.#age}`;
    }
}

// Usage
const person1 = new Person("John", 30);
console.log(person1.getDetails());  // ✅ Name: John, Age: 30

// person1.#name ❌ Error! Private field - cannot access directly
// console.log(person1.name); ❌ Undefined - data is hidden!

person1.setAge(31);     // ✅ Valid update
// person1.setAge(-5);  // ❌ Error! Invalid age

console.log(person1.getDetails());  // ✅ Name: John, Age: 31








// 2. Abstraction: It is the process of hiding the implementation details and showing only the functionality to the user. It helps to reduce complexity and increase efficiency.

// 2. ABSTRACTION - Hiding implementation details, showing only essential features

class Atm {
    #cash;  // Private field (hidden)
    
    constructor(initialCash) {
        this.#cash = initialCash;
        this.#startupCheck();  // Internal process
    }
    
    // 🔒 Private method (hidden)
    #startupCheck() {
        console.log("🔌 ATM ready");
    }
    
    // ✅ Public methods (simple interface)
    withdraw(amount) {
        // Complex validation hidden from user
        if (amount > this.#cash) {
            console.log("❌ Insufficient cash");
            return;
        }
        this.#cash -= amount;
        console.log(`✅ Withdrawn ₹${amount}`);
    }
    
    checkBalance() {
        // User's view - only balance, not internal variable
        console.log(`💰 Your Balance: PKR${this.#cash}`);
    }
}

// User experience - simple!
const myAtm = new Atm(5000);
myAtm.checkBalance();     // 💰 Your Balance: PKR5000
myAtm.withdraw(1000);     // ✅ Withdrawn PKR1000
myAtm.checkBalance();     // 💰 Your Balance: PKR4000
console.log(myAtm);      // ❌ User don't have access to internal details (cash is private)

// ❌ User cannot access hidden parts (private fields/methods)
// console.log(myAtm.#cash);  // Error!










// 3. Inheritance: It is the process of creating a new class from an existing class. The new class inherits the properties and methods of the existing class. It helps to reuse the code and increase the efficiency.


// INHERITANCE: Child class gets all properties/methods from parent class
// Use 'extends' and 'super()'

// Parent class (Base class)
class Animal {
    constructor(name) {
        this.name = name;
    }

    getName() {
        console.log(`Animal Name: ${this.name}`);
    }
    
    eat() {
        console.log(`${this.name} is eating`);
    }
}

// Child class 1
class Dog extends Animal {
    constructor(name) {
        super(name);  // Call parent constructor
    }

    bark() {
        console.log(`${this.name} says Woof!`);
    }
}

// Child class 2
class Cat extends Animal {
    constructor(name) {
        super(name);  // Call parent constructor
    }
    meow() {
        console.log(`${this.name} says Meow!`);
    }
}

// Usage
const dog = new Dog("Bruno");
dog.eat();   // ✅ Inherited from Animal
dog.getName();  // ✅ Inherited property
dog.bark();  // ✅ Own method

const cat = new Cat("Kitty");
cat.eat();   // ✅ Inherited from Animal
cat.getName();  // ✅ Inherited property
cat.meow();  // ✅ Own method











// 4. Polymorphism: It is the ability of an object to take on many forms. It allows us to use a single interface to represent different types of objects. It helps to increase the flexibility and maintainability of the code.


// 4. POLYMORPHISM - Same method name, different work/behavior

class Car {
    sound() {
        console.log("🚗 Vroom Vroom!");
    }
}

class Bike {
    sound() {
        console.log("🏍️ Broooom!");
    }
}

// ✅ Polymorphism in action - same function, different behavior
function makeSound(vehicle) {
    vehicle.sound();
}

const myCar = new Car();
const myBike = new Bike();

makeSound(myCar);   // 🚗 Vroom Vroom!
makeSound(myBike);  // 🏍️ Broooom!