import {
  getCurrentChannelId,
  useAppSelector,
  SignedUrlResponse,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import {
  ThemeContext,
  openFileInNewTab,
  globalStyles,
  SHARED_SVGS,
} from '@zonofi/shared';
import { TailSpin } from 'react-loader-spinner';
import { NewSwitchTabs } from '@zonofi/seller-design-system';
import React, { useEffect, useCallback, useState, useMemo } from 'react';
import './styles.scss';

const ImageFiles = [
  'svg',
  'gif',
  'jpeg',
  'jpg',
  'png',
  'webp',
  'bmp',
  'whatsapp-image',
  'sendPaymentRequestQR',
];

export interface ThreadMediaLinkDoc {
  goBack: () => void;
}

export const ThreadMediaLinkDoc: React.FC<ThreadMediaLinkDoc> = ({
  goBack,
}) => {
  const channelId = useAppSelector(getCurrentChannelId);
  const { theme } = React.useContext(ThemeContext);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [fetch, response] = useLazyGetSignedUrlListQuery();

  const tabs = ['Media', 'Docs', 'Links'];

  useEffect(() => {
    fetch({
      id: channelId,
      destination: 'channels',
      path: 'channels',
    });
  }, [channelId]);

  const files = useMemo(() => {
    switch (selectedTab) {
      case 0:
        return response?.data?.filter((x) => ImageFiles.includes(x.type)) || [];
      case 1:
        return (
          response?.data?.filter((x) => !ImageFiles.includes(x.type)) || []
        );
      default:
        return [];
    }
  }, [response, selectedTab]);

  const renderItem = useCallback(
    (media: SignedUrlResponse, index?: number) => {
      const { file, filename, type } = media;
      switch (selectedTab) {
        case 0:
          return (
            <div className='thread_media_img'>
              <img
                key={index}
                alt={filename}
                src={file}
                onClick={() => openFileInNewTab(file, filename)}
                style={{
                  height: 145,
                  width: 145,
                  borderRadius: 4,
                  cursor: 'pointer',
                }}
              />
            </div>
          );
        case 1:
          return (
            <div className="thread-document-container">
              <div className="thread-document-box">
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                  }}
                >
                  <img
                    src={SHARED_SVGS?.DocIcon}
                    alt=""
                    className="thredDocumentIcon"
                  />

                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                      marginLeft: 10,
                    }}
                  >
                    <div
                      style={theme.fontConfig.semiBold}
                      className="comms-font-size-regular"
                    >
                      {filename}
                    </div>
                  </div>
                </div>
                <div
                  onClick={() => {
                    openFileInNewTab(file, filename);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  <img
                    src={'data:image/png;base64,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'}
                    alt=""
                    className="thredDocumentIcon"
                  />
                </div>
              </div>
            </div>
          );
        default:
          return <div />;
      }
    },
    [selectedTab]
  );

  return (
    <div style={globalStyles.flexColumn}>
      <div className="pn-header">
        <div className="pn-header__left">
          <div
            onClick={() => {
              goBack();
            }}
            style={{ cursor: 'pointer' }}
          >
            <img
              src={SHARED_SVGS.ArrowLeft}
              alt=""
              style={{ marginLeft: 16, marginRight: 16, marginTop: 6 }}
            />
          </div>

          <div className="pn-header__left__text comms-font-size-regular">
            Media, Links & Docs
          </div>
        </div>
      </div>
      <div className="pn-header" style={{ maxHeight: 46 }}>
        <NewSwitchTabs
          setSelectedTab={setSelectedTab}
          selectedTab={selectedTab}
          tabs={tabs}
          tabButtonContainerStyles={{
            marginTop: 25,
            ...globalStyles.flexRowAlCenterJcSpaceBetn,
            width: '100%',
          }}
          tabButtonStyle={{
            marginBottom: 22,
          }}
        />
      </div>
      <div className="thread-media-doc-list-item-container">
        {response?.isLoading || response?.isFetching ? (
          <div
            style={{
              ...globalStyles.flexRowAlCenterJcCenter,
              height: 500,
              width: '100%',
              ...globalStyles.displayFlex,
            }}
          >
            <TailSpin
              height={40}
              width={40}
              color={'#6ABE4D'}
              strokeWidth={2.6}
            // ariaLabel="loading"
            />
          </div>
        ) : files?.length ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-betwwen',
              gap: 8,
              height: 'auto',
              overflowY: 'scroll',
            }}
          >
            {files?.map((file, index) => renderItem(file, index))}
          </div>
        ) : (
          <div
            style={{
              ...globalStyles.flexRowAlCenterJcCenter,
              height: 500,
              width: '100%',
              ...globalStyles.displayFlex,
            }}
          >
            <div
              style={{
                ...theme.fontConfig.regular,
                fontSize: 14,
                color: '#808285',
              }}
            >
              No Data Avialable
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
