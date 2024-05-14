import { View } from 'react-native';
import { Avatar } from '../../common';
import { globalStyles } from '../../styles';

interface Props {
  title?: string;
  children: JSX.Element;
  isOwn: boolean;
}
export const MessageItem: React.FC<Props> = ({ title, children, isOwn }) => {
  return (
    <View
      style={[
        globalStyles.flexRow,
        globalStyles.mV4,
        globalStyles.mH12,
        globalStyles.gap4,
        isOwn
          ? {
              justifyContent: 'flex-end',
            }
          : {
              justifyContent: 'flex-start',
            },
      ]}
    >
      {!isOwn && title && (
        <View
          style={[
            {
              justifyContent: 'flex-end',
            },
          ]}
        >
          <Avatar title={title} size={34} styles={[{ marginLeft: 0 }]} />
        </View>
      )}
      {children}
    </View>
  );
};
