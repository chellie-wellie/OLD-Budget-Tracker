// AP CSP Create PT - Personal Finance Tracker

var incomeList = [];
var expensesList = [];

function handleIncome() {
  var incomeInput = Number(document.getElementById("incomeInput").value);
  
  if (isNaN(incomeInput) || incomeInput <= 0) {
    setText("output", "Please enter a valid positive number for income.");
    return;
  }

  incomeList.push(incomeInput);
  document.getElementById("incomeInput").value = "";

  setProperty("incomeDisplay", "text", "+$" + incomeList.join("\n+$"));
  updateFinalBudget(incomeList, expensesList);
}

function handleExpenses() {
  var expensesInput = Number(document.getElementById("expensesInput").value);

  if (isNaN(expensesInput) || expensesInput <= 0) {
    setText("output", "Please enter a valid positive number for expenses.");
    return;
  }

  expensesList.push(expensesInput);
  document.getElementById("expensesInput").value = "";

  setProperty("expensesDisplay", "text", "-$" + expensesList.join("\n-$"));
  updateFinalBudget(incomeList, expensesList);
}

function updateFinalBudget(incomeArray, expensesArray) {
  var totalIncome = 0;
  var totalExpenses = 0;

  for (var i = 0; i < incomeArray.length; i++) {
    totalIncome += incomeArray[i];
  }

  for (var j = 0; j < expensesArray.length; j++) {
    totalExpenses += expensesArray[j];
  }

  var total = totalIncome - totalExpenses;
  if (total < 0) {
    setText("output", "You have 0 dollars left.\nYour balance is -$" + Math.abs(total) + ".");
    setProperty("moneyIcon", "icon-color", "#982420");
  } else {
    setText("output", "You have $" + total + ".");
    setProperty("moneyIcon", "icon-color", "#209864");
  }
}

// Attach standard browser listeners once the page finishes loading
window.addEventListener("DOMContentLoaded", function() {
  var incBox = document.getElementById("incomeInput");
  var expBox = document.getElementById("expensesInput");

  if (incBox) {
    incBox.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleIncome();
      }
    });
  }

  if (expBox) {
    expBox.addEventListener("keydown", function(e) {
      if (e.key === "Enter") {
        e.preventDefault();
        handleExpenses();
      }
    });
  }
});