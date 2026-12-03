import { db } from '#lib/server/db/index.js';
import { posts } from '#lib/server/db/schema.js';

export const load = async () => {
  const allPosts = await db.select().from(posts);
  return {
    posts: allPosts
  };
};
