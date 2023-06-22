import { View } from "react-native";
import React from 'react';


interface TexWithImageProps {
  title: string;
  image: any;
}


//TODO : REVAMPED
export const TexWithImage: React.FC<TexWithImageProps> = ({
  title,
  image
}) => {
  return (
    <View>
      {title}
      {image}
    </View>
  );
};
