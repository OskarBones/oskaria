<script>
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  let { children } = $props();
  import './layout.css';

  import { resetVisiblePostCount } from './posts/state.svelte.js';

  import Caretdownfilled from '@iconify-svelte/tabler/caret-down-filled';
  import Caretupfilled from '@iconify-svelte/tabler/caret-up-filled';
  import Sunspear from '@iconify-svelte/game-icons/sun-spear';

  let innerHeight = $state(0);
  let innerWidth = $state(0);
  let headerSize = $derived(
    Math.max(Math.min(innerWidth * 0.25, innerHeight * 0.25), 100)
  );

  const navbarSize = 6;
  let navbarVisible = $state(false);
  const caretSize = '25px';

  let isMounted = $state(false);
  onMount(() => {
    isMounted = true;
  });
</script>

<svelte:window bind:innerHeight bind:innerWidth />

{#if isMounted}
  <div
    class="
      flex flex-col items-center min-h-dvh bg-slate-900 overflow-scroll"
  >
    <div class="fixed top-0 flex flex-col items-center z-1">
      <h1
        style:height="{headerSize}px"
        class="
          fixed top-0 flex flex-col justify-center items-center z-1 w-full
          bg-slate-950 text-center"
      >
        <a
          id="oskaria"
          style:font-size="{headerSize * 0.55}px"
          class="flex leading-none font-heading"
          href={resolve('/')}
          onclick={() => {
            resetVisiblePostCount();
          }}
        >
          <Sunspear width="{headerSize * 0.55}px" />SKARIA
        </a>
        <span
          id="by-oskar"
          style:font-size="{30}px"
          class="leading-none font-heading"
        >
          by Oskar Bones
        </span>
      </h1>

      <div
        style:margin-top="{headerSize - (navbarSize * 4)}px"
        style:transform={navbarVisible
          ? `translateY(${navbarSize * 4}px)`
          : 'translateY(0)'}
        class="flex flex-col transition"
      >
        <nav
          class="
            flex justify-evenly items-center px-3
            bg-slate-800 py-0.5 w-dvw h-6 font-heading"
        >
          <a
            class="
              rounded-sm bg-slate-700 px-3 cursor-pointer text-sm
              hover:bg-slate-600 active:hover:bg-slate-700"
            href={resolve('/posts')}
            onclick={() => navbarVisible = false}
          >
            POSTS
          </a>

          <a
            class="
              rounded-sm bg-slate-700 px-3 cursor-pointer text-sm
              hover:bg-slate-600 active:hover:bg-slate-700"
            href={resolve('/about')}
            onclick={() => {
              navbarVisible = false;
              resetVisiblePostCount();
            }}
          >
            ABOUT
          </a>
        </nav>

        <button
          class="
            flex self-center justify-center items-center
            border border-slate-950 rounded-b-sm bg-slate-800
            w-10 h-5 cursor-pointer
            hover:bg-slate-700 active:hover:bg-slate-800"
          onclick={() => {
            navbarVisible = !navbarVisible;
          }}
          type="button"
        >
          {#if !navbarVisible}
            <Caretdownfilled class="mb-0.5" width={caretSize} />
          {:else}
            <Caretupfilled width={caretSize} />
          {/if}
        </button>
      </div>
    </div>

    <div
      id="children"
      style:margin-top="{headerSize + (navbarSize * 4)}px"
      class="flex p-3 pt-6 w-full"
    >
      {@render children()}
    </div>
  </div>
{/if}
