import {
  ReturnDetailsHeader,
  ReturnDetailsSummary,
} from '@zonofi/commerce-masters-stack';
import { dispatch, updateHeaderVisible } from '@zonofi/seller-rtk-store';
import { LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '../../../navigation';

export const ManualReturnScreen: React.FC = () => {
  const navigate = useNavigate();
  return (
    <LinearGradientCard>
      <ReturnDetailsHeader
        status={'DRAFT'}
        isNew={false}
        isEmpty={false}
        isEdit={false}
        goBack={() => {
          dispatch(updateHeaderVisible(true));
          navigate(ROUTES.PRINCIPAL_RETURNS_SCREEN);
        }}
      />
      <ReturnDetailsSummary status={'draft'} />
    </LinearGradientCard>
  );
};
