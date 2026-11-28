<script>
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  let { children } = $props();
  import './layout.css';
  import { page } from '$app/state';

  import Sunspear from '@iconify-svelte/game-icons/sun-spear';

  let innerHeight = $state(0);
  let innerWidth = $state(0);
  let headerSize = $derived(
    Math.max(Math.min(innerWidth * 0.25, innerHeight * 0.25), 100)
  );

  let isMounted = $state(false);
  onMount(() => {
    isMounted = true;
  });
</script>

<svelte:window bind:innerHeight bind:innerWidth />

{#if isMounted}
  <div class="flex flex-col min-h-dvh bg-slate-900 overflow-scroll">
    <h1
      style:height="{headerSize}px"
      class="
        fixed top-0 flex flex-col justify-center items-center w-full
        bg-slate-950 text-center"
    >
      <a
        id="oskaria"
        style:font-size="{headerSize * 0.55}px"
        class="flex leading-none font-heading"
        href={resolve('/')}
      >
        <Sunspear width="{headerSize * 0.55}px" />SKARIA
      </a>
      <span
        id="by-oskar"
        style:font-size="{30}px"
        class="leading-none font-heading"
      >
        by <a class="font-heading" href={resolve('/oskar')}>Oskar Bones</a>
      </span>
    </h1>

    <div
      id="children"
      style:margin-top="{headerSize}px"
      class="flex bg-slate-900"
    >
      {@render children()}
    </div>
  </div>
{/if}
