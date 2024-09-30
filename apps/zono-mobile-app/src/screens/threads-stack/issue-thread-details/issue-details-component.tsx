import { ScrollView, View } from 'react-native';
import {
  IssueHeaderComponent,
  Strings,
  ThreadCustomerMemberList,
  ThreadLeaveComponent,
  ThreadMediaComponent,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import { useNavigation } from '@react-navigation/native';

export const IssueDetailsComponent: React.FC = () => {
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
        <IssueHeaderComponent />
        <ThreadMediaComponent />
        <ThreadCustomerMemberList />
        {/* <ThreadLeaveComponent /> */}
      </ScrollView>
    </View>
  );
};
