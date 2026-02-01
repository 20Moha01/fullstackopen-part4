import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: true },
  // Especificamos el tipo (Un Objeto ID de mongo) y la referencia a la colección User
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  url: { type: String, required: true },
  likes: {
    type: Number,
    default: 0,
  },
});

blogSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
