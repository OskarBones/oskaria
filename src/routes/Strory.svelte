<script>
  import GitHub from '@iconify-svelte/logos/github-icon';
  import Www from '@iconify-svelte/tabler/world-www';

  import Tag from './Tag.svelte';
</script>

<div class="card">
  <Tag tag="WEBSITE" />

  <div
    class="
      flex flex-1 flex-col justify-around gap-2 rounded-sm shadow-md
      bg-olive-600 bg-[url(/src/lib/assets/strory.png)] bg-no-repeat
      bg-blend-multiply bg-center bg-contain p-2 text-orange-100 font-strory"
  >
    <a
      // important min-w
      class="
        rounded-sm shadow-md bg-olive-800 py-5 px-1 min-w-65
        text-center text-xl text-shadow-md font-bold"
      href="https://official--strength-inventory--dlwys4lx2t96.code.run/gyms"
      rel="external"
      target="_blank"
    >
      strength inventory <span class="text-[10px]">PREVIEW</span>
    </a>
    <p class="text-center">
      Find and compare gyms by equipment, memberships and opening hours.
    </p>

    <div class="flex justify-evenly gap-1">
      <a
        class="flex rounded-sm shadow-md bg-orange-200 p-1"
        href="https://official--strength-inventory--dlwys4lx2t96.code.run/gyms"
        rel="external"
        target="_blank"
      >
        <Www style="color: black;" width="50" />
      </a>

      <a
        class="flex rounded-sm shadow-md bg-orange-200 p-1"
        href="https://github.com/OskarBones/strength-inventory"
        rel="external"
        target="_blank"
      >
        <GitHub width="50" />
      </a>
    </div>
  </div>
</div>
