import { colors, fontConfig } from '@zonofi/shared';
import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface GetStartedImageCardProps {
  image: string;
  title: string;
  content: string;
}

export const GetStartedImageCard: React.FC<GetStartedImageCardProps> = ({
  image,
  title,
  content,
}) => {
  return (
    <View style={styles.container}>
      <Image
        source={{ uri: image, height: 170, width: 140 }}
        style={{ alignSelf: 'center' }}
        resizeMode="center"
      />
      <Text style={styles.regular18}>{title}</Text>
      <Text style={styles.regular14}>{content}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.white.color,
    borderRadius: 8,
    justifyContent: 'center',
  },
  regular18: {
    fontSize: 18,
    color: colors.eerieBlack.teritiary,
    ...fontConfig.default.segoeRegular,
    lineHeight: 24,
  },
  regular14: {
    fontSize: 14,
    color: colors.gray.primary,
    ...fontConfig.default.segoeRegular,
    lineHeight: 20,
  },
});

export default GetStartedImageCard;
