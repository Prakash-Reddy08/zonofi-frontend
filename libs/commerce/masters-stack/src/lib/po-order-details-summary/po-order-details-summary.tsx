import React, { useContext } from 'react';
import { ThemeContext, getFormattedAmount, DetailsItem } from '@zonofi/shared';
import { View } from 'react-native';
import OrderSummary from '../order-summary/order-summary';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import { PoOrderDetailsResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isFinite } from 'lodash';

export interface PoOrderDetailsSummaryProps {
  data: PoOrderDetailsResponse;
}

export const PoOrderDetailsSummary: React.FC<PoOrderDetailsSummaryProps> = ({
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const totalOrderValue =
    Number(data?.totalWithTax) - Number(data?.tax) + Number(data?.discount);
  const grossOrderValue = totalOrderValue - Number(data?.discount);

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
              headingFont={theme.fontConfig.bold}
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
              heading={'Mode of Order'}
              list={
                <View style={{ marginLeft: -4 }}>
                  <OrderTypeTag
                    type={data?.importSource ?? 'manual'}
                    category="Order"
                  />
                </View>
              }
              padding={true}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View style={{ width: '45%' }}>
            <DetailsItem
              heading={'Ordered By'}
              value={
                data?.orderedBy?.userName
                  ? `${data?.orderedBy?.userName} (${
                      data?.orderedBy?.userType ?? ''
                    })`
                  : ''
              }
              padding={true}
              headingFont={theme.fontConfig.bold}
              textColor={'#4481B4'}
              underline={true}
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
              value={totalOrderValue}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
            <DetailsItem
              heading={'Total Invoiced Value'}
              value={getFormattedAmount(
                Number(data?.invoiceSummary?.totalAmount)
              )}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'(-) Scheme Savings'}
              value={getFormattedAmount(Number(data?.discount))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
              textColor={'#4F9E52'}
            />
            <DetailsItem
              heading={'(-) Scheme Savings'}
              value={getFormattedAmount(
                Number(data?.invoiceSummary?.totalAmount) -
                  Number(
                    isFinite(Number(data?.invoiceSummary?.discount))
                      ? data?.invoiceSummary?.discount
                      : 0
                  )
              )}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
              textColor={'#4F9E52'}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'(=) Gross Order Value'}
              value={getFormattedAmount(grossOrderValue)}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
            <DetailsItem
              heading={'(=) Gross Invoiced Value'}
              value={getFormattedAmount(Number(data?.invoiceSummary?.discount))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View>
            <DetailsItem
              heading={'(+) Tax'}
              value={getFormattedAmount(Number(data?.tax))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
            <DetailsItem
              heading={'(+) Tax'}
              value={getFormattedAmount(
                Number(data?.invoiceSummary?.taxAmount)
              )}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View>
            <DetailsItem
              heading={'(=) Net Order Value'}
              value={getFormattedAmount(grossOrderValue + Number(data?.tax))}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.regular}
            />
            <DetailsItem
              heading={'(=) Net Order Value'}
              value={getFormattedAmount(
                Number(data?.invoiceSummary?.totalAmount)
              )}
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
          </View>
          <View
            style={{
              justifyContent: 'center',
              width: '10%',
              marginTop: 26,
              alignItems: 'flex-start',
            }}
          >
            <DetailsItem
              heading={'Invoiced Qty'}
              value={
                isFinite(Number(data?.invoiceSummary?.totalQty))
                  ? data?.invoiceSummary?.totalQty
                  : '0'
              }
              padding={true}
              valueFont={theme.fontConfig.bold}
              headingFont={theme.fontConfig.bold}
            />
          </View>
        </View>
      </View>
    );
  };
  return <OrderSummary value={dataa()} />;
};

export default PoOrderDetailsSummary;
