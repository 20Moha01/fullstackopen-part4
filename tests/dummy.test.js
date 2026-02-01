import blogsCases from "../utils/blogsExamples.js";
import { test, describe } from "node:test";
import assert from "node:assert";
import { dummy } from "../utils/list_helper.js";

describe("Dummy returs one", () => {
  test("on an empty blog list", () => {
    assert.strictEqual(dummy(blogsCases.emptyBlogs), 1);
  });

  test("on a single blog list", () => {
    assert.strictEqual(dummy(blogsCases.singleBlog), 1);
  });

  test("on a multiple blogs list", () => {
    assert.strictEqual(dummy(blogsCases.multipleBlogs), 1);
  });
});
