import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { globalStyles } from '@zonofi/shared';
import moment from 'moment';
import React from 'react';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface UserSignatureProps {
  msgTime: string;
}

export const UserSignature: React.FC<UserSignatureProps> = ({ msgTime }) => {
  const loggedInUser = useGetLoggedInUserType();

  const getDateTime = (timeStamp: string) => {
    const date = moment(new Date(parseInt(timeStamp) / 10000));
    const isToday = moment().isSame(date, 'day');
    const isYesterday = moment().subtract(1, 'day').isSame(date, 'day');
    const day = isToday
      ? 'Today'
      : isYesterday
      ? 'Yesterday'
      : date.format("D MMM,'YY");
    const time = date.format('HH:MM A');
    return `${day} at ${time}`;
  };

  return (
    <Text style={[globalStyles.segoeBold14, { color: '#1D1D22' }]}>
      User Name
      <Text style={[globalStyles.segoeRegular12, { color: '#808285' }]}>
        {loggedInUser === 'cfa' && (
          <>
            <Icon name="dot-single" type="entypo" size={12} color="#808285" />
            CFA Name
          </>
        )}
        <Icon
          name="dot-single"
          type="entypo"
          size={12}
          color="#808285"
          style={[globalStyles.mH4]}
        />
        Workspace Name
        <Icon
          name="dot-single"
          type="entypo"
          size={12}
          color="#808285"
          style={[globalStyles.mH4]}
        />
        {getDateTime(msgTime)}
        {loggedInUser !== 'distributor' && (
          <>
            <Icon
              name="dot-single"
              type="entypo"
              size={12}
              color="#808285"
              style={[globalStyles.mH4]}
            />
            <Icon
              name="eye"
              type="font-awesome"
              size={12}
              color="#808285"
              style={[globalStyles.mR3]}
            />
            {loggedInUser === 'cfa'
              ? '34 seen'
              : loggedInUser === 'principal'
              ? '34/50'
              : ''}
          </>
        )}
      </Text>
    </Text>
  );
};

export default UserSignature;
