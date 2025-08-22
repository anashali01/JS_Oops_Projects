class Payment {
    pay(amount) {
        console.log(`You are Paying ${amount}`);
    }
}

class CreditCard extends Payment {
    pay(amount) {
        console.log(`You Paid ${amount} using Credit Card.`);
    }
}

class PhonePay extends Payment {
    pay(amount) {
        console.log(`You Paid ${amount} using PhonePay.`);
    }
}

let payments = [new CreditCard(), new PhonePay()];
payments.forEach(p => p.pay(200));