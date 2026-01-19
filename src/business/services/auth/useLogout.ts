import { deleteAccessToken } from '@business/utils/deleteAccessToken';
import { showToasts } from '@business/utils/showToasts.ts';
import { HttpError } from '@infrastructure/api/HttpError.ts';
import { UseMutateAsyncFunction, useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { useNavigate } from 'react-router';

type useLogoutReturn = {
  signOut: UseMutateAsyncFunction<void, HttpError, void, unknown>;
  loading: boolean;
};

const useLogout = (redirectUrl: string): useLogoutReturn => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const handleLogout = useCallback(async () => {
    setLoading(() => true);
    deleteAccessToken();
    showToasts('Siz hesabınızdan uğurla çıxdınız', 'success');
    await queryClient.refetchQueries({
      queryKey: ['users', 'me'],
      exact: false,
    });
    setLoading(() => false);
    navigate(redirectUrl);
  }, [queryClient, navigate, redirectUrl]);

  return {
    signOut: handleLogout,
    loading,
  };
};

export default useLogout;
