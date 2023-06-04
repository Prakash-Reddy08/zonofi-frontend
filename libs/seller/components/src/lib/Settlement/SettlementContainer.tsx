import React, { useState, useEffect, useContext } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import ZonoMoneyHeader from '../ZonoMoney/ZonoMoneyHeader';
import SettlementHeader from './SettlementTable/tableHeader';
import SettlementTable from './SettlementTable';
import moment from 'moment';
import useHomePage from '../Home/DateFilter/custom-hooks/getHomeScreen';
import { getFiscalDates } from '../Home/helpers';
import HeaderMain from './Header';
import {
  dispatch,
  getDateFilters,
  getWorkspaceId,
  SelectedDateFilterType,
  updateDateFilter,
  useAppSelector,
  useLazyGetPaymentSettlementsQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

const SettlementContainer = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const workspaceId = useAppSelector(getWorkspaceId);
  const [getSettlementListData, response] = useLazyGetPaymentSettlementsQuery();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [openDateRangePickerModal, setOpenDateRangePickerModal] =
    useState(false);

  const [pagination, setPagination] = useState({
    pageNo: 1,
    startRecord: 0,
    endRecord: 0,
    totalCount: 0,
  });
  const [searchText, setSearchText] = useState('');
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.SETTLEMENT];

  const { getSelectedDate } = useHomePage(date);
  const lastPage = Math.ceil(pagination.totalCount / 20);

  const getData = async () => {
    let obj = {
      startDate: `${
        ['This Year', 'Date Range'].includes(date.type)
          ? date.startDate
          : moment(date.startDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
      } 00:00:00`,
      endDate: `${
        ['This Year', 'Date Range'].includes(date.type)
          ? date.endDate
          : moment(date.endDate, 'DD/MM/YYYY').format('YYYY-MM-DD')
      } 23:59:59`,
      pageSize: 20,
      pageNo: pagination.pageNo,
      sellerWorkspaceId: workspaceId,
      includePayments: true,
      searchKey: searchText?.trim(),
    };
    try {
      await getSettlementListData(obj);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setPagination({
        ...pagination,
        startRecord: response?.data?.startRecord,
        endRecord: response?.data?.endRecord,
        totalCount: response?.data?.total,
      });
    }
  }, [response]);

  const getDateRangeString = () => {
    if (date?.startDate && date?.endDate) {
      return `${date?.startDate} - ${date?.endDate}`;
    } else {
      return '';
    }
  };

  const getDateSelectedId = (dateSelectedId) => {
    dateSelectedId !== 'Date Range' &&
      setPagination({ ...pagination, pageNo: 1 });
    getSelectedDate(
      dateSelectedId,
      setOpenDateRangePickerModal,
      updateSettlementFilterInfo,
      openDateRangePickerModal,
      getFiscalDates
    );
  };

  const updateSettlementFilterInfo = (startDate, endDate, selectedId) => {
    dispatch(
      updateDateFilter({
        segment: SelectedDateFilterType.SETTLEMENT,
        startDate: startDate,
        endDate: endDate,
        type: selectedId,
      })
    );
  };
  const onNextPage = () => {
    if (pagination.pageNo < pagination.totalCount / lastPage) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo + 1,
      });
    }
  };

  const onPreviousPage = () => {
    if (pagination.pageNo > 1) {
      setPagination({
        ...pagination,
        pageNo: pagination.pageNo - 1,
      });
    }
  };

  useEffect(() => {
    getData();
  }, [pagination.pageNo, date, searchText]);
  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        overflow: 'hidden',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <ZonoMoneyHeader />
        <View
          style={{
            width: '59%',
            justifyContent: 'center',
            zIndex: -1,
          }}
        >
          <HeaderMain
            searchText={searchText}
            setSearchText={setSearchText}
            isSearchOpen={isSearchOpen}
            setIsSearchOpen={setIsSearchOpen}
            setOpenDateRangePickerModal={setOpenDateRangePickerModal}
            date={date}
            getDateRangeString={getDateRangeString}
            getDateSelectedId={getDateSelectedId}
            openDateRangePickerModal={openDateRangePickerModal}
            pagination={pagination}
            setPagination={setPagination}
            updateSettlementFilterInfo={updateSettlementFilterInfo}
          />
        </View>
      </View>

      <SettlementHeader
        onNextPage={onNextPage}
        onPreviousPage={onPreviousPage}
        pagination={pagination}
        setPagination={setPagination}
      />

      {response?.isFetching ? (
        <View style={{ marginTop: '21%' }}>
          <ActivityIndicator size="large" color="#fff" />
        </View>
      ) : (
        <SettlementTable
          data={response.data?.settlements}
          isloading={response.isFetching}
        />
      )}
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    height: '7.75%',
    flexDirection: 'row',
    zIndex: 9999,
    width: '98.5%',
    marginTop: 10,
    marginLeft: 10,
    borderRadius:'4px',
  },
});

export default SettlementContainer;
