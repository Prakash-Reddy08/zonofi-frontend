import React, { useContext } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { Pressable, View } from 'react-native';
import {
  areNil,
  colors,
  fontConfig,
  ReactTable,
  SchemeTypes,
  ThemeContext,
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
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Promotion Code':
          return '8vw';
        case 'Active Dates':
          return '10vw';
        case 'SKU':
          return '9vw';
        case 'Name':
          return '12vw';
        case 'Promo type':
          return '13vw';
        case 'Base Qty':
          return '4vw';
        case 'Min Qty':
          return '4vw';
        case '% Discount':
          return '4vw';
        case 'Free Qty':
          return '4vw';
        default:
          return '5vw';
      }
    };

    const paddingLeft = headerText === 'Promotion Code' ? 10 : 0;

    const textAlign = [
      'Base Qty',
      'Min Qty',
      '% Discount',
      'Free Qty',
    ].includes(headerText)
      ? 'center'
      : 'left';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: '14px',
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
            textAlign: textAlign,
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

  const columnData = [
    {
      id: 'Promotion Code',
      Header: () => {
        return tableHeader('Promotion Code');
      },
      accessor: (data: Scheme) => {
        return (
          <div style={{ width: '8vw', paddingLeft: 10 }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.promotionCode ?? '-'}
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
        const val = !areNil([data?.startsAt, data?.endsAt])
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
          : '-';

        return (
          <div style={{ width: '10vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {val}
            </p>
          </div>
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
          <div style={{ width: '9vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? data?.skusX
                : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
                ? data?.sku
                : '-'}
            </p>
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
          <div style={{ width: '12vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.name?.includes(' ')
                ? data?.name
                : titleTruncate(data?.name, 20)}
            </p>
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
              width: '13vw',
            }}
          >
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? 'Buy X Get Y Free'
                : 'Percentage Discount'}
            </p>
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? '-'
                : data.minimumQty ?? 0}
            </p>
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY
                ? '-'
                : data?.discountPercentage
                ? `${data?.discountPercentage}%`
                : '-'}
            </p>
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyX : '-'}
            </p>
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
          <div style={{ width: '4vw' }}>
            <p
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
                textAlign: 'center',
              }}
            >
              {data.promotionType === SchemeTypes.BUYXGETY ? data?.qtyY : '-'}
            </p>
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
            // @ts-ignore
            style={{
              display: 'flex',
              flexDirection: 'row',
              width: '5vw',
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
                backgroundColor: theme.table.tag,
                fontSize: 11,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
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
    <View
      // @ts-ignore
      style={{ flex: 1, maxHeight: '72vh' }}
    >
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
