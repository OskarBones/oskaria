<script>
  import { resolve } from '$app/paths';

  import { resetVisiblePostCount } from '../state.svelte.js';

  import { marked } from 'marked';

  import NordenLink from '../../NordenLink.svelte';
  import StroryLink from '../../StroryLink.svelte';

  let { data } = $props();
</script>

{#snippet returnToPostsButton()}
  <a
    class="rounded-sm bg-blue-50 px-1 w-fit text-slate-950"
    href={resolve('/posts')}
  >
    view all posts
  </a>
{/snippet}

{#snippet returnToHomeButton()}
  <a
    class="rounded-sm bg-blue-50 px-1 w-fit text-slate-950"
    href={resolve('/')}
    onclick={() => {
      resetVisiblePostCount();
    }}
  >
    return Home
  </a>
{/snippet}

<div class="flex flex-col gap-3 w-full transition duration-400">
  <nav class="flex gap-3">
    {@render returnToPostsButton()}
    {@render returnToHomeButton()}
  </nav>

  {#await data.post}
    <p>Loading...</p>
  {:then post}
    {#if post}
      <div class="flex flex-col">
        <div class="flex justify-between">
          <p
            class="
              ml-0.5 rounded-t-sm bg-slate-500 py-0.5 px-1 w-fit
              text-xs font-heading"
          >
            {post.topic}
          </p>
          <p
            class="
              mr-0.5 rounded-t-sm bg-slate-600 py-0.5 px-1 w-23
              text-center text-xs font-heading"
          >
            {post.created.toDateString().slice(4)}
          </p>
        </div>
        <h1
          class="
            rounded-sm shadow-md p-2
            bg-{post.topic.replace(/ /g, '').toLowerCase()}
            text-2xl font-heading font-bold"
        >
          {post.title}
        </h1>
      </div>

      <div class="markdown">
        <!-- eslint-disable-next-line svelte/no-at-html-tags -->
        {@html marked.parse(post.body)}
      </div>

      {#if post.topic === 'Norden TOP 100'}
        <NordenLink />
      {:else if post.topic === 'strength inventory'}
        <StroryLink />
      {/if}
    {:else}
      <p>Post not found!</p>
    {/if}
  {:catch error}
    <p>Error loading the post: {error.message}</p>
  {/await}

  <nav class="flex gap-3">
    {@render returnToPostsButton()}
    {@render returnToHomeButton()}
  </nav>
</div>
