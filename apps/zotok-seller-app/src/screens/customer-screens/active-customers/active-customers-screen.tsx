import './active-customers-screen.scss';
import React, { useState } from 'react';
import { View, SVGS, Header, CommonModal } from '@zonofi/zotok-app';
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
        <CommonModal
          title={'Date Selection'}
          leftText={'Close'}
          onLeftAction={() => setShowCalender(false)}
          rightText={'Reset'}
          onRightAction={() => {}}
          children={<></>}
          showDivider
        />
      )}
    </View>
  );
};
