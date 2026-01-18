<script>
  let activeMenu = null
  let activePicker = null
  let text = ""

  let todos = [
    { text: "Study Math", done: false, color: "#dbeafe" },
    { text: "Finish Homework", done: false, color: "#e0f2fe" }
  ]

  function addTodo() {
    if (!text.trim()) return
    todos = [
      ...todos,
      { text, done: false, color: "#e0f2fe" }
    ]
    text = ""
  }

  function toggleMenu(i) {
    activeMenu = activeMenu === i ? null : i
    activePicker = null
  }

  function openPicker(i) {
    activePicker = i
    activeMenu = null
  }

  function closeAll() {
    activeMenu = null
    activePicker = null
  }

  function editTodo(i) {
    const val = prompt("Edit task", todos[i].text)
    if (val) todos[i].text = val
    closeAll()
  }

  function toggleDone(i) {
    todos[i].done = !todos[i].done
    todos = todos
    closeAll()
  }

  function deleteTodo(i) {
    todos.splice(i, 1)
    todos = todos
    closeAll()
  }
</script>

<svelte:window on:click={closeAll} />

  <div class="card">
		<h2>📝 My To-Do List</h2>
    {#each todos as t, i}
      <div class="task" style="background:{t.color}" class:done={t.done}>
        <span>{t.text}</span>

        <div class="menu-wrap" on:click|stopPropagation>
          <button class="dots" on:click={() => toggleMenu(i)}>⋮</button>

          {#if activeMenu === i}
            <div class="menu">
              <div on:click={() => editTodo(i)}>Edit</div>
              <div on:click={() => toggleDone(i)}>
                {t.done ? "Unmark" : "Mark complete"}
              </div>
              <div on:click={() => openPicker(i)}>Change color</div>
              <div class="danger" on:click={() => deleteTodo(i)}>Delete</div>
            </div>
          {/if}

          {#if activePicker === i}
            <div class="picker">
              <input type="color" bind:value={t.color} />
            </div>
          {/if}
        </div>
      </div>
    {/each}

    <div class="add">
      <input
        placeholder="Add task..."
        bind:value={text}
        on:keydown={(e) => e.key === "Enter" && addTodo()}
      />
      <button on:click={addTodo}>＋</button>
    </div>
  </div>

<style>
.todo {
  min-height: 100vh;
  padding: 3.5rem 2.5rem 2.5rem;
	border-radius: 50px;
  font-family: Poppins, system-ui;
}

h2 {
  text-align: center;
  margin-bottom: 1.4rem;
}

.card {
  max-width: 420px;
  margin: auto;
  background: white;
  padding: 1rem;
  border-radius: 1.4rem;
  box-shadow: 0 10px 26px rgba(0,0,0,0.08);
}

.task {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0.9rem;
  border-radius: 0.8rem;
  margin-bottom: 0.6rem;
}

.task.done span {
  text-decoration: line-through;
  opacity: 0.6;
}

.menu-wrap {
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
  border-radius: 0.7rem;
  padding: 0.4rem;
  box-shadow: 0 8px 22px rgba(0,0,0,0.18);
  z-index: 10;
}

.menu div {
  padding: 0.4rem 0.7rem;
  border-radius: 0.4rem;
  cursor: pointer;
}

.menu div:hover {
  background: #eff6ff;
}

.menu .danger {
  color: #dc2626;
}

.picker {
  position: absolute;
  right: 0;
  top: 1.6rem;
  background: white;
  padding: 0.5rem;
  border-radius: 0.6rem;
  box-shadow: 0 8px 22px rgba(0,0,0,0.2);
  z-index: 12;
}

.add {
  display: flex;
  gap: 0.6rem;
  margin-top: 0.6rem;
}

.add input {
  flex: 1;
  padding: 0.6rem 0.8rem;
  border-radius: 0.7rem;
  border: none;
  outline: none;
  background: #eff6ff;
}

.add button {
  border: none;
  border-radius: 0.7rem;
  padding: 0 0.9rem;
  background: #2563eb;
  color: white;
  cursor: pointer;
}
</style>