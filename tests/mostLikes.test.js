import blogsCases from "../utils/blogsExamples.js";
import { test, describe } from "node:test";
import assert from "node:assert";
import { mostLikes } from "../utils/list_helper.js";

describe("mostLikes works", () => {
  test("on an empty blog list", () => {
    assert.strictEqual(mostLikes(blogsCases.emptyBlogs), undefined);
  });

  test("on a single blog list", () => {
    assert.deepEqual(mostLikes(blogsCases.singleBlog), {
      author: "Mohamed El Kanboui Bouaacha",
      likes: 5,
    });
  });

  test("on a multiple blogs list", () => {
    assert.deepEqual(mostLikes(blogsCases.multipleBlogs), {
      author: "Edsger W. Dijkstra",
      likes: 17,
    });
  });
});
