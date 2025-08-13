/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from '../../api/axios';

interface LeaveEntry {
  date: string;
  reason: string;
}

interface LeavePayload {
  employee: string;
  leaves: LeaveEntry[];
}

export const createLeaves = createAsyncThunk(
  'leaves/createLeaves',
  async (payload: LeavePayload, { rejectWithValue }) => {
    try {
      const response = await axios.post('/leaves', payload);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to create leaves');
    }
  }
);

export const fetchLeavesByEmployee = createAsyncThunk(
  'leaves/fetchLeavesByEmployee',
  async (employeeId: string, { rejectWithValue }) => {
    try {
      const response = await axios.get(`/leaves/employee/${employeeId}`);
      return response.data;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to fetch leaves');
    }
  }
);

export const deleteLeave = createAsyncThunk(
  'leaves/deleteLeave',
  async (leaveId: string, { rejectWithValue }) => {
    try {
      await axios.delete(`/leaves/${leaveId}`);
      return leaveId;
    } catch (err: any) {
      return rejectWithValue(err.response?.data || 'Failed to delete leave');
    }
  }
);


interface LeaveState {
  loading: boolean;
  error: string | null;
  success: boolean;
  leavesByEmployee: LeaveEntry[];
}

const initialState: LeaveState = {
  loading: false,
  error: null,
  success: false,
  leavesByEmployee: [],
};

const leaveSlice = createSlice({
  name: 'leaves',
  initialState,
  reducers: {
    resetLeaveStatus: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
    clearLeavesByEmployee: (state) => {
      state.leavesByEmployee = [];
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(createLeaves.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createLeaves.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createLeaves.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.success = false;
      })

      // fetchLeavesByEmployee
      .addCase(fetchLeavesByEmployee.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLeavesByEmployee.fulfilled, (state, action) => {
        state.loading = false;
        state.leavesByEmployee = action.payload;
      })
      .addCase(fetchLeavesByEmployee.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })

      .addCase(deleteLeave.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteLeave.fulfilled, (state, action) => {
        state.loading = false;
        state.leavesByEmployee = state.leavesByEmployee.filter(
          (leave: any) => leave._id !== action.payload
        );
      })
      .addCase(deleteLeave.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
      
  },
});

export const { resetLeaveStatus, clearLeavesByEmployee } = leaveSlice.actions;

export default leaveSlice.reducer;
