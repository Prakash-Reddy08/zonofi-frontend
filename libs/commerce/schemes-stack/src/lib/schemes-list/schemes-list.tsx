import React from 'react';
import moment from 'moment';
import _ from 'lodash';
import { View, Pressable } from 'react-native';
import { colors, fontConfig, LoadingSpinner, ReactTable } from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SVGS } from '@zonofi/commerce-design-system';

interface SchemeListProps {}

interface SchemeObj {
  id: number;
  promotionCode: string;
  documentDate: string;
  Sku: number | string;
  discription: number | string;
  promoType: number | string;
  baseValue: string;
  freeValue: string;
}

const MOCK_DATA: SchemeObj[] = [
  {
    id: 1,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 2,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 3,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 4,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 5,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 6,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 7,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 8,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 9,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 10,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 11,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 12,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 13,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 14,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 15,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 16,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 17,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 18,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 19,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 20,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Offer',
    baseValue: '66',
    freeValue: '06',
  },
  {
    id: 21,
    promotionCode: '20180-248U25',
    documentDate: '3-26-2022',
    Sku: '834AE36443',
    discription: 'Godrej mosquito repellent Natural Neem 5% discount',
    promoType: 'Scheme',
    baseValue: '66',
    freeValue: '06',
  },
];

export const SchemesList: React.FC<SchemeListProps> = () => {
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Promotion Code':
          return '10.8vw';
          break;
        case 'Active Dates':
          return '10.8vw';
          break;
        case 'SKU':
          return '10.9vw';
          break;
        case 'Discription':
          return '23vw';
          break;
        case 'Promo type':
          return '6vw';
          break;
        case 'Base Value':
          return '6vw';
          break;
        default:
          return;
      }
    };
    const marginRight = headerText === 'Discription' ? 15 : 0;
    const paddingLeft = headerText === 'Promotion Code' ? 10 : 1;
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          minWidth: `${renderWidth()}`,
          marginRight,
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: '14px',
            color: colors.manatee.color,
            ...fontConfig.default.regular,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };

  const getSvgComponent = (icon: any) => {
    return (
      <img
        alt={icon}
        src={icon}
        style={{
          marginLeft: '5px',
          marginTop: '2px',
          width: 20,
          height: 20,
        }}
      />
    );
  };

  const renderRow = (value: any) => {
    return (
      <p
        style={{
          fontSize: '14px',
          ...fontConfig.default.regular,
          marginLeft: 3,
          minWidth: '10.8vw',
        }}
      >
        {value}
      </p>
    );
  };

  // const getStatus = (val: string) => {
  //   switch (val) {
  //     case 'WaitingForCNF':
  //       return 'Submitted';
  //       break;
  //     case 'Active':
  //       return 'active';
  //       break;
  //     case 'PaymentAuthorized':
  //       return 'draft';
  //       break;
  //     default:
  //       return val;
  //       break;
  //   }
  // };

  const columnData = [
    {
      id: 'Promotion Code',
      Header: () => {
        return tableHeader('Promotion Code');
      },
      accessor: (data: { promotionCode: any }) => {
        return (
          <div
            style={{
              ...fontConfig.default.regular,
              paddingLeft: 10,
              minWidth: '10.8vw',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                minWidth: 100,
                fontSize: 14,
              }}
            >
              {data.promotionCode}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Active Dates',
      Header: () => {
        return tableHeader('Active Dates');
      },
      accessor: (data: { documentDate: any }) => {
        return renderRow(moment(data?.documentDate).format('DD MMM, YYYY'));
      },
    },
    {
      id: 'Sku',
      Header: () => {
        return tableHeader('SKU');
      },
      accessor: (data: { Sku: any }) => {
        return (
          <div
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              minWidth: '10.9vw',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {data.Sku}
          </div>
        );
      },
    },
    {
      id: 'Discription',
      Header: () => {
        return tableHeader('Discription');
      },
      accessor: (data: { discription: any }) => {
        return (
          <div
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              textAlign: 'start',
              width: '80%',
              minWidth: '23vw',
              display: 'flex',
              marginRight: 15,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {data.discription}
          </div>
        );
      },
    },
    {
      id: 'PromoType',
      Header: () => {
        return tableHeader('Promo type');
      },
      accessor: (data: { promoType: any }) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              minWidth: '13.6vw',
            }}
          >
            <span
              style={{
                fontSize: '14px',
                marginRight: '3px',
              }}
            >
              {data.promoType}
            </span>
            {data.promoType === 'Scheme'
              ? getSvgComponent(SVGS.CopyLink)
              : getSvgComponent(SVGS.PercentageIcon)}
          </div>
        );
      },
    },
    {
      id: 'BaseValue',
      Header: () => {
        return tableHeader('Base Value');
      },
      accessor: (data: { baseValue: any }) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              minWidth: '10.18vw',
              alignItems: 'center',
            }}
          >
            {data.baseValue}
          </div>
        );
      },
    },
    {
      id: 'FreeValue',
      Header: () => {
        return tableHeader('Free Value');
      },
      accessor: (data: { freeValue: any }) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              minWidth: '6vh',
              marginRight: 5,
            }}
          >
            {data.freeValue}
          </div>
        );
      },
    },
    {
      id: 'FollowLink',
      accessor: () => {
        return (
          <Pressable
            style={{
              display: 'flex',
              flexDirection: 'row',
              marginLeft: '-40%',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                width: '99px',
                height: '25px',
                borderRadius: '4px',
                backgroundColor: colors.gunMetal.primary,
                fontSize: 11,
                ...fontConfig.default.semiBold,
                color: colors.manatee.color,
              }}
            >
              {'ORDER THIS'}
              <img
                style={{
                  width: '15px',
                  height: '15px',
                  color: colors.manatee.color,
                  marginLeft: 3,
                }}
                src={SVGS.rightArrowCircleIconActive}
                alt=">"
              />
            </div>
          </Pressable>
        );
      },
    },
  ];

  // if (transactionType === 'P') {
  //   const index = columnData.findIndex(
  //     (value) => value.id === 'CustomerName&Code'
  //   );
  //   columnData.splice(index, 1);
  // }

  // const columns = useMemo(() => columnData, []);

  // const handleNavigate = (id: number) => {
  //   dispatch(
  //     updatePromotionDetails({
  //       id: id,
  //       sellerWorkspaceId: sellerWorkspaceId,
  //       customerWorkspaceId: customerWorkspaceId,
  //     })
  //   );
  //   navigate(`/Promotion-details?wid=${sellerWorkspaceId}&PromotionId=${id}`);
  // };
  const val = false;
  return (
    <View style={{ flex: 1, maxHeight: '82.3vh' }}>
      {val ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <ReactTable
          columns={columnData}
          data={MOCK_DATA ?? []}
          isCustomer={false}
          rowBorder={true}
          navigation={() => {}}
          padding={4}
        />
      )}
    </View>
  );
};

export default SchemesList;
