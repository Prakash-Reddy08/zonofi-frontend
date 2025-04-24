import { useLazyGetPaymentStatusQuery } from '@zonofi/seller-rtk-store';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { SignUp, SignUpStep } from '../SignUp/SignUp';

export const PaymentLoader: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const hostedPageId = searchParams.get('hostedpage_id');
  const workspaceId = searchParams.get('workspaceId');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const [initialStep, setInitialStep] = useState<SignUpStep>(
    SignUpStep.LOADING
  );
  const [paymentStatusReq, paymentStatusRes] = useLazyGetPaymentStatusQuery();
  console.log('workspaceId: ', workspaceId);

  useEffect(() => {
    const pollApi = async () => {
      try {
        paymentStatusReq({
          params: {
            hostedPageId: hostedPageId,
            sellerWorkspaceId: workspaceId,
          },
        });
      } catch (error) {
        console.error('Polling error:', error);
      }
    };

    pollApi();
    //@ts-ignore
    intervalRef.current = setInterval(pollApi, 3000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [hostedPageId]);

  useEffect(() => {
    if (paymentStatusRes?.data?.status === 'paid') {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      setInitialStep(SignUpStep.LAUNCH);
    }
  }, [paymentStatusRes, navigate]);

  return <SignUp key={initialStep} initialStep={initialStep} />;
};
