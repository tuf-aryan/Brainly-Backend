import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "./config";
import { isElementAccessExpression } from "typescript";

export const userMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers["authorization"];

    const decoded = jwt.verify(authHeader as string, JWT_PASSWORD);
    if (decoded) {
     
//@ts-ignore
      req.userId = decoded._id;
       next();
    }else{
      res.status(400).json({
        message: " you are not log in"
      })
    }

   
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
