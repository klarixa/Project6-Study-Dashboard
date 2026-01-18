<script>
  let focus = "Finish my most important task"
  let editing = false
  let done = false

  function save(e) {
    focus = e.target.value
    editing = false
  }
</script>

<div class="focus-card">
  <h2 class="title">Today’s Focus</h2>

  <div class="focus-box {done ? 'done' : ''}">
    <button class="check" on:click={() => (done = !done)}>
      {done ? "✓" : ""}
    </button>

    {#if editing}
      <input
        class="input"
        value={focus}
        autofocus
        on:blur={save}
        on:keydown={(e) => e.key === "Enter" && save(e)}
      />
    {:else}
      <span class="text" on:click={() => (editing = true)}>
        {focus}
      </span>
    {/if}
  </div>
</div>

<style>
.focus-card {
  max-width: 900px;
  margin: 0 auto 2rem;
  padding: 1.6rem;
  background: white;
  border-radius: 1.6rem;
  box-shadow: 0 10px 26px rgba(0,0,0,0.08);
  font-family: "Poppins", system-ui, sans-serif;
}

.title {
  text-align: center;
  font-size: 1.3rem;
  margin-bottom: 1.2rem;
  font-weight: 600;
  color: #1e3a8a;
}

.focus-box {
  display: flex;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem 1.2rem;
  background: #eff6ff;
  border-radius: 1.2rem;
  cursor: text;
}

.focus-box.done {
  background: #e0f2fe;
}

.check {
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: 2px solid #2563eb;
  background: white;
  color: #2563eb;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
}

.focus-box.done .check {
  background: #2563eb;
  color: white;
}

.text {
  font-size: 1rem;
  color: #1f2937;
  flex: 1;
}

.focus-box.done .text {
  text-decoration: line-through;
  color: #60a5fa;
}

.input {
  flex: 1;
  border: none;
  background: transparent;
  font-size: 1rem;
  font-family: inherit;
  outline: none;
  color: #1f2937;
}
</style>