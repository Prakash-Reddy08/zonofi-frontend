import React, { useContext, useRef, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { Modal } from 'react-bootstrap';
import { Image, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { SVGS } from '@zonofi/commerce-design-system';

interface ReplaceProductProps {}

export const ReplaceProduct: React.FC<ReplaceProductProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [open, setOpen] = useState(false);
  const ref = useRef(undefined) as any;
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 });
  const openSearch = () => {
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
          setPosition({ top: py + h - 40, left: px, width: w });
        }
      );
    }
    setOpen(true);
  };
  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          openSearch();
        }}
      >
        <Image source={{ uri: SVGS.DeleteIcon, height: 28, width: 28 }} />
      </TouchableOpacity>

      <Modal
        show={open}
        onHide={() => setOpen(false)}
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
            {
              backgroundColor: theme.dropDown.background,
              position: 'absolute',
              top: position.top + 30,
              left: position.left + position.width - wp(35),
              zIndex: 99,
            },
          ]}
        ></View>
      </Modal>
    </View>
  );
};
