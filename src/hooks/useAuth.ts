import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from '../store/slices/userSlice';

const useAuth = () => {
    const dispatch = useDispatch();
    const user = useSelector((state) => state.user);

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuth = async () => {
            // Logic to check if user is authenticated
            // This could involve checking a token or making an API call
            const isAuthenticated = false; // Replace with actual authentication check

            if (isAuthenticated) {
                // Dispatch login action with user data
                dispatch(login({ /* user data */ }));
            } else {
                dispatch(logout());
            }
            setLoading(false);
        };

        checkAuth();
    }, [dispatch]);

    const handleLogin = async (credentials) => {
        // Logic for handling user login
        // This could involve making an API call to authenticate the user
        const userData = await /* API call to login */;
        dispatch(login(userData));
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    return { user, loading, handleLogin, handleLogout };
};

export default useAuth;