import { db } from '#lib/server/db';
import { posts } from '#lib/server/db/schema';

export const load = async () => {
  // TODO: GET only three latest posts
  const allPosts = await db.select().from(posts);
  return {
    posts: allPosts
  };
};
