<script>
  import Spotify from '@iconify-svelte/logos/spotify';

  import Tag from './Tag.svelte';

  import Norden from '../lib/assets/Norden.webp';

  let { isNordenReady = $bindable(false) } = $props();
</script>

<div class="card">
  <Tag tag="PLAYLIST" />

  <div
    class="
      flex flex-1 flex-col justify-around gap-2
      rounded-sm shadow-md bg-green-950 p-2"
  >
    <p class="text-center">
      Need a pop playlist? The Nordics got you covered with weekly updates!
    </p>
    <a
      // important min-w
      // max-h-22 matches the image's height of 80
      class="flex flex-1 items-center gap-1 rounded-sm shadow-md
        bg-green-900 p-1 min-w-60 max-h-22"
      // eslint-disable-next-line @stylistic/max-len
      href="https://open.spotify.com/playlist/22sZf3c0JK7BnmXQeuC9Ql?si=0e647393554a4e61"
      rel="external"
      target="_blank"
    >
      <div class="h-20 w-20">
        <enhanced:img
          class="rounded-sm shadow-md"
          alt="Flag of the Nordic Council"
          onload={() => isNordenReady = true}
          src={Norden}
          width="80px"
        ></enhanced:img>
      </div>
      <div
        // max-h-20 matches the image's height of 80
        class="
          flex flex-1 flex-col gap-1 px-1 max-h-20 text-center text-nowrap"
      >
        <p class="w-full text-shadow-md font-bold">Norden TOP 100</p>
        <p class="text-sm">by Oskar Bones</p>
      </div>
    </a>
    <a
      // important min-w
      // max-h-12 matches the image's height of 40
      class="flex flex-1 items-center gap-1 rounded-sm shadow-md
        bg-green-900 p-1 min-w-60 max-h-12"
      // eslint-disable-next-line @stylistic/max-len
      href="https://open.spotify.com/playlist/7mU6v4E8kDx214UkxYBT0r?si=d7f34f987ec6423a&pt=42b86498ecdf57a4823d45743fa585f7"
      rel="external"
      target="_blank"
    >
      <div class="h-10 w-10">
        <enhanced:img
          class="rounded-sm shadow-md"
          alt="Flag of the Nordic Council"
          src={Norden}
          width="40px"
        ></enhanced:img>
      </div>
      <div
        // max-h-10 matches the image's height of 40
        class="
          flex flex-1 flex-col gap-1 px-1 max-h-10 text-center text-nowrap"
      >
        <p class="w-full text-shadow-md">Norden Music Videos</p>
      </div>
    </a>
    <Spotify class="self-center" width="75" />
  </div>
</div>
