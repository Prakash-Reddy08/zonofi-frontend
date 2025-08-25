import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface IHeaderAction {
  icon: React.JSX.Element;
  onPress: () => void;
}

interface HeaderProps {
  actions: IHeaderAction[];
}

export const Header: React.FC<HeaderProps> = ({ actions }) => {
  const { top: topInsets } = useSafeAreaInsets();
  return (
    <View
      style={[
        globalStyles.flexRowJcSpaceBetn,
        globalStyles.pH16,
        globalStyles.flex1,
        {
          backgroundColor: colors['lightTheme'].black,
          paddingTop: topInsets + 5,
        },
      ]}
    >
      {actions.map((action, index) => (
        <TouchableOpacity
          key={index}
          activeOpacity={0.6}
          onPress={action.onPress}
        >
          {action.icon}
        </TouchableOpacity>
      ))}
    </View>
  );
};
