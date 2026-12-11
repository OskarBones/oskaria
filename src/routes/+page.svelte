<script>
  import { blur } from 'svelte/transition';
  import { onMount } from 'svelte';

  import { resetVisiblePostCount } from './posts/state.svelte.js';

  import Norden from './Norden.svelte';
  import Posts from './Posts.svelte';
  import Quizlet from './Quizlet.svelte';
  import Strory from './Strory.svelte';

  let isNordenReady = $state(false);
  let isPostsReady = $state(true);

  let { data } = $props();
  const posts = $derived(data.posts);

  onMount(() => {
    resetVisiblePostCount();
  });
</script>

<!-- have Norden and Posts load assets -->
{#if !isNordenReady || !isPostsReady}
  <div class="hidden">
    <Norden bind:isNordenReady />
    <Posts
      latestPosts={posts
        .sort((a, b) => +b.created - +a.created)
        .slice(0, 3)}
      bind:isPostsReady
    />
  </div>
{/if}

{#if isNordenReady && isPostsReady}
  <div
    class="flex flex-1 flex-wrap justify-center gap-3 transition duration-400"
    transition:blur={{ duration: 500 }}
  >
    <Norden bind:isNordenReady />
    <Quizlet />
    <Strory />
    <Posts
      latestPosts={posts
        .sort((a, b) => +b.created - +a.created)
        .slice(0, 3)}
      bind:isPostsReady
    />
  </div>
{/if}
