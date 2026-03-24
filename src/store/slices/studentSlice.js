import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  students: [],
};

const studentSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    setStudents: (state, action) => {
      state.students = action.payload;
    },

    addStudent: (state, action) => {
      state.students.push(action.payload);
    },

    updateStudentSpending: (state, action) => {
      const { studentId, amount } = action.payload;

      const student = state.students.find(
        (s) => s.id === studentId
      );

      if (student) {
        student.totalSpent += amount;
      }
    },
  },
});

export const {
  setStudents,
  addStudent,
  updateStudentSpending,
} = studentSlice.actions;

export default studentSlice.reducer;