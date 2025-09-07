import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/api';

const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

//------------- Admin Login-------------------------
export const adminLogin = createAsyncThunk('auth/adminLogin', async (credentials) => {
  const res = await api.post('/users/login', credentials); // make sure this matches your backend route
  return res.data;
});

// -------------------Admin Register-----------------
export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      const res = await api.post('/users/register', userData); // backend register route
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || 'Registration failed');
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: { token, isAuthenticated: !!token, loading: false, error: null, message: null },
  reducers: {
    logout: (state) => {
      state.token = null;
      state.isAuthenticated = false;
      localStorage.removeItem('token');
    },
  },
  extraReducers: (builder) => {
    builder
      //------------------------ Login----------------------
      .addCase(adminLogin.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(adminLogin.fulfilled, (state, action) => {
        state.loading = false;
        state.isAuthenticated = true;
        state.token = action.payload.token;
        localStorage.setItem('token', action.payload.token);
      })
      .addCase(adminLogin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // -----------------------Register-------------------
      .addCase(registerUser.pending, (state) => { state.loading = true; state.error = null; state.message = null; })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.message = action.payload.message; 
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout } = authSlice.actions;

export default authSlice.reducer;
