import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { View } from 'react-native';
import DetailsItem from '../details-item/details-item';
import OrderSummary from '../order-summary/order-summary';
import OrderTypeTag from '../order-type-tag/order-type-tag';
/* eslint-disable-next-line */
export interface PoOrderDetailsSummaryProps {}

export const PoOrderDetailsSummary: React.FC<
  PoOrderDetailsSummaryProps
> = ({}) => {
  const data = () => {
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    return (
      <View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'Order Date'}
              value={'27/04/2023'}
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View style={{ width: '15%' }}>
            <DetailsItem
              heading={'SKU Count'}
              value={'50'}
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
                  <OrderTypeTag orderType={'upload'} />
                </View>
              }
              padding={true}
              headingFont={theme.fontConfig.regular}
            />
          </View>
          <View style={{ width: '45%' }}>
            <DetailsItem
              heading={'Ordered By'}
              value={'Ojaswini Kurabar (CFA)'}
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
                value={'₹ 3,50,000'}
                padding={true}
                valueFont={theme.fontConfig.bold}
                headingFont={theme.fontConfig.regular}
              />
              <DetailsItem
                heading={'(+) Tax'}
                value={'₹ 50,000'}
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
                  value={'₹ 3,50,000'}
                  padding={true}
                  valueFont={theme.fontConfig.bold}
                  headingFont={theme.fontConfig.regular}
                />
                <DetailsItem
                  heading={'Invoiced Qty'}
                  value={'₹ 50,000'}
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
  return <OrderSummary value={data()} />;
};

export default PoOrderDetailsSummary;
