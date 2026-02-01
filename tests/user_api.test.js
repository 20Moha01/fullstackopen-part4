import { test, after, beforeEach, describe } from "node:test";
import assert from "node:assert";
import mongoose from "mongoose";
import supertest from "supertest";
import app from "../app.js";
import User from "../models/user.js";
import testHelper from "./test_helper.js";
import initialUsers from "../utils/usersExamples.js";

const api = supertest(app);

describe("Testing /api/users", () => {
  beforeEach(async () => {
    await testHelper.loadUsers(api, "/api/users");
  });
  test("Adding a valid user", async () => {
    const testUser = {
      username: "UserTest",
      name: "Test",
      password: "usertest",
    };

    await api
      .post("/api/users")
      .send(testUser)
      .expect(201)
      .expect("Content-Type", /application\//);

    const usersAfterInsertion = await testHelper.usersInDB();
    assert.strictEqual(usersAfterInsertion.length, initialUsers.length + 1);
  });

  test("Adding an invalid user [missing username]", async () => {
    const testUser = {
      username: "",
      name: "Test",
      password: "usertest",
    };

    await api
      .post("/api/users")
      .send(testUser)
      .expect(400)
      .expect("Content-Type", /application\//);

    const usersAfterInsertion = await testHelper.usersInDB();
    assert.strictEqual(usersAfterInsertion.length, initialUsers.length);
  });

  test("Adding an invalid user [password with less than 3 characters]", async () => {
    const testUser = {
      username: "UserTest",
      name: "Test",
      password: "aa",
    };

    await api
      .post("/api/users")
      .send(testUser)
      .expect(400)
      .expect("Content-Type", /application\//);

    const usersAfterInsertion = await testHelper.usersInDB();
    assert.strictEqual(usersAfterInsertion.length, initialUsers.length);
  });

  test("Adding an invalid user [repeated username]", async () => {
    const testUser = {
      username: initialUsers[0].username,
      name: "Test",
      password: "aa",
    };

    await api
      .post("/api/users")
      .send(testUser)
      .expect(400)
      .expect("Content-Type", /application\//);

    const usersAfterInsertion = await testHelper.usersInDB();
    assert.strictEqual(usersAfterInsertion.length, initialUsers.length);
  });
});

after(async () => mongoose.connection.close());
