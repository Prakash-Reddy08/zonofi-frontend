import { getConfigValue } from '@zonofi/common';
import { DatePicker, Z_SVGS } from '@zonofi/seller-design-system';
import {
  getDateFilters,
  getToken,
  getWorkspace,
  SelectedDateFilterType,
  updateCustomerLedgerSearchKey,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import {
  colors,
  heightPercentageToDPBoundsViewPort as hvp,
  LoadingSpinner,
  SearchBar,
  shareFile,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import React, { useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';

/* eslint-disable-next-line */
export interface LedgerTabOptionsProps {
  customerInviteId: string;
  search: boolean;
}

export const LedgerTabOptions: React.FC<LedgerTabOptionsProps> = ({
  customerInviteId,
  search,
}) => {
  const workspaceId = useAppSelector(getWorkspace).id;
  const selectedDateFilter =
    useAppSelector(getDateFilters)[
      SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY
    ];
  const token = useAppSelector(getToken);
  const baseUrl = getConfigValue('API_ENDPOINT');
  const [shareLoading, setShareLoading] = React.useState(false);
  const [downloadLoading, setDownloadLoading] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(search);
  const [searchText, setSearchText] = React.useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(updateCustomerLedgerSearchKey(''));
  }, [isSearchOpen]);

  const onShare = () => {
    setShareLoading(true);
    if (token) {
      shareFile(
        customerInviteId,
        `${baseUrl}invoiceservice/partyaccountbook/list/download?sellerWorkspaceId=${workspaceId}&inviteId=${customerInviteId}&startDate=${selectedDateFilter.startDate}&endDate=${selectedDateFilter.endDate}`,
        token,
        setShareLoading
      );
    }
  };
  const onDownload = () => {
    if (token) {
      shareFile(
        customerInviteId,
        `${baseUrl}invoiceservice/partyaccountbook/list/download?sellerWorkspaceId=${workspaceId}&inviteId=${customerInviteId}&startDate=${selectedDateFilter.startDate}&endDate=${selectedDateFilter.endDate}`,
        token,
        setDownloadLoading,
        true
      );
    }
  };
  return (
    <>
      {isSearchOpen ? (
        <SearchBar
          placeholder={''}
          setSearchTerm={setSearchText}
          onCancel={() => {
            setIsSearchOpen(false);
            setSearchText('');
            dispatch(updateCustomerLedgerSearchKey(''));
          }}
          searchText={() => dispatch(updateCustomerLedgerSearchKey(searchText))}
          width={wp(75)}
          variant={'oncancel'}
        />
      ) : (
        <View style={styles.container}>
          <TouchableOpacity style={styles.button} onPress={onShare}>
            {shareLoading ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <Z_SVGS.ShareGrey
                //@ts-ignore
                height={hvp(15)}
                width={hvp(15)}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={onDownload}>
            {downloadLoading ? (
              <LoadingSpinner size={'small'} />
            ) : (
              <Z_SVGS.DownloadGrey
                //@ts-ignore
                height={hvp(15)}
                width={hvp(15)}
              />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.button}
            onPress={() => setIsSearchOpen(true)}
          >
            <Z_SVGS.SearchGrey
              //@ts-ignore
              height={hvp(15)}
              width={hvp(15)}
            />
          </TouchableOpacity>
          <TouchableOpacity style={styles.button}>
            <Z_SVGS.FilterGrey
              //@ts-ignore
              height={hvp(15)}
              width={hvp(15)}
            />
          </TouchableOpacity>
          <DatePicker
            variant="small"
            currentSegment={SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARY}
          />
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  button: {
    backgroundColor: colors.gunMetal.opacity50,
    borderRadius: 4,
    padding: wvp(9),
    marginHorizontal: wvp(1),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LedgerTabOptions;
