import { test, after, beforeEach, describe } from "node:test";
import assert from "node:assert";
import mongoose from "mongoose";
import supertest from "supertest";
import app from "../app.js";
import blogsExamples from "../utils/blogsExamples.js";
import testHelper from "./test_helper.js";

const api = supertest(app);

describe("Testing /api/blogs", () => {
  // Se ejecuta antes de cada prueba. Así nos aseguramos el mismo estado inicial de la BBDD antes de cada prueba
  beforeEach(async () => {
    await testHelper.loadUsers(api, "/api/users");
    await testHelper.loadBlogs(api, "/api/blogs");
  });

  test("blogs are returned as JSON", async () => {
    await api
      .get("/api/blogs")
      .expect(200)
      .expect("Content-Type", /application\/json/);
  });

  test("there are 7 blogs in total", async () => {
    const response = await api.get("/api/blogs");
    assert.strictEqual(
      response.body.length,
      blogsExamples.multipleBlogs.length,
    );
  });

  describe("Viewing a specific blog", () => {
    test("blog has id field instead of _id", async () => {
      const blogs = await api
        .get("/api/blogs")
        .expect(200)
        .expect("Content-Type", /application\/json/);
      const firstBlog = blogs.body[0];
      assert(
        Object.keys(firstBlog).includes("id") &&
          !Object.keys(firstBlog).includes("_id"),
      );
    });

    test(`"likes" field initialized to 0 if not specified`, async () => {
      const validToken = await testHelper.getValidToken(api, "/api/login");
      const newBlog = {
        title: "Powerbazinga Blogspot",
        author: "Powerbazinga",
        url: "https://powerbazinga.blogspot.com/",
      };

      const addedBlog = await api
        .post("/api/blogs")
        .auth(validToken, { type: "bearer" })
        .send(newBlog)
        .expect(201)
        .expect("Content-Type", /application\/json/);

      assert(addedBlog.body.likes === 0);
    });

    test("succeeds with a valid id", async () => {
      const randBlog = await testHelper.randomBlog();
      const blog = await api
        .get(`/api/blogs/${randBlog.id}`)
        .expect(200)
        .expect("Content-Type", /application\/json/);
    });

    test("fails with statusCode 404 if blog does not exist", async () => {
      const validNonExistingID = await testHelper.nonExistingId();
      await api.get(`/api/blogs/${validNonExistingID}`).expect(404);
    });

    test("fails with statusCode 400 if id is invalid", async () => {
      const invalidID = "0000";
      await api.get(`/api/blogs/${invalidID}`).expect(400);
    });
  });

  describe("addition of a new blog", () => {
    test("POST method works with valid data", async () => {
      const newBlog = {
        title: "Powerbazinga Blogspot",
        author: "Powerbazinga",
        url: "https://powerbazinga.blogspot.com/",
        likes: 450,
      };
      const validToken = await testHelper.getValidToken(api, "/api/login");
      await api
        .post("/api/blogs")
        .auth(validToken, { type: "bearer" })
        .send(newBlog)
        .expect(201)
        .expect("Content-Type", /application\/json/);

      const blogsAfterValidPOST = await testHelper.blogsInDB();

      assert.strictEqual(
        blogsAfterValidPOST.length,
        blogsExamples.multipleBlogs.length + 1,
      );
      const titles = blogsAfterValidPOST.map((b) => b.title);
      assert(titles.includes("Powerbazinga Blogspot"));
    });

    test("Lack of title, url or author fields should throw 400 status code", async () => {
      const newBlog = {
        title: "",
        author: "",
        url: "https://powerbazinga.blogspot.com/",
      };

      const validToken = await testHelper.getValidToken(api, "/api/login");
      await api
        .post("/api/blogs")
        .auth(validToken, { type: "bearer" })
        .send(newBlog)
        .expect(400);

      const blogsAfterInvalidPOST = await testHelper.blogsInDB();
      assert.strictEqual(
        blogsAfterInvalidPOST.length,
        blogsExamples.multipleBlogs.length,
      );
    });

    test("Addition of a blog does not work without a token", async () => {
      const newBlog = {
        title: "Powerbazinga Blogspot",
        author: "Powerbazinga",
        url: "https://powerbazinga.blogspot.com/",
        likes: 450,
      };
      await api
        .post("/api/blogs")
        .send(newBlog)
        .expect(401)
    });

  });

  describe("deletion of a blog", () => {
    test("DELETE method works if id is valid", async () => {
      const randBlog = await testHelper.randomBlog();
      const validToken = await testHelper.getValidToken(
        api,
        "/api/login",
        randBlog.user,
      );
      await api
        .delete(`/api/blogs/${randBlog.id}`)
        .auth(validToken, { type: "bearer" })
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const blogsAfterDeletion = await testHelper.blogsInDB();
      const ids = blogsAfterDeletion.map((b) => b.id.toString());
      assert(!ids.includes(randBlog));
    });

    test("DELETE not works if blog does not exist", async () => {
      const validNonExistingID = await testHelper.nonExistingId();
      const validToken = await testHelper.getValidToken(api, "/api/login");
      await api
        .delete(`/api/blogs/${validNonExistingID}`)
        .auth(validToken, { type: "bearer" })
        .expect(404);
    });
  });

  describe("Update of a blog", () => {
    test("PATCH method works if id is valid", async () => {
      const blogsBeforeUpdate = await testHelper.blogsInDB();
      const updatedBlog = { ...blogsBeforeUpdate[0], likes: 50 };
      await api
        .patch(`/api/blogs/${blogsBeforeUpdate[0].id}`)
        .send(updatedBlog)
        .expect(200)
        .expect("Content-Type", /application\/json/);

      const blogsAfterUpdate = await testHelper.blogsInDB();
      assert.strictEqual(blogsAfterUpdate[0].likes, 50);
    });

    test("PATCH method does not work if the blog does not exist", async () => {
      const validNonExistingID = await testHelper.nonExistingId();
      const updatedBlog = {};
      await api
        .patch(`/api/blogs/${validNonExistingID}`)
        .send(updatedBlog)
        .expect(404);
    });
  });
});

after(async () => {
  mongoose.connection.close();
});
