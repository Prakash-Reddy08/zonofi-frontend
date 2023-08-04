import { TextInput, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';

interface SearchBarProps {
  placeholder: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ placeholder }) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexRowAlCenter,
        globalStyles.borderRd8,
        globalStyles.mL12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <Icon
        type="evilicon"
        name="search"
        size={25}
        style={[globalStyles.mH12]}
      />
      <TextInput
        placeholder={placeholder}
        style={[globalStyles.poppinMedium14, { padding: 10 }]}
      />
    </View>
  );
};
