<script>
  let activeMenu = null
  let activePicker = null

  const days = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday"
  ]

  let timetable = {
    Monday: [
      { time: "9:00 – 10:00", activity: "Study", color: "#fde2e4" },
      { time: "10:00 – 11:00", activity: "Break", color: "#fff1c1" }
    ],
    Tuesday: [],
    Wednesday: [],
    Thursday: [],
    Friday: [],
    Saturday: [],
    Sunday: []
  }

  function toggleMenu(day, index) {
    const key = `${day}-${index}`
    activeMenu = activeMenu === key ? null : key
    activePicker = null
  }

  function openColorPicker(day, index) {
    activePicker = `${day}-${index}`
    activeMenu = null
  }

  function closeMenu() {
    activeMenu = null
    activePicker = null
  }

  function editActivity(day, index) {
    const val = prompt("Edit activity", timetable[day][index].activity)
    if (val) timetable[day][index].activity = val
    closeMenu()
  }

  function editTime(day, index) {
    const val = prompt("Edit time", timetable[day][index].time)
    if (val) timetable[day][index].time = val
    closeMenu()
  }

  function deleteSlot(day, index) {
    timetable[day].splice(index, 1)
    timetable[day] = timetable[day]
    closeMenu()
  }

  function addSlot(day) {
    timetable[day] = [
      ...timetable[day],
      { time: "New Time", activity: "New Activity", color: "#c7d2fe" }
    ]
  }
</script>

<svelte:window on:click={closeMenu} />

<div class="wrapper">
  <div class="timetable-card">
    <header>
      <h2>📅 Weekly Timetable</h2>
    </header>

    <div class="week">
      {#each days as day}
        <div class="day-card">
          <h3>{day}</h3>

          {#each timetable[day] as slot, i}
            <div class="slot" style="background-color:{slot.color}">
              <div class="slot-text">
                <span class="time">{slot.time}</span>
                <span class="activity">{slot.activity}</span>
              </div>

              <div class="menu-wrapper" on:click|stopPropagation>
                <button class="dots" on:click={() => toggleMenu(day, i)}>⋮</button>

                {#if activeMenu === `${day}-${i}`}
                  <div class="menu">
                    <button on:click={() => editActivity(day, i)}>Edit activity</button>
                    <button on:click={() => editTime(day, i)}>Edit time</button>
                    <button on:click={() => openColorPicker(day, i)}>Change color</button>
                    <button class="danger" on:click={() => deleteSlot(day, i)}>Delete</button>
                  </div>
                {/if}

                {#if activePicker === `${day}-${i}`}
                  <div class="color-picker">
                    <input type="color" bind:value={slot.color} />
                    <div class="color-info">
                      <span class="swatch" style="background:{slot.color}"></span>
                      <span>{slot.color}</span>
                    </div>
                  </div>
                {/if}
              </div>
            </div>
          {/each}

          <button class="add-btn" on:click={() => addSlot(day)}>＋ Add</button>
        </div>
      {/each}
    </div>
  </div>
</div>

<style>
  .wrapper {
    padding: 1.5rem;
    font-family: "Poppins", system-ui, sans-serif;
  }

  .timetable-card {
    max-width: 1100px;
    margin: 2.5rem auto;
    padding: 2rem;
	  background: #D1F2FF;
    border-radius: 1.6rem;
    box-shadow: 0 10px 26px rgba(0, 0, 0, 0.08);
  }

  header {
    text-align: center;
    margin-bottom: 1.5rem;
  }

  header h2 {
    font-weight: 600;
    color: #1e3a8a;
  }

  .week {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
    gap: 1.5rem;
  }

  .day-card {
    background: #f8fafc;
    padding: 1rem;
    border-radius: 1.2rem;
  }

  h3 {
    text-align: center;
    margin-bottom: 0.8rem;
    font-weight: 600;
  }

  .slot {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.7rem;
    border-radius: 0.7rem;
    margin-bottom: 0.6rem;
  }

  .slot-text {
    display: flex;
    flex-direction: column;
  }

  .time {
    font-weight: 500;
  }

  .activity {
    font-size: 0.9rem;
  }

  .menu-wrapper {
    position: relative;
  }

  .dots {
    background: none;
    border: none;
    font-size: 1.2rem;
    cursor: pointer;
  }

  .menu {
    position: absolute;
    right: 0;
    top: 1.6rem;
    background: white;
    border-radius: 0.6rem;
    padding: 0.4rem;
    display: flex;
    flex-direction: column;
    min-width: 140px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
    z-index: 10;
  }

  .menu button {
    background: none;
    border: none;
    padding: 0.4rem 0.6rem;
    text-align: left;
    cursor: pointer;
    border-radius: 0.4rem;
  }

  .menu button:hover {
    background: #e5e7eb;
  }

  .menu .danger {
    color: #dc2626;
  }

  .color-picker {
    position: absolute;
    right: 0;
    top: 1.7rem;
    background: white;
    padding: 0.6rem;
    border-radius: 0.8rem;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.2);
    z-index: 12;
    display: grid;
    gap: 0.4rem;
  }

  .color-picker input {
    width: 100%;
    height: 36px;
    border: none;
    cursor: pointer;
  }

  .color-info {
    display: flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.75rem;
  }

  .swatch {
    width: 14px;
    height: 14px;
    border-radius: 50%;
  }

  .add-btn {
    width: 100%;
    margin-top: 0.4rem;
    border: none;
    background: transparent;
    color: #6b7280;
    cursor: pointer;
  }
</style>