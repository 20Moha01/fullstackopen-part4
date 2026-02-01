import Blog from "../models/blog.js";
import User from "../models/user.js";
import blogsExamples from "../utils/blogsExamples.js";
import initialUsers from "../utils/usersExamples.js";

const getValidToken = async (api, url, userID = null) => {
  const randID = Math.floor(Math.random() * initialUsers.length);
  const userLogged = userID ? await getUser(userID) : initialUsers[randID];
  const result = await api
    .post(url)
    .send({
      username: userLogged.username,
      password: initialUsers.filter(
        (u) => u.username === userLogged.username,
      )[0].password,
    });
  return result.body.token;
};

const getUser = async (id) => {
  const user = await User.findById(id.toString());
  return user.toJSON();
};

const loadUsers = async (api, url) => {
  await User.deleteMany({});
  const promises = [];
  initialUsers.forEach((u) => {
    promises.push(api.post(url).send(u));
  });
  await Promise.all(promises);
};

const loadBlogs = async (api, url) => {
  await Blog.deleteMany({});
  const promises = [];
  for (let blog of blogsExamples.multipleBlogs) {
    const validToken = await getValidToken(api, "/api/login");
    promises.push(
      api.post(url).auth(validToken, { type: "bearer" }).send(blog),
    );
  }
  await Promise.all(promises);
};

const blogsInDB = async () => {
  const blogs = await Blog.find({});
  return blogs.map((b) => b.toJSON());
};

const usersInDB = async () => {
  const users = await User.find({});
  return users.map((u) => u.toJSON());
};

const randomBlog = async () => {
  const blogs = await blogsInDB();
  const randID = Math.floor(Math.random() * blogs.length);
  return blogs[randID];
};

const nonExistingId = async () => {
  const blog = new Blog({
    author: "Nobody",
    title: "I will be removed soon",
    url: "non-existing-url.com",
  });

  await blog.save();
  await blog.deleteOne();

  return blog._id.toString();
};

export default {
  blogsInDB,
  usersInDB,
  nonExistingId,
  randomBlog,
  getValidToken,
  loadUsers,
  loadBlogs,
};
