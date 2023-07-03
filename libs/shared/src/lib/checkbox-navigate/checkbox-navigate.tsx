import { TouchableOpacity, View, Text } from 'react-native';
import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';

interface CheckboxNavigateProps {
  title: string;
  image: any;
  navigate?: () => void;
  isHyperLink?: boolean;
}

//TODO : REVAMPED
export const CheckboxNavigate: React.FC<CheckboxNavigateProps> = ({
  title,
  image,
  navigate,
  isHyperLink,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(title, image, navigate, isHyperLink, 'checkbox navigate');

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      {image}
      <TouchableOpacity
        onPress={() => {
          navigate && navigate();
        }}
      >
        <Text
          style={{
            ...(isHyperLink
              ? {
                  color: theme.table.underline,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  textDecorationLine: 'underline',
                  cursor: 'pointer',
                }
              : {}),
          }}
        >
          {title}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
