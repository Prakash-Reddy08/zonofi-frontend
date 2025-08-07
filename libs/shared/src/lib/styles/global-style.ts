import { CSSProperties } from 'react';
import { colors } from '../colors/colors';

export const globalStyles: Record<string, CSSProperties> = {
  /*  ---  Flex --- */
  displayFlex: { display: 'flex' },
  flex1: { flex: 1 },
  flexRow: { flexDirection: 'row' },
  flexColumn: { flexDirection: 'column' },
  flexColumnAlCenter: { flexDirection: 'column', alignItems: 'center' },
  flexColumnAlFlexStart: { flexDirection: 'column', alignItems: 'flex-start' },
  flexColumnAlFlexEnd: { flexDirection: 'column', alignItems: 'flex-end' },
  flexRowAlCenter: { flexDirection: 'row', alignItems: 'center' },
  flexRowAlFlexStart: { flexDirection: 'row', alignItems: 'flex-start' },
  flexRowJcCenter: { flexDirection: 'row', justifyContent: 'center' },
  flexRowAlCenterJcCenter: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  flexRowAlCenterJcFlexStart: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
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
  flexRowAlFlexStartJcSpaceBetn: {
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  flexWrap: {
    flexWrap: 'wrap',
  },
  flexShrink1: {
    flexShrink: 1,
  },
  alignSelfCenter: {
    alignSelf: 'center',
  },
  alignSelfFlexStart: {
    alignSelf: 'flex-start',
  },
  alignSelfFlexEnd: {
    alignSelf: 'flex-end',
  },
  alignSelfStretch: {
    alignSelf: 'stretch',
  },
  alignItemsCenter: {
    alignItems: 'center',
  },
  justifyContentCenter: {
    justifyContent: 'center',
  },
  justifyContentFlexEnd: {
    justifyContent: 'flex-end',
  },
  /*  ---  Margins --- */
  mB18: {
    marginBottom: 18,
  },
  mB0: {
    marginBottom: 0,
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
  mB9: {
    marginBottom: 9,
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
  mB24: {
    marginBottom: 24,
  },
  mB30: {
    marginBottom: 30,
  },
  mB40: {
    marginBottom: 40,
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
  m12: {
    margin: 12,
  },
  m16: {
    margin: 16,
  },
  mL0: {
    marginLeft: 0,
  },
  mR0: {
    marginRight: 0,
  },
  mL3: {
    marginLeft: 3,
  },
  mL4: {
    marginLeft: 4,
  },
  mL6: {
    marginLeft: 6,
  },
  mL8: {
    marginLeft: 8,
  },
  mL9: {
    marginLeft: 9,
  },
  mL10: {
    marginLeft: 10,
  },
  mL14: {
    marginLeft: 14,
  },
  mL24: {
    marginLeft: 24,
  },
  mL32: {
    marginLeft: 32,
  },
  mL38: {
    marginLeft: 38,
  },
  mL40: {
    marginLeft: 40,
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
  mR24: {
    marginRight: 24,
  },
  m0: { margin: 0 },
  m4: { margin: 4 },
  mV12: {
    marginTop: 12,
    marginBottom: 12,
  },
  mV16: {
    marginTop: 16,
    marginBottom: 16,
  },
  mV5: {
    marginTop: 5,
    marginBottom: 5,
  },
  mV60: {
    marginTop: 60,
    marginBottom: 60,
  },
  mV6: {
    marginTop: 6,
    marginBottom: 6,
  },
  mV10: {
    marginTop: 10,
    marginBottom: 10,
  },
  mV2: {
    marginTop: 2,
    marginBottom: 2,
  },
  mV4: {
    marginTop: 4,
    marginBottom: 4,
  },
  mV8: {
    marginTop: 8,
    marginBottom: 8,
  },
  mV30: {
    marginTop: 30,
    marginBottom: 30,
  },
  mT12: { marginTop: 12 },
  mT14: { marginTop: 14 },
  mT16: { marginTop: 16 },
  mT20: { marginTop: 20 },
  mT24: { marginTop: 24 },
  mT40: { marginTop: 40 },
  mT60: { marginTop: 60 },
  mT100: { marginTop: 100 },
  mT2: { marginTop: 2 },
  mT2_5: { marginTop: 2.5 },
  mT3: { marginTop: 3 },
  mT8: {
    marginTop: 8,
  },
  mT4: { marginTop: 4 },
  mT5: { marginTop: 5 },
  mT6: { marginTop: 6 },
  mT21: { marginTop: 21 },
  mL12: { marginLeft: 12 },
  mL15: { marginLeft: 15 },
  mL16: { marginLeft: 16 },
  mL2: { marginLeft: 2 },
  mL30: { marginLeft: 30 },
  mL60: { marginLeft: 60 },
  mL80: { marginLeft: 80 },
  mT10: { marginTop: 10 },
  mT25: { marginTop: 25 },
  mT30: { marginTop: 30 },
  mH4: { marginLeft: 4, marginRight: 4 },
  mH12: { marginLeft: 12, marginRight: 12 },
  mH10: { marginLeft: 10, marginRight: 10 },
  mH20: { marginLeft: 20, marginRight: 20 },
  mH24: { marginLeft: 24, marginRight: 24 },
  mH8: { marginLeft: 8, marginRight: 8 },
  mH16: { marginLeft: 16, marginRight: 16 },
  mH18: { marginLeft: 18, marginRight: 18 },
  mH60: { marginLeft: 60, marginRight: 60 },
  /*  ---  Paddings --- */
  padding0: {
    padding: 0,
  },
  padding7: {
    padding: 7,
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
  p8: {
    padding: 8,
  },
  p10: {
    padding: 10,
  },
  p12: {
    padding: 12,
  },
  p16: {
    padding: 16,
  },
  p24: {
    padding: 24,
  },
  p32: {
    padding: 32,
  },
  pL4: {
    paddingLeft: 4,
  },
  pL8: {
    paddingLeft: 8,
  },
  pL10: {
    paddingLeft: 10,
  },
  pL6: {
    paddingLeft: 6,
  },
  pR4: {
    paddingRight: 4,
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
  pR20: {
    paddingRight: 20,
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
  pL20: {
    paddingLeft: 20,
  },
  paddingHo25: {
    paddingLeft: 25,
    paddingRight: 25,
  },
  pT7: {
    paddingTop: 7,
  },
  pV1: {
    paddingTop: 1,
    paddingBottom: 1,
  },
  pV2: {
    paddingTop: 2,
    paddingBottom: 2,
  },
  pV4: {
    paddingTop: 4,
    paddingBottom: 4,
  },
  pV8: {
    paddingTop: 8,
    paddingBottom: 8,
  },
  pH4: {
    paddingLeft: 4,
    paddingRight: 4,
  },
  pH7: {
    paddingLeft: 7,
    paddingRight: 7,
  },
  pH8: {
    paddingLeft: 8,
    paddingRight: 8,
  },
  pH13: {
    paddingLeft: 13,
    paddingRight: 13,
  },
  pH12: {
    paddingLeft: 12,
    paddingRight: 12,
  },
  pH16: {
    paddingLeft: 12,
    paddingRight: 12,
  },
  pH20: {
    paddingLeft: 20,
    paddingRight: 20,
  },
  pH24: {
    paddingLeft: 24,
    paddingRight: 24,
  },
  pH30: {
    paddingLeft: 30,
    paddingRight: 30,
  },
  pV7: {
    paddingTop: 7,
    paddingBottom: 7,
  },
  pV6: {
    paddingTop: 6,
    paddingBottom: 6,
  },
  pV10: {
    paddingTop: 10,
    paddingBottom: 10,
  },
  pV12: {
    paddingTop: 12,
    paddingBottom: 12,
  },
  pV13: {
    paddingTop: 13,
    paddingBottom: 13,
  },
  pV14: {
    paddingTop: 14,
    paddingBottom: 14,
  },
  pV15: {
    paddingTop: 15,
    paddingBottom: 15,
  },
  pV16: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  pV30: {
    paddingTop: 30,
    paddingBottom: 30,
  },
  pV3: {
    paddingTop: 3,
    paddingBottom: 3,
  },
  pT0: {
    paddingTop: 0,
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
    paddingBottom: 6,
  },
  pB8: {
    paddingBottom: 8,
  },
  pB10: {
    paddingBottom: 10,
  },
  pB14: {
    paddingBottom: 14,
  },
  pB20: {
    paddingBottom: 20,
  },
  pB40: {
    paddingBottom: 40,
  },
  pB100: {
    paddingBottom: 100,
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
  pT20: {
    paddingTop: 20,
  },
  pV20: {
    paddingTop: 20,
    paddingBottom: 20,
  },
  pV24: {
    paddingTop: 24,
    paddingBottom: 24,
  },
  /*  ---  Borders --- */
  borderRd2: {
    borderRadius: 2,
  },
  borderRd3: {
    borderRadius: 3,
  },
  borderRd4: {
    borderRadius: 4,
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
  borderRd15: {
    borderRadius: 15,
  },
  borderRd16: {
    borderRadius: 16,
  },
  borderRd20: {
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
  bottomBorderR8: {
    borderBottomLeftRadius: 8,
    borderBottomRightRadius: 8,
  },
  bottomBorderR12: {
    borderBottomLeftRadius: 12,
    borderBottomRightRadius: 12,
  },
  bottomBorderR32: {
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  topBorderR8: {
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
  },
  topBorderR16: {
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  topBorderR24: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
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
  /* --- Divider --- */
  divider: {
    backgroundColor: colors.chineseWhite.color,
    height: 1,
  },
  verticalDivider: {
    backgroundColor: colors.chineseWhite.color,
    width: 1,
    height: '100%',
  },
  dividerBlack: {
    backgroundColor: colors.black.color,
    height: 1,
  },
  /* --- Position --- */
  posAbsolute: {
    position: 'absolute',
  },
  posRelative: {
    position: 'relative',
  },
  posTop0: {
    top: 0,
  },
  posTop50: {
    top: 50,
  },
  posLeft0: {
    left: 0,
  },
  posLeft15: {
    left: 15,
  },
  posBottom0: {
    bottom: 0,
  },
  posBottom20: {
    bottom: 20,
  },
  posRight0: {
    right: 0,
  },
  posRightMin20: {
    right: -20,
  },
  posTopMin20: {
    top: -20,
  },
  width100: { width: '100%' },
  height100: { height: '100%' },

  /* --- font ---- */
  font12: { fontSize: 12 },
  font14: { fontSize: 14 },
  font16: { fontSize: 16 },
  font18: { fontSize: 18 },
  font20: { fontSize: 20 },
  modalBackdrop: {
    display: 'flex',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 99,
    backdropFilter: 'blur(10px)',
    backgroundColor: colors.eerieBlack.opacity40,
  },
};
