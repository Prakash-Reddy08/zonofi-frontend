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
          );
        case 1:
          return (
            <div
              key={index}
              style={{
                border: '1px solid #bfc0c2',
                borderRadius: 4,
                padding: 4,
                width: 145,
                height: 145,
              }}
              onClick={() => openFileInNewTab(file, filename)}
            >
              <div
                style={{
                  ...theme.fontConfig.bold,
                  color: theme.text.primary,
                  fontSize: 14,
                }}
              >
                {filename}
              </div>
              <div
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                  fontSize: 12,
                }}
              >
                {type.toUpperCase()}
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
        ) : files.length ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              flexWrap: 'wrap',
              justifyContent: 'space-evenly',
              gap: 6,
              overflowY: 'scroll',
            }}
          >
            {files.map((file, index) => renderItem(file, index))}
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
