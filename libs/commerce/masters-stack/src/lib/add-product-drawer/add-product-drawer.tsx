import React, { useContext, useState } from 'react';
import { StyleSheet, View, Text, Modal } from 'react-native';
import Drawer from 'react-modern-drawer';
import { ThemeContext } from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';

export interface AddProductDrawerProps {
  open: boolean;
  closeDrawer: () => void;
}

const AddProductDrawer: React.FC<AddProductDrawerProps> = ({
  open,
  closeDrawer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        <View
          style={[
            {
              backgroundColor: theme.drawer.header,
              flexDirection: 'row',
              justifyContent: 'space-between',
              padding: 20,
            },
          ]}
        >
          <Text
            style={[
              {
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                fontSize: 20,
              },
            ]}
          ></Text>
          {isHovered ? (
            <img
              src={SVGS.HoverActive}
              onMouseLeave={handlePressOut}
              onClick={() => closeDrawer()}
              style={{ cursor: 'pointer' }}
            />
          ) : (
            <img
              src={SVGS.Default}
              onMouseEnter={handlePressIn}
              onClick={() => closeDrawer()}
              style={{ cursor: 'pointer' }}
            />
          )}
        </View>
      </Drawer>
    </Modal>
  );
};

export default AddProductDrawer;
