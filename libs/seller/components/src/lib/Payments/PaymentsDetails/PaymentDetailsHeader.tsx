import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../colors';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import { FileDownload } from '../../Icons';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import { ThemeContext } from '@zonofi/shared';

interface PaymentDetailsHeaderProps {
  paymentId: string;
  id: string;
  downloadPdf: any;
  pdfLoading: boolean;
  inviteId: string;
  isOnlinePayment: boolean;
  isEditable?: boolean;
  setShowCancellationConfrimationModal: (
    value: React.SetStateAction<boolean>
  ) => void;
}

const PaymentDetailsHeader: React.FC<PaymentDetailsHeaderProps> = ({
  id,
  downloadPdf,
  pdfLoading,
  isOnlinePayment,
  inviteId,
  isEditable,
  setShowCancellationConfrimationModal,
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
    navigation.goBack();
  };

  const edit = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', {
      screen: 'records',
      params: {
        id: id,
        inviteId: inviteId,
      },
    });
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
          onPress={goBack}
          style={{
            width: '11%',
            alignItems: 'center',
            borderRadius: 47,
            paddingTop: 10,
            paddingBottom: 10,
            paddingRight: 1,
            backgroundColor: hovered && theme.button.primary,
          }}
        >
          <Pressable
            onPress={goBack}
            style={{
              width: 10,
            }}
          >
            <img
              src={theme.enableEdit ? SVGS.BackArrowDT : SVGS.BackArrowLT}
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
          Payment
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
        }}
      >
        {!isOnlinePayment && isEditable && (
          <>
            <Pressable
              onPress={() => {
                if (id) {
                  setShowCancellationConfrimationModal(true);
                } else {
                  goBack();
                }
              }}
              disabled={isOnlinePayment}
            >
              <LinearGradient
                colors={['#49CCA0', '#00AA70']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Button
                  onPress={() => {
                    if (id) {
                      setShowCancellationConfrimationModal(true);
                    } else {
                      goBack();
                    }
                  }}
                  style={[styles.buttonStyle]}
                  disabled={isOnlinePayment}
                >
                  <Text style={styles.cancelButtonText}>CANCEL</Text>
                </Button>
              </LinearGradient>
            </Pressable>
            <TouchableOpacity
              onPress={edit}
              disabled={false}
              style={[
                styles.downloadButtonStyle,
                {
                  backgroundColor: theme.button.primary,
                },
              ]}
            >
              <Text style={styles.cancelButtonText}>Edit</Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity
          onPress={() => downloadPdf(id)}
          disabled={false}
          style={[
            styles.downloadButtonStyle,
            {
              backgroundColor: theme.button.primary,
            },
          ]}
        >
          {pdfLoading ? (
            <ActivityIndicator
              color={Colors.zonoDarkGrey}
              size={'small'}
              style={{
                flex: 1,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            />
          ) : (
            <FileDownload />
          )}
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => console.log(id)}
          disabled={false}
          style={[styles.shareButtonStyl]}>
          <Share color={'#FFFFFF'} />
          <Text style={styles.downloadText}>Share</Text>
        </TouchableOpacity> */}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerMain: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '8.75%',
  },
  arrowView: {
    flexDirection: 'row',
    padding: 12,
    alignItems: 'center',
    width: '30%',
  },
  headerText: {
    fontFamily: 'Fira Sans',
    fontSize: 20,
    color: Colors.zonoWhite,
    marginLeft: 6,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  button: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(1.1),
    fontWeight: 600,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: '18rem',
  },
  downloadButtonStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#34353E',
    marginRight: '18rem',
  },
  shareButtonStyl: {
    width: '135rem',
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

export default PaymentDetailsHeader;
