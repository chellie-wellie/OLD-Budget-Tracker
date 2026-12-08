// AP CSP Create PT - Personal Finance Tracker (Standalone Browser Version)

var incomeList = [];
var expensesList = [];

function updateElementText(id, text) {
  var el = document.getElementById(id);
  if (!el) return;
  if ("value" in el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT")) {
    el.value = text;
  } else {
    el.textContent = text;
  }
}

function handleIncome() {
  var incEl = document.getElementById("incomeInput");
  var incomeInput = Number(incEl.value);

  if (isNaN(incomeInput) || incomeInput <= 0) {
    updateElementText("output", "Please enter a valid positive number for income.");
    return;
  }

  incomeList.push(incomeInput);
  incEl.value = "";

  updateElementText("incomeDisplay", "+$" + incomeList.join("\n+$"));
  updateFinalBudget();
}

function handleExpenses() {
  var expEl = document.getElementById("expensesInput");
  var expensesInput = Number(expEl.value);

  if (isNaN(expensesInput) || expensesInput <= 0) {
    updateElementText("output", "Please enter a valid positive number for expenses.");
    return;
  }

  expensesList.push(expensesInput);
  expEl.value = "";

  updateElementText("expensesDisplay", "-$" + expensesList.join("\n-$"));
  updateFinalBudget();
}

function updateFinalBudget() {
  var totalIncome = 0;
  var totalExpenses = 0;

  for (var i = 0; i < incomeList.length; i++) {
    totalIncome += incomeList[i];
  }

  for (var j = 0; j < expensesList.length; j++) {
    totalExpenses += expensesList[j];
  }

  var total = totalIncome - totalExpenses;
  var iconEl = document.getElementById("moneyIcon");

  if (total < 0) {
    updateElementText("output", "You have 0 dollars left.\nYour balance is -$" + Math.abs(total) + ".");
    if (iconEl) iconEl.style.color = "#982420";
  } else {
    updateElementText("output", "You have $" + total + ".");
    if (iconEl) iconEl.style.color = "#209864";
  }
}

// Listen directly for Enter key inside either input box
document.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    if (document.activeElement && document.activeElement.id === "incomeInput") {
      e.preventDefault();
      handleIncome();
    } else if (document.activeElement && document.activeElement.id === "expensesInput") {
      e.preventDefault();
      handleExpenses();
    }
  }
});