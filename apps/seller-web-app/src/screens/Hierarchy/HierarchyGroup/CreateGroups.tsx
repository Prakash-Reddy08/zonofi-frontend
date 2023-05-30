import React, { useContext } from 'react';
import { Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { CreateGroups } from '@zonofi/seller-components';
import { ThemeContext } from '@zonofi/shared';

const CreateGroupsLayout = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <CreateGroups {...props} />
    </LinearGradient>
  );
};

export default CreateGroupsLayout;
