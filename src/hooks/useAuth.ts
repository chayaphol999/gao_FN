import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { authService } from '../services/authService';
import { setCredentials, logout as logoutAction } from '../lib/features/auth/authSlice';
import { RootState } from '../lib/store';
import { useRouter } from 'next/navigation';

export const useAuth = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const dispatch = useDispatch();
  const router = useRouter();
  const auth = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    const hydrateSession = async () => {
      if (typeof window === 'undefined' || auth.isAuthenticated) {
        setIsHydrated(true);
        return;
      }

      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');

      if (!token) {
        setIsHydrated(true);
        return;
      }

      if (storedUser) {
        dispatch(
          setCredentials({
            user: JSON.parse(storedUser),
            token,
          }),
        );
        setIsHydrated(true);
        return;
      }

      try {
        const profile = await authService.getProfile();
        dispatch(setCredentials({ user: profile, token }));
      } catch {
        dispatch(logoutAction());
      } finally {
        setIsHydrated(true);
      }
    };

    void hydrateSession();
  }, [auth.isAuthenticated, dispatch]);

  const login = async (credentials: any, redirectTo = '/dashboard') => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await authService.login(credentials);
      dispatch(setCredentials({ user: data.user, token: data.access_token }));
      router.push(redirectTo);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (userData: any) => {
    setIsLoading(true);
    setError(null);
    try {
      await authService.register(userData);
      router.push('/login');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    dispatch(logoutAction());
    router.push('/login');
  };

  return {
    ...auth,
    isLoading,
    isHydrated,
    error,
    login,
    register,
    logout,
  };
};
