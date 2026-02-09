create:

index.ts
import dependencies
keep tsconfig.json

database: mongo_url/invoice_creator

modules:

- invoices
  - addInvoice

await transactionsModel.create({
date: String
items: [{

}]
description: "Salary",
type:"income"
})

- getAllInvoice
- deleteInvoice

models:

invoices.model.ts

date
items
description
