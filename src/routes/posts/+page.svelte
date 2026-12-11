<script>
  import { blur, slide } from 'svelte/transition';
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';

  import {
    getVisiblePostCount,
    incrementVisiblePostCount
  } from './state.svelte.js';

  import Bubbletext from '@iconify-svelte/tabler/bubble-text';
  import Gymbag from '@iconify-svelte/game-icons/gym-bag';
  import Sunspear from '@iconify-svelte/game-icons/sun-spear';

  import Norden from '../../lib/assets/Norden.webp';

  let visiblePostCount = $derived(getVisiblePostCount());
  function addVisiblePost () {
    incrementVisiblePostCount();
  }
  let desiredPostCount = $state(5);

  // Give image assets time to load before showing the posts.
  // The images set this to 0 after loading.
  let transitionDelay = $state(250);

  let { data } = $props();
  const posts = $derived(data.posts.sort((a, b) => +b.created - +a.created));
  const totalPostCount = $derived(data.posts.length);
  const visiblePosts = $derived(posts.slice(0, visiblePostCount));

  onMount(() => {
    if (visiblePostCount === 0) {
      incrementVisiblePostCount();
      // addVisiblePost() called again by onintroend
    }
  });
</script>

<div
  /* important min-w */
  class="
    flex flex-col items-center gap-3 w-full min-w-60"
>
  <h1 class="text-2xl font-heading font-bold">
    Posts by Oskar
  </h1>

  <!--
  Load the image assets and then remove the transition delay,
  which is manually given a value in <script>.
  -->
  <enhanced:img
    class="hidden"
    alt="blog img"
    onload={() => {
      transitionDelay = 0;
    }}
    src={Norden}
  ></enhanced:img>

  {#each visiblePosts as { id, topic, title, created } (id)}
    <div
      class="flex flex-col w-full max-w-150"
      onintroend={(() => {
        if (visiblePostCount < desiredPostCount) {
          addVisiblePost();
        }
      })}
      in:slide={{ delay: transitionDelay, duration: 300 }}
      out:blur
    >
      <div class="flex justify-between">
        <p
          class="
            ml-0.5 rounded-t-sm bg-slate-500 py-0.5 px-1 w-fit
            text-xs font-heading"
        >
          {topic}
        </p>
        <p
          class="
            mr-0.5 rounded-t-sm bg-slate-600 py-0.5 px-1 w-23
            text-center text-xs font-heading"
        >
          {created.toDateString().slice(4)}
        </p>
      </div>

      <a
        class="
          flex rounded-sm shadow-md p-1 text-sm
          bg-{topic.replace(/ /g, '').toLowerCase()}"
        href={resolve('/posts/[id]', {
          id: id
        })}
      >
        <div class="rounded-sm h-15 w-15">
          {#if topic === 'strength inventory'}
            <Gymbag class="rounded-sm bg-orange-200 text-black" />
          {:else if topic === 'Norden TOP 100'}
            <enhanced:img
              class="rounded-sm"
              alt="blog img"
              src={Norden}
              width="60px"
            ></enhanced:img>
          {:else if topic === 'Oskaria'}
            <Sunspear class="rounded-sm bg-slate-900 text-blue-50" />
          {:else}
            <Bubbletext class="rounded-sm bg-blue-50 text-black" />
          {/if}
        </div>
        <p class="flex flex-1 self-center mx-1">{title}</p>
      </a>
    </div>
  {/each}

  <button
    class="cursor-pointer"
    hidden={desiredPostCount === totalPostCount}
    onclick={() => {
      addVisiblePost();
      desiredPostCount = Math.min(desiredPostCount + 5, totalPostCount);
      // addVisiblePost() called again by onintroend
    }}
    type="button"
  >
    show more
  </button>
</div>
