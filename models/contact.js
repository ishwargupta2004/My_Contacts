import mongoose from "mongoose";

const contactSchema = mongoose.Schema({
  first_name: { type: String },
  last_name: { type: String },
  email: { type: String },
  phone: { type: String },
  address: { type: String },
  Id: { type: mongoose.Schema.Types.ObjectId },
});

export const Contact = mongoose.model("Contact", contactSchema);