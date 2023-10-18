import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { HoverablePopUp, ThemeContext } from '@zonofi/shared';
import { Hoverable } from 'react-native-web-hover';

type Props = {};

const RolesOptionMenu = (props: Props) => {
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
      icon={(highlight) => <>Test</>}
      maxWidth={250}
      //   onHoverContent={
      //     <View
      //       style={{
      //         paddingHorizontal: 8,
      //         paddingVertical: 2,
      //       }}
      //     >
      //       <Text
      //         style={[
      //           theme.fontConfig.regular,
      //           { color: theme.text.primary, fontSize: 14 },
      //         ]}
      //       >
      //         Profile
      //       </Text>
      //     </View>
      //   }
      onClickContent={
        <>
          <Item icon={<></>} text={'Rename Role'} onPress={() => {}} />
          <Item icon={<></>} text={'Delete Role'} onPress={() => {}} />
        </>
      }
    />
  );
};

export default RolesOptionMenu;
