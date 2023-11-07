import {
  CustomPopUp,
  CustomSvg,
  DetailsItem,
  Strings,
  ThemeContext,
  colors,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';
import DetailsSummaryWrapper from '../details-summary-wrapper/details-summary-wrapper';

interface LRDetails {
  lrNumber?: string;
  lrDate?: string;
  noOfBoxes?: number;
  vehicleDetails?: string;
  goodsReceivedDate?: string;
}

interface Summary {
  id: string;
  header: string;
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
  category: string;
  documentDate?: string;
  setShowLRModal?: (value: boolean) => void;
  lrDetails?: LRDetails;
  debitNote?: string;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  isEdit,
  status,
  debitNote,
  createdByName,
  createdAt,
  source,
  returnAmt,
  skuCount,
  cfaName,
  customerName,
  headDivisionName,
  documentDate,
  setShowLRModal,
  lrDetails,
  category,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useGetLoggedInUserType();
  const isCfa = user === 'cfa';
  const isPrincipal = user === 'principal';

  const displayData = (item: Summary) => {
    return !_.isString(item.value) ? (
      <DetailsItem
        heading={item.header}
        list={item.value}
        headingColor={theme.filter.text}
        headingFont={theme.fontConfig.regular}
      />
    ) : (
      <DetailsItem
        heading={item.header}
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
      id: '',
      header: 'Debit Note',
      value: debitNote && debitNote != '' ? debitNote : '-',
    },
    {
      id: 'createdOn',
      header: 'Return Created on',
      value: createdAt ? moment(createdAt).format('DD/MM/YYYY, hh:mm A') : '-',
    },
    {
      id: 'submittedOn',
      header: 'Return Submitted on',
      value: documentDate
        ? moment(documentDate).format('DD/MM/YYYY, hh:mm A')
        : '-',
    },
    {
      id: 'createdBy',
      header: 'Return Created By',
      value: titleTruncate(createdByName ?? 'You', 20),
    },
    {
      id: 'lrDetails',
      header: 'LR Number & Vehicle Details',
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
    { id: 'skuCount', header: 'Batch Count', value: skuCount ?? '-' },
    {
      id: 'returnAmount',
      header: 'Return Goods Value',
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
      header:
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
      header: 'Import Source',
      value: source ? (
        <View style={{ marginLeft: -4, alignItems: 'flex-start' }}>
          <OrderTypeTag
            type={source}
            category="Return"
            fileDateTime={createdAt}
            showInfo={!_.isEmpty(createdAt)}
          />
        </View>
      ) : (
        <Text>-</Text>
      ),
    },
    {
      id: 'category',
      header: 'Category',
      value: category
    }
  ];

  return (
    <DetailsSummaryWrapper
      data={{
        upper:
          status === 'DRAFT' && source === 'manual'
            ? summaryData.slice(1, 5)
            : summaryData.slice(0, 5),
        middle: [],
        lower: summaryData.slice(5),
      }}
      displayItem={displayData}
      divider={{ level1: false, level2: false }}
    />
  );
};

export default ReturnDetailsSummary;
