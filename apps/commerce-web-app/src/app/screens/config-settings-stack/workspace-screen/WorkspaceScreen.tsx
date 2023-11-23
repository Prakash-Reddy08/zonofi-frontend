import { View, StyleSheet } from 'react-native';
import React, { useContext, useState } from 'react';
import {
  LoadingSpinner,
  ThemeContext,
  LinearGradientCard,
} from '@zonofi/shared';
import { v4 } from 'uuid';
import {
  useAppSelector,
  Hierarchy,
  getWorkspaceId,
  useLazyGetConfigSchemaQuery,
  useLazyGetConfigDetailsQuery,
  ConfigModule,
  getSearchActive,
  getSearchKey,
} from '@zonofi/seller-rtk-store';
import {
  WorkspaceList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { CustomHeader, CustomHeaderProps } from '@zonofi/seller-design-system';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface workspaceData {
  id: string;
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}

interface Selected {
  id: string;
  title: string;
}

export const WorkspaceScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const searchText = useAppSelector(getSearchKey);
  const isSearchOpen = useAppSelector(getSearchActive);
  const [data, setData] = useState<workspaceData[]>([]);
  const [selectedData, setSelectedData] = useState<Selected>();
  const [filteredData, setFilteredData] = useState<workspaceData[]>([]);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getConigDetails, configDetailsRes] = useLazyGetConfigDetailsQuery();
  const [getSchema, schemaResonse] = useLazyGetConfigSchemaQuery();
  const [filters, setFilters] = useState<CustomHeaderProps>();
  const loggedInUserType = useGetLoggedInUserType();

  React.useEffect(() => {
    setFilters({
      heading: { text: Hierarchy.WORKSPACE },
      left: ['heading'],
      right: loggedInUserType === 'principal' ? ['search'] : [],
      search: {
        handleKeyEnter: handleKeyEnter,
      },
    });
  }, [isSearchOpen]);

  const getSelectedDay = (date: string) => {
    const DATE = date?.split('T')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')}`;
    } else {
      return '';
    }
  };

  const onOpenDrawer = (data: workspaceData) => {
    setSelectedId(data.id);
    setOpen(true);
    setSelectedData({ id: data?.id, title: data?.moduleName });
  };

  const onCloseDrawer = () => {
    setOpen(false);
  };

  const handleKeyEnter = () => {
    const filteredData = data.filter((x) =>
      x.moduleName.toLowerCase().replace(' ', '').includes(searchText)
    );

    const newData = filteredData?.length === 0 ? data : filteredData;
    setFilteredData(newData);
  };

  React.useEffect(() => {
    handleKeyEnter();
  }, [searchText]);

  const getActiveSetting = (module: string, activeSettings) => {
    const workspaceData: workspaceData = {
      id: v4(),
      moduleName: module,
      activeSettings: `${activeSettings ?? 0} settings`,
      lastUpdated: '-',
    };

    if (activeSettings > 0) {
      const configDetailsRes = getConigDetails({
        workspaceId: workspaceId,
        module: module as ConfigModule,
        rollback: false,
      });
      configDetailsRes?.then((x) => {
        if (x?.data) {
          workspaceData.lastUpdated = getSelectedDay(x?.data.updatedDate);
        }
      });
    }
    return workspaceData;
  };

  React.useEffect(() => {
    setIsLoading(true);
    getSchema({ workspaceId });
  }, []);

  React.useEffect(() => {
    if (schemaResonse?.data) {
      let workspaceData: workspaceData[] = [];
      schemaResonse?.data?.forEach((x) => {
        const workspace = getActiveSetting(x.module, Object.keys(x).length - 1);
        workspaceData = [...workspaceData, workspace];
      });
      setData(workspaceData);
      setIsLoading(false);
    } else {
      setIsLoading(false);
    }
  }, [schemaResonse]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      {isLoading ? (
        <View style={{ height: '100vh' }}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <>
          <LinearGradientCard cardStyle={styles.cardStyle}>
            <View style={{ paddingHorizontal: 20, paddingVertical: 8 }}>
              <CustomHeader {...filters} />
            </View>
            <WorkspaceList
              data={filteredData?.length > 0 ? filteredData : data}
              onOpenDrawer={onOpenDrawer}
            />
          </LinearGradientCard>
          <ConfigSettingsDrawer
            open={open}
            onClose={onCloseDrawer}
            selectedId={selectedId}
            details={selectedData}
            hierarchy={Hierarchy.WORKSPACE}
          />
        </>
      )}
    </LinearGradient>
  );
};

export default WorkspaceScreen;

const styles = StyleSheet.create({
  cardStyle: {
    flex: 1,
    justifyContent: 'space-between',
    width: '99%',
    height: '98%',
    borderRadius: 4,
    marginHorizontal: 10,
    marginBottom: 10,
    marginTop: 10,
  },
});
