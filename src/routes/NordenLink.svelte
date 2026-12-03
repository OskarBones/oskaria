<script>
  import Norden from '../lib/assets/Norden.webp';

  let { isImageLoaded = $bindable(false) } = $props();
</script>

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
  <div class="h-20 min-w-20">
    <enhanced:img
      class="rounded-sm shadow-md"
      alt="Flag of the Nordic Council"
      onload={() => isImageLoaded = true}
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
