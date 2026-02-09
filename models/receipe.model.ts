import mongoose from "mongoose";

// Create a schema with types..
const receipeSchema = new mongoose.Schema({
  item: {
    type: String,
  },

  ingredients: {
    type: [String],
  },
});

const receipeModel = mongoose.model("allreceipe", receipeSchema);

export default receipeModel;
