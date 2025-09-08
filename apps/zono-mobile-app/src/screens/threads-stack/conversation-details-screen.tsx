import {
  ConversationData,
  getCurrentConversation,
  getWorkspaceId,
  TagsIcon,
  TagsKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  colors,
  Divider,
  findStatusCategory,
  globalStyles,
  ScreenWrapper,
  StatusClassMap,
  ThreadsStackNavProps,
  TopHeader,
  Text,
  TagClassMap,
  findTagType,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import { ScrollView, View } from 'react-native';

export const ConversationDetailsScreen: React.FC<
  ThreadsStackNavProps<'ConversationDetailsScreen'>
> = ({ navigation }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentConversation = useAppSelector(getCurrentConversation);
  const {
    conversationId = '',
    customerName = '',
    status = '',
    summary = '',
    metadata: { assignedTo = [], tags = [] },
  } = currentConversation as ConversationData;

  const handleGoBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const statusClass = StatusClassMap[findStatusCategory(status)];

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
      <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />
      <ScrollView>
        {currentConversation && (
          <View
            style={[
              globalStyles.p20,
              globalStyles.gap16,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                { color: statusClass.color },
              ]}
            >
              {startCase(status)}
            </Text>
            <View
              style={[
                globalStyles.borderBWith1,
                {
                  borderStyle: 'dashed',
                  borderColor: colors['lightTheme'].ashGray,
                },
              ]}
            />
            {summary && (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  { color: colors['lightTheme'].jetBlack },
                ]}
              >
                {summary}
              </Text>
            )}
            {tags.length > 0 && (
              <View
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.mT4,
                  globalStyles.gap6,
                ]}
              >
                {tags?.map((tag, index) => {
                  const tagKey = TagClassMap[findTagType(tag)];

                  return (
                    <View
                      key={index}
                      style={[
                        globalStyles.pH6,
                        globalStyles.pV2,
                        globalStyles.borderRd4,
                        { backgroundColor: tagKey.backgroundColor },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesDemiBold12,
                          { color: tagKey.color },
                        ]}
                      >
                        {TagsIcon[tagKey?.key as TagsKey]}{' '}
                        {startCase(camelCase(tag))}
                      </Text>
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
};
