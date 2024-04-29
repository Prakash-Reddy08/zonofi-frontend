import React, { useContext, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {
  ErrorVariants,
  Strings,
  ThemeContext,
  getFormattedDate,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
  colors,
  fontConfig,
  downloadFile,
} from '@zonofi/shared';
// import Share from 'react-native-share';
// import RNFetchBlob from 'rn-fetch-blob';
import Icon from 'react-native-easy-icon';
import { SVGS, downloadType } from '@zonofi/commerce-design-system';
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
  VoucherType,
} from '@zonofi/seller-rtk-store';
import LedgerFilter from '../ledger-filter/ledger-filter';
import Popup from 'reactjs-popup';
import _ from 'lodash';

interface LedgerFilterOptionsProps {
  voucherTypes: VoucherType[];
  setSelectedFilter: React.Dispatch<React.SetStateAction<Map<string, string>>>;
  selectedFilter: Map<string, string>;
}

export const LedgerFilterOptions: React.FC<LedgerFilterOptionsProps> = ({
  voucherTypes,
  setSelectedFilter,
  selectedFilter,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const [fetchSignedUrl] = useGetLedgerSignUrlMutation();
  const [fetchLedgerDownload] = useLazyGetLedgerDownloadQuery();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [searchText, setSearchText] = React.useState('');
  const ledgerListLength = useAppSelector(getListLength);
  const dateRange = useAppSelector(getLedgerDateRange);
  const [downloadTypeSelection, setDownloadTypeSelection] = useState('');

  const onFilterSelection = (item: { value: string; voucherType: string }) => {
    const oldSelectedFilter = new Map(selectedFilter);
    if (oldSelectedFilter.get(`${item?.voucherType}`)) {
      oldSelectedFilter.delete(`${item?.voucherType}`);
    } else {
      oldSelectedFilter.set(`${item?.voucherType}`, item?.value);
    }
    setSelectedFilter(oldSelectedFilter);
  };

  const onSearch = (text: string) => {
    if (text?.length > 2) {
      dispatch(updateLedgerSearchKey(text));
    } else {
      dispatch(updateLedgerSearchKey(''));
    }
  };

  const download = async (downloadType: string) => {
    const ledgerDownloadResponse = await fetchLedgerDownload({
      workspaceId: workspaceId,
      partyWorkspaceId: selectedPrincipal?.id as any,
      fromDate: getFormattedDate(dateRange.startDate.toISOString(), 'slashed'),
      toDate: getFormattedDate(dateRange.endDate.toISOString(), 'slashed'),
      downloadContentType: downloadType,
    }).unwrap();

    const signedUrlResponse = await fetchSignedUrl({
      params: {
        destination: 'workspaces',
        workspaceId: ledgerDownloadResponse?.workspaceId,
        fileName: `/${ledgerDownloadResponse?.id}.${downloadType}`,
        method: 'get',
        contentType: `application.${downloadType}`,
      },
    }).unwrap();

    const retryLimit = 5;
    let attempt = 0;

    const downloadWithRetry = async () => {
      if (signedUrlResponse?.presignedUrl) {
        const url = signedUrlResponse?.presignedUrl;
        try {
          await downloadFile(
            url,
            `${ledgerDownloadResponse?.id}.${downloadType}`
          );
        } catch (error: any) {
          if (error.response.status === 404 && attempt < retryLimit) {
            attempt++;
            setTimeout(downloadWithRetry, 1000);
          }
        }
      }
    };

    await downloadWithRetry();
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
            voucherTypes={voucherTypes}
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
            <Popup
              trigger={
                <View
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
                >
                  <SVGS.DownloadIcon height={15} width={15} />
                </View>
              }
              position={['bottom right', 'bottom left', 'top center']}
              on={['hover', 'focus']}
            >
              <View
                style={{
                  width: 234,
                  backgroundColor: theme.enableEdit
                    ? 'rgb(52, 53, 62)'
                    : theme.primary,
                  padding: 8,
                  borderWidth: 1,
                  borderColor: theme.enableEdit ? 'none' : '#C9CCD680',
                  borderStyle: 'solid',
                  shadowColor: '#0000000A',
                  shadowOffset: { width: 0, height: 0 },
                  shadowRadius: 20,
                  borderRadius: 10,
                  maxHeight: 100,
                  flex: 1,
                  flexDirection: 'column',
                }}
              >
                <Text
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 10,
                    color: theme.enableEdit
                      ? colors.manatee.color
                      : theme.text.primary,
                  }}
                >
                  More options
                </Text>
                {downloadType?.map((item, index) => {
                  const isSelected =
                    !_.isUndefined(downloadTypeSelection) &&
                    downloadTypeSelection === item.type;
                  return (
                    <TouchableOpacity
                      style={styles.item}
                      key={index}
                      onPress={async () => {
                        setDownloadTypeSelection(item.type);
                        ledgerListLength > 0
                          ? await download(item.type)
                          : downloadEmpty();
                      }}
                    >
                      <Text
                        style={{
                          fontFamily: 'Fira Sans',
                          fontSize: 14,
                          color: theme.text.primary,
                          marginLeft: 10,
                        }}
                      >
                        {item.name}
                      </Text>

                      {isSelected ? (
                        <SVGS.CheckCircleIconPrimary height="16" width="16" />
                      ) : (
                        <SVGS.CircleIconPrimary height="16" width="16" />
                      )}
                    </TouchableOpacity>
                  );
                })}
              </View>
            </Popup>
          )}
        </View>
      )}
    </View>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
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
    width: 306,
    borderWidth: 1,
    // borderColor: '#34353e',
    height: 40,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginVertical: 4,
    marginRight: 10,
  },
  container: {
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
  item: {
    paddingVertical: 6,
    marginTop: 4,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
});

export default LedgerFilterOptions;
