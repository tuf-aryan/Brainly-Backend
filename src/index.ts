import express from "express";
import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import { connectDB } from "./db";
import { JWT_PASSWORD } from "./config";
import { User } from "./models/userModel";
import { userMiddleware } from "./middleware";
import { Content } from "./models/contentModel";
import { Link } from "./models/linkModel";
import { random } from "./utils";
import cors from 'cors'

const app = express();
app.use(express.json());

app.use(cors({
  origin:"http://localhost:5173",
  credentials:true,
}))


declare global {
  namespace Express {
    export interface Request {
      userId: String;
    }
  }
}

app.post("/api/v1/signUp", async (req, res) => {
  try {
    const userName = req.body.userName;
    const password = req.body.password;
    const user = await new User({ userName, password });
    await user.save();
    res.json({
      message: "user signin sucessfully",
    });
  } catch (err) {
    res.status(400).send("ERROR :");
  }
});

app.post("/api/v1/signIn", async (req, res) => {
  const userName = req.body.userName;
  const password = req.body.password;
  const user = await User.findOne({ userName, password });
  if (user) {
    const token = await jwt.sign({ _id: user._id }, JWT_PASSWORD);
    res.json({ token });
  } else {
    res.status(400).json({
      message: "Invalid Credentials",
    });
  }
});

app.post("/api/v1/content", userMiddleware, async (req, res) => {
  const link = req.body.link;
  const type = req.body.type;
  
  const content = await new Content({
    link,
    title:req.body.title,
    userId: req.userId,
    type,
    tags:[],
  });
  await content.save();
  return res.json({
    message: "Content is added",
  });
});

app.get("/api/v1/content", userMiddleware, async (req, res) => {
  const userId = req.userId;
  try {
    const content = await Content.find({ userId }).populate(
      "userId",
      "userName"
    );
    res.json({
      content,
    });
  } catch (err) {
    res.json({
      message: "somthing went wrong",
    });
  }
});

app.delete("/api/v1/content", userMiddleware, async (req, res) => {
  const contentId = req.body.contentId;

  await Content.findByIdAndDelete({ contentId, userId: req.userId });
  res.json({
    message: "Content Deleted",
  });
});

app.post("/api/v1/brain/share", userMiddleware, async (req, res) => {
  const share = req.body.share;
  if (share) {
    const existingLink = await Link.findOne({
      userId:req.userId,
    })
    if(existingLink){
      res.json({
        hash:existingLink.hash
      })
      return;
    }
    const hash = random(10);
    const link = await new Link({
      userId: req.userId,
      hash: hash,
    });
    await link.save();
    res.json({
      hash: hash,
    });
  } else {
    await Link.deleteOne({
      userId: req.userId,
    });
    res.json({
      message: "Updated shareable link",
    });
  }
});

app.get("/api/v1/brain/:shareLink", async (req, res) => {
  const hash = req.params.shareLink;
  const link = await Link.findOne({
    hash: hash,
  });
  if (!link) {
    res.status(400).json({
      message: "Incorrect links",
    });
    return;
  }
  const content = await Content.findOne({
    userId: link.userId,
  });
  const user = await User.findOne({
    _id: link.userId,
  });
  res.json({
    userName: user?.userName,
    content: content,
  });
});

connectDB()
  .then(() => {
    app.listen(3000, () => {
      console.log("sucessfully listing on port 3000");
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
