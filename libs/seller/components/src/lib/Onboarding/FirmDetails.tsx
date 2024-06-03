import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useLinkTo } from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import { AlertMessage } from '../AlertMessage';
import { imageTitle } from '@zonofi/shared';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { isWeb } from '@zonofi/common';

const LABEL_FONT_SIZE = isWeb() ? 18 : 16;

const FirmDetails = (props: any) => {
  const { data } = props;
  const [companyName, setCompanyName] = useState(data?.companyName ?? '');
  const [distributorCode, setDistributorCode] = useState(data?.distributorCode);
  const [status, setStatus] = useState(data?.invite?.status);
  const linkTo = useLinkTo();
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  useEffect(() => {
    setCompanyName(data?.companyName);
    setDistributorCode(data?.distributorCode);
    setStatus(data?.invite?.status);
  }, [data]);
  const senderWorkspace = data?.invite?.senderWorkspace;
  if (status === 'A') {
    AlertMessage('Invite Accepted!!!', 'Invite has been already accepted.');
  }

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <View
        // @ts-ignore
        style={{ paddingTop: '4rem' }}
      >
        <View style={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <View style={styles.imageView}>
            <Text style={[fonts.regular, { color: '#1ec17f', fontSize: 51 }]}>
              {imageTitle(senderWorkspace?.spaceName, 1)}
            </Text>
          </View>
          <Text
            style={[
              fonts.semiBold,
              {
                color: 'white',
                fontSize: 20,
                textAlign: 'center',
                paddingTop: '10px',
              },
            ]}
          >
            {senderWorkspace?.spaceName}
          </Text>
        </View>
        <View
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            padding: 25,
          }}
        >
          <Text
            style={[
              fonts.regular,
              {
                color: 'white',
                fontSize: '14px',
                textAlign: 'center',
              },
            ]}
          >
            You have been invited to the
          </Text>
          <Text
            style={[
              fonts.semiBold,
              {
                color: 'white',
                fontSize: '18px',
              },
            ]}
          >
            {senderWorkspace?.spaceName}
            <Text
              style={[
                fonts.regular,
                { color: 'white', fontSize: '14px', textAlign: 'center' },
              ]}
            >
              {' '}
              customer network.
            </Text>
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            {
              color: 'white',
              fontSize: '14px',
              textAlign: 'center',
              paddingBottom: '20px',
            },
          ]}
        >
          Please accept the invite to register and participate.
        </Text>
        <View style={styles.form}>
          <View
            style={{
              backgroundColor: '#1d1e26',
              paddingVertical: 15,
              paddingLeft: 15,
            }}
          >
            <Text style={[fonts.regular, { color: 'white' }]}>
              Details of the invited company
            </Text>
          </View>
          <View style={{ margin: 20 }}>
            <View style={{ marginBottom: 20 }}>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: '#9295a5',
                    fontSize: 16,
                    textAlign: 'left',
                  },
                ]}
              >
                Name
              </Text>
              <Text
                style={[
                  fonts.semiBold,
                  {
                    color: 'white',
                    fontSize: 18,
                    textAlign: 'left',
                  },
                ]}
              >
                {companyName}
              </Text>
            </View>
            <View>
              <Text
                style={[
                  fonts.regular,
                  {
                    color: '#9295a5',
                    fontSize: 16,
                    textAlign: 'left',
                  },
                ]}
              >
                Customer code
              </Text>
              <Text
                style={[
                  fonts.semiBold,
                  {
                    color: 'white',
                    fontSize: 18,
                    textAlign: 'left',
                  },
                ]}
              >
                {distributorCode}
              </Text>
            </View>
          </View>
          {status !== 'A' && companyName ? (
            <LinearGradient
              colors={['#50c9ff', '#007ab2']}
              start={{ y: 0.0, x: 0.0 }}
              end={{ y: 0.0, x: 1.0 }}
              style={[styles.linearGradient]}
            >
              {' '}
              <Button
                uppercase={false}
                onPress={() => {
                  linkTo(`/onboarding/createfirm?id=${data?.invite?.id}`);
                  AnalyticsService.logEvent({
                    category: 'ONboarding',
                    action: 'onboarding_FirmDetails_clicked',
                  });
                }}
                style={[styles.loginButton]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Accept Invitation
                </Text>
              </Button>
            </LinearGradient>
          ) : (
            <View style={styles.linearGradient}>
              <Button
                uppercase={false}
                disabled
                style={[styles.loginButton, { backgroundColor: 'grey' }]}
              >
                <Text
                  style={[
                    fonts.semiBold,
                    fontSize.p2,
                    { color: colors.white, letterSpacing: 0 },
                  ]}
                >
                  Accept Invitation
                </Text>
              </Button>
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  imageView: {
    width: '89rem',
    height: '89rem',
    borderRadius: '44rem',
    borderColor: '#21222b',
    borderWidth: '4rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#34353e',
  },
  loginButton: {
    // marginTop: 84,
    // width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  dropDownContainer: {
    height: '65rem',
    borderRadius: '6rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  iconStyle: {
    color: '#9295a5',
    fontSize: '30rem',
    alignItems: 'center',
    marginRight: '10rem',
    marginTop: '6rem',
  },
  textStyle: {
    fontSize: `${LABEL_FONT_SIZE}rem`,
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '62rem',
  },
  form: {
    backgroundColor: '#24252f',
    borderRadius: '3px',
    height: '189px',
    width: '360px',
  },
});

export default FirmDetails;
