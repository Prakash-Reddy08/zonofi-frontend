import { useSendOTPMutation } from '@zonofi/seller-rtk-store';
import { useState } from 'react';

interface SubmitFunctionProps {
  authChannel: 'email' | 'mobile';
  mobile?: string;
  email?: string;
}

export const useLogin = () => {
  const [post, response] = useSendOTPMutation();
  const [error, setError] = useState('');

  const onSubmit = (props: SubmitFunctionProps) => {};
};
