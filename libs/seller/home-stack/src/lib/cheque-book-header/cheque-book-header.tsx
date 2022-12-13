import { colors, fontConfig, Tag } from '@zonofi/seller-design-system';
import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import {
  Avatar,
  Header,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface ChequeBookHeaderProps {
  goBack?: any;
  searchOpen?: any;
  linkedWorkSpaceData?: any;
  showExpandView?: any;
  onCloseExpandView?: any;
  onDownload?: any;
  isDownloadInProgress?: any;
  isSearchView?: any;
}

export const ChequeBookHeader: React.FC<ChequeBookHeaderProps> = ({
  goBack,
  searchOpen,
  linkedWorkSpaceData,
  showExpandView,
  onCloseExpandView,
  onDownload,
  isSearchView,
  isDownloadInProgress,
}) => {
  const imageTitle = (title: string, length = 1) => {
    return title?.substring(0, length).toUpperCase() ?? '';
  };

  return (
    // <View>
    //   <StatusBar backgroundColor="#020203" />
    //   <Appbar.Header statusBarHeight={0} style={{ backgroundColor: '#020203' }}>
    //     <Pressable onPress={goBack}>
    //       <Icon
    //         type={'ionicon'}
    //         name={'chevron-back'}
    //         size={32}
    //         style={styles.backIconStyle}
    //         color={colors.white.color}
    //       />
    //     </Pressable>
    //     {/* <CustomAvatar
    //       style={[styles.imageStyle]}
    //       userName={linkedWorkSpaceData?.spaceName}
    //       source={linkedWorkSpaceData?.profilePic}
    //       title={imageTitle(linkedWorkSpaceData?.spaceName, 1)}
    //     /> */}
    //     <Appbar.Content
    //       title={linkedWorkSpaceData?.spaceName ?? 'J&j'}
    //       titleStyle={[
    //         styles.marginLeftStyles,
    //         {
    //           color: colors.white.color,
    //           ...fontConfig.default.regular,
    //           fontSize: 26,
    //         },
    //       ]}
    //     />
    //     {!showExpandView ? (
    //       <View style={{ flexDirection: 'row' }}>
    //         {isSearchView && (
    //           <Pressable
    //             style={[
    //               styles.searchIconView,
    //               { backgroundColor: 'transparent' },
    //             ]}
    //             onPress={() => {
    //               searchOpen();
    //               // AnalyticsService.logEvent({
    //               //   category: 'ChequeBook',
    //               //   action: 'cheque_search_opened',
    //               // });
    //             }}
    //           >
    //             <Icon
    //               type={'material'}
    //               name={'search'}
    //               size={30}
    //               color={'#c2c3c4'}
    //             />
    //           </Pressable>
    //         )}
    //         {!isDownloadInProgress ? (
    //           <Pressable
    //             onPress={() => {
    //               onDownload();
    //               // AnalyticsService.logEvent({
    //               //   category: 'Chequebook',
    //               //   action: 'cheque_download_clicked',
    //               // });
    //             }}
    //           >
    //             <Icon
    //               type={'feather'}
    //               name={'download'}
    //               size={30}
    //               style={styles.iconStyle}
    //               color={'#c2c3c4'}
    //             />
    //           </Pressable>
    //         ) : (
    //           <ActivityIndicator size="small" color="#fff" />
    //         )}
    //       </View>
    //     ) : (
    //       <Pressable style={styles.circleView} onPress={onCloseExpandView}>
    //         <Icon name="close" size={24} color="#4a4c57" type={'material'} />
    //       </Pressable>
    //     )}
    //     {!isSearchView && (
    //       <Pressable style={styles.crossIcon} onPress={goBack}>
    //         <Icon
    //           name="close-thick"
    //           size={24}
    //           color="#4a4c57"
    //           type={'material-community'}
    //         />
    //       </Pressable>
    //     )}
    //   </Appbar.Header>
    // </View>
    <Header
      leftContainer={
        <View style={styles.rowContainer}>
          <Icon
            name="chevron-left"
            type="feather"
            size={35}
            color={colors.white.color}
            onPress={goBack}
          />
          <Avatar title={linkedWorkSpaceData?.spaceName} />
          <Text style={styles.spaceName}>
            {_.startCase(_.camelCase(linkedWorkSpaceData?.spaceName))}
          </Text>
        </View>
      }
      rightContainer={
        <View style={[styles.rowContainer, styles.margin]}>
          <TouchableOpacity
            style={styles.padding}
            onPress={() => {
              searchOpen();
            }}
          >
            <Z_SVGS.Search
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              onDownload();
            }}
            style={styles.padding}
          >
            <Z_SVGS.Download
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
        </View>
      }
    />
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
    marginLeft: 6,
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 5,
  },
  marginLeftStyles: {
    marginLeft: -10,
  },
  iconStyle: {
    paddingHorizontal: 10,
  },

  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginRight: 10,
  },
  circleView: {
    width: 32,
    height: 32,
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
  },
  crossIcon: {
    width: 32,
    height: 32,
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 16,
    marginLeft: 10,
    marginRight: 10,
  },

  rowContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spaceName: {
    ...fontConfig.default.light,
    fontSize: 20,
    color: colors.white.color,
    paddingLeft: wvp(10),
  },
  padding: { paddingHorizontal: wvp(5) },
  margin: { marginBottom: hvp(5) },
  inputView: {
    width: '80%',
    borderWidth: 1,
    borderColor: '#34353e',
    height: hvp(48),
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: wvp(15),
  },
  container: {
    marginHorizontal: wvp(10),
    marginTop: hvp(15),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  },
  input: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
    width: '92%',
    paddingVertical: 0,
  },
  text: {
    color: colors.metallicSilver.color,
    letterSpacing: 1.2,
    fontSize: 12,
    ...fontConfig.default.semiBold,
  },
});

export default ChequeBookHeader;
