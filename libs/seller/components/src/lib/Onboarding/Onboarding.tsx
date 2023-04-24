import { connect } from 'react-redux';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';

// removed seller store

// import { onBoardingOperations } from '@zonofi/seller-store';
import FirmDetails from './FirmDetails';
import { AlertMessage } from '../AlertMessage';

const OnBoarding = (props) => {
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  // const { token, getInviteDetailsFromToken } = props;
  const [data, setData] = useState({});

  useEffect(() => {
    buildData();
  }, []);

  const buildData = async () => {
    // if (token) {
    //   const response = await getInviteDetailsFromToken({ token });
    //   console.log('buildData', response);
    //   if (response && response.status === 200) {
    //     setData(response.data);
    //   } else {
    //     AlertMessage(
    //       'Invalid Token!!!',
    //       'Please provide a valid token to get the details!!!'
    //     );
    //   }
    // }
  };

  console.log('data', data);
  return <View style={{ flex: 1 }}>{data && <FirmDetails data={data} />}</View>;
};

const mapStateToProps = ({}, props) => {
  // let token = props.route?.params?.token ?? '';
  // console.log('token12345', token, props.route?.params);
  // return {
  //   token,
  // };
};

const mapDispatchToProps = {
  // getInviteDetailsFromToken: onBoardingOperations.getInviteDetailsFromToken,
};

export default connect(mapStateToProps, mapDispatchToProps)(OnBoarding);
