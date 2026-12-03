<script>
  import Quizlet from '@iconify-svelte/thesvg-color/quizlet';

  import Tag from './Tag.svelte';

  let { isNordenReady = $bindable(false) } = $props();
</script>

<div class="card">
  <Tag tag="ENGLISH" />

  <div
    class="
      flex flex-1 flex-col justify-evenly gap-2
      rounded-sm shadow-md bg-olive-50 p-2 text-gray-800"
  >
    <p class="flex flex-col gap-2 text-center">
      <span class="font-bold">Hey, fellow non-native user of English!</span>
      <span>Yes, you!</span>
      <span>
        I created a set of flashcards on Quizlet to help us expand our vocab.
      </span>
      <span>Give it a few minutes per day and feel the progress.</span>
    </p>
    <a
      // important min-w
      // max-h-20 matches the icon's height
      class="
        flex flex-1 items-center gap-1 rounded-sm shadow-[0px_0px_25px_-10px]
        bg-white p-1 min-w-80 max-h-20"
      // eslint-disable-next-line @stylistic/max-len
      href="https://quizlet.com/1053669404/english-vocabulary-builder-b2-c1-flash-cards/"
      rel="external"
      target="_blank"
    >
      <!-- ICON -->
      <div class="h-20 min-w-20">
        <Quizlet class="p-1" />
      </div>
      <div
        // max-h-20 matches the icon's height
        class="
          flex flex-1 flex-col gap-1 px-1 max-h-20 text-center"
      >
        <p class="w-full font-extrabold">English Vocabulary Builder</p>
        <p class="w-full font-extrabold">B2-C1</p>
      </div>
    </a>
  </div>
</div>
