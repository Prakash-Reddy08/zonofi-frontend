import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  BackHandler,
} from 'react-native';
import { colors, fontConfig, Z_SVGS } from '@zonofi/seller-design-system';
import {
  Avatar,
  Header,
  heightPercentageToDPBoundsViewPort as hvp,
  LoadingSpinner,
  requestPermission,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { ErrorVariants, Strings } from '@zonofi/zono-money-helpers';
import LedgerFilter from '../ledger-filter/ledger-filter';
import {
  getLedgerDateRange,
  getListLength,
  getWorkspaceId,
  showToast,
  updateLedgerFilter,
  updateLedgerSearchKey,
  updateLedgerSearchView,
  useGetLedgerDownloadQuery,
  useGetLedgerSignUrlMutation,
} from '@zonofi/seller-rtk-store';
import { useDispatch } from 'react-redux';
import { getFormattedDate, useAppSelector } from '@zonofi/seller-utilities';
//TO-DO
// import RNFetchBlob from 'rn-fetch-blob';
import RNFetchBlob from 'react-native-blob-util';
import Share from 'react-native-share';

/* eslint-disable-next-line */
export interface LedgerHeaderProps {
  name: string;
  goBack: () => void;
  id: string;
}
export const LedgerHeader: React.FC<LedgerHeaderProps> = ({
  name,
  goBack,
  id,
}) => {
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [selectedFilter, setSelectedFilter] = React.useState<
    Map<string, string>
  >(new Map());
  const dispatch = useDispatch();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [downloadFile, setDownloadFile] = useState(false);
  const [shareFile, setShareFile] = useState(false);
  // const [downloadFileLoading, setDownloadFileLoading] = useState(false);
  // const [shareFileLoading, setShareFileLoading] = useState(false);
  const ledgerListLength = useAppSelector(getListLength);
  console.warn(ledgerListLength);
  const onSearch = (text: string) => {
    if (text.length > 2) {
      dispatch(updateLedgerSearchKey(text));
    } else {
      dispatch(updateLedgerSearchKey(''));
    }
  };

  React.useEffect(() => {
    dispatch(updateLedgerFilter(selectedFilter));
  }, [selectedFilter]);

  const onFilterSelection = (item: { name: string; type: string }) => {
    let oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    setSelectedFilter(oldSelectedFilter);
  };

  const dateRange = useAppSelector(getLedgerDateRange);
  const [fetchSignedUrl, responseSignedUrl] = useGetLedgerSignUrlMutation();
  const ledgerDownloadResponse = useGetLedgerDownloadQuery({
    workspaceId: workspaceId,
    params: {
      partyWorkspaceId: id,
      fromDate: getFormattedDate(dateRange.startDate.toISOString(), 'slashed'),
      toDate: getFormattedDate(dateRange.endDate.toISOString(), 'slashed'),
      downloadContentType: 'pdf',
    },
  });

  const download = () => {
    fetchSignedUrl({
      params: {
        destination: 'workspaces',
        workspaceId: workspaceId,
        fileName: `/${ledgerDownloadResponse?.data?.id}.pdf`,
        method: 'get',
        contentType: 'application.pdf',
      },
    });
  };

  React.useEffect(() => {
    BackHandler.addEventListener('hardwareBackPress', hardwareBackPress);
    return () => {
      BackHandler.removeEventListener('hardwareBackPress', hardwareBackPress);
    };
  }, [searchOpen]);

  const hardwareBackPress = () => {
    if (searchOpen) {
      setSearchText('');
      setSearchOpen(false);
      setSelectedFilter(new Map());
      dispatch(updateLedgerSearchView(false));
      dispatch(updateLedgerSearchKey(''));
      dispatch(updateLedgerFilter(new Map()));
    } else {
      goBack();
    }
    return true;
  };

  const downloadPresignedUrl = (
    url: string
    // setLoading: (state: boolean) => void
  ) => {
    const { config, fs } = RNFetchBlob;
    let RootDir = fs.dirs.DownloadDir;
    let options = {
      fileCache: true,
      addAndroidDownloads: {
        path: RootDir + '/' + id,
        description: 'downloading file...',
        notification: true,
        useDownloadManager: true,
      },
    };
    requestPermission();
    config(options)
      .fetch('GET', url)
      .then((resp) => {
        return resp.readFile('base64');
      })
      .then(async (resp: any) => {
        if (shareFile) {
          const base64Data = `data:application/pdf;base64,` + resp;
          Share.open({ url: base64Data });
        }
        setShareFile(false);
        setDownloadFile(false);
        // console.warn(setLoading, 'setLoading');
        // setLoading(false);
      });
  };

  useEffect(() => {
    if (responseSignedUrl.isSuccess && responseSignedUrl.data) {
      const url = responseSignedUrl?.data?.presignedUrl ?? '';
      if (downloadFile) {
        // setDownloadFileLoading(true);
        // downloadPresignedUrl(url, setDownloadFileLoading);
        downloadPresignedUrl(url);
      } else if (shareFile) {
        // setShareFileLoading(true);
        downloadPresignedUrl(url);
      }
    }
  }, [responseSignedUrl, shareFile, downloadFile]);
  const downloadEmpty = () => {
    return dispatch(
      showToast({
        canDisplay: true,
        message: 'No ledgers to download',
        responseStatus: 'ERROR',
        type: ErrorVariants.DANGER,
      })
    );
  };
  return searchOpen ? (
    selectedFilter.size === 0 ? (
      <View
        style={{
          backgroundColor: colors.richBlack.color,
        }}
      >
        <View style={styles.container}>
          <View style={styles.inputView}>
            <TextInput
              value={searchText}
              onChangeText={(text) => setSearchText(text)}
              placeholder={Strings.SEARCH_LEDGER}
              placeholderTextColor={colors.manatee.color}
              autoFocus
              returnKeyType="search"
              onSubmitEditing={() => onSearch(searchText)}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => onSearch(searchText)}>
              <Icon
                name="search"
                type="evilicon"
                size={30}
                color={colors.manatee.color}
              />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            onPress={() => {
              setSearchOpen(false);
              dispatch(updateLedgerSearchView(false));
              dispatch(updateLedgerSearchKey(''));
              setSearchText('');
            }}
          >
            <Text style={styles.text}>{Strings.CANCEL}</Text>
          </TouchableOpacity>
        </View>
        <LedgerFilter
          selectedFilter={selectedFilter}
          onFilterSelection={onFilterSelection}
        />
      </View>
    ) : (
      <View
        style={{
          backgroundColor: colors.richBlack.color,
        }}
      >
        <Header
          leftContainer={
            <View style={styles.rowContainer}>
              <Avatar title={name} />
              <Text style={styles.spaceName}>
                {_.startCase(_.camelCase(name))}
              </Text>
            </View>
          }
          rightContainer={
            <View style={[styles.rowContainer, styles.margin]}>
              <TouchableOpacity
                style={styles.padding}
                onPress={() => {
                  setDownloadFile(true);
                  setShareFile(false);
                  ledgerListLength > 0 ? download() : downloadEmpty();
                }}
              >
                {/* {downloadFileLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : ( */}
                <Z_SVGS.Download
                  //@ts-ignore
                  height={20}
                  width={20}
                />
                {/* )} */}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.padding}
                onPress={() => {
                  setDownloadFile(false);
                  setShareFile(true);
                  ledgerListLength > 0 ? download() : downloadEmpty();
                }}
              >
                {/* {shareFileLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : ( */}
                <Z_SVGS.Share
                  //@ts-ignore
                  height={20}
                  width={20}
                />
                {/* )} */}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.padding}
                onPress={() => {
                  setSearchOpen(false);
                  dispatch(updateLedgerSearchView(false));
                  setSelectedFilter(new Map());
                }}
              >
                <Z_SVGS.Cancel
                  //@ts-ignore
                  height={20}
                  width={20}
                />
              </TouchableOpacity>
            </View>
          }
        />
        <LedgerFilter
          selectedFilter={selectedFilter}
          onFilterSelection={onFilterSelection}
        />
      </View>
    )
  ) : (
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
          <Avatar title={name} />
          <Text style={styles.spaceName}>{_.startCase(_.camelCase(name))}</Text>
        </View>
      }
      rightContainer={
        <View style={[styles.rowContainer, styles.margin]}>
          <TouchableOpacity
            style={styles.padding}
            onPress={() => {
              setSearchOpen(true);
              dispatch(updateLedgerSearchView(true));
            }}
          >
            <Z_SVGS.Search
              //@ts-ignore
              height={20}
              width={20}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padding}
            onPress={() => {
              setDownloadFile(true);
              setShareFile(false);
              ledgerListLength > 0 ? download() : downloadEmpty();
            }}
          >
            {/* {downloadFileLoading ? (
              <LoadingSpinner size={'small'} />
            ) : ( */}
            <Z_SVGS.Download
              //@ts-ignore
              height={20}
              width={20}
            />
            {/* )} */}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.padding}
            onPress={() => {
              setDownloadFile(false);
              setShareFile(true);
              ledgerListLength > 0 ? download() : downloadEmpty();
            }}
          >
            {/* {shareFileLoading ? (
              <LoadingSpinner size={'small'} />
            ) : ( */}
            <Z_SVGS.Share
              //@ts-ignore
              height={20}
              width={20}
            />
            {/* )} */}
          </TouchableOpacity>
        </View>
      }
    />
  );
};

const styles = StyleSheet.create({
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
