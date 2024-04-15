import { getQueryParams } from '@zonofi/shared';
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
  const docNumbers = [
    ...searchParams.getAll('docNumbers'),
    ...searchParams.getAll('docNumber'),
  ];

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

  const getRedirectUrl = () => {
    const allParams = decodeURIComponent(location.search);
    const index = allParams.indexOf(redirectUrl);
    let url = allParams.slice(index);
    let reqParam = {};

    if (orderId) {
      reqParam = { poFileId: orderId };
    } else if (invoiceId) {
      reqParam = { invoiceId };
    } else if (docNumbers.length > 0) {
      reqParam = { docNumbers };
    }

    if (url.indexOf(Object.keys(reqParam)[0]) === -1) {
      const urlParams = getQueryParams(reqParam);
      url = `${url}&${urlParams}`;
    }

    window.location.assign(url);
  };

  useEffect(() => {
    if (redirectUrl) {
      getRedirectUrl();
    } else if (inviteDetailsResponse?.isSuccess) {
      if (invoiceId) navigate(`${WEBROUTES.INVOICE_SCREEN}/${invoiceId}`);
      else if (orderId) navigate(`${WEBROUTES.ORDER}/${orderId}`);
      else if (docNumbers.length > 0)
        navigate(
          `${WEBROUTES.REVIEW_INVOICES}?${docNumbers
            .map((docNumber) => `docNumbers=${docNumber}`)
            .join('&')}`
        );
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
