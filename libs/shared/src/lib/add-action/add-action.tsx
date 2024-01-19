import React, { useContext } from 'react';
import { Text, TouchableOpacity } from 'react-native';
import { ThemeContext } from '../contexts/ThemeContext';
import Icon from 'react-native-easy-icon';
import { colors } from '../colors/colors';
import { SHARED_SVGS } from '../assets';

interface AddActionProps {
  value?: number | string | null;
  text?: string;
  onPress: () => void;
}

export const AddAction: React.FC<AddActionProps> = ({
  value = null,
  text = 'Assign',
  onPress,
}) => {
  const { theme } = useContext(ThemeContext);
  const [isHovered, setIsHovered] = React.useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  return value ? (
    <div
      onClick={onPress}
      style={{
        color: theme.secondary,
        ...theme.fontConfig.medium,
        fontSize: 14,
        textDecoration: 'underline',
        cursor: 'pointer',
      }}
    >
      {value}
    </div>
  ) : (
    <div
      onMouseEnter={handlePressIn}
      onMouseLeave={handlePressOut}
      style={{
        display: 'flex',
        gap: '4px',
        alignItems: 'center',
        cursor: 'pointer',
        // border: isHovered ? `1px solid ${theme.secondary}` : undefined,
      }}
      onClick={onPress}
    >
      <Icon
        type={'antdesign'}
        name={'pluscircle'}
        color={theme.secondary}
        size={16}
      />
      <Text
        style={[
          {
            color: theme.secondary,
            ...theme.fontConfig.medium,
            fontSize: 14,
          },
        ]}
      >
        {text}
      </Text>
    </div>
  );
};
