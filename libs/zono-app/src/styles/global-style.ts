import { StyleSheet } from 'react-native';
import { fonts } from './fonts';

export const globalStyles = StyleSheet.create({
  /*  ---  Flex --- */
  flex1: {
    flex: 1,
  },
  flexRow: {
    flexDirection: 'row',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  flexRowAlCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexRowJcCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
  },
  flexRowAlCenterJcCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexColAlCenterJcCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRowAlCenterJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRowAlCenterJcSpaceEve: {
    alignItems: 'center',
    justifyContent: 'space-evenly',
    flexDirection: 'row',
  },
  flexRowAlCenterJcSpaceAr: {
    justifyContent: 'space-around',
    alignItems: 'center',
    flexDirection: 'row',
  },
  /*  ---  Margins --- */
  mB18: {
    marginBottom: 18,
  },
  mB3: {
    marginBottom: 3,
  },
  m8: {
    margin: 8,
  },
  mL4: {
    marginLeft: 4,
  },
  mR8: {
    marginRight: 8,
  },
  mR12: {
    marginRight: 12,
  },
  m4: { margin: 4 },
  mV12: {
    marginVertical: 12,
  },
  mV5: {
    marginVertical: 5,
  },
  mT12: { marginTop: 12 },
  mT2: { marginTop: 2 },
  mL12: { marginLeft: 12 },
  mT10: { marginTop: 10 },
  mH4: { marginHorizontal: 4 },
  mH12: { marginHorizontal: 12 },
  /*  ---  Paddings --- */
  padding7: {
    padding: 7,
  },
  padding12: {
    padding: 12,
  },
  paddingHo25: {
    paddingHorizontal: 25,
  },
  pT7: {
    paddingTop: 7,
  },
  pH13: {
    paddingHorizontal: 13,
  },
  pH12: {
    paddingHorizontal: 12,
  },
  pV7: {
    paddingVertical: 7,
  },
  pV6: {
    paddingVertical: 6,
  },
  pV12: {
    paddingVertical: 12,
  },
  pV16: {
    paddingVertical: 16,
  },
  pT10: {
    paddingTop: 10,
  },
  /*  ---  Borders --- */

  borderRd3: {
    borderRadius: 3,
  },
  borderRd4: {
    borderRadius: 4,
  },
  borderRd8: {
    borderRadius: 8,
  },
  borderR42: {
    borderRadius: 42,
  },
  bottomBorderR12: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  /*  ---  Fonts --- */
  poppinMedium10: {
    ...fonts.poppinsMedium,
    fontSize: 10,
  },
  poppinMedium12: {
    ...fonts.poppinsMedium,
    fontSize: 12,
  },
  poppinMedium14: {
    ...fonts.poppinsMedium,
    fontSize: 14,
  },
  poppinMedium16: {
    ...fonts.poppinsMedium,
    fontSize: 16,
  },
  poppinSemiBold14: {
    fontSize: 14,
    ...fonts.poppinsSemiBold,
  },
  poppinSemiBold10: {
    fontSize: 10,
    ...fonts.poppinsSemiBold,
  },
  poppinSemiBold12: {
    fontSize: 10,
    ...fonts.poppinsSemiBold,
  },
  poppinSemiBold16: {
    fontSize: 16,
    ...fonts.poppinsSemiBold,
  },
  poppinSemiBold18: {
    fontSize: 18,
    ...fonts.poppinsSemiBold,
  },
  poppinBold14: {
    fontSize: 14,
    ...fonts.poppinsBold,
  },
  poppinBold16: {
    fontSize: 16,
    ...fonts.poppinsBold,
  },
});
