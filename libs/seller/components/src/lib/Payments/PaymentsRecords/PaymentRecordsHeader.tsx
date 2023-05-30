import React, { useContext, useState } from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

interface PaymentRecordsHeaderProps {
  customerName: string;
  paymentId: string;
  id: string;
  inviteId: string;
  onSubmit: () => void;
  canSubmit: boolean;
  downloadPdf: any;
  isSelectedIds: boolean;
  setShowRecordConfrimationModal: (
    value: React.SetStateAction<boolean>
  ) => void;
}

const PaymentRecordsHeader: React.FC<PaymentRecordsHeaderProps> = ({
  customerName,
  paymentId,
  id,
  inviteId,
  onSubmit,
  canSubmit,
  downloadPdf,
  isSelectedIds,
  setShowRecordConfrimationModal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const [hovered, setHovered] = useState(false);

  const goBack = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    if (id) {
      //@ts-ignore
      navigation.navigate('payments', {
        screen: 'details',
        params: {
          id: id,
          inviteId: inviteId,
        },
      });
    } else {
      //@ts-ignore
      navigation.navigate('payments', { screen: 'transactions' });
    }
  };
  return (
    <View
      style={[
        styles.headerMain,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <View style={styles.arrowView}>
        <TouchableOpacity
          style={{
            alignItems: 'center',
            borderRadius: 47,
            padding: 10,
            backgroundColor: hovered && theme.button.primary,
          }}
        >
          <Pressable onPress={goBack}>
            <img
              src={theme.enableEdit ? SVGS.BackArrowDT : SVGS.BackArrowLT}
              style={{
                width: 10,
              }}
              onMouseEnter={() => {
                setHovered(true);
              }}
              onMouseLeave={() => {
                setHovered(false);
              }}
            />
          </Pressable>
        </TouchableOpacity>
        <Text
          style={[
            styles.headerText,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {id ? 'Edit Payment' : `Record Payment - ${customerName}`}
        </Text>
      </View>
      {/* {!id ? ( */}
      <View style={styles.buttonGroup}>
        <Pressable onPress={goBack}>
          <LinearGradient
            colors={['#49CCA0', '#00AA70']}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={styles.button}
          >
            <Button onPress={goBack} style={[styles.buttonStyle]}>
              <Text style={styles.cancelButtonText}>CANCEL</Text>
            </Button>
          </LinearGradient>
        </Pressable>
        <Pressable onPress={onSubmit} disabled={!canSubmit}>
          <LinearGradient
            colors={['#50C9FF', '#007AB2']}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 0 }}
            style={[styles.button, styles.marginLeftTen]}
          >
            <Button
              onPress={onSubmit}
              disabled={!canSubmit}
              style={[styles.buttonStyle]}
            >
              <Text style={canSubmit ? styles.whiteText : styles.fadeText}>
                SAVE
              </Text>
            </Button>
          </LinearGradient>
        </Pressable>
      </View>
      {/* ) : (
        <TouchableOpacity
          onPress={() => downloadPdf(id)}
          disabled={false}
          style={styles.downloadButtonStyle}>
          <FileDownload color={'#FFFFFF'} />
        </TouchableOpacity>
      )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  headerMain: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  arrowView: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
  },
  headerText: {
    fontFamily: 'Fira Sans',
    fontSize: 20,
    marginLeft: 6,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  button: {
    width: '190rem',
    height: '42rem',
    borderRadius: '6px',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.1),
    fontWeight: 600,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadButtonStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#34353E',
    marginRight: '10rem',
  },
  downloadText: {
    fontFamily: 'Fira Sans',
    fontSize: '16rem',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
    marginLeft: '5rem',
  },
  whiteText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  fadeText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: 'rgba(0, 0, 0, 0.26)',
    textTransform: 'capitalize',
    opacity: 1,
  },
  cancelButtonText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  marginLeftTen: {
    marginLeft: 10,
  },
});

export default PaymentRecordsHeader;
