import React, { useState } from 'react';
import {PromotionsList} from '@zonofi/commerce/promotions-stack';
import { RenderActionRow, CustomHeader,} from '@zonofi/commerce-order-stack';
import moment from 'moment';

import { colors, LinearGradientCard, LoadingSpinner } from '@zonofi/shared';
import { View } from 'react-native';

interface PromotionScreenProps {
  prop1?: string;
}

enum ApiConstance {
  INITIAL = 'INITIAL',
  Loading = 'LOADING',
  SUCCESS = 'SUCCESS',
}

interface PromotionObj {
  id: number,
  promotionCode:   string,
  documentDate: string,
  Sku: number | string,
  discription: number | string,
  promoType: number | string,
  baseValue: string,
  freeValue: string,
}

const promotionsList : PromotionObj[]  = [
  { 
      id: 1,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 2,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Offer',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 3,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 4,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Offer',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 5,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 6,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Offer',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 7,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 8,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Offer',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 9,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 10,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Offer',
      baseValue: '66',
      freeValue: '06',
  },
  {
      id: 11,
      promotionCode: "20180-248U25",
      documentDate: '3-26-2022',
      Sku: '834AE36443',
      discription: 'Godrej mosquito repellent Natural Neem 5% discount',
      promoType: 'Scheme',
      baseValue: '66',
      freeValue: '06',
  },
  {
    id: 12,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 13,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 14,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 15,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 16,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 17,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 18,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 19,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 20,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
},
{
    id: 21,
    promotionCode: "20180-248U25",
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
}
];

export const PromotionsScreen: React.FC<PromotionScreenProps> = () => {
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
    endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
  });

  const [isDateRange, setIsDateRange] = useState(false);
  const [apiStatus, setAPiStatus] = useState(ApiConstance.SUCCESS)
 

  return (
    <LinearGradientCard
      colors={[
        colors.backgroundLinearGradient.firstColor,
        colors.backgroundLinearGradient.secondColor,
      ]}
      cardStyle={{ flex: 1 }}
    >
      {apiStatus === ApiConstance.Loading ? (
        <View style={{flex: 1, height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <CustomHeader totalRecords={6} headerTitle={'Promotion View'} />
          <RenderActionRow
            dateSelectionRange={dateSelectionRange}
            setDateSelectionRange={setDateSelectionRange}
            setIsDateRange={setIsDateRange}
            isDateRange={isDateRange}
          />
          <PromotionsList promotionList={promotionsList} />
        </>
      )}
    </LinearGradientCard>
  );
};