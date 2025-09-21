import { createSlice } from "@reduxjs/toolkit";

const namesSlice = createSlice({
  name: "names",
  initialState: [],
  reducers: {
    addName: (state, action) => {
      state.push({ id: Date.now(), name: action.payload });
    },
    editName: (state, action) => {
      const { id, newName } = action.payload;
      const existingName = state.find((item) => item.id === id);
      if (existingName) {
        existingName.name = newName;
      }
    },
    deleteName: (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addName, editName, deleteName } = namesSlice.actions;
export default namesSlice.reducer;
