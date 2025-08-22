class Animal {
    speak() {
        console.log("This animal makes a sound");
    }
}

class Dog extends Animal {
    speak() {
        console.log("The dog barks.");
    }
}

class Cat extends Animal {
    speak() {
        console.log("The cat meows.");
    }
}
class Cow extends Animal {
    speak() {
        console.log("The cow moo.");
    }
}

let animals = [new Animal(), new Dog(), new Cat(), new Cow()];

animals.forEach(animal => {
    animal.speak();
});

