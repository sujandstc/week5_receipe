import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  todo_task: {
    type: String,
  },

  completed: {
    type: Boolean,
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
