import {
  CustomPopUp,
  CustomSvg,
  DetailsItem,
  LoadingSpinner,
  Strings,
  ThemeContext,
  colors,
  getFormattedAmount,
} from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { CustomEllipsis } from '@zonofi/seller-components';
import { SVGS } from '@zonofi/commerce-design-system';

interface LRDetails {
  lrNumber?: string;
  lrDate?: string;
  noOfBoxes?: number;
  vehicleDetails?: string;
  goodsReceivedDate?: string;
}

interface Summary {
  id: string;
  heading: string;
  value: string | JSX.Element;
  underline?: boolean;
  color?: string;
}

export interface ReturnDetailsSummaryProps {
  isEdit: boolean;
  status: string;
  custErpRONumber?: string;
  createdByName?: string;
  createdAt?: string;
  source?: string;
  returnAmt?: number;
  skuCount?: string;
  cfaName?: string;
  customerName?: string;
  headDivisionName: string;
  documentDate?: string;
  setShowLRModal?: (value: boolean) => void;
  lrDetails?: LRDetails;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  isEdit,
  status,
  custErpRONumber,
  createdByName,
  createdAt,
  source = 'manual',
  returnAmt,
  skuCount,
  cfaName,
  customerName,
  headDivisionName,
  documentDate,
  setShowLRModal,
  lrDetails,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const ref = useRef(null) as any;
  const [width, setWidth] = useState(0);
  const handleLayout = () => {
    ref.current?.measure((_x: any, _y: any, width: any, _height: any) => {
      setWidth(width);
    });
  };
  const user = useGetLoggedInUserType();
  const isCfa = user === 'cfa';
  const isPrincipal = user === 'principal';

  const displayData = (item: Summary, index: number) => {
    return !_.isString(item.value) ? (
      <DetailsItem
        heading={item.heading}
        list={item.value}
        headingColor={theme.filter.text}
        headingFont={theme.fontConfig.regular}
      />
    ) : (
      <DetailsItem
        heading={item.heading}
        value={item.value}
        headingColor={theme.filter.text}
        underline={item.underline}
        textColor={item.color}
        headingFont={theme.fontConfig.regular}
      />
    );
  };

  const summaryData: Summary[] = [
    {
      id: 'erpReturnNo',
      heading: 'Customer RO',
      value: custErpRONumber && custErpRONumber != '' ? custErpRONumber : '-',
    },
    {
      id: 'createdOn',
      heading: 'Return Created on',
      value: createdAt ? moment(createdAt).format('DD/MM/YYYY, hh:mm A') : '-',
    },
    {
      id: 'submittedOn',
      heading: 'Return Submitted on',
      value: documentDate
        ? moment(documentDate).format('DD/MM/YYYY, hh:mm A')
        : '-',
    },
    {
      id: 'createdBy',
      heading: 'Return Created By',
      value: <CustomEllipsis content={createdByName ?? 'You'} />,
      // createdByName ?? 'You',
    },
    {
      id: 'lrDetails',
      heading: 'LR Number & Vehicle Details',
      value: isEdit ? (
        lrDetails?.lrNumber ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text style={{ ...theme.fontConfig.regular, fontSize: 16 }}>
              {lrDetails?.lrNumber}
            </Text>
            <TouchableOpacity
              onPress={() => setShowLRModal && setShowLRModal(true)}
              style={{
                marginLeft: 6,
                height: 12,
              }}
            >
              <CustomSvg
                svg={SVGS.CreateIcon}
                colors={{ fill: theme.filter.highlight }}
              />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() => setShowLRModal && setShowLRModal(true)}
          >
            <Text
              style={{
                color: colors.steelBlue.color,
                fontSize: 16,
                textDecorationLine: 'underline',
              }}
            >
              + Add LR Details
            </Text>
          </TouchableOpacity>
        )
      ) : lrDetails?.lrNumber ? (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          <Text style={{ ...theme.fontConfig.regular, fontSize: 16 }}>
            {lrDetails?.lrNumber}
          </Text>
          <CustomPopUp
            icon={
              <Icon
                type={'material'}
                name={'info'}
                color={colors.steelBlue.color}
                style={{
                  fontSize: 15,
                  marginLeft: 3,
                }}
              />
            }
            iconStyles={{
              width: 100,
            }}
            event="hover"
            arrow={true}
            color={theme.primary}
            content={
              <View
                style={[
                  { backgroundColor: theme.primary },
                  {
                    padding: 16,
                    width: 250,
                    shadowColor: colors.black.color,
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    shadowOffset: { height: 4, width: 0 },
                  },
                ]}
              >
                <Text
                  style={[
                    {
                      ...theme.fontConfig.bold,
                      color: theme.filter.text,
                      letterSpacing: 1,
                      fontSize: 10,
                      marginBottom: 10,
                    },
                  ]}
                >
                  LR NUMBER & VEHICLE DETAILS
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        theme.fontConfig.bold,
                        {
                          color: theme.text.primary,
                          paddingBottom: 4,
                          fontSize: 12,
                          opacity: 0.4,
                        },
                      ]}
                    >
                      LR Number
                    </Text>
                    <Text>{lrDetails?.lrNumber ?? '-'}</Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        theme.fontConfig.bold,
                        {
                          color: theme.text.primary,
                          paddingBottom: 4,
                          fontSize: 12,
                          opacity: 0.4,
                        },
                      ]}
                    >
                      LR Date
                    </Text>
                    <Text>
                      {lrDetails?.lrDate
                        ? moment(lrDetails?.lrDate).format('DD/MM/YYYY')
                        : '-'}
                    </Text>
                  </View>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginBottom: 10,
                  }}
                >
                  <View style={{ flex: 1 }}>
                    <Text
                      style={[
                        theme.fontConfig.bold,
                        {
                          color: theme.text.primary,
                          paddingBottom: 4,
                          fontSize: 12,
                          opacity: 0.4,
                        },
                      ]}
                    >
                      No. Of Boxes
                    </Text>
                    <Text>{lrDetails?.noOfBoxes ?? '-'}</Text>
                  </View>
                  {isCfa ? (
                    <View style={{ flex: 1 }}>
                      <Text
                        style={[
                          theme.fontConfig.bold,
                          {
                            color: theme.text.primary,
                            paddingBottom: 4,
                            fontSize: 12,
                            opacity: 0.4,
                            flexWrap: 'nowrap',
                          },
                        ]}
                      >
                        Goods Received Date
                      </Text>
                      <Text>
                        {lrDetails?.goodsReceivedDate
                          ? moment(lrDetails?.goodsReceivedDate).format(
                              'DD/MM/YYYY'
                            )
                          : '-'}
                      </Text>
                    </View>
                  ) : null}
                </View>
                <View
                  style={{
                    marginBottom: 10,
                  }}
                >
                  <Text
                    style={[
                      theme.fontConfig.bold,
                      {
                        color: theme.text.primary,
                        paddingBottom: 4,
                        fontSize: 12,
                        opacity: 0.4,
                      },
                    ]}
                  >
                    Vehicle Details
                  </Text>
                  <Text>{lrDetails?.vehicleDetails ?? '-'}</Text>
                </View>
              </View>
            }
          />
        </View>
      ) : (
        '-'
      ),
    },
    { id: 'skuCount', heading: 'SKU Count', value: skuCount ?? '-' },
    {
      id: 'returnAmount',
      heading: 'Return Goods Value',
      value: (
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          <Text style={{ ...theme.fontConfig.regular, fontSize: 16 }}>
            {getFormattedAmount(returnAmt ?? 0)}
          </Text>
          <CustomPopUp
            icon={
              <Icon
                type={'material'}
                name={'info'}
                color={colors.steelBlue.color}
                style={{
                  fontSize: 15,
                }}
              />
            }
            iconStyles={{
              width: 100,
            }}
            event="hover"
            arrow={true}
            color={theme.primary}
            content={
              <View
                style={[
                  { backgroundColor: theme.primary },
                  {
                    padding: 16,
                    width: 250,
                    shadowColor: colors.black.color,
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    shadowOffset: { height: 4, width: 0 },
                  },
                ]}
              >
                <Text
                  style={[
                    {
                      ...theme.fontConfig.bold,
                      color: theme.filter.text,
                    },
                    { letterSpacing: 1, fontSize: 10 },
                  ]}
                >
                  Return Goods Value
                </Text>
                <Text
                  style={{
                    ...theme.fontConfig.regular,
                    color: theme.text.primary,
                    fontSize: 16,
                    paddingTop: 12,
                  }}
                >
                  {Strings.RETURN_GOODS_VALUE}
                </Text>
              </View>
            }
          />
        </View>
      ),
    },
    {
      id: 'cfa',
      heading:
        isCfa || isPrincipal
          ? 'DT Name & Header Division'
          : 'CFA Name & Header Division',
      value:
        isCfa || isPrincipal ? (
          <>
            <CustomEllipsis
              content={customerName ? `${customerName}` : '-'}
              underline={
                !_.isUndefined(cfaName) || !_.isUndefined(customerName)
              }
              postScript={'&'}
            />

            <CustomEllipsis
              content={headDivisionName ? `${headDivisionName}` : '-'}
              underline={
                !_.isUndefined(cfaName) || !_.isUndefined(customerName)
              }
            />
          </>
        ) : (
          <>
            <CustomEllipsis
              content={cfaName ? `${cfaName}` : '-'}
              underline={
                !_.isUndefined(cfaName) || !_.isUndefined(customerName)
              }
              postScript={'&'}
            />

            <CustomEllipsis
              content={headDivisionName ? `${headDivisionName}` : '-'}
              underline={
                !_.isUndefined(cfaName) || !_.isUndefined(customerName)
              }
            />
          </>
        ),
    },
    {
      id: 'mode',
      heading: 'Mode of Return',
      value: (
        <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
          <OrderTypeTag
            type={source ?? 'manual'}
            category="Return"
            fileDateTime={createdAt}
            showInfo={!_.isEmpty(createdAt)}
          />
        </View>
      ),
    },
  ];

  return (
    <View
      ref={ref}
      onLayout={handleLayout}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        borderRadius: 4,
        marginBottom: 10,
        minHeight: 76,
        paddingVertical: 7,
        paddingHorizontal: 10,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}
    >
      {width === 0 ? (
        <LoadingSpinner size={'large'} />
      ) : status === 'DRAFT' && source === 'manual' ? (
        <FlatList
          data={summaryData.slice(1)}
          numColumns={5}
          renderItem={({ item }) => (
            <View style={{ width: '20vw' }}>{displayData(item, 1)}</View>
          )}
        />
      ) : (
        <FlatList
          data={summaryData}
          numColumns={5}
          renderItem={({ item }) => (
            <View style={{ width: '20vw' }}>{displayData(item, 1)}</View>
          )}
        />
      )}
    </View>
  );
};

export default ReturnDetailsSummary;
