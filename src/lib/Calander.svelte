<script>
  const today = new Date()

  let view = "Month"
  let year = today.getFullYear()
  let month = today.getMonth()
  let weekBase = new Date(today)
  let selectedDate = today.getDate()
  let showView = false
  let activeMenu = null

  let events = {}

  const months = ["January","February","March","April","May","June","July","August","September","October","November","December"]
  const weekdays = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]
  const colors = ["#fde2e4","#e0f2fe","#dcfce7","#fef9c3","#ede9fe","#fae8ff"]

  function daysInMonth(y, m) {
    return new Date(y, m + 1, 0).getDate()
  }

  function startDay(y, m) {
    return new Date(y, m, 1).getDay()
  }

  function dateKey(y, m, d) {
    return `${y}-${m}-${d}`
  }

  function weekDates() {
    const start = new Date(weekBase)
    start.setDate(start.getDate() - start.getDay())
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return d
    })
  }

  function openDate(d) {
    selectedDate = d
    activeMenu = null
  }

  function addEvent() {
    const title = prompt("Event:")
    if (!title) return
    const key = dateKey(year, month, selectedDate)
    events = {
      ...events,
      [key]: [...(events[key] || []), { title, color: colors[Math.floor(Math.random() * colors.length)] }]
    }
  }

  function editEvent(key, i) {
    const val = prompt("Edit event", events[key][i].title)
    if (!val) return
    events = {
      ...events,
      [key]: events[key].map((e, idx) => idx === i ? { ...e, title: val } : e)
    }
    activeMenu = null
  }

  function deleteEvent(key, i) {
    const updated = events[key].filter((_, idx) => idx !== i)
    if (updated.length === 0) {
      const { [key]: _, ...rest } = events
      events = rest
    } else {
      events = { ...events, [key]: updated }
    }
    activeMenu = null
  }

  function prev() {
    if (view === "Month") {
      month--
      if (month < 0) {
        month = 11
        year--
      }
    } else {
      weekBase = new Date(weekBase.getFullYear(), weekBase.getMonth(), weekBase.getDate() - 7)
      year = weekBase.getFullYear()
      month = weekBase.getMonth()
      selectedDate = weekBase.getDate()
    }
  }

  function next() {
    if (view === "Month") {
      month++
      if (month > 11) {
        month = 0
        year++
      }
    } else {
      weekBase = new Date(weekBase.getFullYear(), weekBase.getMonth(), weekBase.getDate() + 7)
      year = weekBase.getFullYear()
      month = weekBase.getMonth()
      selectedDate = weekBase.getDate()
    }
  }

  function goToday() {
    weekBase = new Date(today)
    year = today.getFullYear()
    month = today.getMonth()
    selectedDate = today.getDate()
  }

  function isToday(d) {
    return d === today.getDate() && month === today.getMonth() && year === today.getFullYear()
  }

  function closeAll() {
    showView = false
    activeMenu = null
  }
</script>

<svelte:window on:click={closeAll} />

<div class="calendar">
  <h2 class="app-title">🗓️ Calendar</h2>

<header>
  <div class="left">
    <h2>{months[month]} {year}</h2>

    <div class="nav">
      <span on:click={prev}>‹</span>
      <span on:click={goToday}>Today</span>
      <span on:click={next}>›</span>
    </div>
  </div>

  <div class="view" on:click|stopPropagation>
    <span on:click={() => showView = !showView}>View ▾</span>

    {#if showView}
      <div class="dropdown">
        <div
          class:active={view === "Week"}
          on:click={() => (view = "Week", showView = false)}
        >
          Week
        </div>
        <div
          class:active={view === "Month"}
          on:click={() => (view = "Month", showView = false)}
        >
          Month
        </div>
      </div>
    {/if}
  </div>
</header>

  {#if view === "Month"}
    <div class="month">
      {#each weekdays as w}
        <div class="weekday">{w}</div>
      {/each}

      {#each Array(startDay(year, month)) as _}
        <div></div>
      {/each}

      {#each Array(daysInMonth(year, month)) as _, i}
        <div class="day" class:today={isToday(i + 1)} on:click={() => openDate(i + 1)}>
          <span>{i + 1}</span>
          {#if events[dateKey(year, month, i + 1)]}
            <div class="dot"></div>
          {/if}
        </div>
      {/each}
    </div>
  {:else}
    <div class="week">
      {#each weekDates() as d}
        <div class="week-col" on:click={() => {
          weekBase = new Date(d)
          year = d.getFullYear()
          month = d.getMonth()
          selectedDate = d.getDate()
        }}>
          <div class="week-label">{weekdays[d.getDay()]}</div>
          <div class="week-box">
            <div class="week-date" class:today={isToday(d.getDate())}>{d.getDate()}</div>
            {#if events[dateKey(d.getFullYear(), d.getMonth(), d.getDate())]}
              <div class="week-dot"></div>
            {/if}
          </div>
        </div>
      {/each}
    </div>
  {/if}

  {#if selectedDate}
    <div class="events">
      <h3>Event · {months[month]} {selectedDate}, {year}</h3>

      {#each events[dateKey(year, month, selectedDate)] || [] as e, i}
        <div class="event" style="background:{e.color}">
          <span>{e.title}</span>
          <span class="dots" on:click|stopPropagation={() => activeMenu = i}>⋮</span>

          {#if activeMenu === i}
            <div class="menu">
              <div on:click={() => editEvent(dateKey(year, month, selectedDate), i)}>Edit</div>
              <div class="danger" on:click={() => deleteEvent(dateKey(year, month, selectedDate), i)}>Delete</div>
            </div>
          {/if}
        </div>
      {/each}

      <button class="add" on:click={addEvent}>＋ Add event</button>
    </div>
  {/if}
</div>

<style>
.calendar {
  min-height: 100vh;
  padding: 2.5rem;
  background: #D1F2FF;
	border-radius: 30px;
  font-family: Poppins, system-ui;
}

.app-title {
  text-align: center;
  font-size: 1.6rem;
  margin-bottom: 1.2rem;
}

header {
  max-width: 900px;
  margin: 0 auto 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.left {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.left h2 {
  margin: 0;
}
	
.title {
  display: flex;
  align-items: center;
  gap: 1.2rem;
}

.nav span {
  font-size: 1.6rem;
  margin-right: 0.6rem;
  cursor: pointer;
}

.nav span:nth-child(2) {
  font-size: 0.95rem;
}

.view {
  position: relative;
  cursor: pointer;
  z-index: 100;
}

.dropdown {
  position: absolute;
  right: 0;
  top: 1.6rem;
  background: white;
  padding: 0.5rem;
  border-radius: 0.7rem;
  box-shadow: 0 10px 24px rgba(0,0,0,0.15);
}

.dropdown div {
  padding: 0.4rem 0.8rem;
  border-radius: 0.5rem;
}

.dropdown .active {
  color: lightskyblue;
  font-weight: 600;
}

.month {
  max-width: 900px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.7rem;
}

.weekday {
  text-align: center;
  font-size: 0.75rem;
  color: lightskyblue;
}

.day {
  background: white;
  border-radius: 1rem;
  padding: 0.85rem;
  text-align: right;
  cursor: pointer;
  position: relative;
}

.day.today {
  background: lightblue;
  color: white;
  font-weight: 600;
}

.dot {
  width: 6px;
  height: 6px;
  background: #7c3aed;
  border-radius: 50%;
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
}

.week {
  max-width: 1000px;
  margin: auto;
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.7rem;
}

.week-label {
  text-align: center;
  font-size: 0.75rem;
  color: #9ca3af;
  margin-bottom: 0.3rem;
}

.week-box {
  height: 150px;
  background: white;
  border-radius: 1.1rem;
  padding: 0.7rem;
  position: relative;
}

.week-date {
  width: 32px;
  height: 32px;
  border-radius: 999px;
  margin-left: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.week-date.today {
  background: lightblue;
  color: white;
}

.week-dot {
  width: 6px;
  height: 6px;
  background: #7c3aed;
  border-radius: 50%;
  position: absolute;
  top: 54px;
  right: 16px;
}

.events {
  max-width: 900px;
  margin: 2rem auto 0;
  background: white;
  padding: 1.4rem;
  border-radius: 1.3rem;
}

.event {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.55rem 0.75rem;
  border-radius: 0.6rem;
  margin-bottom: 0.45rem;
  position: relative;
}

.dots {
  cursor: pointer;
}

.menu {
  position: absolute;
  right: 0;
  top: 2rem;
  background: white;
  border-radius: 0.6rem;
  box-shadow: 0 8px 22px rgba(0,0,0,0.18);
}

.menu div {
  padding: 0.35rem 0.75rem;
}

.menu .danger {
  color: #dc2626;
}

.add {
  margin-top: 0.6rem;
  background: none;
  border: none;
  color: #83D2EC;
  cursor: pointer;
}
</style>