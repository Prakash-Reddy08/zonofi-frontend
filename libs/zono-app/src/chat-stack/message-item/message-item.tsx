import { View } from 'react-native';
import { Avatar } from '../../common';
import { globalStyles } from '../../styles';

interface Props {
  title?: string;
  index: number;
  children: JSX.Element;
}
export const MessageItem: React.FC<Props> = ({ title, index, children }) => {
  const isOwn = index / 2 === 0 ? true : false;
  return (
    <View
      style={[
        isOwn
          ? globalStyles.flexRowAlFlexEndJcFlexStart
          : globalStyles.flexRowAlFlexStart,
        globalStyles.gap4,
      ]}
    >
      {isOwn && title && <Avatar title={title} size={34} />}
      {children}
    </View>
  );
};
