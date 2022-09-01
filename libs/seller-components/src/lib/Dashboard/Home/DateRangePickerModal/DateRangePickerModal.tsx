import moment from 'moment-timezone';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../colors';
import { DateRangePicker } from 'react-date-range';
import { BlurView } from 'expo-blur';
import closeIcon from '../../../../Assets/closeIcon.svg';
import { RFPercentage } from 'react-native-responsive-fontsize';

interface DateRangePickerModalProps {
  getRangeDates: (fromDate: string, toDate: string) => void;
  openDialog: boolean;
  closeDialog: () => void;
  isCurrentFY: boolean;
  date: any;
}

const DateRangePickerModal: React.FC<DateRangePickerModalProps> = ({
  getRangeDates,
  openDialog,
  closeDialog,
  isCurrentFY,
  date,
}) => {
  const [selectionRange, setSelectionRange] = useState({
    startDate: isCurrentFY
      ? new Date(moment().startOf('month').format('YYYY-MM-DD'))
      : new Date(
          moment()
            .set({
              year: parseInt(moment(date.startDate).format('YYYYY')),
              month: 3,
            })
            .startOf('month')
            .format('YYYY-MM-DD'),
        ),
    endDate: isCurrentFY
      ? new Date(moment().endOf('month').format('YYYY-MM-DD'))
      : new Date(
          moment()
            .set({
              year: parseInt(moment(date.endDate).format('YYYYY')),
              month: 2,
            })
            .endOf('month')
            .format('YYYY-MM-DD'),
        ),
    key: 'selection',
  });

  const convertToDDMMYYYFormat = (date: Date | string) => {
    return moment(date).format('DD/MM/YYYY');
  };
  return (
    <Modal transparent visible={openDialog}>
      <BlurView
        intensity={60}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#24252ee3',
          justifyContent: 'center',
          alignItems: 'center',
        }}>
        <View
          style={{
            backgroundColor: Colors.zonoPrimaryDark,
            width: '32%',
            height: 515,
            alignItems: 'center',
            borderRadius: 22,
          }}>
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
            }}>
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                paddingTop: 15,
              }}>
              <Text
                style={{
                  color: Colors.zonoWhite,
                  fontFamily: 'Fira Sans',
                  fontSize: RFPercentage(1.95),
                  flex: 1,
                  paddingLeft: '26%',
                }}>
                Select Date Range
              </Text>
              <TouchableOpacity
                style={{
                  paddingRight: '2%',
                }}
                onPress={closeDialog}>
                <img src={closeIcon} alt="close-icon" />
              </TouchableOpacity>
            </View>
            <Text
              style={{
                alignSelf: 'center',
                color: Colors.zonoWhite,
                fontFamily: 'Fira Sans',
                fontSize: RFPercentage(0.9),
                paddingBottom: 10,
              }}>
              {`${convertToDDMMYYYFormat(
                selectionRange.startDate,
              )} to ${convertToDDMMYYYFormat(selectionRange.endDate)}`}
            </Text>

            <View>
              <DateRangePicker
                ranges={[selectionRange]}
                onChange={(date) => {
                  setSelectionRange({
                    startDate: date.selection.startDate,
                    endDate: date.selection.endDate,
                    key: 'selection',
                  });
                }}
                showMonthAndYearPickers={false}
                rangeColors={['#e85b49']}
              />
            </View>
            <Pressable
              style={{
                width: '80%',
                height: 40,
                justifyContent: 'center',
                alignSelf: 'center',
                borderRadius: 6,
              }}
              onPress={() => {
                getRangeDates(
                  convertToDDMMYYYFormat(selectionRange.startDate),
                  convertToDDMMYYYFormat(selectionRange.endDate),
                );
                closeDialog();
              }}>
              <LinearGradient
                colors={['#50c9ff', '#007ab2']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={{
                  width: 330,
                  height: 40,
                  justifyContent: 'center',
                  alignSelf: 'center',
                  borderRadius: 6,
                }}>
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    width: '100%',
                    height: '100%',
                    borderRadius: 6,
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    getRangeDates(
                      convertToDDMMYYYFormat(selectionRange.startDate),
                      convertToDDMMYYYFormat(selectionRange.endDate),
                    );
                    closeDialog();
                  }}>
                  <Text
                    style={{
                      color: Colors.zonoWhite,
                      fontFamily: 'Fira Sans',
                      fontSize: 17,
                      textAlign: 'center',
                    }}>
                    Apply
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </BlurView>
    </Modal>
  );
};

export default DateRangePickerModal;
