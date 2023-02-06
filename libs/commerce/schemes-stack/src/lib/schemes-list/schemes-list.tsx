import React from 'react';
import moment from 'moment';
import _ from 'lodash';
import { Pressable, View } from 'react-native';
import {
  areNil,
  colors,
  fontConfig,
  ReactTable,
  SchemeTypes,
  titleTruncate,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { Scheme } from '@zonofi/seller-rtk-store';

interface SchemeListProps {
  schemes: Scheme[];
  onOpenDrawer: (id: number) => void;
}

export const SchemesList: React.FC<SchemeListProps> = ({
  schemes,
  onOpenDrawer,
}) => {
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Promotion Code':
          return '8vw';
        case 'Active Dates':
          return '8vw';
        case 'SKU':
          return '8vw';
        case 'Name':
          return '12vw';
        case 'Promo type':
          return '15vw';
        case 'Base Qty':
          return '5vw';
        case 'Min Qty':
          return '6vw';
        case '% Discount':
          return '6vw';
        case 'Free Qty':
          return '6vw';
        default:
          return;
      }
    };
    const marginRight = headerText === 'Description' ? 15 : 0;
    const paddingLeft = headerText === 'Promotion Code' ? 10 : 1;
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: `${renderWidth()}`,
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

  const getSvgComponent = (icon: string) => {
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

  const renderRow = (value: string) => {
    return (
      <p
        style={{
          fontSize: '14px',
          ...fontConfig.default.regular,
          marginLeft: 3,
          width: '8vw',
        }}
      >
        {value}
      </p>
    );
  };

  const columnData = [
    {
      id: 'Promotion Code',
      Header: () => {
        return tableHeader('Promotion Code');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              ...fontConfig.default.regular,
              paddingLeft: 10,
              width: '8vw',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <p
              style={{
                width: 100,
                fontSize: 14,
              }}
            >
              {data?.couponCode ?? '-'}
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
      accessor: (data: Scheme) => {
        const sameYear =
          moment(data?.startsAt).format('Y') ===
          moment(data?.endsAt).format('Y');
        const sameMonth =
          moment(data?.startsAt).format('M') ===
          moment(data?.endsAt).format('M');
        return renderRow(
          !areNil([data?.startsAt, data?.endsAt])
            ? sameYear
              ? sameMonth
                ? `${moment(data?.startsAt).format('Do')}-${moment(
                    data?.endsAt
                  ).format('Do MMM[,] YYYY')}`
                : `${moment(data?.startsAt).format('Do MMM')}-${moment(
                    data?.endsAt
                  ).format('Do MMM[,] YYYY')}`
              : `${moment(data?.startsAt).format('Do MMM, YYYY')}-${moment(
                  data?.endsAt
                ).format('Do MMM, YYYY')}`
            : '-'
        );
      },
    },
    {
      id: 'Sku',
      Header: () => {
        return tableHeader('SKU');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              width: '8vw',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY
              ? data?.skusX.join(', ')
              : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? data?.sku.join(', ')
              : '-'}
          </div>
        );
      },
    },
    {
      id: 'Name',
      Header: () => {
        return tableHeader('Name');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '12vw',
            }}
          >
            <span
              style={{
                fontSize: '14px',
                marginRight: '3px',
                ...fontConfig.default.regular,
              }}
            >
              {data?.name?.includes(' ')
                ? data?.name
                : titleTruncate(data?.name, 20)}
            </span>
          </div>
        );
      },
    },
    {
      id: 'PromoType',
      Header: () => {
        return tableHeader('Promo type');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '15vw',
            }}
          >
            <span
              style={{
                fontSize: '14px',
                marginRight: '3px',
                ...fontConfig.default.regular,
              }}
            >
              {data.promotionType}
            </span>
            {data.promotionType === SchemeTypes.BUYXGETY
              ? getSvgComponent(SVGS.CopyLink)
              : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
              ? getSvgComponent(SVGS.PercentageIcon)
              : null}
          </div>
        );
      },
    },
    {
      id: 'Min Qty',
      Header: () => {
        return tableHeader('Min Qty');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '8.15vw',
              alignItems: 'center',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY
              ? '-'
              : data.minimumQty ?? 0}
          </div>
        );
      },
    },
    {
      id: '% discount',
      Header: () => {
        return tableHeader('% Discount');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '8.15vw',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY
              ? '-'
              : data?.discountPercentage
              ? `${data?.discountPercentage}%`
              : '-'}
          </div>
        );
      },
    },
    {
      id: 'Base Qty',
      Header: () => {
        return tableHeader('Base Qty');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '8.15vw',
              alignItems: 'center',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyX : '-'}
          </div>
        );
      },
    },
    {
      id: 'Free Qty',
      Header: () => {
        return tableHeader('Free Qty');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              width: '8.15vw',
              fontSize: '14px',
              ...fontConfig.default.regular,
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyY : '-'}
          </div>
        );
      },
    },
    {
      id: 'FollowLink',
      Header: () => {
        return tableHeader('');
      },
      accessor: () => {
        return (
          <Pressable
            style={{
              display: 'flex',
              flexDirection: 'row',
              // marginLeft: '-40%',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                justifyContent: 'center',
                alignItems: 'center',
                alignSelf: 'center',
                borderRadius: '4px',
                backgroundColor: colors.gunMetal.primary,
                fontSize: 11,
                ...fontConfig.default.semiBold,
                color: colors.manatee.color,
                padding: 5,
              }}
            >
              {'ORDER THIS'}
              <img
                style={{
                  width: '12px',
                  height: '12px',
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

  return (
    <View style={{ flex: 1, maxHeight: '77vh' }}>
      <ReactTable
        columns={columnData}
        data={schemes?.filter((x) => x?.promotionType !== null) ?? []}
        isCustomer={false}
        rowBorder={true}
        navigation={onOpenDrawer}
        padding={4}
      />
    </View>
  );
};

export default SchemesList;
