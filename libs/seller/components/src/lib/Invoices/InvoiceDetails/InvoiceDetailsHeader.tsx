import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { Button } from 'react-native-paper';
import { SVGS } from '../../Assets';
import { STRINGS } from '../strings';
import { FileDownload } from '../../Icons';
import { ThemeContext } from '@zonofi/shared';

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
          {`Invoice No • ${invoiceNo}`}
        </Text>
      </View>

      <View style={styles.buttonGroup}>
        {!(invoiceStatus === 'PD' || isCancelled) && (
          <LinearGradient
            colors={[theme.button.primary, theme.button.primary]}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 0.0, x: 1.0 }}
            style={{ borderRadius: 6 }}
          >
            <TouchableOpacity
              disabled={invoiceStatus === 'PD' || isCancelled}
              onPress={() => {
                cancelInvoice();
              }}
              style={styles.button}
            >
              <Text
                style={
                  invoiceStatus === 'PD' || isCancelled
                    ? styles.disabledButtonText
                    : [
                        styles.cancelButtonText,
                        {
                          color: theme.text.primary,
                        },
                      ]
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
          style={[
            styles.downloadButtonStyle,
            styles.marginLeftTen,
            {
              backgroundColor: theme.button.primary,
            },
          ]}
        >
          <View
            style={[
              styles.searchIconView,
              {
                backgroundColor: theme.button.primary,
              },
            ]}
          >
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
              <FileDownload />
            )}
          </View>
        </TouchableOpacity>
        {!(invoiceStatus === 'PD' || isCancelled) && (
          <Pressable onPress={() => shareRemindEventHandler(STRINGS.REMINDER)}>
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
                <Text
                  style={[
                    styles.cancelButtonText,
                    {
                      color: 'white',
                    },
                  ]}
                >
                  Send Reminder
                </Text>
              </Button>
            </LinearGradient>
          </Pressable>
        )}
        {!isCancelled && (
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
        )}
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  headerMain: {
    // flex: 1,
    flexDirection: 'row',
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
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default InvoiceDetailsHeader;
