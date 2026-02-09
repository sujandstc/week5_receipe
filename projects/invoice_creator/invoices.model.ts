import mongoose from "mongoose";

const invoicesSchema = new mongoose.Schema({
  date: {
    type: Date,
  },

  items: [
    {
      itemname: { type: String },
      quantity: { type: Number },
      amount: { type: Number },
    },
  ],

  description: {
    type: String,
  },
});

// sample req:

// {
//     "date": "2024-01-10",
//     "items": [
//         {
//             "itemname": "Tissue",
//             "quantity": 2,
//             "amount": 200
//         }
//     ],
//     "description":"Test invoice"
// }
