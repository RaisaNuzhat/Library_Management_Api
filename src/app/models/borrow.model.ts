import { model, Schema, Types } from "mongoose";
const borrowSchema = new Schema({
     book: {
      type: Types.ObjectId,
      ref: "Book",
      required: [true, "Book ID is required"],
    },
    quantity: {
      type: Number,
      required: [true, "Quantity is required"],
      min: [1, "Quantity must be at least 1"],
      validate: {
        validator: Number.isInteger,
        message: "Quantity must be an integer",
      },
    },
    dueDate: {
      type: Date,
      required: [true, "Due date is required"],
    },
},
{
    timestamps: true,
    versionKey: false,
  }
)
export const Borrow = model("Borrow", borrowSchema);