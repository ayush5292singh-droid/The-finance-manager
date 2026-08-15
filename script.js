const PASSWORD = "7890";

const lockScreen = document.getElementById("lockScreen");
const mainApp = document.getElementById("mainApp");

const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");

const salaryButton = document.getElementById("salaryButton");
const salaryDisplay = document.getElementById("salary");
const balanceDisplay = document.getElementById("balance");

const notes = document.getElementById("notes");
const saveNotes = document.getElementById("saveNotes");

let salary = 0;
let totalExpenses = 0;


/* ================= PASSWORD ================= */

function unlockApp() {

    if (passwordInput.value === PASSWORD) {

        lockScreen.style.display = "none";
        mainApp.style.display = "block";

        errorMessage.textContent = "";

    } else {

        errorMessage.textContent =
            "Incorrect password. Please try again.";

        passwordInput.value = "";

        passwordInput.focus();
    }
}

unlockButton.addEventListener("click", unlockApp);

passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        unlockApp();
    }

});


/* ================= SALARY ================= */

salaryButton.addEventListener("click", function() {

    const amount = prompt("Enter your monthly salary:");

    if (amount === null) return;

    const value = Number(amount);

    if (isNaN(value) || value < 0) {

        alert("Please enter a valid amount.");

        return;
    }

    salary = value;

    salaryDisplay.textContent =
        "₹" + salary.toLocaleString("en-IN");

    updateBalance();

});


/* ================= BALANCE ================= */

function updateBalance() {

    const balance = salary - totalExpenses;

    balanceDisplay.textContent =
        "₹" + balance.toLocaleString("en-IN");
}


/* ================= NOTES ================= */

const savedNotes =
    localStorage.getItem("financeManagerNotes");

if (savedNotes) {
    notes.value = savedNotes;
}

saveNotes.addEventListener("click", function() {

    localStorage.setItem(
        "financeManagerNotes",
        notes.value
    );

    saveNotes.textContent = "✓ Saved";

    setTimeout(function() {

        saveNotes.textContent = "Save Note";

    }, 1500);

});
