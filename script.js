// Get balance from localStorage or set to 0
let balance = Number(localStorage.getItem("balance")) || 0;

function deposit() {
    let amount = Number(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        showMessage(" Enter a valid positive amount");
        return;
    }

    balance += amount;
    localStorage.setItem("balance", balance);

    showMessage(` Deposited ${amount}. New balance: ${balance}`);
}

function withdraw() {
    let amount = Number(document.getElementById("amount").value);

    if (isNaN(amount) || amount <= 0) {
        showMessage(" Enter a valid positive amount");
        return;
    }

    if (amount > balance) {
        showMessage(" Insufficient funds");
        return;
    }

    balance -= amount;
    localStorage.setItem("balance", balance);

    showMessage(`Withdrawn ${amount}. New balance: ${balance}`);
}

function showBalance() {
    document.getElementById("balance").textContent =
        " Current Balance: " + balance;
}

function showMessage(msg) {
    document.getElementById("message").textContent = msg;
}
