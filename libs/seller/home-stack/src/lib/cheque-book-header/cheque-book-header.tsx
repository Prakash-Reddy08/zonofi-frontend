import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Appbar } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ChequeBookHeaderProps {
  goBack: any;
  searchOpen: any;
  linkedWorkSpaceData: any;
  showExpandView: any;
  onCloseExpandView: any;
  onDownload: any;
  isDownloadInProgress: any;
  isSearchView: any;
}

export const ChequeBookHeader: React.FC<ChequeBookHeaderProps> = ({
  goBack,
  searchOpen,
  linkedWorkSpaceData,
  showExpandView,
  onCloseExpandView,
  onDownload,
  isDownloadInProgress,
  isSearchView,
}) => {
  const imageTitle = (title: string, length = 1) => {
    return title?.substring(0, length).toUpperCase() ?? '';
  };

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header statusBarHeight={0} style={{ backgroundColor: '#020203' }}>
        <Pressable onPress={goBack}>
          <Icon
            type={'ionicon'}
            name={'chevron-back'}
            size={32}
            style={styles.backIconStyle}
            color={colors.white.color}
          />
        </Pressable>
        {/* <CustomAvatar
          style={[styles.imageStyle]}
          userName={linkedWorkSpaceData?.spaceName}
          source={linkedWorkSpaceData?.profilePic}
          title={imageTitle(linkedWorkSpaceData?.spaceName, 1)}
        /> */}
        <Appbar.Content
          title={linkedWorkSpaceData?.spaceName}
          titleStyle={[
            styles.marginLeftStyles,
            {
              color: colors.white.color,
              ...fontConfig.default.regular,
              fontSize: 26,
            },
          ]}
        />
        {!showExpandView ? (
          <View style={{ flexDirection: 'row' }}>
            {isSearchView && (
              <Pressable
                style={[
                  styles.searchIconView,
                  { backgroundColor: 'transparent' },
                ]}
                onPress={() => {
                  searchOpen();
                  // AnalyticsService.logEvent({
                  //   category: 'ChequeBook',
                  //   action: 'cheque_search_opened',
                  // });
                }}
              >
                <Icon
                  type={'material'}
                  name={'search'}
                  size={30}
                  color={'#c2c3c4'}
                />
              </Pressable>
            )}
            {!isDownloadInProgress ? (
              <Pressable
                onPress={() => {
                  onDownload();
                  // AnalyticsService.logEvent({
                  //   category: 'Chequebook',
                  //   action: 'cheque_download_clicked',
                  // });
                }}
              >
                <Icon
                  type={'feather'}
                  name={'download'}
                  size={30}
                  style={styles.iconStyle}
                  color={'#c2c3c4'}
                />
              </Pressable>
            ) : (
              <ActivityIndicator size="small" color="#fff" />
            )}
            {/* <Pressable>
              <Ionicons
                name="md-share-social-outline"
                size={30}
                color={theme.colors.textColor1}
                style={styles.shareIconStyle}
              />
            </Pressable> */}
          </View>
        ) : (
          <Pressable style={styles.circleView} onPress={onCloseExpandView}>
            <Icon name="close" size={24} color="#4a4c57" type={'material'} />
          </Pressable>
        )}
        {!isSearchView && (
          <Pressable style={styles.crossIcon} onPress={goBack}>
            <Icon
              name="close-thick"
              size={24}
              color="#4a4c57"
              type={'material-community'}
            />
          </Pressable>
        )}
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: '6rem',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: '5rem',
  },
  marginLeftStyles: {
    marginLeft: '-10rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
  },
  shareIconStyle: {
    paddingRight: '10rem',
    paddingLeft: '8rem',
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: '10rem',
  },
  circleView: {
    width: '32rem',
    height: '32rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  crossIcon: {
    width: '32rem',
    height: '32rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginLeft: '10rem',
    marginRight: '10rem',
  },
});

export default ChequeBookHeader;
