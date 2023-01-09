import {
    addToken,
    dispatch,
    getToken,
    authenticate,
    updatePrincipalWorkspaceDetails,
    useAppSelector,
    useLazyGetUserQuery,
} from '@zonofi/seller-rtk-store';
import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';

import { useLocation, useNavigate } from 'react-router-dom';

export const AuthScreen: React.FC = () => {
    const [fetchUser, fetchUserResponse] = useLazyGetUserQuery();

    const location = useLocation();
    const searchParams = new URLSearchParams(location.state.from.search);
    const token = searchParams.get('token');
    const customerWorkspaceId = searchParams.get('cwid');
    const inviteId = searchParams.get('cid');
    const principalId = searchParams.get('pid');
    const principalWorkspaceId = searchParams.get('wid');
    const sellerWorkspaceId = searchParams.get('swid');
    const transactionType = searchParams.get('type') || 'P';
    const tokenValue = useAppSelector(getToken);
    const navigate = useNavigate();

    React.useEffect(() => {
        if (token) {
            dispatch(addToken(token));
        }
    }, [token]);

    React.useEffect(() => {
        if (tokenValue) fetchUser();
    }, [tokenValue]);

    React.useEffect(() => {
        if (fetchUserResponse?.isSuccess) {
            dispatch(authenticate());
            navigate(location.state.from.pathname);
        }
    }, [fetchUserResponse]);

    React.useEffect(() => {
        if (sellerWorkspaceId && customerWorkspaceId && tokenValue)
            dispatch(
                updatePrincipalWorkspaceDetails({
                    sellerWorkspaceId: sellerWorkspaceId,
                    customerWorkspaceId: customerWorkspaceId,
                    type: transactionType,
                    inviteId: inviteId,
                    id: principalId,
                    principalWorkspaceId: principalWorkspaceId,
                })
            );
    }, [sellerWorkspaceId, customerWorkspaceId, tokenValue]);

    return (
        <LinearGradientCard
            colors={[
                colors.backgroundLinearGradient.firstColor,
                colors.backgroundLinearGradient.secondColor,
            ]}
        >
            <View style={{ height: '100vh' }}>
                <LoadingSpinner size={'large'} />
            </View>
        </LinearGradientCard>
    );
};
