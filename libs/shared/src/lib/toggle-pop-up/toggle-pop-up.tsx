import _ from 'lodash';
import React, { useContext, useRef, useState } from 'react';
import { View, Text } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import Popup from 'reactjs-popup';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';

interface TogglePopUpProps {
  heading?: string;
  value: any;
}
export const TogglePopUp: React.FC<TogglePopUpProps> = ({ heading, value }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const popupRef = useRef() as any;
  const [modal, setModal] = useState(false);
  return !_.isNull(value) && !_.isUndefined(value) && value?.length > 1 ? (
    <Popup
      ref={popupRef}
      trigger={
        <View style={{ marginTop: 5, marginLeft: 4 }}>
          <Icon
            name="info"
            type="foundation"
            size={16}
            color={modal ? '#4481B4' : colors.manatee.color}
          />
        </View>
      }
      open={modal}
      onOpen={() => setModal(true)}
      on={['focus', 'hover']}
      onClose={() => setModal(false)}
      position={['bottom right', 'bottom right']}
      contentStyle={{ zIndex: 420000 }}
    >
      <View
        style={{
          backgroundColor: theme?.menu?.background,
          borderColor: theme.enableEdit ? 'transparent' : '#DFE0E0',
          height: 'auto',
          width: 'auto',
          shadowColor: '#00000029',
          shadowOffset: {
            width: 0,
            height: 3,
          },
          flexDirection: 'column',
          shadowOpacity: 0.6,
          shadowRadius: 6,
          padding: 10,
          borderRadius: 6,
        }}
      >
        {heading && (
          <Text
            style={[
              {
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            {heading}
          </Text>
        )}
        <Text
          style={{
            color: '#808285',
            fontSize: 14,
            marginTop: 3,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {value}
        </Text>
      </View>
    </Popup>
  ) : null;
};
