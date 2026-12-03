<script lang="ts">
  import { resolve } from '$app/paths';

  import Bubbletext from '@iconify-svelte/tabler/bubble-text';
  import Gymbag from '@iconify-svelte/game-icons/gym-bag';
  import Sunspear from '@iconify-svelte/game-icons/sun-spear';

  import Tag from './Tag.svelte';

  import Norden from '../lib/assets/Norden.webp';

  interface Post {
    id: string,
    topic: string,
    title: string,
    body: string,
    created: Date
  }

  interface Props {
    latestPosts: Post[],
    isPostsReady: boolean
  }

  let {
    latestPosts,
    isPostsReady = $bindable(false)
  }: Props = $props();
</script>

<div class="card">
  <Tag tag="POSTS" />
  <div
    class="
      flex flex-1 flex-col gap-2
      rounded-sm shadow-md bg-slate-700 p-2"
  >
    {#each latestPosts as { id, topic, title, created } (id)}
      <!-- important min-w -->
      <div class="flex flex-col min-w-60">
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
                onload={() => {
                  isPostsReady = true;
                }}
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
    <a
      class="text-center text-xs"
      href={resolve('posts')}
    >
      see all posts from Oskar
    </a>
  </div>
</div>
