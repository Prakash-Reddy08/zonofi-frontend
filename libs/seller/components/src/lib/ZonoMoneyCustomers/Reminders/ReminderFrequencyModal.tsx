import React, { useEffect, useState } from 'react';
import {
  Text,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { SVGS } from '../../Assets';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import {
  dispatch,
  useAppSelector,
  getCustomerState,
  updateReminderPayload,
} from '@zonofi/seller-store';
import CustomAvatar from '../../CustomAvatar';
import { BlurView } from '../../BlurView';
import { weekDays, monthDays } from './constants';
import { indexOf } from 'lodash';

interface Frequency {
  isDueDate: boolean;
  isEveryDay: boolean;
  isWeekly: boolean;
  isMonthly: boolean;
}

const ReminderFrequencyModal = (props) => {
  const {
    showReminderFrequency,
    setShowReminderFrequency,
    setShowReminderTime,
  } = props;
  const customerState = useAppSelector(getCustomerState);
  const reminderPayload = customerState?.reminderPayload;

  const [frequency, setFrequency] = useState<Frequency>({
    isDueDate: false,
    isEveryDay: false,
    isWeekly: false,
    isMonthly: false,
  });
  const [weekDaysList, setWeekDaysList] = useState([]);
  const [monthDaysList, setMonthDaysList] = useState([]);
  const [enableButton, setEnableButton] = useState(false);

  useEffect(() => {
    if (reminderPayload?.reminderFrequency?.length > 0) {
      const isEveryDay = Object.values(
        reminderPayload?.reminderFrequency[0]
      ).includes('*');
      const isMonthly = Object.keys(
        reminderPayload?.reminderFrequency[0]
      ).includes('monthDay');

      reminderPayload?.reminderFrequency[0]?.scheduleType === 'INVOICE_DATE'
        ? setFrequency({
            ...frequency,
            isDueDate: true,
          })
        : isMonthly
        ? setFrequency({
            ...frequency,
            isMonthly: true,
          })
        : isEveryDay
        ? setFrequency({
            ...frequency,
            isEveryDay: true,
          })
        : setFrequency({
            ...frequency,
            isWeekly: true,
          });
    }
  }, [reminderPayload]);

  useEffect(() => {
    const isWeekly = frequency?.isWeekly
      ? weekDaysList?.filter((x) => x.isSelected === true)?.length > 0
      : false;
    const isMonthly = frequency?.isMonthly
      ? monthDaysList?.filter((x) => x.isSelected === true)?.length > 0
      : false;
    setEnableButton(
      frequency?.isDueDate || frequency?.isEveryDay || isMonthly || isWeekly
    );
  }, [frequency, weekDaysList, monthDaysList]);

  useEffect(() => {
    setWeekDaysList(
      weekDays.map((x) => {
        return { day: x, isSelected: false };
      })
    );
    setMonthDaysList(
      monthDays(1, 31).map((x) => {
        return { day: x, isSelected: false };
      })
    );
  }, []);

  const updateSelectedFrequency = (value) => {
    switch (value.toLowerCase()) {
      case 'on bill due date':
        setFrequency({
          isEveryDay: false,
          isWeekly: false,
          isMonthly: false,
          isDueDate: !frequency.isDueDate,
        });
        break;
      case 'every day':
        setFrequency({
          isDueDate: false,
          isWeekly: false,
          isMonthly: false,
          isEveryDay: !frequency.isEveryDay,
        });
        break;
      case 'weekly':
        setFrequency({
          isEveryDay: false,
          isDueDate: false,
          isMonthly: false,
          isWeekly: !frequency.isWeekly,
        });
        break;
      case 'monthly':
        setFrequency({
          isEveryDay: false,
          isWeekly: false,
          isDueDate: false,
          isMonthly: !frequency.isMonthly,
        });
        break;
      default:
        break;
    }
  };

  const getUpdatedFrequency = () => {
    const key = Object.keys(frequency).filter((x) => frequency[x] === true)[0];
    switch (key) {
      case 'isDueDate':
        return [{ scheduleType: 'INVOICE_DATE' }];
      case 'isEveryDay':
        return [{ weekDay: '*', scheduleType: 'REPEAT' }];
      case 'isWeekly':
        return weekDaysList
          .filter((x) => x.isSelected === true)
          .map((x) => {
            return {
              weekDay: indexOf(weekDays, x.day),
              scheduleType: 'REPEAT',
            };
          });
      case 'isMonthly':
        return monthDaysList
          .filter((x) => x.isSelected === true)
          .map((x) => {
            return { monthDay: x.day, scheduleType: 'REPEAT' };
          });
      default:
        return [];
    }
  };

  const updatePayloadMethod = () => {
    const frequencyPayload = {
      reminderFrequency: getUpdatedFrequency(),
    };
    dispatch(updateReminderPayload(frequencyPayload));
  };

  const handleDaySelection = (day) => {
    frequency.isWeekly
      ? setWeekDaysList(
          weekDaysList?.map((x) => {
            return x.day === day ? { ...x, isSelected: !x.isSelected } : x;
          })
        )
      : setMonthDaysList(
          monthDaysList?.map((x) => {
            return x.day === day ? { ...x, isSelected: !x.isSelected } : x;
          })
        );
  };

  const weekDay = () => {
    return (
      <View style={styles.weekDaysContainer}>
        {weekDaysList?.map((x) => {
          return day(x.day, x.isSelected);
        })}
      </View>
    );
  };

  const day = (name, isSelected) => {
    return (
      <TouchableOpacity
        onPress={() => {
          handleDaySelection(name);
        }}
        style={[
          styles.dayContainer,
          { borderColor: isSelected ? '#87E2BD' : 'none' },
        ]}
      >
        <Text
          style={[
            styles.sectionTitle,
            { fontSize: '14px', lineHeight: '21px' },
          ]}
        >
          {name}
        </Text>
      </TouchableOpacity>
    );
  };

  const monthDay = () => {
    return (
      <View style={styles.monthDaysContainer}>
        <View style={styles.monthDayRowContainer}>
          {monthDaysList.slice(0, 7).map((x) => {
            return day(x.day, x.isSelected);
          })}
        </View>
        <View style={styles.monthDayRowContainer}>
          {monthDaysList.slice(7, 14).map((x) => {
            return day(x.day, x.isSelected);
          })}
        </View>
        <View style={styles.monthDayRowContainer}>
          {monthDaysList.slice(14, 21).map((x) => {
            return day(x.day, x.isSelected);
          })}
        </View>
        <View style={styles.monthDayRowContainer}>
          {monthDaysList.slice(21, 28).map((x) => {
            return day(x.day, x.isSelected);
          })}
        </View>
        <View
          style={[
            styles.monthDayRowContainer,
            { justifyContent: 'flex-start', marginLeft: 3 },
          ]}
        >
          {monthDaysList.slice(28, 31).map((x) => {
            return day(x.day, x.isSelected);
          })}
        </View>
      </View>
    );
  };

  const getFrequencyOption = (value, isSelected) => {
    return (
      <View style={styles.frequencyOption}>
        <TouchableOpacity
          onPress={() => {
            updateSelectedFrequency(value);
          }}
        >
          <img src={isSelected ? SVGS.RadioActive : SVGS.RadioInactive} />
        </TouchableOpacity>
        <Text
          style={[
            styles.sectionTitle,
            { fontSize: '16px', lineHeight: '15px', marginLeft: 10 },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={showReminderFrequency}
      onDismiss={() => {
        setShowReminderFrequency(false);
      }}
    >
      <BlurView />
      <View style={styles.customerModalBackground}>
        <View style={styles.customerModalUploadHistory}>
          <View style={styles.customerModalTitle}>
            <View style={styles.recordPaymentHeader}>
              <Text style={styles.modalTitleText}>Create Reminder</Text>
            </View>
            <View style={styles.closeIconView}>
              <img
                src={SVGS.CloseIconSVG}
                style={{ position: 'absolute', marginRight: '2rem' }}
                onClick={() => {
                  setShowReminderFrequency(false);
                }}
              />
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 10 }}>
            <Text style={styles.subtextStyle}>
              Step 02 : Set Reminder Frequency
            </Text>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <View
              style={{ display: 'flex', flexDirection: 'column', width: '70%' }}
            >
              <Text style={styles.sectionTitle}>1. Set Reminder Frequency</Text>
              <View style={styles.frequencyRow}>
                {getFrequencyOption('On Bill Due Date', frequency?.isDueDate)}
                {getFrequencyOption('Every Day', frequency?.isEveryDay)}
              </View>
              <View style={styles.frequencyRow}>
                {getFrequencyOption('Weekly', frequency?.isWeekly)}
                {getFrequencyOption('Monthly', frequency?.isMonthly)}
              </View>
            </View>
          </View>
          <View style={{ alignItems: 'center', marginTop: 30, width: '100%' }}>
            <View
              style={{ display: 'flex', flexDirection: 'column', width: '70%' }}
            >
              {frequency.isMonthly && monthDay()}
              {frequency.isWeekly && weekDay()}
              {frequency.isWeekly && (
                <View
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    height: 42,
                    backgroundColor: '#21222B',
                    marginTop: 12,
                    borderRadius: 4,
                  }}
                >
                  <Text
                    style={[
                      styles.sectionTitle,
                      {
                        color: '#9295A5',
                        marginLeft: 10,
                        fontSize: '14px',
                        lineHeight: '21px',
                      },
                    ]}
                  >
                    An SMS will be sent every week on selected day
                  </Text>
                </View>
              )}
            </View>
          </View>
          <View style={styles.modalButtonContainer}>
            <LinearGradient
              colors={
                enableButton ? ['#50C9FF', '#007AB2'] : ['#34353E', '#34353E']
              }
              start={{ x: 0, y: 1 }}
              end={{ x: 1, y: 0 }}
              style={styles.buttonContainer}
            >
              <TouchableOpacity
                onPress={() => {
                  updatePayloadMethod();
                  setShowReminderFrequency(false);
                  setShowReminderTime(true);
                }}
                style={styles.modalButton}
                disabled={!enableButton}
              >
                <Text
                  style={[
                    styles.recordPaymentButtonLabel,
                    { color: !enableButton ? '#909195' : '#FFFFFF' },
                  ]}
                >
                  Next
                </Text>
              </TouchableOpacity>
            </LinearGradient>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = EStyleSheet.create({
  customerModalUploadHistory: {
    width: '560rem',
    borderRadius: 22,
    backgroundColor: '#000000',
  },
  customerModalTitle: {
    flexDirection: 'row',
    marginTop: '25rem',
  },
  modalTitleText: {
    fontSize: 26,
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  modalButtonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop: '50rem',
    marginBottom: '40rem',
  },
  buttonContainer: {
    borderRadius: 6,
    width: '66%',
  },
  modalButton: {
    width: '100%',
    borderRadius: 6,
    justifyContent: 'center',
    height: '56rem',
    alignItems: 'center',
  },
  customerModalBackground: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordPaymentHeader: { width: '67%', alignItems: 'flex-end' },
  closeIconView: { width: '33%', alignItems: 'flex-end' },
  recordPaymentButtonLabel: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  subtextStyle: {
    fontSize: '16rem',
    lineHeight: '21rem',
    fontFamily: 'Fira Sans',
    color: '#6ED2FF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  sectionTitle: {
    fontSize: '16rem',
    lineHeight: '21rem',
    fontFamily: 'Fira Sans',
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  weekDaysContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingTop: 5,
    paddingBottom: 5,
    borderColor: '#34353E',
    borderWidth: 1,
    borderRadius: 6,
  },
  dayContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '13%',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 4,
    height: 45,
  },
  monthDaysContainer: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-around',
    paddingBottom: 5,
    borderColor: '#34353E',
    borderWidth: 1,
    borderRadius: 6,
  },
  monthDayRowContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-around',
    paddingTop: 5,
  },
  frequencyRow: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    paddingTop: 19,
  },
  frequencyOption: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    width: '50%',
  },
});

export default ReminderFrequencyModal;
