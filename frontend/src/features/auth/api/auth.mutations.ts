import { useMutation } from '@tanstack/react-query';
import { authApi } from './auth.api';
import { useAuthStore } from '../store/auth.store';
import { useNavigate } from 'react-router-dom';

export const useLoginMutation = () => {
  const setCredentials = useAuthStore((state) => state.setCredentials);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (data) => {
      setCredentials(data.user, data.token);
      navigate('/');
    },
  });
};

export const useRegisterMutation = () => {
  const setCredentials = useAuthStore((state) => state.setCredentials);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: authApi.register,
    onSuccess: (data) => {
      setCredentials(data.user, data.token);
      navigate('/');
    },
  });
};
