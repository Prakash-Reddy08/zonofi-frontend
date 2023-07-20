import React, { useContext, useEffect, useState } from 'react';
import { View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import LinearGradient from 'react-native-linear-gradient';
import { ReturnDetailsHeader, ReturnDetailsSummary } from '@zonofi/commerce-masters-stack';
import { ROUTES } from '../../../navigation';
import {
    LinearGradientCard,
    LoadingSpinner,
    ThemeContext,
    highlight,
    getFormattedAmount,
} from '@zonofi/shared';
import {
    getPrincipalWorkspaceDetails,
    useAppSelector,
    dispatch,
    updateHeaderVisible,
    ListInputItemOptions,
    getSearchKey,
} from '@zonofi/seller-rtk-store';
import {
    AppliedSmartFilterView,
    CustomHeader,
} from '@zonofi/seller-design-system';
import {
    OrdersDetailsSearchCard,
} from '@zonofi/commerce-masters-stack';
import moment from 'moment';


export const ReturnsDetailsScreen: React.FC = () => {
    const navigate = useNavigate();
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;

    //State Variables
    const [showSearchCard, setShowSearchCard] = useState(true);
    const [isSearchShow, setIsSearchShow] = useState(false);

    //RTK Store 
    const searchTerm = useAppSelector(getSearchKey);
    const principalWorkspaceDetails = useAppSelector(
        getPrincipalWorkspaceDetails
    );
    const workspaceId = principalWorkspaceDetails?.sellerId;
    const cfaView = principalWorkspaceDetails.isCfa;


    const handleKeyEnter = () => {
        setShowSearchCard(false);
        setIsSearchShow(true);
    };


    const renderSearchCard = (item: any, searchKey: string) => {
        return (
            <OrdersDetailsSearchCard
                id={highlight(item?.productVariant?.sku?.toString() ?? '', searchKey)}
                date={moment(item?.createdAt).format('DD/MM/YYYY')}
                title={highlight(
                    item?.productVariant?.translations[0]?.name?.toString() ?? '',
                    searchKey
                )}
                pts={getFormattedAmount(Number(item?.unitPrice) / 100)}
                tax={getFormattedAmount(
                    (Number(item.linePriceWithTax) - Number(item.linePrice)) / 100
                )}
                orderedAmt={getFormattedAmount(
                    Number(item?.proratedLinePriceWithTax) / 100
                )}
                orderedQty={item?.quantity}
                invoicedItems={item?.invoice?.totalQty || 0}
                invoiceAmt={item?.invoice?.totalAmount || '-'}
                enableDivider={true}
                handleNavigate={() => { }}
            />
        );
    };

    return (
        <LinearGradient
            colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
            style={{ flex: 1, marginHorizontal: 10 }}
        >
            <ReturnDetailsHeader
                status={'DRAFT'}
                isNew={false}
                isEmpty={false}
                isEdit={false}
                goBack={() => {
                    dispatch(updateHeaderVisible(true));
                    navigate(ROUTES.PRINCIPAL_RETURNS_SCREEN);
                }}
            />
            <ReturnDetailsSummary status={'draft'} />
            <LinearGradientCard
                cardStyle={{
                    flex: 1,
                    borderRadius: 4,
                }}
            >
                {
                    false ?
                        <LoadingSpinner size={'large'} />
                        :
                        <>
                            <CustomHeader
                                left={['heading']}
                                right={['search', 'filter', 'columns']}
                                heading={{ text: 'Order Details' }}
                                filter={{
                                    listInputItemOptions: [
                                        ListInputItemOptions.invoice,
                                        ListInputItemOptions.scheme,
                                        ListInputItemOptions.divisions,
                                    ],
                                    stringInputItemOptions: [],
                                }}
                                search={{
                                    renderSearchCard: renderSearchCard,
                                    searchData: [],
                                    handleKeyEnter: () => {
                                        handleKeyEnter();
                                    },
                                    showSearchCard: showSearchCard,
                                    // isLoading: searchResponse?.isLoading,
                                    placeholderText:
                                        'Search by Batch Number, Product Title, SKU Code and Invoice Number',
                                }}
                            />
                            <AppliedSmartFilterView />

                            <View>

                            </View>
                        </>
                }

            </LinearGradientCard>


        </LinearGradient>

    )
}