import {
  CreateReturnSearch,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import {
  dispatch,
  getConfigByTableKey,
  updateHeaderVisible,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, LinearGradientCard } from '@zonofi/shared';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { View } from 'react-native';
import { CustomHeader, EmptyView } from '@zonofi/seller-design-system';
import moment from 'moment';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';

export const ManualReturnScreen: React.FC = () => {
  const navigate = useNavigate();
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  // const getRowDataMap = () => {};

  // const columnConfig = UseTableConfigSelector('Orders');
  const columnConfig = useAppSelector(
    getConfigByTableKey('customerManualReturn')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const data = [];

  return (
    <View style={{ paddingHorizontal: 10, flex: 1, paddingBottom: 10 }}>
      <ReturnDetailsHeader
        status={'DRAFT'}
        isNew={true}
        isEmpty={true}
        isEdit={false}
        goBack={() => {
          dispatch(updateHeaderVisible(true));
          navigate(ROUTES.PRINCIPAL_RETURNS_SCREEN);
        }}
      />
      <ReturnDetailsSummary status={'draft'} />
      <LinearGradientCard
        cardStyle={{
          paddingHorizontal: 20,
          paddingVertical: 10,
          flex: 1,
          borderRadius: 4,
        }}
      >
        <CustomHeader
          left={['search']}
          right={['filter', 'calendar']}
          search={{ custom: <CreateReturnSearch /> }}
          filter={{ listInputItemOptions: [] }}
          calendar={{
            open: openCalender,
            setOpen: setOpenCalender,
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
          }}
        />
        <AllInclusiveTable columns={columns} data={data} />
        {_.isEmpty(data) ? (
          <EmptyView
            image={SVGS.NoSearchResults}
            header={'No Search Results Found.'}
            subHeader={' '}
          />
        ) : null}
      </LinearGradientCard>
    </View>
  );
};
