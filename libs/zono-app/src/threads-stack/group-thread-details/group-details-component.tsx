import { ScrollView, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, globalStyles } from '../../styles';
import { TopHeader } from '../../common';
import { Strings } from '../../constants';
import { GroupHeaderComponent } from './group-header-component';
import {
  ThreadCustomerMemberList,
  ThreadMediaComponent,
} from '../thread-screen-details';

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
        headerText={Strings.THREAD_DETAILS}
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
