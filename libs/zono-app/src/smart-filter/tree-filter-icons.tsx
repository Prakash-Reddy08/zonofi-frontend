import { View, Image } from 'react-native';
import { PNGS } from '../assets';
import { Avatar } from '../common';
import { hash } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { TreeInputItemOptions } from '@zonofi/seller-rtk-store';

interface TreeFilterIconsProps {
  treeInputKey: TreeInputItemOptions;
  value: string;
}

export const TreeFilterIcons: React.FC<TreeFilterIconsProps> = ({
  treeInputKey,
  value,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const bgColor = backGrounds[hash(value, backGrounds.length)];

  switch (treeInputKey) {
    case TreeInputItemOptions.threadRoutes:
      return (
        <View
          style={[
            globalStyles.WH26,
            globalStyles.borderRd100,
            globalStyles.mR8,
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

    case TreeInputItemOptions.threadSegments:
      return (
        <Avatar
          size={26}
          styles={[globalStyles.mR8]}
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
