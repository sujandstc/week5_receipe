create:

index.ts
import dependencies
keep tsconfig.json

database: mongo_url/expensetracker

modules:

- transactions
  - addIncome

await transactionsModel.create({
amount:200,
description: "Salary",
type:"income"
})

- addExpense

await transactionsModel.create({
amount:200,
description: "Salary",
type:"expense"
})

- getAllTransactions
- deleteTransaction

models:

transactions.model.ts

amount
description
type => income, expense
