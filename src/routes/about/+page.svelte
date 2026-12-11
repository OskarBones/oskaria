<script>
  import { onMount } from 'svelte';

  import { resetVisiblePostCount } from '../posts/state.svelte.js';

  onMount(() => {
    resetVisiblePostCount();
  });
</script>

<div class="flex flex-col gap-7 p-3 pt-4">
  <h2 class="text-3xl font-heading">About Oskaria</h2>

  <div class="flex flex-col gap-2">
    <h3 class="text-2xl font-heading">Attributions</h3>
    <ul class="ml-4 list-disc">
      <li>
        Oskaria logo is
        <a
          class="text-blue-500 dark:text-blue-400"
          // eslint-disable-next-line @stylistic/max-len
          href="https://github.com/game-icons/icons/blob/master/delapouite/sun-spear.svg"
          rel="noopener noreferrer"
          target="_blank"
        >
          sun-spear.svg
        </a> by
        <a
          class="text-blue-500 dark:text-blue-400"
          href="http://delapouite.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          Delapouite
        </a>, distributed as part of
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://game-icons.net/"
          rel="noopener noreferrer"
          target="_blank"
        >
          game-icons
        </a> under
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://creativecommons.org/licenses/by/3.0/"
          rel="noopener noreferrer"
          target="_blank"
        >
          CC BY 3.0 license
        </a>.
      </li>

      <li>
        Flags of the Nordic countries are distributed as part of
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://github.com/joypixels/emojione-legacy"
          rel="noopener noreferrer"
          target="_blank"
        >
          Emoji One version 1.0
        </a> under
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://creativecommons.org/licenses/by/4.0/"
          rel="noopener noreferrer"
          target="_blank"
        >
          CC BY 4.0 license
        </a>.
      </li>

      <li>
        strength inventory logo is
        <a
          class="text-blue-500 dark:text-blue-400"
          // eslint-disable-next-line @stylistic/max-len
          href="https://github.com/game-icons/icons/blob/master/delapouite/sun-spear.svg"
          rel="noopener noreferrer"
          target="_blank"
        >
          gym-bag.svg
        </a> by
        <a
          class="text-blue-500 dark:text-blue-400"
          href="http://delapouite.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          Delapouite
        </a>, distributed as part of
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://game-icons.net/"
          rel="noopener noreferrer"
          target="_blank"
        >
          game-icons
        </a> under
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://creativecommons.org/licenses/by/3.0/"
          rel="noopener noreferrer"
          target="_blank"
        >
          CC BY 3.0 license
        </a>.
      </li>
    </ul>

    <p>This website is powered by open-source software:</p>
    <ul class="ml-4 list-disc">
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://svelte.dev/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Svelte
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://vite.dev/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Vite
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://tsx.hirok.io/"
          rel="noopener noreferrer"
          target="_blank"
        >
          tsx
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://github.com/porsager/postgres"
          rel="noopener noreferrer"
          target="_blank"
        >
          Postgres.js
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://github.com/brianc/node-postgres"
          rel="noopener noreferrer"
          target="_blank"
        >
          node-postgres
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://orm.drizzle.team/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Drizzle
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://github.com/sindresorhus/globals"
          rel="noopener noreferrer"
          target="_blank"
        >
          globals
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://tailwindcss.com/"
          rel="noopener noreferrer"
          target="_blank"
        >
          tailwindcss
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://github.com/markedjs/marked"
          rel="noopener noreferrer"
          target="_blank"
        >
          Marked
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://eslint.org/"
          rel="noopener noreferrer"
          target="_blank"
        >
          ESLint
        </a>
      </li>
      <li>
        <a
          class="text-blue-500 dark:text-blue-400"
          href="https://typescript-eslint.io/"
          rel="noopener noreferrer"
          target="_blank"
        >
          typescript-eslint
        </a>
      </li>
    </ul>

    <p>Source code is publicly available on
      <a
        class="text-blue-500 dark:text-blue-400"
        href="https://github.com/OskarBones/oskaria"
        rel="noopener noreferrer"
        target="_blank"
      >
        GitHub
      </a>.
    </p>
  </div>

  <div class="flex flex-col gap-2">
    <h3 class="text-2xl font-heading">Support Oskar</h3>
    <p>
      If you find my work valuable,
      you can help keep things going with a donation.
      Thank you! &lt;3
    </p>
    <div class="flex gap-3 items-center mt-1">
      <iframe
        class="rounded-md"
        height="32"
        src="https://github.com/sponsors/OskarBones/button"
        title="Sponsor OskarBones"
        width="114"
      ></iframe>
      <a href="https://liberapay.com/OskarBones/donate">
        <img
          alt="Donate using Liberapay"
          src="https://liberapay.com/assets/widgets/donate.svg"
          width={88}
        />
      </a>
    </div>
  </div>
</div>
