import { ScrollView, View } from 'react-native';
import {
  ThreadCustomerMemberList,
  GroupHeaderComponent,
  Strings,
  ThreadMediaComponent,
  TopHeader,
  colors,
  globalStyles,
  ThreadLeaveComponent,
} from '@zonofi/zono-app';
import { useNavigation } from '@react-navigation/native';

export const GroupDetailsComponent: React.FC = () => {
  const navigation = useNavigation();
  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <View
      style={[
        globalStyles.flex1,
        globalStyles.mB12,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.ISSUE_DETAILS}
        onGoBack={onGoBack}
        headerTextStyle={[globalStyles.centerHeaderText]}
      />
      <ScrollView
        style={[globalStyles.mH12]}
        showsVerticalScrollIndicator={false}
      >
        <GroupHeaderComponent />
        <ThreadMediaComponent />
        <ThreadCustomerMemberList />
        {/* <ThreadLeaveComponent /> */}
      </ScrollView>
    </View>
  );
};
