import blogsExamples from "../utils/blogsExamples.js";
import { test, describe } from "node:test";
import assert from "node:assert";
import { totalLikes } from "../utils/list_helper.js";

describe("totalLikes works", () => {
  test("on a empty blog list", () => {
    assert.strictEqual(totalLikes(blogsExamples.emptyBlogs), 0);
  });
  test("on a single blog list", () => {
    assert.strictEqual(totalLikes(blogsExamples.singleBlog), 5);
  });
  test("on a multiple blog list", () => {
    assert.strictEqual(totalLikes(blogsExamples.multipleBlogs), 41);
  });
});
