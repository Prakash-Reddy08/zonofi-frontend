import { CustomHeader } from '@zonofi/seller-design-system';
import {
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { SupportUserList } from './supportUsersList';
import {
  TeamMember,
  getConfigByTableKey,
  getSearchKey,
  useAppSelector,
  useLazyGetUserSupportListQuery,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import './style.css';
import { AddUserAction } from './add-user-action';

export const SupportUsers: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const searchTerm = useAppSelector(getSearchKey);
  const [fetchsupportList, supportListResponse] =
    useLazyGetUserSupportListQuery();
  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));
  const [supportUserList, setSupportUserList] = React.useState<TeamMember[]>(
    []
  );
  const getSupportListData = () => {
    return Object.values(supportListResponse.data ?? {})?.filter(
      (user) => user.role === 'support'
    );
  };

  React.useEffect(() => {
    fetchsupportList('');
  }, []);

  React.useEffect(() => {
    if (supportListResponse.isSuccess) {
      setSupportUserList(getSupportListData);
    }
  }, [supportListResponse]);

  React.useEffect(() => {
    if (searchTerm && searchTerm?.length > 1 && supportUserList.length > 0) {
      setSupportUserList(
        supportUserList.filter(
          (item) =>
            item?.firstName
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.mobile
              ?.toLowerCase()
              ?.includes(searchTerm.toLocaleLowerCase()) ||
            item?.email?.toLowerCase()?.includes(searchTerm.toLocaleLowerCase())
        )
      );
    } else if (searchTerm?.length === 0) {
      setSupportUserList(getSupportListData());
    }
  }, [searchTerm]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      // style={{
      //   flex: 1,
      // }}
    >
      <LinearGradientCard
        cardStyle={{
          borderRadius: 4,
          marginHorizontal: 10,
          position: 'relative',
          zIndex: 0,
          marginTop: 10,
          width: '98.6%',
          height: '97.5%',
        }}
      >
        <View style={{ paddingVertical: 8, marginHorizontal: 12 }}>
          <CustomHeader
            heading={{ text: 'User' }}
            left={['heading']}
            right={['search', 'filter', 'break', 'other']}
            filter={{}}
            search={{
              searchData: [],
              handleKeyEnter: () => {},
              showSearchCard: false,
              placeholderText: 'Search by user, mobile number and email Id',
              searchKeyboardHandler: false,
            }}
            extraJSXElements={[<AddUserAction />]}
          />
        </View>
        {supportListResponse?.isUninitialized ||
        supportListResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <SupportUserList
            teamInvitesList={supportUserList}
            columnConfig={columnConfig}
          />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
