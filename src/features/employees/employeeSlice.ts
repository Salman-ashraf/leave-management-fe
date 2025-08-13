import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getAllEmployees, deleteEmployee ,  } from '../../api/employeeAPI';

export const fetchEmployees = createAsyncThunk('employees/fetch', async () => {
  return await getAllEmployees();
});



export const removeEmployee = createAsyncThunk('employees/delete', async (id: string) => {
  await deleteEmployee(id);
  return id;
});

const employeeSlice = createSlice({
  name: 'employees',
  initialState: {
    list: [],
    loading: false,
    error: null as string | null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEmployees.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchEmployees.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchEmployees.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? 'Something went wrong';
      })
      .addCase(removeEmployee.fulfilled, (state, action) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        state.list = state.list.filter((emp: any) => emp._id !== action.payload);
      });
  },
});

export default employeeSlice.reducer;
