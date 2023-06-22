import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import OrderSummary from '../order-summary/order-summary';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { PoOrderDetailsResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
/* eslint-disable-next-line */
export interface PoOrderDetailsSummaryProps {
  data: PoOrderDetailsResponse;
}

export const PoOrderDetailsSummary: React.FC<PoOrderDetailsSummaryProps> = ({
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const dataa = () => {
    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'Order Date'}
              value={
                data?.uploadedDate
                  ? moment(data?.uploadedDate).format('DD/MM/YYYY')
                  : '-'
              }
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'SKU Count'}
              value={data?.skuCount ?? '-'}
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View
            style={{
              width: '15%',
              justifyContent: 'space-between',
              flexDirection: 'row',
            }}
          >
            <DetailsItem
              heading={'Ordered Via'}
              list={
                <View style={{ marginLeft: -4 }}>
                  <OrderTypeTag orderType={data?.importSource} />
                </View>
              }
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View style={{ width: '45%' }}>
            <DetailsItem
              heading={'Ordered By'}
              value={data?.orderedBy?.userName ?? ''}
              padding={true}
              headingFont={theme.fontConfig.regular}
              textColor={'#4481B4'}
              textDecoration={true}
            />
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
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'Total Order Value'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
            <DetailsItem
              heading={'Total Invoiced Value'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'(-) Scheme Savings'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
              textColor={'#4F9E52'}
            />
            <DetailsItem
              heading={'(-) Scheme Savings'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
              textColor={'#4F9E52'}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'(=) Gross Order Value'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
            <DetailsItem
              heading={'(=) Gross Invoiced Value'}
              value={'₹ 3,50,000'}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View
            style={{
              flexDirection: 'row',
              width: '45%',
              justifyContent: 'space-between',
            }}
          >
            <View>
              <DetailsItem
                heading={'(+) Tax'}
                value={data?.totalWithTax ? `₹ ${data?.totalWithTax}`: '-'}
                padding={true}
                valueFont={theme.fontConfig.bold}
                headingFont={theme.fontConfig.regular}
              />
              <DetailsItem
                heading={'(+) Tax'}
                value={data?.tax ? `₹ ${data?.tax}`: '-'}
                padding={true}
                valueFont={theme.fontConfig.bold}
                headingFont={theme.fontConfig.regular}
              />
            </View>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                marginRight: '25%',
              }}
            >
              <View>
                <DetailsItem
                  heading={'(=) Net Order Value'}
                  value={'₹ 3,50,000'}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
                <DetailsItem
                  heading={'(=) Net Order Value'}
                  value={'₹ 50,000'}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
              </View>
              <View
                style={{
                  borderWidth: 1,
                  borderColor: theme.table.highlight,
                  backgroundColor: theme.table.highlight,
                  marginVertical: 10,
                  marginHorizontal: 40,
                  height: 100,
                }}
              ></View>
              <View>
                <DetailsItem
                  heading={'Invoiced Value'}
                  value={data?.invoice?.totalWithTax ? `₹ ${data?.invoice?.totalWithTax}`: '₹ 0.00'}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
                <DetailsItem
                  heading={'Invoiced Qty'}
                  value={data?.invoice?.totalQty ? `₹ ${data?.invoice?.totalQty}`: '₹ 0.00'}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
              </View>
            </View>
          </View>
        </View>
      </View>
    );
  };
  return <OrderSummary value={dataa()} />;
};

export default PoOrderDetailsSummary;
