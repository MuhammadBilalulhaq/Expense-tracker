"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var Categories;
(function (Categories) {
    Categories["FOOD"] = "Food";
    Categories["TRANSPORT"] = "Transport";
    Categories["BILL"] = "Bill";
    Categories["ENTERTAINMENT"] = "Entertainment";
})(Categories || (Categories = {}));
const expenses = [{ id: 1, title: "Biryani", amount: 450, category: Categories.FOOD, notes: "Lunch" },
    { id: 2, title: "Bus Fare", amount: 100, category: Categories.TRANSPORT, notes: "Travel" },
    { id: 3, title: "Electric bills", amount: 2500, category: Categories.BILL, notes: "Monthly bill" },
    { id: 4, title: "Movie Ticket", amount: 800, category: Categories.ENTERTAINMENT, notes: "Weekend" },
    { id: 5, title: "Burger", amount: 550, category: Categories.FOOD, notes: "Dinner" }];
const addExpense = (prevExpenses, newExpense) => {
    return [...prevExpenses, newExpense];
};
const newExpense = {
    id: 6,
    title: "Tea",
    amount: 500,
    category: Categories.FOOD,
    notes: "Evening tea"
};
const updatedExpenses = addExpense(expenses, newExpense);
console.log(updatedExpenses);
//# sourceMappingURL=index.js.map