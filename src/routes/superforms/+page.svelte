<script lang="ts">
  import type { PageProps } from "./$types";
  import { superForm } from "sveltekit-superforms";

  let { data }: PageProps = $props();

  const { form, enhance } = superForm(data.form);
</script>

<form class="flex flex-col gap-2" use:enhance method="POST">
  <label class="label" for="name">
    <span class="label-text">Name</span>
    <input class="input" type="text" name="name" bind:value={$form.name} />
  </label>
  <label class="label" for="email">
    <span class="label-text">E-Mail</span>
    <input class="input" type="email" name="email" bind:value={$form.email} />
  </label>
  <label class="label" for="password">
    <span class="label-text">Password</span>
    <input
      class="input"
      type="password"
      name="password"
      bind:value={$form.password}
    />
  </label>
  <div class="flex justify-end">
    <button class="btn preset-filled" type="submit">Submit</button>
  </div>
</form>
