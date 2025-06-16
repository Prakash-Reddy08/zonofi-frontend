import './active-customers-screen.scss';
import React, { useState } from 'react';
import { View, SVGS, Header, Text, TouchableOpacity } from '@zonofi/zotok-app';
import moment from 'moment';

export const ActiveCustomersScreen: React.FC = () => {
  const [showCalender, setShowCalender] = useState<boolean>(false);

  return (
    <View className="active-customers-container">
      <Header
        title={'Active Customers'}
        subtitle={moment().format('DD MMM YYYY')}
        onDrawerPress={() => {}}
        rightIcons={[SVGS.CalenderIcon]}
        onRightPress={(index) => {
          if (index === 0) {
            setShowCalender(true);
          }
        }}
      />

      {showCalender && (
        <>
          <View className="active-customers-overlay" />
          <View className="active-customers-calender-container">
            <View className="active-customers-calender-container-bar" />
            <View
              flexDirection="row"
              className="active-customers-calender-header-view"
            >
              <TouchableOpacity onPress={() => setShowCalender(false)}>
                <Text className="active-customers-calender-header-view-text font-semibold">
                  {'Close'}
                </Text>
              </TouchableOpacity>

              <Text className="active-customers-calender-header-view-title font-semibold">
                {'Date Selection'}
              </Text>

              <TouchableOpacity>
                <Text className="active-customers-calender-header-view-text font-semibold">
                  {'Reset'}
                </Text>
              </TouchableOpacity>
            </View>

            <View className="active-customers-calender-container-divider" />
          </View>
        </>
      )}
    </View>
  );
};
