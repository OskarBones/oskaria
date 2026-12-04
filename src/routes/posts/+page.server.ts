import { db } from '#lib/server/db/index.js';

export const load = async () => {
  const allPosts = db.query.posts.findMany();
  allPosts.catch(() => {});

  return {
    posts: await allPosts
  };
};
