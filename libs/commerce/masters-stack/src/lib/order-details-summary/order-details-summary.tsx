import { CreateOrderResponse } from '@zonofi/seller-rtk-store';
import { getFormattedAmount, ThemeContext } from '@zonofi/shared';
import moment from 'moment';
import React, { useContext } from 'react';
import { View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import OrderSummary from '../order-summary/order-summary';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { isArray } from 'lodash';

/* eslint-disable-next-line */
export interface OrderDetailsSummaryProps {
  summary?: CreateOrderResponse;
}

export const OrderDetailsSummary: React.FC<OrderDetailsSummaryProps> = ({
  summary,
}) => {

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log('summary ', summary);

  const data = () => {
    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '25%' }}>
            <DetailsItem
              heading={'PO Number'}
              value={(isArray(summary?.poFile) && summary?.poFile?.map((x) => x?.poNumber).toString()) || ''}
              textColor={'#4481B4'}
              padding={true}
              headingFont={theme.fontConfig.regular}
              textDecoration={true}
            />
          </View>
          <View
            style={{
              width: '22%',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <DetailsItem
              heading={'Order Date'}
              value={moment(summary?.documentDate).format('DD/MM/YYYY') ?? '-'}
              padding={true}
              headingFont={theme.fontConfig.regular}
            />

            <DetailsItem
              heading={'SKU Count'}
              value={summary?.skucount?.toString() ?? '-'}
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View
            style={{
              width: '45%',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <DetailsItem
              heading={'Ordered Via'}
              list={
                <View style={{ marginLeft: -4 }}>
                  <OrderTypeTag orderType={'upload'} />
                </View>
              }
              padding={true}
              headingFont={theme.fontConfig.regular}
            />

            <View style={{ marginRight: '33%' }}>
              <DetailsItem
                heading={'Ordered By'}
                value={summary?.createdBy}
                padding={true}
                headingFont={theme.fontConfig.regular}
                textColor={'#4481B4'}
                textDecoration={true}
              />
            </View>
          </View>
        </View>
        <View
          style={{
            borderWidth: 1,
            borderColor: theme.table.highlight,
            backgroundColor: theme.table.highlight,
            marginTop: 6,
            marginBottom: 1,
            marginHorizontal: 10,
          }}
        ></View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View
            style={{
              flexDirection: 'row',
              width: '25%',
              justifyContent: 'space-between',
            }}
          >
            <DetailsItem
              heading={'Total Order Value'}
              value={getFormattedAmount(Number(summary?.subTotalWithTaxAmount))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
            <DetailsItem
              heading={'(-) Scheme Savings'}
              value={getFormattedAmount(Number(summary?.discount))}
              padding={true}
              textColor={'#4F9E52'}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View
            style={{
              width: '22%',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <DetailsItem
              heading={'(=) Gross Order Value'}
              value={getFormattedAmount(
                Number(summary?.subTotalWithTaxAmount) -
                  Number(summary?.discount)
              )}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />

            <DetailsItem
              heading={'(+) Tax'}
              value={getFormattedAmount(Number(summary?.taxAmount))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View
            style={{
              width: '45%',
              flexDirection: 'row',
              justifyContent: 'space-between',
            }}
          >
            <DetailsItem
              heading={'(=) Net Order Value'}
              value={getFormattedAmount(Number(summary?.totalWithTax))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
            <View
              style={{
                borderWidth: 1,
                borderColor: theme.table.highlight,
                backgroundColor: theme.table.highlight,
                margin: 10,
                height: 50,
              }}
            ></View>
            <View
              style={{
                flexDirection: 'row',
                marginRight: '25%',
                justifyContent: 'space-between',
              }}
            >
              <View style={{ flexDirection: 'row', marginRight: 45 }}>
                <DetailsItem
                  heading={'Invoiced Items'}
                  value={`${summary?.invoice?.totalQty} Of ${summary?.skucount}`}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
              </View>
              <DetailsItem
                heading={'Invoiced Value'}
                value={'₹ 2,50,000'}
                padding={true}
                valueFont={theme.fontConfig.bold}
                headingFont={theme.fontConfig.regular}
              />
            </View>
          </View>
        </View>
      </View>
    );
  };
  return <OrderSummary height={144} value={data()} />;
};

export default OrderDetailsSummary;
