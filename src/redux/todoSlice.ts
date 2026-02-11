import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface Todo {
  id: number;
  title: string;
}

interface TodoState {
  items: Todo[];
  status: "idle" | "loading" | "success" | "failed";
}

const initialState: TodoState = {
  items: [],
  status: "idle",
};

export const fetchTodos = createAsyncThunk<Todo[]>(
  "todo/fetchTodos",
  async () => {
    const res = await fetch(
      "https://jsonplaceholder.typicode.com/todos?_limit=15",
    );
    return res.json();
  },
);

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.items = action.payload;
        state.status = "success";
      })
      .addCase(fetchTodos.rejected, (state) => {
        state.status = "failed";
      });
  },
});

export default todoSlice.reducer;
