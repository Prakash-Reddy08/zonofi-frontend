import React, { useContext, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Image,
} from 'react-native';
import {
  ErrorVariants,
  Strings,
  ThemeContext,
  getFormattedDate,
  heightPercentageToDPBoundsViewPort as hvp,
  requestPermission,
  widthPercentageToDPBoundsViewPort as wvp,
  colors,
  fontConfig,
} from '@zonofi/shared';
// import Share from 'react-native-share';
// import RNFetchBlob from 'rn-fetch-blob';
import Icon from 'react-native-easy-icon';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  updateLedgerSearchKey,
  dispatch,
  updateLedgerSearchView,
  useAppSelector,
  getListLength,
  showToast,
  useGetLedgerSignUrlMutation,
  getWorkspaceId,
  useLazyGetLedgerDownloadQuery,
  getLedgerDateRange,
  getSelectedPrincipal,
  useLazyDownloadPresignedUrlQuery,
} from '@zonofi/seller-rtk-store';
import LedgerFilter from '../ledger-filter/ledger-filter';

interface LedgerFilterOptionsProps {}

export const LedgerFilterOptions: React.FC<LedgerFilterOptionsProps> = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedFilter, setSelectedFilter] = React.useState<
    Map<string, string>
  >(new Map());
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [fetchSignedUrl, responseSignedUrl] = useGetLedgerSignUrlMutation();
  const [fetchLedgerDownload, fetchLedgerDownloadRes] =
    useLazyGetLedgerDownloadQuery();
  const [fetch] = useLazyDownloadPresignedUrlQuery();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const [downloadFile, setDownloadFile] = useState(false);
  const [shareFile, setShareFile] = useState(false);
  const ledgerListLength = useAppSelector(getListLength);
  const dateRange = useAppSelector(getLedgerDateRange);

  const onFilterSelection = (item: { name: string; type: string }) => {
    const oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item.type}`)) {
      oldSelectedFilter.delete(`${item.type}`);
    } else {
      oldSelectedFilter.set(`${item.type}`, item.name);
    }
    setSelectedFilter(oldSelectedFilter);
  };

  const downloadPresignedUrl = (
    url: string
    // setLoading: (state: boolean) => void
  ) => {
    // const { config, fs } = RNFetchBlob;
    // const RootDir = fs.dirs.DownloadDir;
    // const options = {
    //   fileCache: true,
    //   addAndroidDownloads: {
        // path: RootDir + '/' + selectedPrincipal?.id,
        // description: 'downloading file...',
        // notification: true,
        // useDownloadManager: true,
    //   },
    // };
    requestPermission();
    // config(options)
    //   .fetch('GET', url)
    //   .then((resp) => {
    //     return resp.readFile('base64');
    //   })
    //   .then(async (resp: any) => {

    const response = fetch({ presignedUrl: url});
    response?.then((x) => {
      // if (shareFile) {
      //   const base64Data = `data:application/pdf;base64,` + x.data?.text;
      //   Share.open({ url: base64Data });
      // }
      setShareFile(false);
      setDownloadFile(false);
    });

    // console.warn(setLoading, 'setLoading');
    // setLoading(false);
    // });
  };

  const onSearch = (text: string) => {
    if (text.length > 2) {
      dispatch(updateLedgerSearchKey(text));
    } else {
      dispatch(updateLedgerSearchKey(''));
    }
  };
  React.useEffect(() => {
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

  const download = () => {
    const ledgerDownloadResponse = fetchLedgerDownload({
      workspaceId: workspaceId,
      partyWorkspaceId: selectedPrincipal?.id as any,
      fromDate: getFormattedDate(dateRange.startDate.toISOString(), 'slashed'),
      toDate: getFormattedDate(dateRange.endDate.toISOString(), 'slashed'),
      downloadContentType: 'pdf',
    });

    ledgerDownloadResponse?.then((res) => {
      fetchSignedUrl({
        params: {
          destination: 'workspaces',
          workspaceId: workspaceId,
          fileName: `/${res?.data?.id}.pdf`,
          method: 'get',
          contentType: 'application.pdf',
        },
      });
    });
  };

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

  return (
    <View>
      {searchOpen ? (
        <View style={styles.container}>
          <View style={[styles.inputView, { borderColor: theme.input.border }]}>
            <TextInput
              value={searchText}
              onChangeText={(text) => setSearchText(text)}
              placeholder={Strings.SEARCH_LEDGER}
              placeholderTextColor={theme.input.placeHolder}
              autoFocus
              returnKeyType="search"
              onSubmitEditing={() => onSearch(searchText)}
              style={[
                styles.input,
                {
                  borderColor: theme.input.border,
                  color: theme.text.primary,
                },
              ]}
            />
            <TouchableOpacity style={{}} onPress={() => onSearch(searchText)}>
              <Icon
                name="search"
                type="evilicon"
                size={20}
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
      ) : (
        <View style={[styles.rowContainer, styles.margin]}>
          {!isFilterOpen && (
            <TouchableOpacity
              style={[
                styles.icon,
                styles.margin,
                {
                  backgroundColor: theme.enableEdit
                    ? 'rgb(52, 53, 62)'
                    : theme.table.linearGradient.primary,
                  borderColor: theme.table.linearGradient.primary,
                },
              ]}
              onPress={() => {
                setSearchOpen(true);
                dispatch(updateLedgerSearchView(true));
              }}
            >
              <Icon
                name="search"
                type="feather"
                size={15}
                color={colors.gray.primary}
              />
            </TouchableOpacity>
          )}

          <LedgerFilter
            selectedFilter={selectedFilter}
            onFilterSelection={onFilterSelection}
            setIsFilterOpen={setIsFilterOpen}
          />
          {isFilterOpen && (
            <TouchableOpacity
              onPress={() => setIsFilterOpen(false)}
              style={{ marginRight: 38 }}
            >
              <Icon
                name="close"
                type="antdesign"
                size={28}
                color={colors.manatee.color}
              />
            </TouchableOpacity>
          )}
          {!isFilterOpen && (
            <TouchableOpacity
              style={[
                styles.icon,
                styles.margin,
                {
                  backgroundColor: theme.enableEdit
                    ? 'rgb(52, 53, 62)'
                    : theme.table.linearGradient.primary,
                  borderColor: theme.table.linearGradient.primary,
                },
              ]}
              onPress={() => {
                setDownloadFile(true);
                setShareFile(false);
                ledgerListLength > 0 ? download() : downloadEmpty();
              }}
            >
              <SVGS.DownloadIcon height={15} width={15} />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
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
  inputView: {
    width: '100%',
    borderWidth: 1,
    // borderColor: '#34353e',
    height: 40,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginVertical: 4,
    marginRight: 5,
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
  icon: {
    paddingVertical: 9,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
  margin: {
    marginHorizontal: 7,
  },
});

export default LedgerFilterOptions;
