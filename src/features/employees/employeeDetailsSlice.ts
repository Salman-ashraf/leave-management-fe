// store/slices/employeeSlice.ts
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getSingleEmployees } from '../../api/employeeAPI';


export const fetchSingleEmployee = createAsyncThunk('single/employees/fetch', async (id:string) => {
    return await getSingleEmployees(id);
  });






const employeeSlice = createSlice({
  name: 'employee',
  initialState: {
    data: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchSingleEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSingleEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchSingleEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as any;
      });
  },
});

export default employeeSlice.reducer;
