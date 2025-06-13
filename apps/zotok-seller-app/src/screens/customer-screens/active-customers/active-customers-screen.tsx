import './active-customers-screen.scss';
import React from 'react';
import { View, Text, SVGS, TouchableOpacity } from '@zonofi/zotok-app';
import moment from 'moment';

export const ActiveCustomersScreen: React.FC = () => {
  return (
    <View className="active-customers-header-container" flexDirection="row">
      <View
        className="active-customers-header-container-left"
        flexDirection="row"
      >
        <TouchableOpacity>
          <img src={SVGS.DrawerIcon} />
        </TouchableOpacity>
        <View>
          <Text className="active-customers-header-text font-semibold">
            {'Active Customers'}
          </Text>
          <Text className="active-customers-header-subtext font-regular">
            {moment().format('DD MMM YYYY')}
          </Text>
        </View>
      </View>
      <TouchableOpacity className="active-customers-header-container-right">
        <img src={SVGS.CalenderIcon} />
      </TouchableOpacity>
    </View>
  );
};
