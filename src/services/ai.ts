import axios from 'axios';
import { Dispatch } from 'redux';
import { setAIResponse } from '../store/slices/aiSlice';

const AI_API_URL = 'https://api.example.com/ai'; // Replace with actual AI API endpoint

export const getAIResponse = (userInput: string) => {
    return async (dispatch: Dispatch) => {
        try {
            const response = await axios.post(AI_API_URL, { input: userInput });
            dispatch(setAIResponse(response.data));
        } catch (error) {
            console.error('Error fetching AI response:', error);
            // Handle error appropriately, e.g., dispatch an error action
        }
    };
};

export const getCopingStrategies = async () => {
    try {
        const response = await axios.get(`${AI_API_URL}/coping-strategies`);
        return response.data;
    } catch (error) {
        console.error('Error fetching coping strategies:', error);
        throw error; // Rethrow error for further handling
    }
};