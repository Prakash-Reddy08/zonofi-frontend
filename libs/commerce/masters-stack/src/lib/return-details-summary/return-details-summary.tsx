import {
  Button,
  CustomPopUp,
  CustomSvg,
  DetailsItem,
  InputField,
  Strings,
  ThemeContext,
  colors,
  getFormattedAmount,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import OrderTypeTag from '../order-type-tag/order-type-tag';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import Icon from 'react-native-easy-icon';
import moment from 'moment';
import { CustomEllipsis } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';
import DetailsSummaryWrapper from '../details-summary-wrapper/details-summary-wrapper';
import MuiModal from '@mui/material/Modal';
import { DateValidationError } from '@mui/x-date-pickers/models';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import { FetchReturnOrderDetailsResponse } from '@zonofi/seller-rtk-store';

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
  updateDetails: (val: Partial<FetchReturnOrderDetailsResponse>) => void;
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
  lrDetails?: LRDetails;
  debitNote?: string;
  downloadFile?: () => void;
  lrError?: boolean;
  setLRError?: any;
}

export const ReturnDetailsSummary: React.FC<ReturnDetailsSummaryProps> = ({
  isEdit,
  status,
  updateDetails,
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
  lrDetails,
  category,
  lrError,
  setLRError,
  downloadFile
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const user = useGetLoggedInUserType();
  const isCfa = user === 'cfa';
  const isPrincipal = user === 'principal';
  const [showLRModal, setShowLRModal] = useState(false);
  const [LRDetails, setLRDetails] = useState({
    lrNumber: lrDetails?.lrNumber || '',
    lrDate: lrDetails?.lrDate || '',
    noOfBoxes: lrDetails?.noOfBoxes || 0,
    vehicleDetails: lrDetails?.vehicleDetails || '',
    goodsReceivedDate: lrDetails?.goodsReceivedDate || '',
  });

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
            downloadFile={downloadFile}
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

  const renderInput = (
    heading: string,
    value: string | number,
    type: string,
    date?: boolean,
    setError?: any,
    errorMessage?: any
  ) => {
    return (
      <View
        style={[
          {
            marginRight: 10,
          },
          type === 'noOfBoxes'
            ? {
                width: '48%',
              }
            : { flex: 1 },
        ]}
      >
        {date ? (
          <View style={{ paddingTop: 8 }}>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker
                disableFuture
                label={heading}
                value={value ? dayjs(value) : null}
                maxDate={dayjs(new Date())}
                onError={(newError) => setError(newError)}
                slotProps={{
                  textField: {
                    helperText: errorMessage,
                  },
                }}
                onChange={(newValue) => {
                  setLRDetails((prevState) => {
                    return {
                      ...prevState,
                      [type]: newValue,
                    };
                  });
                }}
                format="DD/MM/YYYY"
                sx={{
                  width: '100%',
                  '& .MuiInputLabel-root.Mui-focused': { color: '#979797' }, //styles the label
                  '& .MuiOutlinedInput-root': {
                    '&:hover > fieldset': { borderColor: '#29346280' },
                    borderRadius: '10px',
                    borderWidth: '1px',
                    fontSize: 15,
                  },
                }}
              />
            </LocalizationProvider>
          </View>
        ) : (
          <InputField
            label={heading}
            initialValue={value?.toString()}
            borderRadius={10}
            textStyle={{
              fontSize: 15,
            }}
            name={type}
            onChangeText={(text, name: any) => {
              if (
                type === 'vehicleDetails' &&
                LRDetails?.vehicleDetails?.length > 120
              ) {
                return;
              }
              setLRDetails((prevState) => {
                return {
                  ...prevState,
                  [name]: text,
                };
              });
            }}
            multiline={type === 'vehicleDetails'}
            numberOfLines={(type === 'vehicleDetails' && 3) || 1}
          />
        )}
      </View>
    );
  };

  const saveLRDetails = () => {
    updateDetails({
      lrNumber: LRDetails.lrNumber,
      lrDate: LRDetails?.lrDate
        ? dayjs(LRDetails?.lrDate).format('YYYY-MM-DD')
        : '',
      noOfBoxes: Number(LRDetails.noOfBoxes),
      vehicleDetails: LRDetails.vehicleDetails,
      goodsReceivedDate: LRDetails?.goodsReceivedDate
        ? dayjs(LRDetails?.goodsReceivedDate).format('YYYY-MM-DD')
        : '',
    });
    setLRError(false);
    setShowLRModal(false);
  };

  const LRDetailsCard = () => {
    const [lrDateError, setLRDateError] = useState<DateValidationError>();
    const [goodsReceivedDateError, setGoodsReceivedDateError] =
      useState<DateValidationError>();

    const setErrorMesssage = (error?: DateValidationError) => {
      switch (error) {
        case 'disableFuture': {
          return `Please select a date before ${moment()
            .add(1, 'days')
            .format('DD/MM/YYYY')}`;
        }
        case 'invalidDate': {
          return 'Your date is not valid';
        }
        default: {
          return '';
        }
      }
    };

    const lrErrorerrorMessage = setErrorMesssage(lrDateError);
    const goodsReceivedDateErrorMessage = setErrorMesssage(
      goodsReceivedDateError
    );

    const disableButton =
      _.isEmpty(LRDetails.lrNumber) ||
      (LRDetails.noOfBoxes === 0 ? false : !LRDetails.noOfBoxes) ||
      _.isEmpty(LRDetails.lrDate) ||
      lrDateError ||
      (isCfa && _.isEmpty(LRDetails.goodsReceivedDate)) ||
      goodsReceivedDateError;

    return (
      <View
        style={{
          backgroundColor: colors.zonoWhite.color,
          borderRadius: 10,
          paddingVertical: 30,
          paddingHorizontal: 40,
        }}
      >
        <Icon
          onPress={() => setShowLRModal(false)}
          type="antdesign"
          name="closecircleo"
          size={25}
          style={{
            color: '#9295A5',
            position: 'absolute',
            right: 13,
            top: 13,
          }}
        />
        <View style={styles.message}>
          <Text style={[styles.messageTitle, { ...theme.fontConfig.bold }]}>
            Add LR & Vehicle Details
          </Text>
          {lrError ? (
            <Text
              style={[
                styles.messageDesc,
                { ...theme.fontConfig.regular, color: colors.persianRed.color },
              ]}
            >
              Please fill the mandatory fields
            </Text>
          ) : (
            <Text style={[styles.messageDesc, { ...theme.fontConfig.regular }]}>
              Help us with lorry receipt and vehicle details.
            </Text>
          )}
        </View>
        <View style={styles.details}>
          <View style={styles.detailsRow1}>
            {renderInput('LR Number*', LRDetails?.lrNumber, 'lrNumber')}
            {renderInput(
              'LR Date*',
              LRDetails?.lrDate,
              'lrDate',
              true,
              setLRDateError,
              lrErrorerrorMessage
            )}
          </View>
          <View style={styles.detailsRow2}>
            {renderInput('No. of Boxes*', LRDetails?.noOfBoxes, 'noOfBoxes')}
            {isCfa &&
              renderInput(
                'Goods Received Date*',
                LRDetails?.goodsReceivedDate,
                'goodsReceivedDate',
                true,
                setGoodsReceivedDateError,
                goodsReceivedDateErrorMessage
              )}
          </View>
          <View style={styles.detailsRow3}>
            {renderInput(
              'Vehicle Details',
              LRDetails?.vehicleDetails,
              'vehicleDetails'
            )}
          </View>
        </View>

        <Button
          variant={disableButton ? 'plain' : 'gradient'}
          text={'Save'}
          onPress={saveLRDetails}
          disabled={Boolean(disableButton)}
          plainColor={theme.disabledButton.background}
          gradientColors={Object.values(theme.gradientButton)}
          textStyle={[
            styles.buttonText,
            {
              ...theme.fontConfig.bold,
              color: disableButton
                ? theme.disabledButton.text
                : colors.white.color,
              textAlign: 'center',
            },
          ]}
          outerStyle={{}}
        />
      </View>
    );
  };

  useEffect(() => {
    if (lrError) {
      setShowLRModal(true);
    }
  }, [lrError]);

  return (
    <>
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
      <MuiModal
        sx={{
          width: 548,
          height: 495,
          top: '20%',
          left: '35%',
        }}
        open={showLRModal}
        onClose={() => {
          setLRError(false);
          setShowLRModal(false);
        }}
      >
        {LRDetailsCard()}
      </MuiModal>
    </>
  );
};

export default ReturnDetailsSummary;

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  message: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  messageTitle: {
    fontSize: 22,
    marginBottom: 10,
  },
  messageDesc: {
    fontSize: 15,
  },
  details: {
    marginVertical: '2rem',
    alignItems: 'flex-start',
  },
  detailsRow1: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
    justifyContent: 'space-between',
  },
  detailsRow2: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: 10,
  },
  detailsRow3: {
    flexDirection: 'row',
    width: '100%',
    minHeight: 40,
    marginBottom: 16,
    justifyContent: 'space-between',
  },
  buttonText: {
    fontSize: 16,
  },
});
