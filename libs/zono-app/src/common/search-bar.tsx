import { TextInput, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';

interface SearchBarProps {
  placeholder: string;
  placeHolderStyle?: Object[];
  containerStyle?: Object[];
  crossIcon?: boolean;
  onCrossIconPress?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder,
  placeHolderStyle = [globalStyles.poppinMedium14, { padding: 10 }],
  containerStyle = [],
  crossIcon = false,
  onCrossIconPress,
}) => {
  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.borderRd8,
        globalStyles.mL12,
        { backgroundColor: colors['lightTheme'].secondary },
        ...containerStyle,
      ]}
    >
      <View style={[globalStyles.flexRowAlCenter]}>
        <Icon
          type="evilicon"
          name="search"
          size={25}
          style={[globalStyles.mH8]}
        />
        <TextInput
          placeholder={placeholder}
          style={placeHolderStyle}
          onChangeText={(text) => dispatch(updateSearchKey(text))}
        />
      </View>
      {crossIcon && (
        <TouchableOpacity onPress={onCrossIconPress}>
          <Icon
            type="antdesign"
            name="closecircle"
            size={18}
            style={[globalStyles.mH4]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};
