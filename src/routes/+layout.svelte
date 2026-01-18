<script>
  import { onMount } from "svelte"
  import { browser } from "$app/environment"
  import { goto } from "$app/navigation"
  import { page } from "$app/stores"
  import { auth } from "$lib/firebase"
  import { onAuthStateChanged } from "firebase/auth"

  onMount(() => {
    if (!browser) return

    onAuthStateChanged(auth, (user) => {
      const path = $page.url.pathname

      if (!user && path !== "/login" && path !== "/signup") {
        goto("/login")
      }
    })
  })
</script>

<slot />