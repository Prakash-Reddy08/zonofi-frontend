import {
  SignUpStepEnum,
  useLazyGetPaymentStatusQuery,
} from '@zonofi/seller-rtk-store';
import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { SignUp } from '../SignUp/SignUp';

export const PaymentLoader: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const hostedPageId = searchParams.get('hostedpage_id');
  const workspaceId = searchParams.get('workspaceId');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [initialStep, setInitialStep] = useState<SignUpStepEnum>(
    SignUpStepEnum.LOADING
  );
  const [paymentStatusReq, paymentStatusRes] = useLazyGetPaymentStatusQuery();

  const navigateToPlansPage = () => {
    navigate(`/signup?step=${SignUpStepEnum.PLAN_BUSINESS}`);
  };

  useEffect(() => {
    const pollApi = async () => {
      try {
        await paymentStatusReq({
          params: {
            hostedPageId: hostedPageId!,
            sellerWorkspaceId: workspaceId!,
          },
        });
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    pollApi();
    //@ts-ignore
    intervalRef.current = setInterval(pollApi, 3000);

    // Set timeout to stop polling after 60 seconds
    //@ts-ignore
    timeoutRef.current = setTimeout(() => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      navigateToPlansPage();
    }, 60000); // 60,000 ms = 60 seconds

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [hostedPageId, workspaceId]);

  useEffect(() => {
    if (
      paymentStatusRes?.data?.status === 'paid' ||
      paymentStatusRes?.data?.status === 'redirectLink'
    ) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setInitialStep(SignUpStepEnum.LAUNCH);
    }
  }, [paymentStatusRes]);

  return <SignUp key={initialStep} initialStep={initialStep} />;
};
