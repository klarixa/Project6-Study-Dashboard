<script>
  import Timetable from "$lib/Timetable.svelte";
  import Calander from "$lib/Calander.svelte";
  import Todo from "$lib/Todo.svelte";
  import Timer from "$lib/Timer.svelte";
  import Mood from "$lib/Mood.svelte";
  import TodaysFocus from "$lib/TodaysFocus.svelte";
  import Greeting from "$lib/Greeting.svelte";

  let theme = "light";

  function toggleTheme() {
    theme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", theme);
  }
</script>

<main>
  <!-- Theme Toggle -->
  <button class="theme-toggle" on:click={toggleTheme}>
    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
  </button>

  <Greeting />
  <TodaysFocus />
  <Mood />
  <Timer />
  <Todo />
  <Timetable />
  <Calander />
</main>

<style>
  /* ===================== */
  /* GLOBAL THEME VARIABLES */
  /* ===================== */

  :global(:root) {
    --bg-main: #fff6cf;
    --card-bg: #ffffff;

    --text-strong: #1e3a8a;
    --text-normal: #1e40af;
    --text-muted: #2563eb;
  }

  :global([data-theme="dark"]) {
    --bg-main: #0f172a;
    --card-bg: #020617;

    --text-strong: #bfdbfe;
    --text-normal: #93c5fd;
    --text-muted: #60a5fa;
  }

  /* ===================== */
  /* APP LAYOUT */
  /* ===================== */

  main {
    min-height: 100vh;
    padding: 2rem;
    background-color: var(--bg-main);
    display: grid;
    gap: 1.5rem;
    transition: background-color 0.3s ease;
  }

  /* ===================== */
  /* GLOBAL TEXT FIX */
  /* ===================== */

  :global(h1),
  :global(h2),
  :global(h3) {
    color: var(--text-strong);
  }

  :global(p),
  :global(span),
  :global(.time),
  :global(.activity),
  :global(.task span),
  :global(.weekday),
  :global(.week-label),
  :global(.subtitle),
  :global(.datetime) {
    color: var(--text-normal);
  }

  /* ===================== */
  /* THEME TOGGLE BUTTON */
  /* ===================== */

  .theme-toggle {
    align-self: flex-end;
    padding: 0.5rem 1rem;
    border-radius: 999px;
    border: none;
    cursor: pointer;
    background: var(--card-bg);
    color: var(--text-strong);
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    transition: background 0.3s, color 0.3s;
  }

  .theme-toggle:hover {
    opacity: 0.9;
  }
</style>