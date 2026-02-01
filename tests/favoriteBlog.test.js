import { test, describe } from "node:test";
import assert from "node:assert";
import blogsExamples from "../utils/blogsExamples.js";
import { favoriteBlog } from "../utils/list_helper.js";

describe("favoriteBlog works", () => {
  test("on a empty blog list", () => {
    assert.strictEqual(favoriteBlog(blogsExamples.emptyBlogs), undefined);
  });
  test("on a single blog list", () => {
    assert.deepEqual(favoriteBlog(blogsExamples.singleBlog), {
      title: "My first blog",
      author: "Mohamed El Kanboui Bouaacha",
      likes: 5,
    });
  });
  test("on a multiple blogs list", () => {
    assert.deepEqual(favoriteBlog(blogsExamples.multipleBlogs), {
      title: "Canonical string reduction",
      author: "Edsger W. Dijkstra",
      likes: 12,
    });
  });
});
