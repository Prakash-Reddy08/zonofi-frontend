import moment from 'moment-timezone';
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Colors } from '../colors';
import { STRINGS } from '../strings';
import { Calendar } from 'react-date-range';
import { Constants } from '../constants';
import { SVGS } from '../../Assets';
import { BlurView } from '../../BlurView';

interface InvoiceDateCalendarModalProps {
  getSelectedDate: (date: string) => void;
  setOpenCalendarSearch: any;
}

const InvoiceDateCalendarModal: React.FC<InvoiceDateCalendarModalProps> = ({
  getSelectedDate,
  setOpenCalendarSearch,
}) => {
  const [openDialog, setOpenDialog] = useState(true);
  const [date, setDate] = useState(moment().startOf('month').toDate());

  const convertToYYYYMMDDFormat = (date: Date | string) => {
    return moment(date).format(Constants.DATE_FORMAT_API);
  };

  return (
    <Modal transparent visible={openDialog}>
      <BlurView />
      <View
        style={{
          flex: 1,
          backgroundColor: Colors.zonoPrimaryDark,
          width: '40%',
          height: '80%',
          justifyContent: 'center',
          alignItems: 'center',
          borderRadius: 22,
        }}
      >
        <View style={{ flexDirection: 'column', alignItems: 'center' }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ marginLeft: '8%' }}>
              <Text
                style={{
                  alignSelf: 'center',
                  color: Colors.zonoWhite,
                  fontFamily: 'Fira Sans',
                  fontSize: 26,
                  paddingBottom: 10,
                  paddingTop: 21,
                }}
              >
                {STRINGS.SEL_DATE}
              </Text>
            </View>
            <View style={{ marginLeft: '93%', marginTop: '-15%' }}>
              <TouchableOpacity
                style={{
                  paddingRight: '2%',
                }}
                onPress={() => {
                  setOpenDialog(false);
                  setOpenCalendarSearch(false);
                }}
              >
                <img src={SVGS.CloseIconSVG} alt="close-icon" />
              </TouchableOpacity>
            </View>
          </View>
          <Text
            style={{
              alignSelf: 'center',
              color: Colors.zonoWhite,
              fontFamily: 'Fira Sans',
              fontSize: 12,
              paddingBottom: 25,
            }}
          >
            {`${convertToYYYYMMDDFormat(date)}`}
          </Text>
          <View>
            <Calendar
              date={date}
              onChange={(date) => setDate(date)}
              color="#e85b49"
            />
          </View>
          <LinearGradient
            colors={['#50c9ff', '#007ab2']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={{
              width: '360px',
              height: '56px',
              justifyContent: 'center',
              alignSelf: 'center',
              borderRadius: 6,
              marginVertical: 25,
            }}
          >
            <TouchableOpacity
              style={{
                alignSelf: 'center',
                paddingHorizontal: 160,
                paddingVertical: 20,
                borderRadius: 6,
              }}
              onPress={() => {
                getSelectedDate(convertToYYYYMMDDFormat(date));
                setOpenDialog(false);
                setOpenCalendarSearch(false);
              }}
            >
              <Text
                style={{
                  color: Colors.zonoWhite,
                  fontFamily: 'Fira Sans',
                  fontSize: 17,
                }}
              >
                {STRINGS.APPLY}
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

export default InvoiceDateCalendarModal;
