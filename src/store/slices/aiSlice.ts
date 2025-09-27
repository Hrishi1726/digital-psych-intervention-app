import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AIState {
    isLoading: boolean;
    error: string | null;
    response: string | null;
}

const initialState: AIState = {
    isLoading: false,
    error: null,
    response: null,
};

const aiSlice = createSlice({
    name: 'ai',
    initialState,
    reducers: {
        requestAIResponse(state) {
            state.isLoading = true;
            state.error = null;
            state.response = null;
        },
        receiveAIResponse(state, action: PayloadAction<string>) {
            state.isLoading = false;
            state.response = action.payload;
        },
        setAIError(state, action: PayloadAction<string>) {
            state.isLoading = false;
            state.error = action.payload;
        },
        resetAIState(state) {
            state.isLoading = false;
            state.error = null;
            state.response = null;
        },
    },
});

export const { requestAIResponse, receiveAIResponse, setAIError, resetAIState } = aiSlice.actions;

export default aiSlice.reducer;