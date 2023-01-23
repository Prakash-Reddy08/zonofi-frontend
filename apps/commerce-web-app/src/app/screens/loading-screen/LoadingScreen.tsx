import { LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { View } from 'react-native';
import { ROUTES } from '../../navigation';
import { getAppParams, useAppSelector } from '@zonofi/seller-rtk-store';

export const LoadingScreen: React.FC = () => {
    const navigate = useNavigate();
    const appParams = useAppSelector(getAppParams);

    React.useEffect(() => {
        navigateToDetails(appParams?.route, appParams.queryParams);
    }, [appParams]);

    const navigateToDetails = (route: string, queryParams) => {
        switch (route) {
            case ROUTES.ORDER_DETAILS_SCREEN:
                navigate(`${ROUTES.ORDER_DETAILS_SCREEN}?${queryParams}`);
                break;
            case ROUTES.EMPTY_ORDERS_SCREEN:
                navigate(`${ROUTES.EMPTY_ORDERS_SCREEN}?${queryParams}`);
                break;
            default:
                navigate(`${ROUTES.ORDER_LIST}`);
        }
    };

    return (
        <LinearGradientCard>
            {
                <View style={{ height: '100vh' }}>
                    <LoadingSpinner size={'large'} />
                </View>
            }
        </LinearGradientCard>
    );
};
