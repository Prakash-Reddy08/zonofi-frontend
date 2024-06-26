import { TouchableOpacity, ActivityIndicator } from 'react-native';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../styles';

interface DeleteButtonProps {
  loading: boolean;
  onDeleteRequest: () => void;
}

export const DeleteButton: React.FC<DeleteButtonProps> = ({
  loading,
  onDeleteRequest,
}) => {
  if (loading) {
    return <ActivityIndicator color={colors['lightTheme'].grey} size={20} />;
  }

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onDeleteRequest}
      style={[globalStyles.alCentJcCenter, globalStyles.height100]}
    >
      <Icon
        name="close"
        type="antdesign"
        color={colors['lightTheme'].grey}
        size={22}
      />
    </TouchableOpacity>
  );
};
