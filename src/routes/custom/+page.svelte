<script lang="ts">
  import { onMount } from "svelte";
  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();
  let form: HTMLFormElement;

  // This is quite an ugly workaround to set the input values. Binding is more precise and useful
  onMount(() => {
    form.childNodes.forEach((element) => {
      if (element.nodeName === "LABEL") {
        element.childNodes.forEach((child) => {
          if (child.nodeName === "INPUT") {
            const input = child as HTMLInputElement;
            if (Object.keys(data.form).includes(input.name)) {
              // @ts-ignore
              input.value = data.form[input.name];
            }
          }
        });
      }
    });
  });
</script>

<form class="flex flex-col gap-2" method="POST" bind:this={form}>
  <label class="label" for="name">
    <span class="label-text">Name</span>
    <input class="input" type="text" name="name" />
  </label>
  <label class="label" for="email">
    <span class="label-text">E-Mail</span>
    <input class="input" type="email" name="email" />
  </label>
  <label class="label" for="password">
    <span class="label-text">Password</span>
    <input class="input" type="password" name="password" />
  </label>
  <div class="flex justify-end">
    <button class="btn preset-filled" type="submit">Submit</button>
  </div>
</form>
