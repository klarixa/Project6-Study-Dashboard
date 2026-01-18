<script>
  const quotes = [
    "Small steps every day lead to big results.",
    "Focus on progress, not perfection.",
    "Do one thing at a time, and do it well.",
    "Your future self will thank you.",
    "Consistency beats motivation.",
    "Make today count.",
    "You are capable of more than you think."
  ]

  let now = new Date()

  setInterval(() => {
    now = new Date()
  }, 1000)

  function getGreeting(hour) {
    if (hour < 12) return "Good morning"
    if (hour < 17) return "Good afternoon"
    if (hour < 21) return "Good evening"
    return "Good night"
  }

  const todayKey = new Date().toDateString()
  const dailyQuote =
    quotes[
      todayKey
        .split("")
        .reduce((a, c) => a + c.charCodeAt(0), 0) % quotes.length
    ]

  function formatDate(date) {
    return date.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    })
  }

  function formatTime(date) {
    return date.toLocaleTimeString(undefined, {
      hour: "2-digit",
      minute: "2-digit"
    })
  }
</script>

<div class="greeting">
  <h1>{getGreeting(now.getHours())} ✨</h1>

  <p class="subtitle">
    Let’s focus and make today productive
  </p>

  <p class="quote">“{dailyQuote}”</p>

  <p class="datetime">
    {formatDate(now)} · {formatTime(now)}
  </p>
</div>

<style>
.greeting {
  text-align: center;
  margin-bottom: 2.5rem;
  font-family: "Poppins", system-ui, sans-serif;
}

h1 {
  font-size: 2.2rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
  color: #1e3a8a;
}

.subtitle {
  font-size: 1rem;
  color: #3b82f6;
  margin-bottom: 1.2rem;
}

.quote {
  font-size: 0.95rem;
  font-style: italic;
  color: #2563eb;
  margin-bottom: 0.6rem;
}

.datetime {
  font-size: 0.8rem;
  color: #60a5fa;
}
</style>