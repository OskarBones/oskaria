<script>
  import Norden from './Norden.svelte';
  import Posts from './Posts.svelte';
  import Quizlet from './Quizlet.svelte';
  import Strory from './Strory.svelte';

  let isNordenReady = $state(false);
  let isPostsReady = $state(true);

  let { data } = $props();
  const posts = $derived(data.posts);
</script>

<div
  style:opacity={isNordenReady && isPostsReady
    ? '1'
    : '0'}
  class="flex flex-1 flex-wrap justify-center p-3 gap-3 transition duration-400"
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
