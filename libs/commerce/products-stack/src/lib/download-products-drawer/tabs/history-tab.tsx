import React, { useContext, useEffect } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDownloadGeneratedProductListQuery,
  useLazyDownloadedProductsHistoryQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  EmptyViewNew,
  LoadingSpinner,
  SHARED_PNGS,
  ThemeContext,
  downloadFile,
} from '@zonofi/shared';
import './history-tab.scss';
import { Linking } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';
import { isEmpty } from 'lodash';

export const HistoryTab: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [listDownloadedHistory, listDownloadedHistoryResponse] =
    useLazyDownloadedProductsHistoryQuery();
  const [downloadProductsListFile, downloadProductsListFileResponse] =
    useLazyDownloadGeneratedProductListQuery();

  const onDownload = (key: string) => {
    downloadProductsListFile({
      workspaceId,
      key,
    });
  };

  useEffect(() => {
    listDownloadedHistory({
      workspaceId,
    });
  }, []);

  useEffect(() => {
    if (downloadProductsListFileResponse?.isSuccess) {
      const url =
        downloadProductsListFileResponse?.data?.data?.signedUrl?.signedURL;

      Linking.openURL(url);
      // downloadFile(
      //   url,
      //   downloadProductsListFileResponse?.originalArgs?.key?.split(
      //     '/products/'
      //   )[1] || 'products-list.csv'
      // );
    }
  }, [downloadProductsListFileResponse]);

  return (
    <div className="history-tab">
      {listDownloadedHistoryResponse?.isFetching ? (
        <div style={{ display: 'flex', height: '100%', flex: 1 }}>
          <LoadingSpinner size={'large'} />
        </div>
      ) : listDownloadedHistoryResponse?.isError ? (
        <span
          style={{
            flex: 1,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            ...theme.fontConfig.regular,
          }}
        >
          Something went wrong!
        </span>
      ) : isEmpty(listDownloadedHistoryResponse?.data) ? (
        <EmptyViewNew
          imageUrl={SHARED_PNGS.NoDownloadsImage}
          text={
            'You haven’t downloaded any product files yet. Recently downloaded files will appear here for quick access and re-download'
          }
          heading={'No Downloads Yet'}
          textContainerStyles={{
            width: '335px',
          }}
        />
      ) : (
        <>
          {listDownloadedHistoryResponse?.data?.map((item) => {
            const isDownloading =
              downloadProductsListFileResponse?.isFetching &&
              downloadProductsListFileResponse?.originalArgs?.key === item?.Key;
            const createdOn = moment(item?.LastModified).format(
              'DD/MM/YYYY hh:mmA'
            );
            return (
              <div className="history-tab-item">
                <div className="history-tab-item-left">
                  <CustomSvg
                    svg={SVGS.TimeLine}
                    colors={{}}
                    className="history-tab-item-icon"
                  />
                  <div className="history-tab-item-name">
                    <span style={{ ...theme.fontConfig.regular }}>
                      {item?.Key?.split('/products/')[1]}
                    </span>
                    <span
                      style={{
                        ...theme.fontConfig.regular,
                        fontSize: 11,
                        color: '#414854',
                      }}
                    >{`Created on: ${createdOn}`}</span>
                  </div>
                </div>
                <span
                  style={{
                    ...theme.fontConfig.regular,
                    color: isDownloading ? '#aeaeae' : '#33a7e8',
                    textDecorationLine: isDownloading ? 'none' : 'underline',
                  }}
                  className="history-tab-item-btn"
                  onClick={() => onDownload(item?.Key)}
                >
                  {isDownloading ? 'Downloading...' : 'Download'}
                </span>
              </div>
            );
          })}
        </>
      )}
    </div>
  );
};
