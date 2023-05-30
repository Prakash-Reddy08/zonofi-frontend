import React, { useContext, useState } from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { FloatingTextInput } from '../../FloatingTextInput';
import { isWeb } from '@zonofi/seller-helpers';
import { getMapOfPaymentsMode, getMapOfPaymentsModeCode } from '../helpers';
import { PaymentMode, PaymentModeCode } from '../types/enums';
import moment from 'moment-timezone';
import { Strings } from '../constants';
import 'rc-datepicker/lib/style.css';
import './style.css';
import SelectDropDown from './selectDropDown';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { RecordDetails } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface PaymentRecordsDetailsProps {
  recordDetails: RecordDetails;
  setRecordDetails: (value: React.SetStateAction<RecordDetails>) => void;
  teamMembers: any;
  teamInvitesList: any;
  getTeamMemberName: any;
}
const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 16;
const PaymentRecordsDetails: React.FC<PaymentRecordsDetailsProps> = ({
  recordDetails,
  setRecordDetails,
  teamMembers,
  teamInvitesList,
  getTeamMemberName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const themeDefault = useTheme() as any;
  const modeOfPayments = [
    PaymentMode.OfflineCash,
    PaymentMode.OfflineCheque,
    PaymentMode.Online,
    PaymentMode.CreditNote,
  ];
  const [showDropdown, setShowDropdown] = useState(false);
  const [showTeamDropdown, setShowTeamDropdown] = useState(false);

  const getTeamMemberIdByName = (name: any) => {
    const members = teamInvitesList.filter((member) => {
      if (member.name === name) {
        return member;
      }
    });
    return members[0]?.id;
  };

  const fieldTitle = (title) => {
    return <Text style={styles.inputContainerTitle}>{title}</Text>;
  };

  return (
    <View
      style={[
        styles.details,
        {
          backgroundColor: theme.primary,
        },
      ]}
    >
      <View
        style={[
          styles.detailFieldGroup,
          { zIndex: 9999, backgroundColor: theme.primary },
        ]}
      >
        {/* <View style={styles.inputContainer}>
            {fieldTitle(Strings.DATE_TEXT)}
            <FloatingTextInput
              containerStyle={[inputContainerStyle, theme.fonts.regular]}
              placeholderTextstyle={[
                theme.fonts.regular,
                styles.placeholderTextstyle,
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                theme.fonts.regular,
                { color: theme.colors.white },
              ]}
              title={Strings.DATE_TEXT}
              value={
                recordDetails.id
                  ? recordDetails.date
                  : moment(recordDetails.date, 'YYYY-MM-DD HH:mm:ss').format(
                      'DD/MM/YYYY',
                    )
              }
              onChangeText={() => setOpenDayPicker(true)}
              disabled={recordDetails.id}
              isLableShow={false}
            />
          </View> */}
        <View style={styles.inputContainer}>
          {fieldTitle(Strings.DATE_TEXT)}
          <View style={styles.viewChequeDate}>
            {/* <DatePickerInput
              style={(styles.inputContainerStyleDate, theme.fonts.regular)}
              displayFormat="DD/MM/YYYY"
              onChange={(date) => {
                setRecordDetails({
                  ...recordDetails,
                  paymentDate: moment(date).format('YYYY-MM-DD'),
                });
              }}
              showOnInputClick
              defaultValue={moment(
                recordDetails.paymentDate,
                'YYYY-MM-DD',
              ).toDate()}
              placeholder=""
            /> */}

            <DatePicker
              className={
                theme.enableEdit
                  ? 'date-picker-input-dark'
                  : 'date-picker-input-light'
              }
              selected={moment(
                recordDetails.paymentDate,
                'YYYY-MM-DD HH:mm:ss'
              ).toDate()}
              onChange={(date) => {
                setRecordDetails({
                  ...recordDetails,
                  paymentDate: moment(date).format('YYYY-MM-DD HH:mm:ss'),
                });
              }}
              showTimeSelect
              dateFormat="MMMM d, yyyy h:mm aa"
            />
          </View>
        </View>
        <View style={styles.inputContainer}>
          {fieldTitle(Strings.MODE_OF_PAYMENTS_TEXT)}
          <SelectDropDown
            data={modeOfPayments}
            showDropdown={showDropdown}
            setShowDropdown={setShowDropdown}
            selectedValue={getMapOfPaymentsModeCode(recordDetails.paymentMode)}
            changeSelected={(text) => {
              setRecordDetails({
                ...recordDetails,
                paymentMode: getMapOfPaymentsMode(text),
                instrumentNumber: '',
                bankName: '',
                bankAccountNumber: '',
                instrumentDate:
                  text === PaymentMode.OfflineCheque
                    ? recordDetails.instrumentDate ??
                      moment().format('YYYY-MM-DD HH:mm:ss')
                    : '',
              });
              setShowDropdown(false);
            }}
            onOpen={() => {
              setShowTeamDropdown(false);
            }}
            disabled={recordDetails.paymentType === 'ONLN'}
          />
        </View>
        <View style={styles.inputContainer}>
          {fieldTitle(Strings.AMOUNT_TEXT)}
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyle,
              themeDefault.fonts.regular,
            ]}
            placeholderTextstyle={[
              themeDefault.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              themeDefault.fonts.regular,
              { color: theme.text.primary },
            ]}
            title={Strings.AMOUNT_TEXT}
            value={`₹ ${recordDetails.amountPaid}`}
            onChangeText={(text) =>
              setRecordDetails({
                ...recordDetails,
                amountPaid: +text.replace(/[^0-9]/g, ''),
              })
            }
            isLableShow={false}
            disabled={recordDetails.paymentType === 'ONLN'}
          />
        </View>
      </View>
      {recordDetails.paymentMode === PaymentModeCode.OfflineCheque && (
        <View
          style={[
            styles.detailFieldGroup,
            {
              backgroundColor: theme.primary,
            },
          ]}
        >
          <View style={styles.inputContainer}>
            {fieldTitle(Strings.CHEQUE_NUMBER_TEXT)}
            <FloatingTextInput
              //@ts-ignore
              containerStyle={[
                styles.inputContainerStyle,
                themeDefault.fonts.regular,
              ]}
              placeholderTextstyle={[
                themeDefault.fonts.regular,
                styles.placeholderTextstyle,
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                themeDefault.fonts.regular,
                { color: theme.text.primary },
              ]}
              title={Strings.CHEQUE_NUMBER_TEXT}
              value={recordDetails.instrumentNumber}
              onChangeText={(text) =>
                setRecordDetails({
                  ...recordDetails,
                  instrumentNumber: text,
                })
              }
              isLableShow={false}
            />
          </View>
          <View style={styles.inputContainer}>
            {fieldTitle(Strings.CHEQUE_DATE_TEXT)}
            <View style={styles.viewChequeDate}>
              <DatePicker
                className="date-picker-input"
                selected={moment(
                  recordDetails.instrumentDate,
                  'YYYY-MM-DD'
                ).toDate()}
                onChange={(date) =>
                  setRecordDetails({
                    ...recordDetails,
                    instrumentDate: moment(date).format('YYYY-MM-DD'),
                  })
                }
                dateFormat="MMMM d, yyyy"
              />

              {/* <DatePickerInput
                style={(styles.inputContainerStyleDate, theme.fonts.regular)}
                displayFormat="DD/MM/YYYY"
                onChange={(date) =>
                  setRecordDetails({
                    ...recordDetails,
                    instrumentDate: moment(date).format('YYYY-MM-DD'),
                  })
                }
                showOnInputClick
                defaultValue={moment(
                  recordDetails.instrumentDate,
                  'YYYY-MM-DD',
                ).toDate()}
                placeholder=""
              /> */}
            </View>
          </View>
          <View style={styles.inputContainer}>
            {fieldTitle(Strings.BANK_NAME)}
            <FloatingTextInput
              //@ts-ignore
              containerStyle={[
                styles.inputContainerStyle,
                themeDefault.fonts.regular,
              ]}
              placeholderTextstyle={[
                themeDefault.fonts.regular,
                styles.placeholderTextstyle,
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                themeDefault.fonts.regular,
                { color: theme.text.primary },
              ]}
              title={Strings.BANK_NAME}
              value={recordDetails.bankName}
              onChangeText={(text) =>
                setRecordDetails({
                  ...recordDetails,
                  bankName: text,
                })
              }
              isLableShow={false}
            />
          </View>
        </View>
      )}
      <View
        style={[
          styles.detailFieldGroupLeft,
          {
            backgroundColor: theme.primary,
          },
        ]}
      >
        {recordDetails.paymentMode === PaymentModeCode.Online && (
          <View style={styles.inputContainer}>
            {fieldTitle(Strings.TRANSACTION_ID_TEXT)}
            <FloatingTextInput
              //@ts-ignore
              containerStyle={[
                styles.inputContainerStyle,
                themeDefault.fonts.regular,
              ]}
              placeholderTextstyle={[
                themeDefault.fonts.regular,
                styles.placeholderTextstyle,
              ]}
              titleActiveColor="#9295a5"
              titleInactiveColor="#9295a5"
              textInputStyles={[
                styles.textInputStyle,
                themeDefault.fonts.regular,
                { color: theme.text.primary },
              ]}
              title={Strings.TRANSACTION_ID_TEXT}
              value={
                recordDetails.bankReference
                  ? recordDetails.bankReference + ''
                  : ''
              }
              onChangeText={(text) =>
                setRecordDetails({
                  ...recordDetails,
                  bankReference: text,
                })
              }
              isLableShow={false}
            />
          </View>
        )}
        <View style={styles.inputContainer}>
          {fieldTitle(Strings.TEAM_MEMBER_TEXT)}
          <SelectDropDown
            data={teamMembers}
            showDropdown={showTeamDropdown}
            setShowDropdown={setShowTeamDropdown}
            selectedValue={getTeamMemberName(recordDetails.teamMemberId)}
            changeSelected={(text) => {
              setRecordDetails({
                ...recordDetails,
                teamMemberId: getTeamMemberIdByName(text),
              });
              setShowTeamDropdown(false);
            }}
            onOpen={() => {
              setShowDropdown(false);
            }}
          />
        </View>
        <View style={styles.inputContainerNotes}>
          {fieldTitle(Strings.NOTES_TEXT)}
          <FloatingTextInput
            //@ts-ignore
            containerStyle={[
              styles.inputContainerStyleNotes,
              themeDefault.fonts.regular,
            ]}
            placeholderTextstyle={[
              themeDefault.fonts.regular,
              styles.placeholderTextstyle,
            ]}
            titleActiveColor="#9295a5"
            titleInactiveColor="#9295a5"
            textInputStyles={[
              styles.textInputStyle,
              themeDefault.fonts.regular,
              { color: theme.text.primary },
            ]}
            title={Strings.NOTES_TEXT}
            value={recordDetails.narration ? recordDetails.narration + '' : ''}
            onChangeText={(text) => {
              setRecordDetails({
                ...recordDetails,
                narration: text,
              });
            }}
            isLableShow={false}
          />
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  details: {
    flex: 1,
    justifyContent: 'space-evenly',
    alignItems: 'center',
    borderRadius: 6,
    marginLeft: '-6%',
    marginBottom: '0.5%',
  },
  detailFieldGroup: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    borderRadius: 6,
    width: '85%',
    marginTop: '0.5%',
    zIndex: 1000,
  },
  detailFieldGroupLeft: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flext-start',
    alignItems: 'center',
    borderRadius: 6,
    width: '85%',
    marginTop: '0.5%',
  },
  input: {
    padding: '0 0',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    width: '100%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleDate: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    marginRight: 49,
    width: '100%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleWithoutBorder: {
    height: 45,
    borderWidth: 0,
    borderRadius: '6rem',
    width: '100%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainerStyleNotes: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 45,
    borderRadius: '6rem',
    width: '100%',
    zIndex: isWebPlatform ? -1 : 0,
  },
  inputContainer: {
    width: '32%',
    marginRight: '2%',
  },
  inputContainerNotes: {
    width: '32%',
    marginRight: '2%',
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? -9 : -4,
  },
  inputContainerTitle: {
    color: '#9295a5',
    marginLeft: 5,
  },
  placeHolderChequeDate: {
    position: 'absolute',
    fontFamily: '"Fira Sans", sans-serif',
    left: 3,
    paddingLeft: 15,
    color: 'rgb(146, 149, 165)',
  },
  viewChequeDate: {
    width: '100%',
    marginRight: 49,
    height: 45,
    marginVertical: 4,
  },
});

export default PaymentRecordsDetails;
