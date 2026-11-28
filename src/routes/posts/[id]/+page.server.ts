import { eq } from 'drizzle-orm';

import { db } from '#lib/server/db';
import { posts } from '#lib/server/db/schema';

export const load = async ({ params }) => {
  const post = await db.select().from(posts)
    .where(eq(posts.id, params.id));
  return {
    post: post[0]
  };
};
