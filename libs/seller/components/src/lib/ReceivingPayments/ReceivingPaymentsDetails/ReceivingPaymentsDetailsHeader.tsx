import React, { useContext, useState } from 'react';
import { View, Text, Pressable, TouchableOpacity } from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

interface ReceivingPaymentsDetailsHEaderProps {
  title: string;
  onEdit: () => void;
}

const ReceivingPaymentsDetailsHEader: React.FC<
  ReceivingPaymentsDetailsHEaderProps
> = ({ title, onEdit }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const navigation = useNavigation();
  const [hovered, setHovered] = useState(false);

  const goBack = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    //@ts-ignore
    navigation.navigate('payments', { screen: 'receivingPayments' });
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
        <Text style={[styles.headerText, { color: theme.text.primary }]}>
          Received Payment {title?.length > 0 && `From ${title}`}
        </Text>
      </View>
      <View
        style={{
          flexDirection: 'row',
        }}
      >
        <TouchableOpacity
          onPress={onEdit}
          disabled={false}
          style={[
            styles.downloadButtonStyle,
            { backgroundColor: theme.button.primary },
          ]}
        >
          <Text
            style={[styles.cancelButtonText, { color: theme.text.primary }]}
          >
            Edit
          </Text>
        </TouchableOpacity>
        {/* <TouchableOpacity
          onPress={() => {}}
          disabled={false}
          style={styles.downloadButtonStyle}
        >
          {false ? (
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
            <FileDownload color={'#FFFFFF'} height="23" width="23" />
          )}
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
  },
  arrowView: {
    flexDirection: 'row',
    padding: 15,
    alignItems: 'center',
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

export default ReceivingPaymentsDetailsHEader;
