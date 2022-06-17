import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { heightPercentageToDP as hp} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface GradientBorderCardProps {
  firstColor: string;
  secondColor: string;
  borderRadius: number;
  borderWidth: number;
  children: React.ReactNode;
}

export const GradientBorderCard: React.FC<GradientBorderCardProps> = ({
  firstColor,
  secondColor,
  borderRadius,
  borderWidth,
  children,
}) => {
  return (
    <LinearGradient
      colors={[firstColor, secondColor]}
      style={{ padding: borderWidth, borderRadius: borderRadius, marginVertical: hp(3) }}
    >
      {children}
    </LinearGradient>
  );
};

export default GradientBorderCard;
