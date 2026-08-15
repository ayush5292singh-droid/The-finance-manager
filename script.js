const PASSWORD = "7890";

const lockScreen = document.getElementById("lockScreen");
const mainApp = document.getElementById("mainApp");

const passwordInput = document.getElementById("passwordInput");
const unlockButton = document.getElementById("unlockButton");
const errorMessage = document.getElementById("errorMessage");

const salaryButton = document.getElementById("salaryButton");
const salaryDisplay = document.getElementById("salary");
const balanceDisplay = document.getElementById("balance");

const addExpenseButton =
    document.getElementById("addExpenseButton");

const expenseForm =
    document.getElementById("expenseForm");

const expenseTitle =
    document.getElementById("expenseTitle");

const expenseAmount =
    document.getElementById("expenseAmount");

const saveExpense =
    document.getElementById("saveExpense");

const cancelExpense =
    document.getElementById("cancelExpense");

const expenseContainer =
    document.getElementById("expenseContainer");

const notes =
    document.getElementById("notes");

const saveNotes =
    document.getElementById("saveNotes");


/* ================= DATA ================= */

let salary =
    Number(localStorage.getItem("financeSalary")) || 0;

let expenses =
    JSON.parse(
        localStorage.getItem("financeExpenses")
    ) || [];


/* ================= PASSWORD ================= */

function unlock() {

    if (passwordInput.value === PASSWORD) {

        lockScreen.style.display = "none";
        mainApp.style.display = "block";

    } else {

        errorMessage.textContent =
            "Wrong password.";

        passwordInput.value = "";

        passwordInput.focus();
    }
}

unlockButton.addEventListener("click", unlock);

passwordInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        unlock();
    }

});


/* ================= BALANCE ================= */

function calculateExpenses() {

    return expenses.reduce(
        function(total, expense) {
            return total + expense.amount;
        },
        0
    );
}


function updateBalance() {

    const totalExpenses =
        calculateExpenses();

    const balance =
        salary - totalExpenses;

    balanceDisplay.textContent =
        "₹" + balance.toLocaleString("en-IN");

    salaryDisplay.textContent =
        "₹" + salary.toLocaleString("en-IN");
}


/* ================= SALARY ================= */

salaryButton.addEventListener("click", function() {

    const amount =
        prompt("Enter your monthly salary:");

    if (amount === null) {
        return;
    }

    const value = Number(amount);

    if (isNaN(value) || value < 0) {

        alert("Please enter a valid amount.");

        return;
    }

    salary = value;

    localStorage.setItem(
        "financeSalary",
        salary
    );

    updateBalance();

});


/* ================= OPEN FORM ================= */

addExpenseButton.addEventListener("click", function() {

    expenseForm.style.display = "block";

    expenseTitle.focus();

});


/* ================= CANCEL ================= */

cancelExpense.addEventListener("click", function() {

    expenseForm.style.display = "none";

    expenseTitle.value = "";
    expenseAmount.value = "";

});


/* ================= SAVE EXPENSE ================= */

saveExpense.addEventListener("click", function() {

    const title =
        expenseTitle.value.trim();

    const amount =
        Number(expenseAmount.value);

    if (title === "") {

        alert("Please enter an expense title.");

        return;
    }

    if (isNaN(amount) || amount <= 0) {

        alert("Please enter a valid amount.");

        return;
    }


    const newExpense = {

        id: Date.now(),

        title: title,

        amount: amount,

        date: new Date().toLocaleDateString(
            "en-IN",
            {
                day: "numeric",
                month: "short"
            }
        )

    };


    expenses.unshift(newExpense);


    localStorage.setItem(
        "financeExpenses",
        JSON.stringify(expenses)
    );


    expenseTitle.value = "";
    expenseAmount.value = "";

    expenseForm.style.display = "none";


    updateBalance();

    displayExpenses();

});


/* ================= DISPLAY ================= */

function displayExpenses() {

    if (expenses.length === 0) {

        expenseContainer.innerHTML = `

            <div class="empty-card">

                💸

                <h3>No expenses yet</h3>

                <p>Add your first expense.</p>

            </div>

        `;

        return;
    }


    expenseContainer.innerHTML = "";


    expenses.forEach(function(expense) {

        const card =
            document.createElement("div");

        card.className = "expense-card";


        card.innerHTML = `

            <div class="expense-left">

                <div class="expense-icon">
                    💸
                </div>

                <div>

                    <h3>
                        ${expense.title}
                    </h3>

                    <p>
                        ${expense.date}
                    </p>

                </div>

            </div>


            <div class="expense-right">

                <strong>
                    -₹${expense.amount.toLocaleString("en-IN")}
                </strong>

                <button
                    class="delete-expense"
                    data-id="${expense.id}">
                    ×
                </button>

            </div>

        `;


        expenseContainer.appendChild(card);

    });


    /* DELETE */

    document
        .querySelectorAll(".delete-expense")
        .forEach(function(button) {

            button.addEventListener(
                "click",
                function() {

                    const id =
                        Number(this.dataset.id);

                    expenses =
                        expenses.filter(
                            function(expense) {
                                return expense.id !== id;
                            }
                        );


                    localStorage.setItem(
                        "financeExpenses",
                        JSON.stringify(expenses)
                    );


                    updateBalance();

                    displayExpenses();

                }
            );

        });

}


/* ================= NOTES ================= */

const savedNotes =
    localStorage.getItem("financeNotes");

if (savedNotes) {

    notes.value = savedNotes;

}


saveNotes.addEventListener("click", function() {

    localStorage.setItem(
        "financeNotes",
        notes.value
    );

    saveNotes.textContent =
        "✓ Saved";

    setTimeout(function() {

        saveNotes.textContent =
            "Save Note";

    }, 1500);

});


/* ================= START ================= */

updateBalance();

displayExpenses();
