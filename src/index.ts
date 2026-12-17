enum Categories{
    FOOD="Food",
    TRANSPORT="Transport",
    BILL="Bill",
    ENTERTAINMENT="Entertainment"
}
type Expense={
    id:number;
    title:string;
    amount:number;
    category:Categories;
    notes:string
}
const expenses:Expense[]=[{id:1,title:"Biryani",amount:450,category:Categories.FOOD,notes:"Lunch"},
    {id:2,title:"Bus Fare",amount:100,category:Categories.TRANSPORT,notes:"Travel"},
    {id:3,title:"Electric bills",amount:2500,category:Categories.BILL,notes:"Monthly bill"},
    {id:4,title:"Movie Ticket",amount:800,category:Categories.ENTERTAINMENT,notes:"Weekend"},
    {id:5,title:"Burger",amount:550,category:Categories.FOOD,notes:"Dinner"}] 
    const addExpense=(prevExpenses:Expense[],newExpense:Expense):Expense[]=>{
        return [...prevExpenses,newExpense];
    };
    const newExpense:Expense={
        id:6,
        title:"Tea",
        amount:500,
        category:Categories.FOOD,
        notes:"Evening tea"
    };
    const updatedExpenses=addExpense(expenses,newExpense);
    console.log(updatedExpenses)