import { Booking } from '../types';

const API_URL = 'https://api.example.com/bookings';

export const createBooking = async (bookingData: Booking): Promise<Response> => {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
    });
    return response.json();
};

export const getBookings = async (userId: string): Promise<Response> => {
    const response = await fetch(`${API_URL}?userId=${userId}`);
    return response.json();
};

export const cancelBooking = async (bookingId: string): Promise<Response> => {
    const response = await fetch(`${API_URL}/${bookingId}`, {
        method: 'DELETE',
    });
    return response.json();
};