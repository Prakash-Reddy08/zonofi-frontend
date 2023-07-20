import {
  CreateReturnSearch,
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import { LinearGradientCard } from '@zonofi/shared';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';
import { View } from 'react-native';
import { CustomHeader } from '@zonofi/seller-design-system';
import moment from 'moment';

export const ManualReturnScreen: React.FC = () => {
  const navigate = useNavigate();
  const [openCalender, setOpenCalender] = useState(false);
  const [dateSelectionRange, setDateSelectionRange] = useState({
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  });

  return (
    <View style={{ paddingHorizontal: 10 }}>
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
        cardStyle={{ paddingHorizontal: 20, paddingVertical: 10, flex: 1 }}
      >
        <CustomHeader
          left={['other']}
          right={['filter', 'calendar']}
          extraJSXElements={[<CreateReturnSearch />]}
          filter={{ listInputItemOptions: [] }}
          calendar={{
            open: openCalender,
            setOpen: setOpenCalender,
            dateSelectionRange: dateSelectionRange,
            setDateSelectionRange: setDateSelectionRange,
          }}
        />
      </LinearGradientCard>
    </View>
  );
};
