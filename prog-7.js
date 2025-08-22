class Notification {
    send(message) {
        console.log("Default Notification:", message);
    }
};
class EmailNotification extends Notification {
    send(message) {
        console.log("Email:", message);
    }
};
class WhatsappNotification extends Notification {
    send(message) {
        console.log("Whatsapp:", message);
    }
};
class PushNotification extends Notification {
    send(message) {
        console.log("Push:", message);
    }
};
function notifyAll(users, notification) {
    users.forEach(user => notification.send(`Hello ${ user }`));
};
let users = ["Alex", "Okaru", "Najeeb", "Jojo", "Lun", "Levi"];
notifyAll(users, new EmailNotification());
notifyAll(users, new WhatsappNotification());
notifyAll(users, new PushNotification());