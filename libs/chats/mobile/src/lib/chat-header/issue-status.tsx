import {
  StyleProp,
  StyleSheet,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { Text } from '../text';
import { IssueStatus as IssueStatusEnum } from '@zonofi/seller-rtk-store';
import { ChatSVGS, chatStyles } from '@zonofi/chats-common';
import { conversationStyles } from '../styles';
import { colors } from '@zonofi/common';

interface Props {
  status: IssueStatusEnum;
  containerStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

export const IssueStatus: React.FC<Props> = ({
  status,
  containerStyle,
  textStyle,
}) => {
  const statusStyle = getIssueStatusStyle(status);

  return (
    <View
      style={[
        styles.container,
        conversationStyles.flexRowAlCenter,
        containerStyle,
        {
          backgroundColor: statusStyle.bg,
        },
      ]}
    >
      {statusStyle.icon}
      <Text
        style={[
          conversationStyles.flexRowAlCenter,
          chatStyles.fontMedium12Secondary,
          textStyle,
          {
            color: statusStyle.color,
          },
        ]}
      >
        {status}
      </Text>
    </View>
  );
};

const getIssueStatusStyle = (status: IssueStatusEnum) => {
  switch (status) {
    case IssueStatusEnum.ASSIGNED:
      return {
        color: colors.blue,
        bg: colors.blue10,
        icon: <ChatSVGS.VerifiedAccount />,
      };
    case IssueStatusEnum.OPEN:
      return {
        color: colors.orange90,
        bg: colors.orange10,
        icon: <ChatSVGS.BrownSpinner />,
      };
    case IssueStatusEnum.CLOSED:
      return {
        color: colors.green90,
        bg: colors.green10,
        icon: <ChatSVGS.CheckMark />,
      };
    default:
      return {
        color: colors.green90,
        bg: colors.green10,
        icon: <ChatSVGS.CheckMark />,
      };
  }
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 4,
    gap: 4,
  },
});
