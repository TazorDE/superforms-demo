<script lang="ts">
  import "../app.css";
  import favicon from "$lib/assets/favicon.svg";

  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
</svelte:head>

<div class="p-4">
  <a class="anchor" href="/">Home</a>
</div>
<hr class="hr" />

<div class="w-full h-full flex flex-col container mx-auto p-4">
  {@render children?.()}
</div>
