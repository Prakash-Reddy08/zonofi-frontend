import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, globalStyles } from '../../styles';
import { TopHeader } from '../../common';
import { Strings } from '../../constants';
import { IssueHeaderComponent } from './issue-header-component';
import {
  ThreadCustomerMemberList,
  ThreadMediaComponent,
} from '../thread-screen-details';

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
