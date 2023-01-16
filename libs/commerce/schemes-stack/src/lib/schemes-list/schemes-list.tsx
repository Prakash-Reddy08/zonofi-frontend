import React, { useEffect } from 'react';
import moment from 'moment';
import _ from 'lodash';
import { View, Pressable } from 'react-native';
import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  SchemeTypes,
} from '@zonofi/shared';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SVGS } from '@zonofi/commerce-design-system';
import { Scheme, useLazyGetAllSchemesQuery } from '@zonofi/seller-rtk-store';

interface SchemeListProps {
  workspaceId: string;
}

export const SchemesList: React.FC<SchemeListProps> = ({ workspaceId }) => {
  const [fetch, response] = useLazyGetAllSchemesQuery();

  useEffect(() => {
    fetch({ principalWorkspaceId: workspaceId });
  }, [workspaceId]);

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Promotion Code':
          return '10.8vw';
        case 'Active Dates':
          return '10.8vw';
        case 'SKU':
          return '10.9vw';
        case 'Description':
          return '23vw';
        case 'Promo type':
          return '6vw';
        case 'Base Value':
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
          minWidth: '10.8vw',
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
        return renderRow(
          `${moment(data?.startsAt).format('Do')}-${moment(data?.endsAt).format(
            'Do MMM[,] YYYY'
          )}`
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
              minWidth: '10.9vw',
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            {data?.skusX.join(', ')}
          </div>
        );
      },
    },
    {
      id: 'Description',
      Header: () => {
        return tableHeader('Description');
      },
      accessor: (data: Scheme) => {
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
            {data?.name ?? '-'}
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
              minWidth: '13.6vw',
            }}
          >
            <span
              style={{
                fontSize: '14px',
                marginRight: '3px',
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
      id: 'BaseValue',
      Header: () => {
        return tableHeader('Base Value');
      },
      accessor: (data: Scheme) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              minWidth: '10.18vw',
              alignItems: 'center',
            }}
          >
            {data.promotionType === SchemeTypes.BUYXGETY ? data.qtyX : `-`}
          </div>
        );
      },
    },
    {
      id: 'FreeValue',
      Header: () => {
        return tableHeader('Free Value');
      },
      accessor: (data: Scheme) => {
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
            {data.promotionType === SchemeTypes.BUYXGETY
              ? data.qtyY
              : data?.discountPercentage
              ? `${data?.discountPercentage}%`
              : '-'}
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

  return (
    <View style={{ flex: 1, maxHeight: '82.3vh' }}>
      {response.isFetching ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <ReactTable
          columns={columnData}
          data={response.data?.promotions ?? []}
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
