import { useState, useEffect } from 'react';
import { SELLER_WEBAPP_ROUTES, SESSION } from '../constants';
import { useNavigate } from 'react-router-dom';

const DEFAULT_ROUTE = SELLER_WEBAPP_ROUTES.CONVERSATION_LIST;

export const useCustomNavigate = () => {
  const navigate = useNavigate();

  const onBack = (fallback?: string) => {
    const guardUsed = sessionStorage.getItem(SESSION.BACK_GUARD_KEY) === 'true';
    const entrySource = sessionStorage.getItem(SESSION.ENTRY_SOURCE_KEY);
    const canGoBack = window.history.length > 1;

    if (!guardUsed) {
      sessionStorage.setItem(SESSION.BACK_GUARD_KEY, 'true');

      if (entrySource === 'external' || !canGoBack) {
        navigate(fallback || DEFAULT_ROUTE, { replace: true });
        return;
      }
    }
    if (fallback) {
      navigate(fallback);
      return;
    }
    navigate(-1);
  };

  return { navigate, onBack };
};
