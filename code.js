// AP CSP Create PT - Personal Finance Tracker

// lists to store all income and expenses
var incomeList = [];
var expensesList = [];

function handleIncome() {
  var incomeInput = getNumber("incomeInput");
  
  // check if input is a number and positive
  if (isNaN(incomeInput) || incomeInput <= 0) {
    setText("output", "Please enter a valid positive number for income.");
    return;
  }

  // adds the new income to the list and clears input box
  appendItem(incomeList, incomeInput);
  setText("incomeInput", "");

  // updates the income display box
  setProperty("incomeDisplay", "text", "+$" + incomeList.join("\n+$"));

  // updates final budget
  updateFinalBudget(incomeList, expensesList);
}

function handleExpenses() {
  var expensesInput = getNumber("expensesInput");

  // checks if input is a number and positive
  if (isNaN(expensesInput) || expensesInput <= 0) {
    setText("output", "Please enter a valid positive number for expenses.");
    return;
  }

  // adds the new expense to the list and clears input box
  appendItem(expensesList, expensesInput);
  setText("expensesInput", "");

  // updates the expenses display box
  setProperty("expensesDisplay", "text", "-$" + expensesList.join("\n-$"));

  // updates final budget
  updateFinalBudget(incomeList, expensesList);
}

// triggers when user presses Enter inside the income box
onEvent("incomeInput", "keydown", function(event) {
  if (event.key === "Enter") {
    handleIncome();
  }
});

// triggers when user presses Enter inside the expenses box
onEvent("expensesInput", "keydown", function(event) {
  if (event.key === "Enter") {
    handleExpenses();
  }
});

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
    setProperty("moneyIcon", "icon-color", "#982420"); // red icon for negative
  } else {
    setText("output", "You have $" + total + ".");
    setProperty("moneyIcon", "icon-color", "#209864"); // green icon for positive
  }
}
