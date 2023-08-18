import React, { useContext, useState } from 'react';
import {
  TouchableOpacity,
  Text,
  ScrollView,
  View,
  Modal,
  Pressable,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';

import Icon from 'react-native-easy-icon';
import { GroupOperations } from '../GroupOperations';
import { BlurView } from '../BlurView';
import { ThemeContext, Avatar, isWeb, imageTitle, LinearGradientCard } from '@zonofi/shared';
import Header from './Header';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { TeamInvitesSummary } from './TeamInvitesSummary';

interface TeamInvitesProps {}

export const TeamInvites: React.FC<TeamInvitesProps> = () => {
  const [showModal, setShowModal] = useState(false);
  const [searchInput, setSearchInput] = useState('')
  const [data, setData] = useState();
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columnConfig = useAppSelector(
    getConfigByTableKey('teamInvites')
  );

  const handleKeyDown = () => {
    
  }


  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <Header
        goBack={() => {
          // navigation.goBack();
        }}
        headerTitle={'Manage Teams'}
        titleDiscription={
          'Create and efficiently manage teams for streamlined collaboration.'
        }
      />
      <TeamInvitesSummary 
        setSearchInput={setSearchInput}
        isAddedTeamMember={false} 
        userCount={5} 
        handleKeyDown={handleKeyDown} />
        <LinearGradientCard
          cardStyle={{
            width: '99%',
            height: '92%',
            borderRadius: 4,
            marginHorizontal: 10,
            position: 'relative',
            zIndex: 0,
            marginTop: 20,
          }}
        >
            
        </LinearGradientCard>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  iconViewStyle: {
    position: 'absolute',
    top: '25rem',
    right: '4%',
    backgroundColor: '#34353e',
    width: '32rem',
    height: '32rem',
    borderRadius: '16rem',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 99,
  },
  Modal: {
    width: 586,
    height: 669,
    margin: 'auto',
    borderRadius: 22,
    // backgroundColor: '#21222b',
  },
  ModalBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: '#585a6e',
    paddingBottom: 20,
  },
  imageStyle: {
    width: '60rem',
    height: '60rem',
    borderRadius: '32rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#9295a5',
  },
  titleWrapper: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyles: {
    // color: '#4a4c57',
    fontSize: '25rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  hr: {
    marginTop: 30,
    marginLeft: 20,
    // backgroundColor: '#C9CCD680',
    height: 1,
    flex: 1,
  },
  title: {
    color: '#9295a5',
    fontSize: 12,
    marginTop: 30,
  },
  singleRowWrapper: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  singleRowWrapperInvited: {
    flex: 1,
    flexDirection: 'row',
    marginTop: 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: 'red',
    borderWidth: 2,
  },
  action: {
    marginLeft: 'auto',
    // color: '#9295a5',
    fontSize: 24,
  },
  wrapper: {
    marginLeft: 24,
    marginRight: 24,
  },
  name: {
    marginLeft: 12,
    fontSize: 18,
  },
  phone: {
    fontSize: 14,
    color: '#9295a5',
    flex: 1,
    textAlign: 'center',
  },
  pendingPhone: {
    color: '#fff',
    marginLeft: 12,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
  },
  pendingPhonePending: {
    color: '#9295a5',
    flex: 1,
    marginLeft: 6,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
    marginTop: 6,
  },
  status: {
    color: '#aaa',
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
  },
  userType: {
    backgroundColor: '#87e2bd',
    fontSize: 12,
    padding: '2rem',
    // marginLeft: '1%',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '3rem',
    alignSelf: 'center',
    paddingTop: 4,
  },
  iconView: {
    width: '52rem',
    height: '52rem',
    borderRadius: '26rem',
    backgroundColor: '#eb7554',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: '25rem',
    right: '15rem',
    zIndex: 9999,
  },
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: '36rem',
  },
  popOverView: {
    // backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    width: 188,
    right: -5,
  },
  popOverTitle: {
    // color: '#9295a5',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1,
    fontSize: 10,
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    marginTop: 15,
  },
  popOverRed: {
    fontSize: 14,
    color: '#e85b49',
    marginTop: 15,
  },
  popOverGreen: {
    fontSize: 14,
    color: '#00c17f',
    marginTop: 15,
  },
  textStyle: {
    backgroundColor: '#87e2bd',
    color: '#21222b',
    padding: '2rem',
    paddingHorizontal: '4rem',
    borderRadius: '4rem',
    marginLeft: '3rem',
    alignSelf: 'center',
    paddingTop: 4,
  },
  groupStyle: {
    color: 'white',
    marginLeft: 20,
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 14,
  },
  customerGroupStyle: {
    flex: 1,
    flexDirection: 'row',
    marginLeft: 16,
  },
  customerGroupNameStyle: {
    fontSize: 10,
    textAlign: 'center',
  },
  customerGroupViewStyle: {
    height: 20,
    borderWidth: 1,
    padding: 4,
    // backgroundColor: '#ffffff',
    paddingTop: 4,
    marginRight: 4,
    marginTop: 4,
  },
});
