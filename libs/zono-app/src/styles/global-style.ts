import { StyleSheet } from 'react-native';
import { fonts } from './fonts';
import { colors } from './colors';
import { ACTUAL_WIDTH } from '../constants';

export const globalStyles = StyleSheet.create({
  /*  ---  Flex --- */
  flex1: { flex: 1 },
  flex20Percent: { flex: 0.2 },
  flex30Percent: { flex: 0.3 },
  flex40Percent: { flex: 0.4 },
  flex45Percent: { flex: 0.45 },
  flex50Percent: { flex: 0.5 },
  flex60Percent: { flex: 0.6 },
  flex70Percent: { flex: 0.7 },
  flex80Percent: { flex: 0.8 },
  flex85Percent: { flex: 0.85 },
  flex90Percent: { flex: 0.9 },
  flex95Percent: { flex: 0.95 },
  flexRow: { flexDirection: 'row' },
  flexColumn: { flexDirection: 'column' },
  flexColumnJcSpaceArnd: {
    flexDirection: 'column',
    justifyContent: 'space-around',
  },
  flexColumnJcSpaceBtwn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  flexColumnAlCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  flexColumnAlFlexStart: {
    flexDirection: 'column',
    alignItems: 'flex-start',
  },
  flexColumnAlFlexEnd: {
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  flexRowAlCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flexAlignBase: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  flexRowAlFlexEnd: {
    flexDirection: 'row',
    alignItems: 'flex-end',
  },
  flexRowAlFlexStart: {
    flexDirection: 'row',
    alignItems: 'flex-start',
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
  flexRowAlFlexEndJcCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  flexRowAlFlexEndJcFlexStart: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  flexRowAlCenterJcFlexStart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  flexRowAlCenterJcFlexEnd: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  flexColAlCenterJcCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexColAlCenterJcSpaceBetn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexColJcSpaceBetn: {
    flexDirection: 'column',
    justifyContent: 'space-between',
  },
  flexRowJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  flexColAlCenterJcSpaceEve: {
    flexDirection: 'column',
    justifyContent: 'space-evenly',
    alignItems: 'center',
  },
  flexColAlCenterJcSpaceArnd: {
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  flexColAlCenterJcFlexStart: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  flexColAlCenterJcFlexEnd: {
    flexDirection: 'column',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  flexColAlFlexStartJcCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  flexRowAlCenterJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  flexRowAlStartJcSpaceBetn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  flexRowAlBaselineJcStart: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'baseline',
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
  flexRowAlFlexStartJcSpaceAr: {
    justifyContent: 'space-around',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  flexRowAlFlexStartJcSpaceBetn: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  flexRowAlFlexEndJcSpaceBetn: {
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    flexDirection: 'row',
  },
  flexRowAlFlexStartJcStart: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  alCentJcCenter: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexWrap: { flexWrap: 'wrap' },
  flexShrink1: { flexShrink: 1 },
  flexGrow1: { flexGrow: 1 },
  alignSelfCenter: { alignSelf: 'center' },
  alignSelfFlexStart: { alignSelf: 'flex-start' },
  alignSelfFlexEnd: { alignSelf: 'flex-end' },
  alignSelfStretch: { alignSelf: 'stretch' },
  alignItemsCenter: { alignItems: 'center' },
  alignItemsFlexStart: { alignItems: 'flex-start' },
  justifyContentCenter: { justifyContent: 'center' },
  justifyContentFlexEnd: { justifyContent: 'flex-end' },
  justifyContentSpcbtwn: { justifyContent: 'space-between' },
  /*  ---  Margins --- */
  mB18: {
    marginBottom: 18,
  },
  mB2: {
    marginBottom: 2,
  },
  mB3: {
    marginBottom: 3,
  },
  mB4: {
    marginBottom: 4,
  },
  mB5: {
    marginBottom: 5,
  },
  mB6: {
    marginBottom: 6,
  },
  mB8: {
    marginBottom: 8,
  },
  mB10: {
    marginBottom: 10,
  },
  mB12: {
    marginBottom: 12,
  },
  mB14: {
    marginBottom: 14,
  },
  mB15: {
    marginBottom: 15,
  },
  mB16: {
    marginBottom: 16,
  },
  mB20: {
    marginBottom: 20,
  },
  mB22: {
    marginBottom: 22,
  },
  mB24: {
    marginBottom: 24,
  },
  mB28: {
    marginBottom: 28,
  },
  mB30: {
    marginBottom: 30,
  },
  mB36: {
    marginBottom: 36,
  },
  mB40: {
    marginBottom: 40,
  },
  mB50: {
    marginBottom: 50,
  },
  mB100: {
    marginBottom: 100,
  },
  mB160: {
    marginBottom: 160,
  },
  pB160: {
    paddingBottom: 160,
  },
  mB60: {
    marginBottom: 60,
  },
  mB80: {
    marginBottom: 80,
  },
  m8: {
    margin: 8,
  },
  m16: {
    margin: 16,
  },
  mL3: {
    marginLeft: 3,
  },
  mL4: {
    marginLeft: 4,
  },
  mL5: {
    marginLeft: 5,
  },
  mL6: {
    marginLeft: 6,
  },
  mL8: {
    marginLeft: 8,
  },
  mL10: {
    marginLeft: 10,
  },
  mL15: {
    marginLeft: 15,
  },
  mL22: {
    marginLeft: 22,
  },
  mL20: {
    marginLeft: 20,
  },
  mL24: {
    marginLeft: 24,
  },
  mL28: {
    marginLeft: 28,
  },
  mL36: {
    marginLeft: 36,
  },
  mL38: {
    marginLeft: 38,
  },
  mL4per: {
    marginLeft: '3.5%',
  },
  mR2: {
    marginRight: 2,
  },
  mR6: {
    marginRight: 6,
  },
  mR8: {
    marginRight: 8,
  },
  mR10: {
    marginRight: 10,
  },
  /**
   * margin right - 4
   */
  mR3: {
    marginRight: 3,
  },
  mR4: {
    marginRight: 4,
  },
  mR12: {
    marginRight: 12,
  },
  mR14: {
    marginRight: 14,
  },
  mR16: {
    marginRight: 16,
  },
  mR20: {
    marginRight: 20,
  },
  mR30: {
    marginRight: 30,
  },
  m2: { margin: 2 },
  m3: { margin: 3 },
  m4: { margin: 4 },
  mV12: {
    marginVertical: 12,
  },
  mV16: {
    marginVertical: 16,
  },
  mV18: {
    marginVertical: 18,
  },
  mV14: {
    marginVertical: 14,
  },
  mV5: {
    marginVertical: 5,
  },
  mV60: {
    marginVertical: 60,
  },
  mV6: {
    marginVertical: 6,
  },
  mV10: {
    marginVertical: 10,
  },
  mV2: {
    marginVertical: 2,
  },
  mV4: {
    marginVertical: 4,
  },
  mV8: {
    marginVertical: 8,
  },
  mV20: {
    marginVertical: 20,
  },
  mV23: {
    marginVertical: 23,
  },
  mV25: {
    marginVertical: 25,
  },
  mV30: {
    marginVertical: 30,
  },
  mTMinus10: { marginTop: -10 },
  mTMinus16: { marginTop: -16 },
  mTMinus30: { marginTop: -30 },
  mTMinus20: { marginTop: -20 },
  mT12: { marginTop: 12 },
  mT14: { marginTop: 14 },
  mT16: { marginTop: 16 },
  mT18: { marginTop: 18 },
  mT20: { marginTop: 20 },
  mT22: { marginTop: 22 },
  mT24: { marginTop: 24 },
  mT26: { marginTop: 26 },
  mT27: { marginTop: 27 },
  mT28: { marginTop: 28 },
  mT29: { marginTop: 29 },
  mT40: { marginTop: 40 },
  mT46: { marginTop: 46 },
  mT50: { marginTop: 50 },
  mT56: { marginTop: 56 },
  mT60: { marginTop: 60 },
  mT80: { marginTop: 80 },
  mT100: { marginTop: 100 },
  mT0: { marginTop: 0 },
  mT2: { marginTop: 2 },
  mT8: { marginTop: 8 },
  mT3: { marginTop: 3 },
  mT4: { marginTop: 4 },
  mT5: { marginTop: 5 },
  mT6: { marginTop: 6 },
  mT21: { marginTop: 21 },
  mL12: { marginLeft: 12 },
  mL14: { marginLeft: 14 },
  mL16: { marginLeft: 16 },
  mL32: { marginLeft: 32 },
  mL2: { marginLeft: 2 },
  mL40: { marginLeft: 40 },
  mL60: { marginLeft: 60 },
  mL80: { marginLeft: 80 },
  mT10: { marginTop: 10 },
  mT25: { marginTop: 25 },
  mT30: { marginTop: 30 },
  mT32: { marginTop: 32 },
  mT36: { marginTop: 36 },
  mH0: { marginHorizontal: 0 },
  mH2: { marginHorizontal: 2 },
  mH4: { marginHorizontal: 4 },
  mH6: { marginHorizontal: 6 },
  mH8: { marginHorizontal: 8 },
  mH10: { marginHorizontal: 10 },
  mH12: { marginHorizontal: 12 },
  mH16: { marginHorizontal: 16 },
  mH18: { marginHorizontal: 18 },
  mH20: { marginHorizontal: 20 },
  mH30: { marginHorizontal: 30 },
  mH32: { marginHorizontal: 32 },
  mH24: { marginHorizontal: 24 },
  mH60: { marginHorizontal: 60 },
  /*  ---  Paddings --- */
  padding0: {
    padding: 0,
  },
  padding1: {
    padding: 1,
  },
  padding6: {
    padding: 6,
  },
  padding7: {
    padding: 7,
  },
  p2: {
    padding: 2,
  },
  p3: {
    padding: 3,
  },
  p4: {
    padding: 4,
  },
  p5: {
    padding: 5,
  },
  p6: {
    padding: 6,
  },
  p7: {
    padding: 7,
  },
  p8: {
    padding: 8,
  },
  p10: {
    padding: 10,
  },
  p12: {
    padding: 12,
  },
  p14: {
    padding: 14,
  },
  p20: {
    padding: 20,
  },
  p16: {
    padding: 16,
  },
  p18: {
    padding: 18,
  },
  p21: {
    padding: 21,
  },
  p24: {
    padding: 24,
  },
  p30: {
    padding: 30,
  },
  p80: {
    padding: 80,
  },
  pL4: {
    paddingLeft: 4,
  },
  pL8: {
    paddingLeft: 8,
  },
  pR2: {
    paddingRight: 2,
  },
  pR4: {
    paddingRight: 4,
  },
  pR6: {
    paddingRight: 6,
  },
  pR8: {
    paddingRight: 8,
  },
  pR10: {
    paddingRight: 10,
  },
  pR12: {
    paddingRight: 12,
  },
  pR16: {
    paddingRight: 16,
  },
  pR18: {
    paddingRight: 18,
  },
  pR20: {
    paddingRight: 20,
  },
  pR25: {
    paddingRight: 25,
  },
  pL10: {
    paddingLeft: 10,
  },
  pL12: {
    paddingLeft: 12,
  },
  pL14: {
    paddingLeft: 14,
  },
  pL16: {
    paddingLeft: 16,
  },
  pL18: {
    paddingLeft: 18,
  },
  pL20: {
    paddingLeft: 20,
  },
  pL24: {
    paddingLeft: 24,
  },
  paddingHo25: {
    paddingHorizontal: 25,
  },
  pH48: {
    paddingHorizontal: 48,
  },
  pT7: {
    paddingTop: 7,
  },
  pT32: {
    paddingTop: 32,
  },
  pV0: {
    paddingVertical: 0,
  },
  pV1: {
    paddingVertical: 1,
  },
  pV2: {
    paddingVertical: 2,
  },
  pV4: {
    paddingVertical: 4,
  },
  pV5: {
    paddingVertical: 5,
  },
  pV8: {
    paddingVertical: 8,
  },
  pV16: {
    paddingVertical: 16,
  },
  pV22: {
    paddingVertical: 22,
  },
  pH0: {
    paddingHorizontal: 0,
  },
  pH2: {
    paddingHorizontal: 2,
  },
  pH4: {
    paddingHorizontal: 4,
  },
  pH6: {
    paddingHorizontal: 6,
  },
  pH7: {
    paddingHorizontal: 7,
  },
  pH8: {
    paddingHorizontal: 8,
  },
  pH9: {
    paddingHorizontal: 9,
  },
  pH13: {
    paddingHorizontal: 13,
  },
  pH10: {
    paddingHorizontal: 10,
  },
  pH12: {
    paddingHorizontal: 12,
  },
  pH14: {
    paddingHorizontal: 14,
  },
  pH16: {
    paddingHorizontal: 16,
  },
  pH18: {
    paddingHorizontal: 18,
  },
  pH20: {
    paddingHorizontal: 20,
  },
  pH22: {
    paddingHorizontal: 22,
  },
  pH24: {
    paddingHorizontal: 24,
  },
  pH26: {
    paddingHorizontal: 26,
  },
  pH28: {
    paddingHorizontal: 28,
  },
  pH30: {
    paddingHorizontal: 30,
  },
  pH32: {
    paddingHorizontal: 32,
  },
  pH36: {
    paddingHorizontal: 36,
  },
  pH40: {
    paddingHorizontal: 40,
  },
  pH60: {
    paddingHorizontal: 60,
  },
  pV7: {
    paddingVertical: 7,
  },
  pV6: {
    paddingVertical: 6,
  },
  pV10: {
    paddingVertical: 10,
  },
  pV12: {
    paddingVertical: 12,
  },
  pV13: {
    paddingVertical: 13,
  },
  pV14: {
    paddingVertical: 14,
  },
  pV15: {
    paddingVertical: 15,
  },
  pV19: {
    paddingVertical: 19,
  },
  pV30: {
    paddingVertical: 30,
  },
  pV31: {
    paddingVertical: 31,
  },
  pV35: {
    paddingVertical: 35,
  },
  pV44: {
    paddingVertical: 44,
  },
  pV60: {
    paddingVertical: 60,
  },
  pV3: {
    paddingVertical: 3,
  },
  pT1: {
    paddingTop: 1,
  },
  pT2: {
    paddingTop: 2,
  },
  pT3: {
    paddingTop: 3,
  },
  pT4: {
    paddingTop: 4,
  },
  pT5: {
    paddingTop: 5,
  },
  pT6: {
    paddingTop: 6,
  },
  pT8: {
    paddingTop: 8,
  },
  pT10: {
    paddingTop: 10,
  },
  pT40: {
    paddingTop: 40,
  },
  pT50: {
    paddingTop: 50,
  },
  pT60: {
    paddingTop: 60,
  },
  pT120: {
    paddingTop: 120,
  },
  pT150: {
    paddingTop: 150,
  },
  pB0: {
    paddingBottom: 0,
  },
  pB2: {
    paddingBottom: 2,
  },
  pB4: {
    paddingBottom: 4,
  },
  pB6: {
    paddingBottom: 8,
  },
  pB7: {
    paddingBottom: 6,
  },
  pB8: {
    paddingBottom: 7,
  },
  pB10: {
    paddingBottom: 10,
  },
  pB14: {
    paddingBottom: 14,
  },
  pB16: {
    paddingBottom: 16,
  },
  pB18: {
    paddingBottom: 18,
  },
  pB20: {
    paddingBottom: 20,
  },
  pB24: {
    paddingBottom: 24,
  },
  pB26: {
    paddingBottom: 26,
  },
  pB30: {
    paddingBottom: 30,
  },
  pB40: {
    paddingBottom: 40,
  },
  pB45: {
    paddingBottom: 45,
  },
  pB50: {
    paddingBottom: 50,
  },
  pB70: {
    paddingBottom: 70,
  },
  pB80: {
    paddingBottom: 80,
  },
  pB100: {
    paddingBottom: 100,
  },
  pB200: {
    paddingBottom: 200,
  },
  pB120: {
    paddingBottom: 120,
  },
  pT0: {
    paddingTop: 0,
  },
  pT12: {
    paddingTop: 12,
  },
  pT14: {
    paddingTop: 14,
  },
  pT16: {
    paddingTop: 16,
  },
  pB12: {
    paddingBottom: 12,
  },
  pT18: {
    paddingTop: 18,
  },
  pT20: {
    paddingTop: 20,
  },
  pT24: {
    paddingTop: 24,
  },
  pT36: {
    paddingTop: 36,
  },
  pV18: {
    paddingVertical: 18,
  },
  pV20: {
    paddingVertical: 20,
  },
  pV24: {
    paddingVertical: 24,
  },
  pV26: {
    paddingVertical: 26,
  },
  pV42: {
    paddingVertical: 42,
  },
  /* --- Gap --- */
  gap0: {
    gap: 0,
  },
  gap2: {
    gap: 2,
  },
  gap4: {
    gap: 4,
  },
  gap6: {
    gap: 6,
  },
  gap8: {
    gap: 8,
  },
  gap9: {
    gap: 9,
  },
  gap10: {
    gap: 10,
  },
  gap12: {
    gap: 12,
  },
  gap15: {
    gap: 15,
  },
  gap16: {
    gap: 16,
  },
  gap18: {
    gap: 18,
  },
  gap20: {
    gap: 20,
  },
  gap24: {
    gap: 24,
  },
  gap28: {
    gap: 28,
  },
  gap36: {
    gap: 36,
  },
  gap60: {
    gap: 60,
  },
  /*  ---  Borders --- */
  borderBWith1: {
    borderBottomWidth: 1,
  },
  borderWidth1: {
    borderWidth: 1,
  },
  borderWidth1plus: {
    borderWidth: 1.5,
  },
  borderWidth2: {
    borderWidth: 2,
  },
  borderRd0: {
    borderRadius: 0,
  },
  borderRd2: {
    borderRadius: 2,
  },
  borderRd3: {
    borderRadius: 3,
  },
  borderRd4: {
    borderRadius: 4,
  },
  borderRd5: {
    borderRadius: 5,
  },
  borderRd6: {
    borderRadius: 6,
  },
  borderRd8: {
    borderRadius: 8,
  },
  borderRd10: {
    borderRadius: 10,
  },
  borderRd12: {
    borderRadius: 12,
  },
  borderRd14: {
    borderRadius: 14,
  },
  borderRd15: {
    borderRadius: 15,
  },
  borderRd16: {
    borderRadius: 16,
  },
  borderRd20: {
    borderRadius: 20,
  },
  borderRd24: {
    borderRadius: 20,
  },
  borderR42: {
    borderRadius: 42,
  },
  borderR45: {
    borderRadius: 45,
  },
  borderRd50: {
    borderRadius: 50,
  },
  borderRd100: {
    borderRadius: 100,
  },
  borderRd32: {
    borderRadius: 32,
  },
  borderRd40: {
    borderRadius: 40,
  },
  borderRdLeft6: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  borderRdLeft8: {
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
  },
  borderRdRight8: {
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  borderRdRight6: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  borderRdTop12: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  borderRdTop16: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  borderRdTop15: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
  },
  borderRdBottom12: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  borderRdBottom16: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  bottomBorderR8: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  bottomBorderR10: {
    borderBottomRightRadius: 10,
    borderBottomLeftRadius: 10,
  },
  bottomBorderR12: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  bottomBorderR16: {
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  bottomBorderR32: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  topBorderR8: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  topBorderR12: {
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  topBorderR14: {
    borderTopLeftRadius: 14,
    borderTopRightRadius: 14,
  },
  topBorderR16: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  topBorderR24: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  borderLeftRd16: {
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  borderRightRd16: {
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
  },
  borderSolid: {
    borderStyle: 'solid',
    borderWidth: 1,
  },
  borderSolid3: {
    borderStyle: 'solid',
    borderWidth: 3,
  },
  borderSolidBottomWidth1: {
    borderStyle: 'solid',
    borderBottomWidth: 1,
  },
  borderSolidTopWidth1Grey: {
    borderStyle: 'solid',
    borderTopWidth: 1,
    borderTopColor: '#F3F3F3',
  },
  borderTop1: {
    borderTopWidth: 1,
  },
  /*  ---  Fonts --- */

  // TTHoves
  ttHovesRegular24: {
    ...fonts.ttHovesRegular,
    fontSize: 24,
  },
  ttHovesMedium20: {
    ...fonts.ttHovesMedium,
    fontSize: 20,
  },
  ttHovesBold8: {
    fontSize: 8,
    ...fonts.ttHovesBold,
  },
  textSecondaryGreyHmedium12: {
    fontSize: 12,
    color: colors['lightTheme'].textSecondaryGRey,
    ...fonts.ttHovesMedium,
  },
  textSecondaryGreyHmedium14: {
    fontSize: 14,
    color: colors['lightTheme'].textSecondaryGRey,
    ...fonts.ttHovesMedium,
  },
  ttHovesRegular8: {
    fontSize: 8,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular10: {
    fontSize: 10,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular12: {
    fontSize: 12,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular14: {
    fontSize: 14,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular16: {
    fontSize: 16,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular17: {
    fontSize: 17,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular18: {
    fontSize: 18,
    ...fonts.ttHovesRegular,
  },
  ttHovesRegular20: {
    fontSize: 20,
    ...fonts.ttHovesRegular,
  },
  ttHovesMedium8: {
    fontSize: 8,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium10: {
    fontSize: 10,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium12: {
    fontSize: 12,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium13: {
    fontSize: 13,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium14: {
    fontSize: 14,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium15: {
    fontSize: 15,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium16: {
    fontSize: 16,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium17: {
    fontSize: 17,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium18: {
    fontSize: 18,
    ...fonts.ttHovesMedium,
  },
  ttHovesMedium24: {
    fontSize: 24,
    ...fonts.ttHovesMedium,
  },
  ttHovesDemiBold8: {
    fontSize: 8,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold10: {
    fontSize: 10,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold12: {
    fontSize: 12,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold13: {
    fontSize: 13,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold14: {
    fontSize: 14,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold16: {
    fontSize: 16,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold18: {
    fontSize: 18,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold20: {
    fontSize: 20,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold24: {
    fontSize: 24,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold32: {
    fontSize: 32,
    ...fonts.ttHovesDemiBold,
  },
  ttHovesDemiBold34: {
    fontSize: 34,
    ...fonts.ttHovesDemiBold,
  },

  ttHovesBold10: {
    fontSize: 10,
    ...fonts.ttHovesBold,
  },
  ttHovesBold12: {
    fontSize: 12,
    ...fonts.ttHovesBold,
  },
  ttHovesBold14: {
    fontSize: 14,
    ...fonts.ttHovesBold,
  },
  ttHovesBold16: {
    fontSize: 16,
    ...fonts.ttHovesBold,
  },
  ttHovesBold18: {
    fontSize: 18,
    ...fonts.ttHovesBold,
  },
  ttHovesBold20: {
    fontSize: 20,
    ...fonts.ttHovesBold,
  },
  ttHovesBold24: {
    fontSize: 24,
    ...fonts.ttHovesBold,
  },

  ttHovesExtraBold20: {
    fontSize: 20,
    ...fonts.ttHovesExtraBold,
  },

  /* --- Divider --- */
  divider: {
    backgroundColor: colors['lightTheme'].chineseWhite,
    height: 1,
  },
  verticalDivider: {
    backgroundColor: colors['lightTheme'].chineseWhite,
    width: 1,
    height: '100%',
  },
  dividerBlack: {
    backgroundColor: colors['lightTheme'].black,
    height: 1,
  },
  dividerGray: {
    backgroundColor: colors['lightTheme'].grey25Opacity,
    height: 1,
  },
  /* --- Position --- */
  posAbsolute: {
    position: 'absolute',
  },
  posRelative: {
    position: 'relative',
  },
  posTopMinus2: {
    top: -2,
  },
  posTop0: {
    top: 0,
  },
  posTop1: {
    top: 1,
  },
  posTop8: {
    top: 8,
  },
  posTop38: {
    top: 38,
  },
  posTop50: {
    top: 50,
  },
  posTop60: {
    top: 60,
  },
  posLeft0: {
    left: 0,
  },
  posLeft10: {
    left: 10,
  },
  posLeft12: {
    left: 12,
  },
  posLeft15: {
    left: 15,
  },
  posLeft20: {
    left: 20,
  },
  posLeft16: {
    left: 16,
  },
  posLeft60: {
    left: 60,
  },
  posLeft200: {
    left: 200,
  },
  posBottom0: {
    bottom: 0,
  },
  posBottom10: {
    bottom: 10,
  },
  posBottom20: {
    bottom: 20,
  },
  posBottom30: {
    bottom: 30,
  },
  posBottom40: {
    bottom: 40,
  },
  posBottom12: {
    bottom: 12,
  },
  posRight0: {
    right: 0,
  },
  posRight4: {
    right: 4,
  },
  posRight8: {
    right: 8,
  },
  posRight10: {
    right: 10,
  },
  posRight12: {
    right: 12,
  },
  posRight16: {
    right: 16,
  },
  posRight20: {
    right: 20,
  },
  posRight60: {
    right: 60,
  },
  posRightMin20: {
    right: -20,
  },
  posTopMin20: {
    top: -20,
  },
  width49: {
    width: '49%',
  },
  width45per: {
    width: '45%',
  },
  width100: {
    width: '100%',
  },
  width86: {
    width: '86%',
  },
  width80: {
    width: '80%',
  },
  width90: {
    width: '90%',
  },
  width92per: {
    width: '92%',
  },
  height100: {
    height: '100%',
  },
  width1: {
    width: 1,
  },
  width2: {
    width: 2,
  },
  width72: {
    width: 72,
  },
  width92: {
    width: 92,
  },
  width110: {
    width: 110,
  },
  WH21: {
    width: 21,
    height: 21,
  },
  WH23: {
    width: 23,
    height: 23,
  },
  WH16: {
    width: 16,
    height: 16,
  },
  WH8: {
    width: 8,
    height: 8,
  },
  WH20: {
    width: 20,
    height: 20,
  },
  WH24: {
    width: 24,
    height: 24,
  },
  WH26: {
    width: 26,
    height: 26,
  },
  WH32: {
    width: 32,
    height: 32,
  },
  WH34: {
    width: 34,
    height: 34,
  },
  WH36: {
    width: 36,
    height: 36,
  },
  WH44: {
    width: 44,
    height: 44,
  },
  WH50: {
    width: 50,
    height: 50,
  },
  WH55: {
    width: 55,
    height: 55,
  },
  WH56: {
    width: 56,
    height: 56,
  },
  width55: {
    width: 55,
  },
  height53: {
    height: 53,
  },
  height25: {
    height: 25,
  },
  height20: {
    height: 20,
  },
  height1: {
    height: 1,
  },
  height2: {
    height: 2,
  },
  height35: {
    height: 35,
  },
  height40: {
    height: 40,
  },
  height50: {
    height: 50,
  },
  height55: {
    height: 55,
  },
  height72: {
    height: 72,
  },
  height47: {
    height: 47,
  },
  height32: {
    height: 32,
  },
  height94: {
    height: 94,
  },
  height110: {
    height: 110,
  },
  height140: {
    height: 140,
  },
  height155: {
    height: 155,
  },
  maxW205: {
    maxWidth: 205,
  },
  /* --- Background --- */
  transparentBG: {
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  /* --- Text Alignment -- */
  textAlignCenter: {
    textAlign: 'center',
  },
  textAlignVerticalBottom: {
    textAlignVertical: 'bottom',
  },
  textAlignVerticalTop: {
    textAlignVertical: 'top',
  },
  textAlignRight: { textAlign: 'right' },
  textAlignLeft: { textAlign: 'left' },
  elevatedBackdrop: {
    elevation: 5, // Android elevation for shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    backgroundColor: '#fff',
  },
  shadowGreylightEffect: {
    shadowColor: colors['lightTheme'].grey90Opacity,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 10.19,
    elevation: 3,
  },
  shadowEffect: {
    shadowColor: colors['lightTheme'].black,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,
    elevation: 23,
  },
  shadowGrey90Effect: {
    shadowColor: colors['lightTheme'].grey90Opacity,
    shadowOffset: {
      width: 0,
      height: 11,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,
    elevation: 23,
  },
  shadowGrey90EffectY2: {
    shadowColor: colors['lightTheme'].grey90Opacity,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.57,
    shadowRadius: 15.19,
    elevation: 23,
  },
  shadowLight: {
    shadowColor: colors['lightTheme'].grey50Opacity,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 1,
    shadowRadius: 15,
    elevation: 5,
    zIndex: 999,
  },
  tooltip: {
    borderRadius: 12,
    width: ACTUAL_WIDTH * 0.6,
  },
  /* --- Text Decoration --- */
  textUnderline: { textDecorationLine: 'underline' },
  textNone: { textDecorationLine: 'none' },
  /* --- Letter Spacing --- */
  letterSpaceOne: { letterSpacing: 1 },
  letterSpaceOneAndtwoTenth: { letterSpacing: 1.2 },
  letterSpaceMinusZeroPointOneFour: { letterSpacing: -0.14 },
  letterSpaceMinusZeroPointOneTwo: { letterSpacing: -0.12 },
  /* --- Line Height --- */
  lineHeight12: { lineHeight: 12 },
  lineHeight14: { lineHeight: 14 },
  lineHeight16: { lineHeight: 16 },
  lineHeight18: { lineHeight: 18 },
  lineHeight20: { lineHeight: 20 },
  lineHeight22: { lineHeight: 22 },
  lineHeight24: { lineHeight: 24 },
  /* --- Overflow --- */
  overflowHidden: { overflow: 'hidden' },
  overflowVisible: { overflow: 'visible' },
  /* --- z-index --- */
  zIndex9999: { zIndex: 9999 },
  /* --- pointer event --- */
  pointerEventNone: { pointerEvents: 'none' },
  /* --- transform --- */
  rotate45deg: { transform: [{ rotate: '45deg' }] },
  chatBox: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 1,
  },
  chatBoxLeft: {
    borderBottomRightRadius: 16,
    backgroundColor: colors['lightTheme'].cloudedPearl,
  },
  chatBoxRight: {
    borderBottomLeftRadius: 16,
    backgroundColor: colors['lightTheme'].cerulean,
  },
  forwardMessageThreadView: {
    flex: 1,
    borderRadius: 10,
    overflow: 'hidden',
  },
  centerItem: {
    flex: 1,
    alignItems: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
  },
  removeThreadButton: {
    width: 170,
    height: 50,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  threadLoader: {
    position: 'absolute',
    alignSelf: 'center',
    justifyContent: 'center',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    zIndex: 999,
  },
  verticalLoader: {
    alignItems: 'center',
    width: 1,
    height: 30,
    backgroundColor: '#DFE0E0',
    marginHorizontal: 12,
  },
  welcomeInviteImage: {
    height: 260,
    width: 270,
  },
  homePageStyle: {
    position: 'absolute',
    // top: 220,
    top: '90%',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
  },
  blurBackgroundStyle: { backgroundColor: 'rgba(0, 0, 0, 0.65)' },
  filterActive: {
    width: 12,
    height: 12,
    backgroundColor: 'red',
    borderRadius: 50,
    position: 'absolute',
    right: 0,
    borderWidth: 2,
    borderColor: colors['lightTheme'].white,
    zIndex: 1000,
  },
  centerHeaderText: {
    flex: 1,
    alignItems: 'center',
    marginRight: 45,
  },
  bottomSheetIndicator: {
    backgroundColor: colors['lightTheme'].silverSand,
    width: ACTUAL_WIDTH * 0.28,
  },
  hitSlopStyle: { left: 10, right: 10, top: 10, bottom: 10 },
  campaignTemplateHitslop: { left: 15, right: 15, top: 5, bottom: 5 },
  campaignImage: { width: 80, height: 78, borderRadius: 6 },
  bSheetHandleStyle: {
    marginBottom: 12,
    backgroundColor: colors['lightTheme'].silverSand,
    width: ACTUAL_WIDTH * 0.28,
  },
  threadFilterRoutes: {
    width: 16,
    height: 22,
    marginLeft: 1.5,
    marginTop: 1,
  },
  mtactualWidthHalf: {
    marginTop: ACTUAL_WIDTH * 0.5,
  },
});
