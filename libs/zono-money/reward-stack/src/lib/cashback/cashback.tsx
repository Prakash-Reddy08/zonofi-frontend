import React from 'react';
import { logOut, updateBuyerWorkSpaceId } from '@zonofi/zono-money-store';
import { TouchableOpacity, Text } from 'react-native';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface CashbackProps {}

export const Cashback: React.FC<CashbackProps> = ({}) => {
  const dispatch = useDispatch();
  return (
    <TouchableOpacity
      onPress={() => {
        dispatch(logOut());
        dispatch(updateBuyerWorkSpaceId(''));
      }}
    >
      <Text style={{ color: 'white' }}>Cashback</Text>
    </TouchableOpacity>
  );
};

export default Cashback;
