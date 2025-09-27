import { AsyncStorage } from 'react-native';

const AUTH_TOKEN_KEY = 'auth_token';

export const login = async (username, password) => {
    try {
        // Call your API for login
        const response = await fetch('YOUR_API_ENDPOINT/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (response.ok) {
            await AsyncStorage.setItem(AUTH_TOKEN_KEY, data.token);
            return data;
        } else {
            throw new Error(data.message);
        }
    } catch (error) {
        throw new Error('Login failed: ' + error.message);
    }
};

export const logout = async () => {
    try {
        await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    } catch (error) {
        throw new Error('Logout failed: ' + error.message);
    }
};

export const isAuthenticated = async () => {
    const token = await AsyncStorage.getItem(AUTH_TOKEN_KEY);
    return token !== null;
};