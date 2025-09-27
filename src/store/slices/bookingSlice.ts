import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface BookingState {
  appointments: Array<{
    id: string;
    date: string;
    time: string;
    counselorId: string;
    userId: string;
  }>;
  loading: boolean;
  error: string | null;
}

const initialState: BookingState = {
  appointments: [],
  loading: false,
  error: null,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    fetchAppointmentsStart(state) {
      state.loading = true;
      state.error = null;
    },
    fetchAppointmentsSuccess(state, action: PayloadAction<Array<BookingState['appointments'][number]>>) {
      state.loading = false;
      state.appointments = action.payload;
    },
    fetchAppointmentsFailure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
    addAppointment(state, action: PayloadAction<BookingState['appointments'][number]>) {
      state.appointments.push(action.payload);
    },
    removeAppointment(state, action: PayloadAction<string>) {
      state.appointments = state.appointments.filter(appointment => appointment.id !== action.payload);
    },
  },
});

export const {
  fetchAppointmentsStart,
  fetchAppointmentsSuccess,
  fetchAppointmentsFailure,
  addAppointment,
  removeAppointment,
} = bookingSlice.actions;

export default bookingSlice.reducer;