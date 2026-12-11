
const expenseForm = document.getElementById("expenseForm");
const expenseName = document.getElementById("expenseName");
const expenseAmount = document.getElementById("expenseAmount");
const expenseCategory = document.getElementById("expenseCategory");
const expenseDate = document.getElementById("expenseDate");
const expenseItems = document.getElementById("expenseItems");
const totalAmount = document.getElementById("totalAmount");
const expenseCount = document.getElementById("expenseCount");

let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const categoryIcons = {
    Food: "🍕",
    Shopping: "🛍️",
    Travel: "🚕",
    Education: "📚",
    Bills: "💡",
    Other: "📌"
};

function saveExpenses() {
    localStorage.setItem("expenses", JSON.stringify(expenses));
}

function displayExpenses() {
    expenseItems.innerHTML = "";

    let total = 0;

    if (expenses.length === 0) {
        expenseItems.innerHTML = '<p class="empty-message">No expenses added yet.</p>';
    }

    expenses.forEach((expense) => {
        total += expense.amount;

        const expenseElement = document.createElement("div");
        expenseElement.className = "expense-item";

        const info = document.createElement("div");
        info.className = "expense-info";

        const icon = document.createElement("div");
        icon.className = "category-icon";
        icon.textContent = categoryIcons[expense.category] || "📌";

        const details = document.createElement("div");

        const name = document.createElement("h3");
        name.textContent = expense.name;

        const date = document.createElement("p");
        date.textContent = `${expense.category} • ${expense.date}`;

        details.append(name, date);
        info.append(icon, details);

        const right = document.createElement("div");
        right.className = "expense-right";

        const amount = document.createElement("span");
        amount.className = "expense-amount";
        amount.textContent = `₹${expense.amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => deleteExpense(expense.id));

        right.append(amount, deleteButton);
        expenseElement.append(info, right);

        expenseItems.appendChild(expenseElement);
    });

    totalAmount.textContent = `₹${total.toFixed(2)}`;
    expenseCount.textContent = `${expenses.length} Expenses`;
}

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = expenseName.value.trim();
    const amount = Number(expenseAmount.value);
    const category = expenseCategory.value;
    const date = expenseDate.value;

    if (!name || !Number.isFinite(amount) || amount <= 0 || !category || !date) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category,
        date: date
    };

    expenses.push(expense);

    saveExpenses();
    displayExpenses();

    expenseForm.reset();
    expenseDate.value = new Date().toISOString().split("T")[0];
});

function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);

    saveExpenses();
    displayExpenses();
}

expenseDate.value = new Date().toISOString().split("T")[0];

displayExpenses();
