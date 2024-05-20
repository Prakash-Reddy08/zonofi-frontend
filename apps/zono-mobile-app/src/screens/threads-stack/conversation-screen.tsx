import { useNavigation } from '@react-navigation/native';
import {
  dispatch,
  getCurrentChannel,
  store,
  updateCurrentChannel,
} from '@zonofi/seller-rtk-store';
import {
  MessageList,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { View } from 'react-native';

export const ConversationScreen: React.FC = () => {
  const channel = getCurrentChannel(store.getState());
  const { channelName, customers = [], teamMembers = [] } = channel;
  const subHeaderText = `${customers.length + teamMembers.length} Members`;
  const navigation = useNavigation();
  const onGoBack = () => {
    dispatch(updateCurrentChannel(''));
    navigation.canGoBack && navigation.goBack();
  };

  return (
    <View style={globalStyles.flex1}>
      <TopHeader
        headerText={channelName}
        subHeaderText={subHeaderText}
        onGoBack={onGoBack}
        showInfoIcon={true}
        onClikInfoIcon={() => navigation.navigate(ZONOAPPROUTES.Thread_Details)}
      />

      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].white,
            borderTopLeftRadius: 16,
            borderTopRightRadius: 16,
          },
        ]}
      >
        <MessageList />
      </View>
    </View>
  );
};
