import { configureStore } from '@reduxjs/toolkit';
import userReducer from './slices/userSlice';
import bookingReducer from './slices/bookingSlice';
import aiReducer from './slices/aiSlice';

const store = configureStore({
  reducer: {
    user: userReducer,
    booking: bookingReducer,
    ai: aiReducer,
  },
});

export default store;