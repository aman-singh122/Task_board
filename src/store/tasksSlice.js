import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Example async thunk to fetch tasks (uses async/await)
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/todos?_limit=6");
  const data = await res.json();
  // transform into board-like tasks
  return data.map(t => ({
    id: String(t.id),
    title: t.title,
    description: "",
    status: t.completed ? "done" : "todo",
  }));
});

const tasksSlice = createSlice({
  name: "tasks",
  initialState: {
    items: [],
    status: "idle",
    error: null,
  },
  reducers: {
    addTask(state, action) {
      // RTK uses immer so mutating is OK here
      state.items.push(action.payload);
    },
    updateTask(state, action) {
      const idx = state.items.findIndex(t => t.id === action.payload.id);
      if (idx >= 0) state.items[idx] = action.payload;
    },
    deleteTask(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload);
    },
    moveTask(state, action) {
      // payload: { id, newStatus }
      const t = state.items.find(it => it.id === action.payload.id);
      if (t) t.status = action.payload.newStatus;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => { state.status = "loading"; })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      });
  }
});

export const { addTask, updateTask, deleteTask, moveTask } = tasksSlice.actions;
export default tasksSlice.reducer;
