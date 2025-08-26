import { View, StyleSheet } from 'react-native';
import React, { useContext, useState, useMemo, useEffect } from 'react';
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
  getConfigByTableKey,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import {
  WorkspaceList,
  ConfigSettingsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import moment from 'moment';
import _ from 'lodash';
import LinearGradient from 'react-native-linear-gradient';
import { CustomHeader, CustomHeaderProps } from '@zonofi/seller-design-system';
import EStyleSheet from 'react-native-extended-stylesheet';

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
  const [getConigDetails, conigDetailsResponse] =
    useLazyGetConfigDetailsQuery();
  const [getSchema, schemaResonse] = useLazyGetConfigSchemaQuery();
  const [filters, setFilters] = useState<CustomHeaderProps>();
  const loggedInUserType = useGetLoggedInUserType();
  const columnConfig = useAppSelector(getConfigByTableKey('workspace'));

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
    const TIME = date?.split('T')[1]?.split('.')[0];
    if (!_.isUndefined(DATE)) {
      return `${moment(date, 'YYYY-MM-DD').format('Do MMM, YYYY')} ${
        moment(TIME, 'HH:mm').format('hh:mm A') || ''
      }`;
    } else {
      return '';
    }
  };

  const onOpenDrawer = (data: workspaceData) => {
    setSelectedData({ id: data?.id, title: data?.moduleName });
    setSelectedId(data.id);
    setOpen(true);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedData({ id: '', title: '' });
  };

  const handleKeyEnter = () => {
    const filteredData = data.filter((x) =>
      x.moduleName.toLowerCase().replace(' ', '').includes(searchText),
    );

    const newData = filteredData?.length === 0 ? data : filteredData;
    setFilteredData(newData);
  };

  React.useEffect(() => {
    handleKeyEnter();
  }, [searchText]);

  React.useEffect(() => {
    setIsLoading(true);
    getSchema({ workspaceId });
  }, []);

  const response = useMemo(async () => {
    const getLastUpdatedDate = async (activeSettings, module) => {
      if (activeSettings > 0) {
        const date = await getConigDetails({
          workspaceId: workspaceId,
          module: module as ConfigModule,
          rollback: false,
        })
          .unwrap()
          .then((x) => {
            return getSelectedDay(x.updatedDate);
          })
          .catch((e) => '-');
        return date;
      } else return '-';
    };
    if (schemaResonse?.data && schemaResonse?.isSuccess) {
      const workspaceData: Promise<workspaceData>[] = schemaResonse?.data?.map(
        async (x) => {
          const activeSettings = Object.keys(x ?? {}).length - 1;
          const value = await getLastUpdatedDate(activeSettings, x.module);
          const data: workspaceData = {
            id: v4(),
            moduleName: x.module,
            activeSettings: `${activeSettings} settings`,
            lastUpdated: value,
          };
          return data;
        },
      );
      const resolvedData = await Promise.all(workspaceData);
      setIsLoading(false);
      return resolvedData;
    } else {
      if (schemaResonse?.isError || conigDetailsResponse?.isError) {
        setIsLoading(false);
      }
      return [];
    }
  }, [schemaResonse]);

  useEffect(() => {
    response.then((resolvedData) => {
      setData(resolvedData);
    });
  }, [response]);

  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      <LinearGradientCard cardStyle={styles.cardStyle}>
        {isLoading ? (
          <View style={{ height: '100%' }}>
            <LoadingSpinner size={'large'} />
          </View>
        ) : (
          <>
            <View style={{ paddingVertical: 8, marginHorizontal: 20 }}>
              <CustomHeader {...filters} />
            </View>
            <WorkspaceList
              data={filteredData?.length > 0 ? filteredData : data}
              columnConfig={columnConfig}
              onOpenDrawer={onOpenDrawer}
            />
            {open && (
              <ConfigSettingsDrawer
                open={open}
                onClose={onCloseDrawer}
                selectedId={selectedId}
                details={selectedData}
                hierarchy={Hierarchy.WORKSPACE}
              />
            )}
          </>
        )}
      </LinearGradientCard>
    </LinearGradient>
  );
};

export default WorkspaceScreen;

const styles = EStyleSheet.create({
  cardStyle: {
    marginLeft: 10,
    marginTop: 10,
    width: '98.6%',
    height: '99%',
    borderRadius: 4,
    position: 'relative',
    zIndex: 0,
  },
});
