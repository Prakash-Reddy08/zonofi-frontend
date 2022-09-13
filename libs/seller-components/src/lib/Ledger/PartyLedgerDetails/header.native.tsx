import React from 'react';
import { View, StatusBar, Pressable, ActivityIndicator } from 'react-native';
import { Appbar, useTheme } from 'react-native-paper';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//todo
import {
  MaterialIcons,
  Ionicons,
  Feather,
  MaterialCommunityIcons,
} from '@expo/vector-icons';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle, AnalyticsService } from '@zonofi/seller-helpers';

export default (props) => {
  const {
    goBack,
    searchOpen,
    linkedWorkSpaceData,
    showExpandView,
    onCloseExpandView,
    handleDownloadCSV,
    isDownloadInProgress,
    isDownloadPdfInProgress,
    isSearchView,
    handlePDF,
    isShare,
  } = props;
  const theme = useTheme() as any;

  return (
    <View>
      <StatusBar backgroundColor="#020203" />
      <Appbar.Header style={{ backgroundColor: '#020203' }}>
        <Pressable onPress={goBack}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={theme.colors.white}
            size={32}
            style={styles.backIconStyle}
          />
        </Pressable>
        <CustomAvatar
          style={[styles.imageStyle]}
          userName={linkedWorkSpaceData?.spaceName}
          source={linkedWorkSpaceData?.profilePic}
          title={imageTitle(linkedWorkSpaceData?.spaceName, 1)}
        />
        <Appbar.Content
          title={linkedWorkSpaceData?.spaceName}
          titleStyle={[
            theme.fonts.regular,
            theme.fontSize.h1,
            styles.marginLeftStyles,
            { color: theme.colors.white },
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
                  AnalyticsService.logEvent({
                    category: 'Ledger',
                    action: 'ledger_search_opened',
                  });
                }}
              >
                <Icon
                  type="material"
                  name="search"
                  color={theme.colors.textColor1}
                  size={30}
                  // style={styles.iconStyle}
                />
              </Pressable>
            )}
            {isDownloadInProgress && !isShare ? (
              <ActivityIndicator
                size="large"
                color="#fff"
                style={styles.loadingStyle}
              />
            ) : (
              <Pressable
                onPress={() => {
                  handleDownloadCSV();
                  AnalyticsService.logEvent({
                    category: 'Ledgers',
                    action: 'ledger_download_clicked',
                  });
                }}
              >
                <Icon
                  type="feather"
                  name="download"
                  size={30}
                  color={theme.colors.textColor1}
                  style={styles.iconStyle}
                />
              </Pressable>
            )}
            {isDownloadPdfInProgress && isShare ? (
              <ActivityIndicator
                size="large"
                color="#fff"
                style={{ marginLeft: 12 }}
              />
            ) : (
              <Pressable
                onPress={() => {
                  handlePDF();
                  AnalyticsService.logEvent({
                    category: 'Ledgers',
                    action: 'ledger_share_clicked',
                  });
                }}
              >
                <Icon
                  type="ionicon"
                  name="md-share-social-outline"
                  size={30}
                  color={theme.colors.textColor1}
                  style={styles.shareIconStyle}
                />
              </Pressable>
            )}
          </View>
        ) : (
          <Pressable style={styles.circleView} onPress={onCloseExpandView}>
            <Icon type="material" name="close" size={24} color="#4a4c57" />
          </Pressable>
        )}
        {!isSearchView && (
          <Pressable style={styles.crossIcon} onPress={goBack}>
            <Icon
              type="material-community"
              name="close-thick"
              size={24}
              color="#4a4c57"
            />
          </Pressable>
        )}
      </Appbar.Header>
    </View>
  );
};

const styles = EStyleSheet.create({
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
    borderRadius: '20rem',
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
    borderRadius: '16rem',
  },
  crossIcon: {
    width: '32rem',
    height: '32rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '16rem',
    marginLeft: '10rem',
    marginRight: '10rem',
  },
  loadingStyle: {
    marginLeft: '9rem',
    marginRight: '6rem',
  },
});
