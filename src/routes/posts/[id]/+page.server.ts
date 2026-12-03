import { db } from '#lib/server/db/index.js';

export const load = async ({ params }) => {
  const post = db.query.posts.findFirst({
    where: (posts, { eq }) => eq(posts.id, params.id)
  });

  post.catch(() => {});

  return {
    post: await post
  };
};
