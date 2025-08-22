class Car {
    drive() {
        console.log("Car is driving.");
    }
}

class Bike {
    drive() {
        console.log("Bike is driving.");
    }
}
class Boat {
    drive() {
        console.log("Boat is sinking.");
    }

}
function startJourney(vehicle) {
    vehicle.drive();
}

startJourney(new Car());
startJourney(new Bike());
startJourney(new Boat());