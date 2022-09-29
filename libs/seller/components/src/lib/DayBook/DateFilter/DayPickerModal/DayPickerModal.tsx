import moment from 'moment-timezone';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../../colors';
import { Calendar } from 'react-date-range';
// import { BlurView } from 'expo-blur';
import { SVGS } from '../../../Assets';
import { RFPercentage } from 'react-native-responsive-fontsize';

interface DayPickerModalProps {
  getDate: (selectedDate: string) => void;
  openDialog: boolean;
  closeDialog: () => void;
}

const DayPickerModal: React.FC<DayPickerModalProps> = ({
  getDate,
  openDialog,
  closeDialog,
}) => {
  const [selectedDate, setSelectedDate] = useState(
    new Date(moment().format('YYYY-MM-DD'))
  );

  const convertToDDMMYYYFormat = (date: Date | string) => {
    return moment(date).format('DD/MM/YYYY');
  };
  return (
    <Modal transparent visible={openDialog}>
      {/* <BlurView
        intensity={60}
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#24252ee3',
          justifyContent: 'center',
          alignItems: 'center',
        }}> */}
      <View
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#24252ee3',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <View
          style={{
            backgroundColor: Colors.zonoPrimaryDark,
            width: '32%',
            height: 515,
            alignItems: 'center',
            borderRadius: 22,
          }}
        >
          <View
            style={{
              flexDirection: 'column',
              alignItems: 'center',
              width: '100%',
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                width: '100%',
                paddingTop: 15,
              }}
            >
              <Text
                style={{
                  color: Colors.zonoWhite,
                  fontFamily: 'Fira Sans',
                  fontSize: RFPercentage(1.8),
                  flex: 1,
                  paddingLeft: '35%',
                }}
              >
                Select Date
              </Text>
              <TouchableOpacity
                style={{
                  paddingRight: '2%',
                }}
                onPress={closeDialog}
              >
                <img src={SVGS.CloseIconSVG} alt="close-icon" />
              </TouchableOpacity>
            </View>
            <Text
              style={{
                alignSelf: 'center',
                color: Colors.zonoWhite,
                fontFamily: 'Fira Sans',
                fontSize: RFPercentage(0.9),
                paddingBottom: 10,
              }}
            >
              {convertToDDMMYYYFormat(selectedDate)}
            </Text>

            <View>
              <Calendar
                onChange={(date) => {
                  setSelectedDate(date);
                }}
                color="#e85b49"
                date={selectedDate}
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
                getDate(convertToDDMMYYYFormat(selectedDate));
                closeDialog();
              }}
            >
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
                }}
              >
                <TouchableOpacity
                  style={{
                    alignSelf: 'center',
                    width: '100%',
                    height: '100%',
                    borderRadius: 6,
                    justifyContent: 'center',
                  }}
                  onPress={() => {
                    getDate(convertToDDMMYYYFormat(selectedDate));
                    closeDialog();
                  }}
                >
                  <Text
                    style={{
                      color: Colors.zonoWhite,
                      fontFamily: 'Fira Sans',
                      fontSize: 17,
                      textAlign: 'center',
                    }}
                  >
                    Apply
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </View>
      {/* </BlurView> */}
    </Modal>
  );
};

export default DayPickerModal;
