import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { HoverablePopUp, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';

type Props = {
  setRolesOptionMenuOpen?: (param: boolean) => void;
  rolesOptionMenuOpen: boolean;
  setIsRenameRoleActive: (param: boolean) => void;
};

const RolesOptionMenu = (props: Props) => {
  const { setRolesOptionMenuOpen, rolesOptionMenuOpen, setIsRenameRoleActive } =
    props;
  const { theme } = useContext(ThemeContext);

  const getBackgroundColor = (hovered, theme) =>
    hovered
      ? theme.enableEdit
        ? theme.input.label
        : '#4481B41F'
      : 'transparent';

  const Item = ({ icon, text, onPress }) => (
    <Hoverable>
      {({ hovered }) => (
        <TouchableOpacity
          style={[
            {
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 8,
              paddingHorizontal: 12,
            },
            { backgroundColor: getBackgroundColor(hovered, theme) },
          ]}
          onPress={onPress}
        >
          {icon}
          <Text
            style={[
              theme.fontConfig.regular,
              { fontSize: 14, color: theme.text.primary },
            ]}
          >
            {text}
          </Text>
        </TouchableOpacity>
      )}
    </Hoverable>
  );
  return (
    <HoverablePopUp
      icon={(highlight) => (
        <Image
          resizeMode="contain"
          source={{ uri: SHARED_SVGS.KebabMenuIcon }}
          style={{
            height: 24,
            width: 24,
          }}
        />
      )}
      onClickEvent={() => {
        setRolesOptionMenuOpen(true);
      }}
      onClose={() => setRolesOptionMenuOpen(false)}
      maxWidth={250}
      onClickContent={
        <>
          <Item
            icon={<></>}
            text={'Rename Role'}
            onPress={() => {
              if (rolesOptionMenuOpen) {
                setRolesOptionMenuOpen(false);
                setIsRenameRoleActive(true);
              }
            }}
          />
          {/* <Item
            icon={<></>}
            text={'Delete Role'}
            onPress={() => {
              if (rolesOptionMenuOpen) setRolesOptionMenuOpen(false);
            }}
          /> */}
        </>
      }
    />
  );
};

export default RolesOptionMenu;
