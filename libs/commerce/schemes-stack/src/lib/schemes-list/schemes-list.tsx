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
import EasyIcon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';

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
        case 'Scheme Code':
          return '8vw';
        case 'SKU code':
          return '9vw';
        case 'Title':
          return '12vw';
        case 'Scheme Type':
          return '13vw';
        case 'PTS':
          return '4vw';
        case 'Min Qty':
          return '4vw';
        case 'Discount':
          return '4vw';
        case 'Free Qty':
          return '4vw';
        default:
          return '5vw';
      }
    };

    const paddingLeft = headerText === 'Promotion Code' ? 10 : 0;

    const textAlign = ['Min Qty', 'Discount', 'Free Qty'].includes(headerText)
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
            fontSize: '12px',
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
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
      id: 'Scheme Code',
      Header: () => {
        return tableHeader('Scheme Code');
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
    // {
    //   id: 'Active Dates',
    //   Header: () => {
    //     return tableHeader('Active Dates');
    //   },
    //   accessor: (data: Scheme) => {
    //     const sameYear =
    //       moment(data?.startsAt).format('Y') ===
    //       moment(data?.endsAt).format('Y');
    //     const sameMonth =
    //       moment(data?.startsAt).format('M') ===
    //       moment(data?.endsAt).format('M');
    //     const val = !areNil([data?.startsAt, data?.endsAt])
    //       ? sameYear
    //         ? sameMonth
    //           ? `${moment(data?.startsAt).format('Do')}-${moment(
    //               data?.endsAt
    //             ).format('Do MMM[,] YYYY')}`
    //           : `${moment(data?.startsAt).format('Do MMM')}-${moment(
    //               data?.endsAt
    //             ).format('Do MMM[,] YYYY')}`
    //         : `${moment(data?.startsAt).format('Do MMM, YYYY')}-${moment(
    //             data?.endsAt
    //           ).format('Do MMM, YYYY')}`
    //       : '-';

    //     return (
    //       <div style={{ width: '10vw' }}>
    //         <p
    //           style={{
    //             fontFamily: theme.fontConfig.regular.fontFamily,
    //             fontSize: 14,
    //             color: theme.text.primary,
    //           }}
    //         >
    //           {val}
    //         </p>
    //       </div>
    //     );
    //   },
    // },
    {
      id: 'SKU Code',
      Header: () => {
        return tableHeader('SKU Code');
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
                ? data?.skusX.join(', ')
                : data.promotionType === SchemeTypes.PRODUCTDISCOUNT
                ? data?.sku.join(', ')
                : '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'Title',
      Header: () => {
        return tableHeader('Title');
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
      id: 'Scheme Type',
      Header: () => {
        return tableHeader('Scheme type');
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
      id: 'PTS',
      Header: () => {
        return tableHeader('PTS');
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
      id: 'Discount',
      Header: () => {
        return tableHeader('Discount');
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
      id: 'options',
      Header: () => tableHeader(''),
      accessor: (data: any) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '3vw',
            }}
          >
            <Popup
              trigger={
                <View>
                  <Icon
                    type={'feather'}
                    name={'more-vertical'}
                    color={colors.manatee.color}
                    size={25}
                  />
                </View>
              }
              on={['click']}
              position={['bottom left', 'top left']}
              closeOnDocumentClick
              contentStyle={{ zIndex: 1500 }}
              arrowStyle={{ color: theme.tag }}
            >
              <div
                style={{
                  backgroundColor: theme.tag,
                  borderColor: '#C9CCD6',
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 90,
                  height: 30,
                  boxShadow: '0px 0px 10px #00000040',
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    borderColor: '#C9CCD6',
                    borderWidth: 1,
                    textAlign: 'center',
                    padding: 5,
                  }}
                >
                  {data?.enable ? 'Deactivate' : 'Activate'}
                </p>
              </div>
            </Popup>
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, maxHeight: '72vh' }}>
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
