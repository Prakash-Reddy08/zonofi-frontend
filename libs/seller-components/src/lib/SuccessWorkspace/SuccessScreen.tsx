import React from 'react';
import {Text, View, ActivityIndicator} from 'react-native';
import {useTheme, Button} from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import {Feather, Entypo} from '@expo/vector-icons';

import {isWeb} from '../../Common/Utils/config';
import { AnalyticsService } from '../../Analytics';

const isWebPlatform = isWeb();

interface Props {
  isLoading: boolean;
  title: string;
  description: string;
  onClick: () => void;
}

const SuccessScreen = (props: Props) => {
  const {isLoading, title, description, onClick} = props;

  const theme: any = useTheme();
  const {colors, fonts, fontSize} = theme;
  return (
    <View style={styles.container}>
      <View
        style={styles.crossIconCircleView}>
        <Entypo
          onPress={onClick}
          style={styles.crossIconStyle}
          name='cross'
          color={'#fff'}
          size={30}
        />
      </View>
      {isLoading && <ActivityIndicator size='large' color='#fff' />}
      {!isLoading && (
        <View
          style={styles.circleView}>
          <Feather
            name='check'
            size={120}
            style={styles.iconStyle}
          />
        </View>
      )}
      <Text style={[styles.title, fonts.regular]}>
        Workspace created for
      </Text>
      <Text style={[styles.workspaceName, fonts.semiBold]}>
        {title}
      </Text>
      <Text
        style={[
          styles.textStyle,
          fonts.condensedRegular,
        ]}>
        {description}
      </Text>
      {!isLoading && (
        <Button
          uppercase={false}
          style={[
            styles.buttonStyle,
            {
              backgroundColor: colors.buttonColor,
            },
          ]}
          onPress={() => {
            onClick();
            AnalyticsService.logEvent({
              category: 'Create Firm',
              action: 'goto_workspace_clicked',
            });
          }}>
          <Text
            style={[
              styles.buttonText,
              fonts.semiBold,
              {color: '#fff', fontSize: 16, letterSpacing: 0},
            ]}>
            Visit Workspace
          </Text>
        </Button>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#00c17f',
    borderRadius: isWebPlatform ? 22 : 0,
  },
  circleView: {
    marginTop: 47,
    width: '176rem',
    height: '176rem',
    borderRadius: '176rem',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  crossIconCircleView: {
    width: '32rem',
    height: '32rem',
    borderRadius: '32rem',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#3bd09d',
    position: 'absolute',
    top: 25,
    right: 25,
  },
  iconStyle: {
    color: '#1ec17f',
    alignItems: 'center',
    justifyContent: 'center',
  },
  crossIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: '#fff',
    lineHeight: 30,
    marginTop: 42,
    fontSize: 20,
  },
  workspaceName: {
    color: '#fff',
    lineHeight: 30,
    marginTop: 8,
    fontSize: 30,
    marginLeft: 40,
    marginRight: 40,
    textAlign: 'center',
  },
  textStyle: {
    textAlign: 'center',
    marginTop: 80,
    width: 338,
    lineHeight: 16,
    color: '#fff',
    fontSize: 14,
  },
  buttonStyle: {
    width: '386rem',
    alignItems: 'center',
    height: '50rem',
    justifyContent: 'center',
    borderRadius: '6rem',
    flexDirection: 'row',
    marginTop: 56,
    marginBottom: 47,
  },
});

export default SuccessScreen;
