import { CustomHeader } from '@zonofi/seller-design-system';
import {
  LinearGradientCard,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { SupportUserList } from './supportUsersList';
import {
  getConfigByTableKey,
  useAppSelector,
  useLazyGetUserSupportListQuery,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface SupportUsers {}
export const SupportUsers: React.FC<SupportUsers> = () => {
  const [fetchsupportList, supportListResponse] =
    useLazyGetUserSupportListQuery();
  const columnConfig = useAppSelector(getConfigByTableKey('supportUser'));

  console.log('support user => ', supportListResponse?.data);
  React.useEffect(() => {
    fetchsupportList('');
  }, []);

  const [openDrawer, setModal] = React.useState<boolean>(false);
  const { theme } = useContext(ThemeContext);

  const supportUserStyle: Record<string, React.CSSProperties> = {
    addUserText: {
      fontFamily: theme.fontConfig.regular.fontFamily,
      fontWeight: '600',
      fontSize: 16,
      color: theme.secondary,
    },
  };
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
            search={{ searchData: [] }}
            extraJSXElements={[
              <div
                style={supportUserStyle.addUserText}
                onClick={() => setModal(true)}
                className='hover'
              >
                + Add New User
              </div>,
            ]}
          />
        </View>
        {supportListResponse?.isUninitialized ||
        supportListResponse?.isLoading ? (
          <TableSkeleton columnCount={Object?.keys(columnConfig)?.length} />
        ) : (
          <SupportUserList
            teamInvitesList={Object.values(supportListResponse.data)}
            columnConfig={columnConfig}
          />
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};
