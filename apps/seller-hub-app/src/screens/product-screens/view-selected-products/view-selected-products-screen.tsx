import React from 'react';
import './view-selected-products-screen.scss';
import { BaseLayout } from '../../../layout';
import { ReactComponent as CloseIcon } from '@zonofi/svg-icons/close.svg';
import { useNavigate } from 'react-router-dom';
import { Text, View, ViewSelectedShare } from '@zonofi/seller-hub';
import { SVGS } from '@zonofi/seller-hub';
import { dispatch, updateSelectedProducts } from '@zonofi/zono-money-store';

export const ViewSelectedProductsScreen = () => {
  const navigate = useNavigate();

  return (
    <BaseLayout
      headerProps={{
        title: 'View Selected',
        leftIcon: <CloseIcon color="#ffffff" />,
        onLeftPress: () => {
          dispatch(updateSelectedProducts([]));
          navigate(-1);
        },
      }}
      screenProps={{}}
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
    </BaseLayout>
  );
};
