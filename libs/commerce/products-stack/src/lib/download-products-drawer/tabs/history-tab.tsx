import React, { useContext, useEffect } from 'react';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyDownloadGeneratedProductListQuery,
  useLazyDownloadedProductsHistoryQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  LoadingSpinner,
  ThemeContext,
  downloadFile,
} from '@zonofi/shared';
import './history-tab.scss';
import { Linking } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import moment from 'moment';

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

      Linking.openURL(url)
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
                    <span style={{ ...theme.fontConfig.semiBold, fontSize: 14, color: 'rgb(103, 103, 105)', textTransform: 'capitalize' }}>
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
                    ...theme.fontConfig.semiBold,
                    color: isDownloading ? '#aeaeae' : '#33a7e8',
                    // textDecorationLine: isDownloading ? 'none' : 'underline',
                  }}
                  className="history-tab-item-btn"
                  onClick={() => onDownload(item?.Key)}
                >
                  <span style={{ width: '16px', height: '16px', display: 'inline-block', marginRight: '4px' }}>
                    <CustomSvg
                      svg={SVGS.Download}
                      colors={{
                        fill: isDownloading ? '#aeaeae' : '#33a7e8',  // Dynamic color based on isDownloading
                      }}
                      className="history-tab-download-icon"
                    />
                  </span>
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
