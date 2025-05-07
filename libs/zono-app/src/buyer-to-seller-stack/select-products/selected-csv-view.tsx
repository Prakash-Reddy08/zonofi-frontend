import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../assets';

interface SelectedCSVViewComponentProps {
  onCrossPress: () => void;
}

export const SelectedCSVViewComponent: React.FC<
  SelectedCSVViewComponentProps
> = ({ onCrossPress }) => {
  return (
    <View
      style={[
        globalStyles.borderWidth1,
        globalStyles.borderRd12,
        { borderColor: colors['lightTheme'].textSecondaryGRey },
      ]}
    >
      <TouchableOpacity
        style={[
          globalStyles.posAbsolute,
          globalStyles.posTop8,
          globalStyles.posRight8,
          { zIndex: 999 },
        ]}
        onPress={onCrossPress}
      >
        <View
          style={[
            globalStyles.p4,
            globalStyles.alCentJcCenter,
            globalStyles.borderRd50,
            { backgroundColor: colors['lightTheme'].babyBlue },
          ]}
        >
          <Icon
            type={'antdesign'}
            name={'close'}
            size={15}
            color={colors['lightTheme'].black}
          />
        </View>
      </TouchableOpacity>
      <View
        style={[
          globalStyles.flex1,
          globalStyles.flexColAlCenterJcCenter,
          globalStyles.pH26,
          globalStyles.pV35,
        ]}
      >
        <SVGS.CSVfile
          //@ts-ignore
          width={100}
          height={100}
          fill={colors['lightTheme'].black}
        />
      </View>
    </View>
  );
};
