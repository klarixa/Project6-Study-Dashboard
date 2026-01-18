<script>
  const moods = [
    { label: "Happy", emoji: "😄" },
    { label: "Good", emoji: "😊" },
    { label: "Okay", emoji: "😐" },
    { label: "Low", emoji: "😕" },
    { label: "Tired", emoji: "😫" }
  ]

  let selectedMood = null

  function pickMood(index) {
    selectedMood = index
  }
</script>

<div class="mood-card">
  <h2 class="title">How are you feeling today?</h2>

  <div class="moods">
    {#each moods as mood, i}
      <button
        class="mood {selectedMood === i ? 'active' : ''}"
        on:click={() => pickMood(i)}
        aria-label={mood.label}
      >
        <span class="emoji">{mood.emoji}</span>
        <span class="label">{mood.label}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  .mood-card {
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
  margin-bottom: 1.4rem;
  font-weight: 600;
  color: #1e3a8a;
}

.moods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 1rem;
}

.mood {
  border: none;
  background: #eff6ff;
  border-radius: 1.2rem;
  padding: 1rem 0.6rem;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  transition: transform 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
}

.mood:hover {
  transform: translateY(-2px);
  background: #dbeafe;
}

.mood.active {
  background: #e0f2fe;
  box-shadow: 0 0 0 2px #2563eb inset;
}

.emoji {
  font-size: 1.8rem;
}

.label {
  font-size: 0.8rem;
  color: #1f2937;
}
</style>