<script>
  import { auth } from "$lib/firebase"
  import { signInWithEmailAndPassword } from "firebase/auth"
  import { goto } from "$app/navigation"

  let email = ""
  let password = ""
  let error = ""

  async function login() {
    error = ""
    try {
      await signInWithEmailAndPassword(auth, email, password)
      goto("/")
    } catch (e) {
      error = e.message
    }
  }
</script>

<div class="auth-card">
  <h1>Welcome Back</h1>

  <input placeholder="Email" bind:value={email} />
  <input type="password" placeholder="Password" bind:value={password} />

  {#if error}
    <p class="error">{error}</p>
  {/if}

  <button on:click={login}>Log in</button>

  <p class="link">
    Don’t have an account?
    <a href="/signup">Sign up</a>
  </p>
</div>

<style>
.auth-card {
  max-width: 380px;
  margin: 5rem auto;
  padding: 2rem;
  background: white;
  border-radius: 1.6rem;
  box-shadow: 0 12px 28px rgba(0,0,0,0.12);
  text-align: center;
  font-family: Poppins, system-ui;
}

h1 {
  color: #1e3a8a;
  margin-bottom: 1rem;
}

input {
  width: 100%;
  padding: 0.6rem;
  margin-bottom: 0.8rem;
  border-radius: 0.7rem;
  border: 1px solid #93c5fd;
}

button {
  width: 100%;
  padding: 0.6rem;
  border-radius: 999px;
  border: none;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.error {
  color: #dc2626;
  font-size: 0.85rem;
  margin-bottom: 0.6rem;
}

.link {
  margin-top: 0.8rem;
  font-size: 0.85rem;
}
</style>