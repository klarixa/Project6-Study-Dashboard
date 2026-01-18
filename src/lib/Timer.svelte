<script>
  import { onMount } from "svelte"

  let focusMinutes = 25
  let breakMinutes = 5

  let mode = "focus"
  let timeLeft = focusMinutes * 60
  let running = false
  let interval
  let alarm

  onMount(() => {
    alarm = new Audio("https://actions.google.com/sounds/v1/alarms/alarm_clock.ogg")
  })

  function format(sec) {
    const m = Math.floor(sec / 60).toString().padStart(2, "0")
    const s = (sec % 60).toString().padStart(2, "0")
    return `${m}:${s}`
  }

  function start() {
    if (running) return
    running = true

    interval = setInterval(() => {
      if (timeLeft > 0) {
        timeLeft--
      } else {
        alarm.play()
        switchMode()
      }
    }, 1000)
  }

  function pause() {
    running = false
    clearInterval(interval)
  }

  function reset() {
    pause()
    timeLeft = (mode === "focus" ? focusMinutes : breakMinutes) * 60
  }

  function switchMode() {
    pause()
    mode = mode === "focus" ? "break" : "focus"
    timeLeft = (mode === "focus" ? focusMinutes : breakMinutes) * 60
    start()
  }

  $: if (!running) {
    timeLeft = (mode === "focus" ? focusMinutes : breakMinutes) * 60
  }
</script>

<div class="timer-card">
  <div class="title">🍅 Pomodoro Timer</div>

  <div class="time">{format(timeLeft)}</div>

  <div class="mode">
    {mode === "focus" ? "Focus" : "Break"}
  </div>

  <div class="actions">
    <button on:click={start}>Start</button>
    <button on:click={pause}>Pause</button>
    <button on:click={reset}>Reset</button>
  </div>

  <div class="settings">
    <div>
      <label>Focus</label>
      <input type="number" min="1" bind:value={focusMinutes} />
    </div>

    <div>
      <label>Break</label>
      <input type="number" min="1" bind:value={breakMinutes} />
    </div>
  </div>
</div>

<style>
.timer-card {
  background: white;
  padding: 2rem;
  border-radius: 1.6rem;
  box-shadow: 0 12px 28px rgba(0,0,0,0.08);
  max-width: 340px;
  margin: 2rem auto;
  font-family: Poppins, system-ui;
}

.title {
  font-size: 1.1rem;
  font-weight: 600;
  text-align: center;
  margin-bottom: 0.6rem;
  color: #1e3a8a;
}

.time {
  font-size: 3.4rem;
  font-weight: 600;
  text-align: center;
  color: #2563eb;
}

.mode {
  font-size: 0.85rem;
  text-align: center;
  color: #6b7280;
  margin-bottom: 1.4rem;
}

.actions {
  display: flex;
  justify-content: space-between;
  gap: 0.6rem;
  margin-bottom: 1.2rem;
}

.actions button {
  flex: 1;
  border: none;
  padding: 0.5rem;
  border-radius: 0.7rem;
  cursor: pointer;
  background: #e0f2fe;
  color: #1d4ed8;
  font-weight: 500;
}

.actions button:hover {
  background: #bae6fd;
}

.settings {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.settings div {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.settings label {
  font-size: 0.7rem;
  color: #6b7280;
  margin-bottom: 0.3rem;
}

.settings input {
  width: 100%;
  height: 38px;
  border: none;
  border-radius: 999px;
  background: #eff6ff;
  text-align: center;
  font-size: 0.9rem;
  font-weight: 500;
  outline: none;
}
</style>