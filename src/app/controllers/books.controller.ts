import { Request,Response } from "express";
import express from "express"
import { Book } from "../models/books.model";

export const bookRoutes= express.Router()
bookRoutes.post('/', async(req: Request, res: Response)=>{
   try {
    const body = req.body;
    const data = await Book.create(body);
    res.status(201).json({
      success: true,
      message: "Book created successfully",
      data,
    });
  } catch (error) {
    res.status(400).json({
      message: "Book creation failed",
      success: false,
      error: error,
    });
  }
})

bookRoutes.get('/', async(req:Request, res:Response)=>
{
 try {
    const { filter, sortBy = 'createdAt', sort = 'asc', limit = '10' } = req.query;
    const query: any = {};
    if (filter) {
      query.genre = filter; 
    }
  const data = await Book.find(query)
  .sort({ [sortBy as string]: sort === 'desc' ? -1 : 1 })
  .limit(Number(limit));

  res.status(201).json({
      success: true,
      message: "Books retrieved successfully",
      data,
    });
} 
catch (error: any) {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve books',
      error: error.message,
    });
  }
})

bookRoutes.get('/:bookId', async(req:Request, res:Response)=>
{
    try{
        const bookId = req.params.bookId
        const data = await Book.findById(bookId)
        if (!data) {
        return res.status(404).json({
          success: false,
          message: 'Book not found',
        });
        }
        res.status(200).json({
        success: true,
        message: 'Book retrieved successfully',
        data,
        });
        }
    catch (error: any) {
        res.status(500).json({
        success: false,
        message: 'Failed to retrieve books',
        error: error.message,
        });
  }
})

bookRoutes.put('/:bookId',async(req: Request, res:Response)=>{
  try{
        const bookId = req.params.bookId
        const updatedBody = req.body
        const data = await Book.findByIdAndUpdate(bookId,updatedBody,
            {
      new: true,
      runValidators: true,
      select: '-__v' 
    })
      res.status(200).json({
        success: true,
        message: 'Book updated successfully',
        data,
        })

     }
  catch (error: any) {
        res.status(500).json({
        success: false,
        message: 'Failed to update book',
        error: error.message,
        });
     }
})

bookRoutes.delete('/:bookId', async (req:Request, res: Response)=>
{
        try{
            const bookId = req.params.bookId
            const data = await Book.findByIdAndDelete(bookId);

        if (!data) {
        return res.status(404).json({
            success: false,
            message: 'Book not found',
        });
        }
            res.status(200).json({
            success: true,
            message: 'Book deleted successfully',
            data,
            })
        }
        catch (error: any) {
            res.status(500).json({
            success: false,
            message: 'Failed to delete book',
            error: error.message,
            });
        }
})