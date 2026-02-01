import blogsCases from "../utils/blogsExamples.js";
import { test, describe } from "node:test";
import assert from "node:assert";
import { mostBlogs } from "../utils/list_helper.js";

describe("mostBlogs works", () => {
  test("on an empty blog list", () => {
    assert.strictEqual(mostBlogs(blogsCases.emptyBlogs), undefined);
  });

  test("on a single blog list", () => {
    assert.deepEqual(mostBlogs(blogsCases.singleBlog), {
      author: "Mohamed El Kanboui Bouaacha",
      blogs: 1,
    });
  });

  test("on a multiple blogs list", () => {
    assert.deepEqual(mostBlogs(blogsCases.multipleBlogs), {
      author: "Robert C. Martin",
      blogs: 3,
    });
  });
});
