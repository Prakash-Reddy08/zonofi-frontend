import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
//todo
import Icon from 'react-native-easy-icon';

// removed seller store

// import {
//   userOperations,
//   workspacesOperations,
//   sessionOperations,
// } from '@zonofi/seller-store';
import { connect } from 'react-redux';

const SuccessScreen = (props) => {
  // const { writeSessionData, workspace } = props;
  const [spaceName, setSpaceName] = useState('');
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  const onSubmit = async () => {
    console.log('onSubmit', 12345);
    // writeSessionData({
    //   param: 'isOnBoardingSuccess',
    //   value: false,
    // });
  };
  // useEffect(() => {
  //   console.log('workspace', workspace, workspace?.principal);
  //   const principals = workspace?.principal;
  //   let workspaceSpaceName = '';
  //   if (principals) {
  //     const senderWorkspace = principals[0];
  //     workspaceSpaceName = senderWorkspace?.spaceName;
  //   } else {
  //     workspaceSpaceName = workspace?.spaceName;
  //   }
  //   setSpaceName(workspaceSpaceName);
  // }, [workspace]);

  return (
    <View
      style={{
        flex: 1,
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      <View>
        <View style={{ justifyContent: 'center', alignItems: 'center' }}>
          <View
            style={[
              styles.circleView,
              {
                //@ts-ignore
                backgroundColor: colors.buttonColor,
                justifyContent: 'center',
                alignItems: 'center',
              },
            ]}
          >
            <Icon
              type="feather"
              name="check"
              size={60}
              style={{
                //@ts-ignore
                color: colors.white,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            />
          </View>

          <Text
            style={[
              fontSize.h4,
              //@ts-ignore
              fonts.bold,
              //@ts-ignore
              { color: colors.blue, lineHeight: 30 },
            ]}
          >
            {'Successfully joined'}
          </Text>
        </View>
        <Text
          style={[
            fonts.regular,
            {
              color: 'white',
              fontSize: 18,
              textAlign: 'center',
              marginTop: '25px',
            },
          ]}
        >
          You have joined the
          <Text
            style={[
              //@ts-ignore
              fonts.semiBold,
              {
                color: 'white',
                fontSize: 18,
              },
            ]}
          >
            {` ${spaceName}`}
          </Text>
        </Text>
        <Text
          style={[
            fonts.regular,
            { color: 'white', fontSize: 18, textAlign: 'center' },
          ]}
        >
          customer network workplace.
        </Text>
        <LinearGradient
          colors={['#50c9ff', '#007ab2']}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={[styles.linearGradient]}
        >
          <Button
            uppercase={false}
            style={[styles.loginButton]}
            onPress={() => {
              onSubmit();
            }}
          >
            <Text
              style={[
                //@ts-ignore
                fonts.semiBold,
                fontSize.p2,
                //@ts-ignore
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Take me home
            </Text>
          </Button>
        </LinearGradient>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    // flex: 1,
  },
  circleView: {
    width: '120rem',
    height: '120rem',
    borderRadius: '60rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '10rem',
  },
  textStyle: {
    textAlign: 'center',
    marginTop: '24rem',
    width: '280rem',
    lineHeight: '20rem',
  },
  buttonText: {
    marginLeft: 7,
    // lineHeight: 23,
  },
  loginButton: {
    // marginTop: 84,
    // width: isWeb() ? '511rem' : '360rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  buttonStyle: {
    width: '386rem',
    alignItems: 'center',
    height: '50rem',
    justifyContent: 'center',
    borderRadius: '6rem',
    flexDirection: 'row',
    marginTop: '60rem',
  },
  linearGradient: {
    // flex: 1,
    borderRadius: '5rem',
    marginTop: '62rem',
  },
});
const mapStateToProps = ({ sessionData }) => {
  // const user = userOperations.getUser();
  // //@ts-ignore
  // const workspaces = workspacesOperations.getAllWorkspaces();
  // console.log('workspaces', workspaces);
  // return {
  //   user,
  //   workspace: workspaces[0],
  // };
};

const mapDispatchToProps = {
  // writeSessionData: sessionOperations.writeSessionData,
};

export default connect(mapStateToProps, mapDispatchToProps)(SuccessScreen);
