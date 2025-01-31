import { View, Image } from 'react-native';
import { PNGS } from '../assets';
import { Avatar } from '../common';
import { hash } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { TreeFilterKeys } from '@zonofi/seller-rtk-store';
import { FilterSelectionItemOptions } from '../types';

interface FilterItemIconProps {
  type: FilterSelectionItemOptions;
  value: string;
}

export const FilterItemIcon: React.FC<FilterItemIconProps> = ({
  type,
  value,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(value, backGrounds.length)];

  switch (type) {
    case TreeFilterKeys.Routes:
      return (
        <View
          style={[
            globalStyles.WH26,
            globalStyles.borderRd100,
            globalStyles.alCentJcCenter,
            { backgroundColor: bgColor },
          ]}
        >
          <Image
            //@ts-ignore
            source={PNGS.RouteFile}
            style={[globalStyles.threadFilterRoutes]}
            resizeMode="contain"
          />
        </View>
      );
    case TreeFilterKeys.Segments:
      return (
        <Avatar
          size={26}
          title={value}
          labelStyles={[
            globalStyles.ttHovesMedium10,
            { color: colors['lightTheme'].black },
          ]}
        />
      );

    default:
      return null;
  }
};
