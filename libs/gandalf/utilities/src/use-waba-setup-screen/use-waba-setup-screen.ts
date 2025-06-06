import { useNavigate } from 'react-router-dom';

export const useWabaSetupScreen = () => {
  const navigate = useNavigate();

  const navigateToHome = () => {
    navigate(-1);
  };

  return {
    navigateToHome,
  };
};
