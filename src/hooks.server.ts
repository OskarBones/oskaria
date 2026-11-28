import type { Handle } from '@sveltejs/kit/hooks';

export function handleError ({ error }) {
  console.error(error.stack);
  /* use this function for sending data to an error logging service */

  return {
    message: 'unexpected error occurred'
  };
}

export const handle: Handle = async ({ event, resolve }) => {
  return resolve(event, {
    preload: (asset) => {
      if (asset.type === 'font') {
        return asset.path === 'src/fonts/*.woff2';
      }

      return true;
    }
  });
};
