export const dummy = (blogs) => 1;

export const totalLikes = (blogs) => {
  return blogs.reduce((acc, blog) => acc + blog.likes, 0);
};

export const favoriteBlog = (blogs) => {
  if (blogs.length == 0) return undefined;
  if (blogs.length == 1)
    return {
      title: blogs[0].title,
      author: blogs[0].author,
      likes: blogs[0].likes,
    };

  let mostLiked = {};
  let maxLikes = -Infinity;

  for (let blog of blogs) {
    if (blog.likes > maxLikes) {
      mostLiked = { title: blog.title, author: blog.author, likes: blog.likes };
      maxLikes = blog.likes;
    }
  }

  return mostLiked;
};

export const mostBlogs = (blogs) => {
  let authorWithMostBlogs = undefined;
  let maxBlogs = -Infinity;
  const authorsAndBlogsNumber = {};

  for (let blog of blogs) {
    authorsAndBlogsNumber[blog.author] === undefined
      ? (authorsAndBlogsNumber[blog.author] = 1)
      : (authorsAndBlogsNumber[blog.author] += 1);

    if (maxBlogs < authorsAndBlogsNumber[blog.author]) {
      maxBlogs = authorsAndBlogsNumber[blog.author];
      authorWithMostBlogs = {
        author: blog.author,
        blogs: authorsAndBlogsNumber[blog.author],
      };
    }
  }
  return authorWithMostBlogs;
};

export const mostLikes = (blogs) => {
  let authorWithMostLikes = undefined;
  let maxLikes = -Infinity;
  const authorsAndLikes = {};

  for (let blog of blogs) {
    authorsAndLikes[blog.author] === undefined
      ? (authorsAndLikes[blog.author] = blog.likes)
      : (authorsAndLikes[blog.author] += blog.likes);

    if (maxLikes < authorsAndLikes[blog.author]) {
      maxLikes = authorsAndLikes[blog.author];
      authorWithMostLikes = {
        author: blog.author,
        likes: authorsAndLikes[blog.author],
      };
    }
  }
  return authorWithMostLikes;
};
