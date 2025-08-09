import mongoose from "mongoose";

 const contentModel = new mongoose.Schema({
  title: String,
  link: String,
  tags: [{ type: mongoose.Types.ObjectId, ref: "Tag" }],
  type: String,
  userId: { type: mongoose.Types.ObjectId, ref: "User", require: true },
});


export const Content = mongoose.model("Content",contentModel)

