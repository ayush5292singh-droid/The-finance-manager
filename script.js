/* =====================================================
   FINANCE MANAGER
   PART 1 + PART 2
===================================================== */


/* ================= PASSWORD ================= */

const PASSWORD = "7890";


const lockScreen =
    document.getElementById("lockScreen");

const mainApp =
    document.getElementById("mainApp");

const passwordInput =
    document.getElementById("passwordInput");

const unlockButton =
    document.getElementById("unlockButton");

const errorMessage =
    document.getElementById("errorMessage");


function unlockApp() {

    const enteredPassword =
        passwordInput.value;

    if (enteredPassword === PASSWORD) {

        lockScreen.style.display = "none";

        mainApp.style.display = "block";

        errorMessage.textContent = "";

    } else {

        errorMessage.textContent =
            "Incorrect password.";

        passwordInput.value = "";

        passwordInput.focus();
    }
}


unlockButton.addEventListener(
    "click",
    unlockApp
);


passwordInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            unlockApp();

        }

    }
);


/* ================= SALARY ================= */

const salaryButton =
    document.getElementById("salaryButton");

const salaryDisplay =
    document.getElementById("salary");


let salary =
    Number(
        localStorage.getItem("financeSalary")
    ) || 0;


salaryButton.addEventListener(
    "click",
    function() {

        const input =
            prompt(
                "Enter your monthly salary:"
            );


        if (input === null) {
            return;
        }


        const amount =
            Number(input);


        if (
            isNaN(amount) ||
            amount < 0
        ) {

            alert(
                "Please enter a valid amount."
            );

            return;
        }


        salary = amount;


        localStorage.setItem(
            "financeSalary",
            salary
        );


        updateBalance();

    }
);


/* ================= EXPENSE DATA ================= */

let expenses =
    JSON.parse(
        localStorage.getItem(
            "financeExpenses"
        )
    ) || [];


/* ================= ELEMENTS ================= */

const balanceDisplay =
    document.getElementById("balance");

const addExpenseButton =
    document.getElementById(
        "addExpenseButton"
    );

const expenseForm =
    document.getElementById(
        "expenseForm"
    );

const expenseTitle =
    document.getElementById(
        "expenseTitle"
    );

const expenseAmount =
    document.getElementById(
        "expenseAmount"
    );

const saveExpense =
    document.getElementById(
        "saveExpense"
    );

const cancelExpense =
    document.getElementById(
        "cancelExpense"
    );

const expenseContainer =
    document.getElementById(
        "expenseContainer"
    );


/* ================= BALANCE ================= */

function getTotalExpenses() {

    let total = 0;


    expenses.forEach(
        function(expense) {

            total += expense.amount;

        }
    );


    return total;
}


function updateBalance() {

    const totalExpenses =
        getTotalExpenses();


    const balance =
        salary - totalExpenses;


    salaryDisplay.textContent =
        "₹" +
        salary.toLocaleString("en-IN");


    balanceDisplay.textContent =
        "₹" +
        balance.toLocaleString("en-IN");
}


/* ================= OPEN EXPENSE FORM ================= */

addExpenseButton.addEventListener(
    "click",
    function() {

        if (
            expenseForm.style.display ===
            "block"
        ) {

            expenseForm.style.display =
                "none";

        } else {

            expenseForm.style.display =
                "block";

            expenseTitle.focus();

        }

    }
);


/* ================= CANCEL ================= */

cancelExpense.addEventListener(
    "click",
    function() {

        expenseForm.style.display =
            "none";

        expenseTitle.value = "";

        expenseAmount.value = "";

    }
);


/* ================= SAVE EXPENSE ================= */

saveExpense.addEventListener(
    "click",
    function() {

        const title =
            expenseTitle.value.trim();


        const amount =
            Number(
                expenseAmount.value
            );


        if (title === "") {

            alert(
                "Please enter an expense title."
            );

            return;
        }


        if (
            isNaN(amount) ||
            amount <= 0
        ) {

            alert(
                "Please enter a valid amount."
            );

            return;
        }


        const expense = {

            id: Date.now(),

            title: title,

            amount: amount,

            date:
                new Date()
                    .toLocaleDateString(
                        "en-IN",
                        {
                            day: "numeric",
                            month: "short",
                            year: "numeric"
                        }
                    )

        };


        expenses.unshift(expense);


        localStorage.setItem(
            "financeExpenses",
            JSON.stringify(expenses)
        );


        expenseTitle.value = "";

        expenseAmount.value = "";

        expenseForm.style.display =
            "none";


        updateBalance();

        displayExpenses();

    }
);


/* ================= DISPLAY EXPENSES ================= */

function displayExpenses() {

    if (expenses.length === 0) {

        expenseContainer.innerHTML = `

            <div class="empty-card">

                <div class="empty-icon">
                    💸
                </div>

                <h3>
                    No expenses yet
                </h3>

                <p>
                    Add your first expense to
                    start tracking your money.
                </p>

            </div>

        `;

        return;
    }


    expenseContainer.innerHTML = "";


    expenses.forEach(
        function(expense) {

            const card =
                document.createElement(
                    "div"
                );


            card.className =
                "expense-card";


            card.innerHTML = `

                <div class="expense-left">

                    <div class="expense-icon">
                        💸
                    </div>

                    <div>

                        <h3>
                            ${escapeHTML(
                                expense.title
                            )}
                        </h3>

                        <p>
                            ${expense.date}
                        </p>

                    </div>

                </div>


                <div class="expense-right">

                    <strong>
                        -₹${expense.amount
                            .toLocaleString("en-IN")}
                    </strong>

                    <button
                        class="delete-expense"
                        data-id="${expense.id}">

                        ×

                    </button>

                </div>

            `;


            expenseContainer.appendChild(
                card
            );

        }
    );


    document
        .querySelectorAll(
            ".delete-expense"
        )
        .forEach(
            function(button) {

                button.addEventListener(
                    "click",
                    function() {

                        const id =
                            Number(
                                this.dataset.id
                            );


                        expenses =
                            expenses.filter(
                                function(expense) {

                                    return (
                                        expense.id !== id
                                    );

                                }
                            );


                        localStorage.setItem(
                            "financeExpenses",
                            JSON.stringify(
                                expenses
                            )
                        );


                        updateBalance();

                        displayExpenses();

                    }
                );

            }
        );

}


/* ================= SECURITY HELPER ================= */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}


/* ================= NOTES ================= */

const notes =
    document.getElementById("notes");

const saveNotes =
    document.getElementById("saveNotes");


const savedNotes =
    localStorage.getItem(
        "financeNotes"
    );


if (savedNotes !== null) {

    notes.value = savedNotes;

}


saveNotes.addEventListener(
    "click",
    function() {

        localStorage.setItem(
            "financeNotes",
            notes.value
        );


        saveNotes.textContent =
            "✓ Saved";


        setTimeout(
            function() {

                saveNotes.textContent =
                    "Save Note";

            },
            1500
        );

    }
);


/* ================= START APP ================= */

updateBalance();

displayExpenses();
