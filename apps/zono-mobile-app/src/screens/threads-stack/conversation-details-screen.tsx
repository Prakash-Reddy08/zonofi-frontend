import {
  ConversationData,
  getCurrentConversation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  colors,
  ScreenWrapper,
  ThreadsStackNavProps,
  TopHeader,
} from '@zonofi/zono-app';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation }) => {
  const currentConversation = useAppSelector(getCurrentConversation);
  const { customerName = '' } = currentConversation as ConversationData;

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={{ backgroundColor: colors['lightTheme'].cloudedPearl }}
      backgroundColor={colors['lightTheme'].white}
    >
      <TopHeader
        headerText={customerName}
        onGoBack={handleGoBack}
        onClikInfoIcon={() => {}}
        onshowCallClick={() => {}}
        onWhatsAppClick={() => {}}
        showActionsStyle={{ gap: 0 }}
        titleTruncateLength={35}
      />
    </ScreenWrapper>
  );
};
