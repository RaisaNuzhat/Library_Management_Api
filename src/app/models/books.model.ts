// import { model, Schema } from "mongoose";

// const bookSchema = new Schema({
//     title: {
//         type: String,
//         required: [true,"Title is required"],
//         trim: true,
//     },
//     author:{
//         type: String,
//         required: [true,"Author is required"],
//     },
//     genre: {
//       type: String,
//       required: [true, "Genre is required"],
//       enum: ["FICTION", "NON_FICTION", "SCIENCE", "HISTORY", "BIOGRAPHY", "FANTASY"],
//     },
//     isbn: {
//       type: String,
//       required: [true, "ISBN is required"],
//       unique: true,
//       trim: true,
//     },
//     description: {
//       type: String,
//       trim: true,
//     },
//     copies: {
//       type: Number,
//       required: [true, "Copies count is required"],
//       min: [0, "Copies must be a positive number"],
//     },
//     available: {
//       type: Boolean,
//       default: true,
//     }, 
// },
// {timestamps: true ,
// versionKey: false
// })

// bookSchema.statics.borrowBook = async function (bookId: string, quantity: number) {
//   const book = await this.findById(bookId);

//   if (!book) throw new Error("Book not found");
//   if (book.copies < quantity) throw new Error("Not enough copies available");

//   book.copies -= quantity;
//   if (book.copies === 0) {
//     book.available = false;
//   }

//   await book.save();
//   return book;
// };

import { Schema, model, Document, Model } from "mongoose";


interface IBook extends Document {
  title: string;
  author: string;
  genre: "FICTION" | "NON_FICTION" | "SCIENCE" | "HISTORY" | "BIOGRAPHY" | "FANTASY";
  isbn: string;
  description?: string;
  copies: number;
  available: boolean;
}

interface IBookModel extends Model<IBook> {
  borrowBook(bookId: string, quantity: number): Promise<IBook>;
}

const bookSchema = new Schema<IBook, IBookModel>(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
    },
    author: {
      type: String,
      required: [true, "Author is required"],
    },
    genre: {
      type: String,
      required: [true, "Genre is required"],
      enum: ["FICTION", "NON_FICTION", "SCIENCE", "HISTORY", "BIOGRAPHY", "FANTASY"],
    },
    isbn: {
      type: String,
      required: [true, "ISBN is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    copies: {
      type: Number,
      required: [true, "Copies count is required"],
      min: [0, "Copies must be a positive number"],
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, versionKey: false }
);

bookSchema.statics.borrowBook = async function (bookId: string, quantity: number) {
  const book = await this.findById(bookId);
  if (!book) throw new Error("Book not found");
  if (book.copies < quantity) throw new Error("Not enough copies available");

  book.copies -= quantity;
  if (book.copies === 0) book.available = false;

  await book.save();
  return book;
};


export const Book = model<IBook, IBookModel>("Book", bookSchema);
