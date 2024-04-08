import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { WEBROUTES, dispatch } from '@zonofi/zono-money-helpers';
import {
  OnGuestUserAuthenticated,
  useLazyGetCustomerInviteDetailsQuery,
} from '@zonofi/zono-money-store';
import React, { useEffect } from 'react';
import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router-dom';

export const InviteLoadingScreen: React.FC = () => {
  const navigate = useNavigate();
  const params = useParams();
  const location = useLocation();
  const { inviteId } = params;
  const [searchParams] = useSearchParams();
  const redirectUrl = searchParams.get('redirectUrl');
  const token = searchParams.get('token');
  const orderId = searchParams.get('poFileId');
  const invoiceId = searchParams.get('invoiceId');

  console.log(redirectUrl);

  const [fetchInviteDetails, inviteDetailsResponse] =
    useLazyGetCustomerInviteDetailsQuery();

  useEffect(() => {
    if (token) {
      dispatch(OnGuestUserAuthenticated(token));
    }
  }, [token]);

  useEffect(() => {
    if (inviteId) {
      fetchInviteDetails(inviteId);
    }
  }, [inviteId]);

  useEffect(() => {
    if (redirectUrl) {
      const index = location.search.indexOf('redirectUrl=');
      const url = decodeURIComponent(location.search.slice(index + 12));
      window.location.assign(url);
    } else if (inviteDetailsResponse?.isSuccess) {
      if (invoiceId) navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
      else if (orderId) navigate(`${WEBROUTES.ORDER}/${orderId}`);
      else navigate(WEBROUTES.ERROR_SCREEN);
    }
  }, [inviteDetailsResponse, invoiceId, orderId, redirectUrl]);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100vh',
      }}
    >
      <LoadingSpinner />
    </div>
  );
};
