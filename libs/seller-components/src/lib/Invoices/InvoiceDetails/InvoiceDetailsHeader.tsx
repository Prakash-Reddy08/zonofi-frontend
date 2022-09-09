import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import backArrow from '../../../Assets/backArrow.svg';
import { STRINGS } from '../strings';
import { FileDownload } from '../../Icons';

interface InvoiceDetailsHeaderProps {
  invoiceNo: string;
  shareRemindEventHandler: (value: string) => void;
  downloadPdf: any;
  id: string;
  loaders: boolean;
  invoiceStatus: string;
  cancelInvoice: () => void;
  isCancelled: boolean;
}

const InvoiceDetailsHeader: React.FC<InvoiceDetailsHeaderProps> = ({
  invoiceNo,
  shareRemindEventHandler,
  downloadPdf,
  id,
  loaders,
  invoiceStatus,
  cancelInvoice,
  isCancelled,
}) => {
  const navigation = useNavigation();
  const [hovered, setHovered] = useState(false);
  const isUnpaid = invoiceStatus === 'P';

  const goBack = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    navigation.goBack();
  };
  return (
    <View style={styles.headerMain}>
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
            backgroundColor: hovered && '#2D2F39',
          }}
        >
          <Pressable
            onPress={goBack}
            style={{
              width: 10,
            }}
          >
            <img
              src={backArrow}
              onMouseEnter={() => {
                setHovered(true);
              }}
              onMouseLeave={() => {
                setHovered(false);
              }}
            />
          </Pressable>
        </TouchableOpacity>

        <Text style={styles.headerText}>{`Invoice No • ${invoiceNo}`}</Text>
      </View>

      <View style={styles.buttonGroup}>
        {!(!isUnpaid || isCancelled) && (
          <LinearGradient
            colors={['#34353E', '#34353E']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={{ borderRadius: 6 }}
          >
            <TouchableOpacity
              disabled={!isUnpaid || isCancelled}
              onPress={() => {
                cancelInvoice();
              }}
              style={styles.button}
            >
              <Text
                style={
                  !isUnpaid || isCancelled
                    ? styles.disabledButtonText
                    : styles.cancelButtonText
                }
              >
                Cancel
              </Text>
            </TouchableOpacity>
          </LinearGradient>
        )}

        <TouchableOpacity
          onPress={() => downloadPdf(id)}
          disabled={false}
          style={[styles.downloadButtonStyle, styles.marginLeftTen]}
        >
          <View style={styles.searchIconView}>
            {loaders ? (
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
              <FileDownload color={'#9295A5'} height="23" width="23" />
            )}
          </View>
        </TouchableOpacity>
        {!isCancelled && (
          <>
            <Pressable
              onPress={() => shareRemindEventHandler(STRINGS.REMINDER)}
            >
              <LinearGradient
                colors={['#49CCA0', '#00AA70']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={styles.button}
              >
                <Button
                  onPress={() => shareRemindEventHandler(STRINGS.REMINDER)}
                  style={[styles.buttonStyle]}
                >
                  <Text style={styles.cancelButtonText}>Send Reminder</Text>
                </Button>
              </LinearGradient>
            </Pressable>
            <Pressable onPress={() => shareRemindEventHandler(STRINGS.SHARE)}>
              <LinearGradient
                colors={['#50C9FF', '#007AB2']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 0 }}
                style={[styles.button, styles.marginLeftTen]}
              >
                <Button
                  onPress={() => shareRemindEventHandler(STRINGS.SHARE)}
                  style={[styles.buttonStyle]}
                >
                  <Text style={styles.whiteText}>Share</Text>
                </Button>
              </LinearGradient>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerMain: {
    // flex: 1,
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '8.75%',
  },
  arrowView: {
    flexDirection: 'row',
    padding: 15,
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
    marginRight: '1.6%',
  },
  button: {
    width: '148rem',
    height: '34rem',
    borderRadius: '6px',
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(0.7),
    fontWeight: 600,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  downloadButtonStyle: {
    width: '18%',
    height: '34rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#34353E',
    marginRight: '10rem',
  },
  downloadText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(0.9),
    fontWeight: '600',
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
  disabledButtonText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#a1a3b3',
    textTransform: 'capitalize',
    opacity: 1,
  },
  marginLeftTen: {
    marginLeft: 10,
  },
  searchIconView: {
    width: '80%',
    height: '56%',
    borderRadius: 4,
    backgroundColor: '#34353e',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InvoiceDetailsHeader;
