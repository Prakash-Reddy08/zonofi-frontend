import React from 'react';
import './view-selected-products-screen.scss';
import { useNavigate } from 'react-router-dom';
import { Text, View, ViewSelectedShare } from '@zonofi/seller-hub';
import { SVGS } from '@zonofi/seller-hub';
import { dispatch, updateSelectedProducts } from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../../layout';

export const ViewSelectedProductsScreen = () => {
  const navigate = useNavigate();

  return (
    <ScreenWrapper
      headerProps={{
        title: 'View Selected',
        leftIcon: {
          onPress: () => {
            dispatch(updateSelectedProducts([]));
            navigate(-1);
          },
        },
      }}
    >
      <View className="view-selected-share-pdf-header">
        <View className="view-selected-share-pdf-header-content">
          <img src={SVGS.PdfIcon} alt="pdf-icon" width={24} height={24} />
          <Text className="view-selected-share-pdf-header-content-text font-bold">
            Share as PDF
          </Text>
        </View>
      </View>
      <ViewSelectedShare />
    </ScreenWrapper>
  );
};
