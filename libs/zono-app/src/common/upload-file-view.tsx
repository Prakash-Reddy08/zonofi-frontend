import { TouchableOpacity } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SVGS } from '../assets';
import { Text } from '../common';

interface UploadFileViewProps {
  onUploadFilePress: () => void;
  title: string;
  icon?: React.ReactNode;
}

export const UploadFileView: React.FC<UploadFileViewProps> = ({
  onUploadFilePress = () => {},
  title = '',
  icon = <SVGS.UploadImage />,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onUploadFilePress}
      style={[
        globalStyles.pH12,
        globalStyles.pV60,
        globalStyles.borderRd12,
        globalStyles.borderWidth1plus,
        globalStyles.alCentJcCenter,
        {
          borderStyle: 'dashed',
          borderColor: colors['lightTheme'].lightAzure,
          backgroundColor: colors['lightTheme'].cerulean,
        },
      ]}
    >
      {icon}
      <Text
        style={[
          globalStyles.ttHovesMedium14,
          globalStyles.mT10,
          { color: colors['lightTheme'].blueRibbon },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
};
