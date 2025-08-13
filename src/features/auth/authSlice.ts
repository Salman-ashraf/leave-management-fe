/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../store/store';
import { changePassword } from '../../api/authAPI';

interface AuthState {
  token: string | null;
  user: { id: string; isAdmin: boolean } | null;
  rehydrated:boolean;
}

const initialState: AuthState = {
  token: null,
  user: null,
  rehydrated:false,
};

export const changePasswordThunk = createAsyncThunk<
  { message: string },
  { oldPassword: string; newPassword: string , userId:string },
  { state: RootState }
>(
  'auth/changePassword',
  async ({ oldPassword, newPassword, userId}, {  rejectWithValue }) => {
  

    try {
      const response = await changePassword(userId, oldPassword, newPassword);
      return response;
    } catch (error: any) {
      return rejectWithValue(error?.response?.data?.message || 'Something went wrong');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{ token: string; user: any }>) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('auth', JSON.stringify({
        token: action.payload.token,
        user: action.payload.user
      }));
    },
      logout: (state) => {
        state.token = null;
        state.user = null;
        localStorage.removeItem('auth');
      },
      loadFromStorage: (state) => {
        try {
          const stored = localStorage.getItem('auth');
          if (stored) {
            const { token, user } = JSON.parse(stored);
            state.token = token;
            state.user = user;
          }
        } catch (err) {
          console.error("Failed to load auth from storage", err);
        } finally {
          state.rehydrated = true;
        }
      }
      
  },
  extraReducers: (builder) => {
    builder
      .addCase(changePasswordThunk.fulfilled, (state, action) => {
        // success toast can be triggered in component instead
      })
      .addCase(changePasswordThunk.rejected, (state, action) => {
        // error toast can be triggered in component instead
      });
  }
  
});

export const { loginSuccess, logout, loadFromStorage } = authSlice.actions;
export default authSlice.reducer;
