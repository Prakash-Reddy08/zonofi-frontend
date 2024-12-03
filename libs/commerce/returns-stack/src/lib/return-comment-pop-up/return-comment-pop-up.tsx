import { SVGS } from '@zonofi/commerce-design-system';
import { ThemeContext, colors } from '@zonofi/shared';
import React, { useContext, useRef, useState } from 'react';
import { Modal } from 'react-bootstrap';
import {
  TouchableOpacity,
  Image,
  View,
  Text,
  TextInput,
  Dimensions,
} from 'react-native';
import Icon from 'react-native-easy-icon';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import EStyleSheet from 'react-native-extended-stylesheet';
import { textInputValidate } from '@zonofi/common';

/* eslint-disable-next-line */
export interface ReturnCommentPopUpProps {
  onSubmit: (text: string) => void;
  comment: string;
  disabled: boolean;
}

export const ReturnCommentPopUp: React.FC<ReturnCommentPopUpProps> = ({
  onSubmit,
  comment = '',
  disabled,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const windowHeight = Dimensions.get('window').height;
  const ref = useRef(undefined) as any;
  const inputRef = useRef(null) as any;

  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const [text, setText] = useState(comment);

  const onChangeText = (text: string) => {
    if (textInputValidate(text).success) {
      setText(text);
    }
  };

  const togglePopup = (): void => {
    open ? setOpen(false) : openPopup();
  };

  const openPopup = (): void => {
    if (ref && ref.current) {
      ref?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          if (py + h + 80 < windowHeight) {
            setPosition({ top: py + h - 40, left: px, width: w });
          } else {
            setPosition({ top: py + h - 135, left: px, width: w });
          }
        }
      );
    }
    setOpen(true);
  };

  const handleKeyDown = (e: any) => {
    e.native?.key === 'Enter' &&
      textInputValidate(text).success &&
      onSubmit(text);
  };

  return (
    <>
      <TouchableOpacity onPress={togglePopup} disabled={disabled} ref={ref}>
        <Image
          source={{ uri: SVGS.Comment, height: 16, width: 16 }}
          style={{ marginHorizontal: 3, opacity: disabled ? 0.4 : 1 }}
        />
      </TouchableOpacity>
      <Modal
        show={open}
        onHide={togglePopup}
        fullscreen
        centered
        style={{
          position: 'fixed',
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 99,
        }}
      >
        <View
          style={[
            styles.container,
            {
              backgroundColor: theme.dropDown.background,
              top: position.top + 40,
              left: position.left + position.width - wp(35),
            },
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text
              style={{
                ...theme.fontConfig.bold,
                color: theme.text.primary,
                fontSize: 12,
              }}
            >
              Comment
            </Text>
            <Text
              style={{
                ...theme.fontConfig.bold,
                color: colors.steelBlue.color,
                fontSize: 12,
              }}
              onPress={togglePopup}
            >
              Cancel
            </Text>
          </View>
          <View style={styles.inputBox}>
            <TextInput
              style={{ width: '100%' }}
              value={text}
              onKeyPress={handleKeyDown}
              onChangeText={onChangeText}
              ref={inputRef}
            />
            <TouchableOpacity
              onPress={() => {
                onSubmit(text.trim());
                togglePopup();
              }}
            >
              <Icon
                type={'antdesign'}
                name={'check'}
                color={colors.steelBlue.color}
                size={16}
              />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = EStyleSheet.create({
  container: {
    position: 'absolute',
    top: 20,
    right: 2,
    width: wp(35),
    border: '1px solid #C9CCD680',
    borderRadius: 4,
    zIndex: 99,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  inputBox: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#5281B080',
    flexDirection: 'row',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 10,
    marginTop: 8,
  },
});

export default ReturnCommentPopUp;
