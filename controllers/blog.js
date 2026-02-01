import express from "express";
import Blog from "../models/blog.js";
import middlewares from "../utils/middlewares.js";

const blogRouter = express.Router();

blogRouter.get("/", async (request, response) => {
  const blogs = await Blog.find({}).populate("user", {
    username: 1,
    name: 1,
    id: 1,
  });
  response.status(200).json(blogs);
});

blogRouter.get(`/:id`, async (request, response) => {
  const blog = await Blog.findById(request.params.id);
  if (!blog) return response.status(404).end();
  response.status(200).json(blog);
});

// Fíjate en que especificamos el middleware que se va a usar
// en este método HTTP
blogRouter.post("/", middlewares.userExtractor, async (request, response) => {
  const body = request.body;
  const user = request.user;
  
  const blog = new Blog({
    title: body.title,
    author: body.author,
    user: user._id,
    url: body.url,
    likes: body.likes,
  });

  const savedBlog = await blog.save();

  user.blogs = user.blogs.concat(savedBlog._id);
  await user.save();

  response.status(201).json(savedBlog);
});

blogRouter.patch("/:id", async (request, response) => {
  const id = request.params.id;
  const update = request.body;
  const blog = await Blog.findByIdAndUpdate(id, update, {
    new: true,
    runValidators: true,
    context: "query",
  });
  if (!blog) return response.status(404).end();
  response.status(200).json(blog);
});

// Fíjate en que especificamos el middleware que se va a usar
// en este método HTTP
blogRouter.delete(
  "/:id",
  middlewares.userExtractor,
  async (request, response) => {
    const user = request.user;

    const blog = await Blog.findById(request.params.id);
    if (!blog) return response.status(404).json({ error: "blog not found" });

    if (user.id !== blog.user._id.toString())
      return response.status(401).json({ error: "unauthorized operation" });

    user.blogs = user.blogs.filter((b) => b._id.toString() !== blog.id);
    await user.save();

    await Blog.findByIdAndDelete(request.params.id);
    response.status(200).json(blog);
  },
);

export default blogRouter;
