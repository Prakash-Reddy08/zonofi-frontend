//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { isWeb } from '@zonofi/seller-helpers';

const LABEL_FONT_SIZE = isWeb() ? 20 : 16;
const TEXT_INPUT_SIZE = isWeb() ? 26 : 20;

export const Styles = EStyleSheet.create({
  labelView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: '54rem',
  },
  label: {
    color: '#dee6e9',
    fontSize: `${LABEL_FONT_SIZE}rem`,
    marginTop: isWeb() ? '10rem' : '20rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontSize: '72rem',
    lineHeight: '112rem',
    color: '#34343c',
    alignItems: 'center',
    justifyContent: 'center',
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    marginBottom: '25rem',
    marginTop: '-10rem',
    paddingTop: '20rem',
    // width: '363rem',
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
});
