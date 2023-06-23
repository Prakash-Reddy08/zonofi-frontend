import { TouchableOpacity, View } from 'react-native';
import React from 'react';

interface TexWithImageProps {
  title: string;
  image: any;
  navigate?: () => void;
  isHyperLink?: boolean;
}

//TODO : REVAMPED
export const TexWithImage: React.FC<TexWithImageProps> = ({
  title,
  image,
  navigate,
  isHyperLink,
}) => {
  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          navigate && navigate();
        }}
      >
        {title}
      </TouchableOpacity>
      {image}
    </View>
  );
};
