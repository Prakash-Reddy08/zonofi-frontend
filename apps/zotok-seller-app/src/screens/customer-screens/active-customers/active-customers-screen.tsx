import './active-customers-screen.scss';
import React from 'react';
import { View, SVGS, Header } from '@zonofi/zotok-app';
import moment from 'moment';

export const ActiveCustomersScreen: React.FC = () => {
  return (
    <View>
      <Header
        title={'Active Customers'}
        subtitle={moment().format('DD MMM YYYY')}
        onDrawerPress={() => {}}
        rightIcons={[SVGS.CalenderIcon]}
        onRightPress={(icon) => {}}
      />
    </View>
  );
};
