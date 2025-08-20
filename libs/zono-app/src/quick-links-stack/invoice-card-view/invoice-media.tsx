import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { DocumentResponse } from '@zonofi/seller-rtk-store';
import { getDocTypeIcon } from '@zonofi/chats-native';
import { titleTruncate } from '@zonofi/common';
import { DownloadItem } from '../../common';
import { Strings } from '../../locales';

interface InvoiceMediaProps {
  docs: DocumentResponse[];
  onZoomImage: (url: string) => void;
}

export const InvoiceMedia: React.FC<InvoiceMediaProps> = ({
  docs = [],
  onZoomImage,
}) => {
  return (
    <View style={globalStyles.pH12}>
      <Text
        style={[
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.pV12,
          globalStyles.ttHovesDemiBold10,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {Strings.INVOICE_DOCUMENT.toUpperCase()}
      </Text>
      <View
        style={[globalStyles.flexRow, globalStyles.flexWrap, globalStyles.gap4]}
      >
        {docs?.map(({ url }) => {
          let fileName = url.substring(
            url.lastIndexOf('/') + 1,
            url.indexOf('?'),
          );
          const fileExtension = fileName.substring(
            fileName.lastIndexOf('.') + 1,
          );
          fileName = fileName.slice(0, fileName.lastIndexOf('.'));
          const isImage =
            fileExtension.includes('jpeg') || fileExtension.includes('png');
          return (
            <TouchableOpacity
              onPress={() => {
                if (isImage && url) onZoomImage(url);
              }}
              disabled={!isImage}
              style={[
                globalStyles.borderWidth1,
                globalStyles.borderRd12,
                {
                  borderColor: colors['lightTheme'].textSecondaryGRey,
                },
              ]}
            >
              {isImage ? (
                <Image
                  source={{ uri: url }}
                  style={[
                    globalStyles.borderRdTop12,
                    {
                      width: ACTUAL_WIDTH * 0.34,
                      height: ACTUAL_HEIGHT * 0.12,
                    },
                  ]}
                  resizeMode="stretch"
                />
              ) : (
                <View
                  style={[
                    globalStyles.flex1,
                    globalStyles.flexColAlCenterJcCenter,
                    globalStyles.pH26,
                    globalStyles.pV42,
                  ]}
                >
                  {getDocTypeIcon(fileExtension)}
                </View>
              )}
              <View
                style={[
                  globalStyles.p8,
                  globalStyles.borderRdBottom12,
                  {
                    backgroundColor: colors['lightTheme'].textSecondaryGRey,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium8,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {`${titleTruncate(fileName, 20)}.${fileExtension}`}
                </Text>
                {isImage ? (
                  <Text
                    style={[
                      globalStyles.ttHovesMedium8,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.VIEW}
                  </Text>
                ) : (
                  <View style={globalStyles.alignSelfFlexStart}>
                    <DownloadItem
                      fileName={fileName}
                      format={fileExtension}
                      onClose={() => {}}
                      apiEndPoint={url}
                      isUrl={true}
                      isShowText={false}
                      iconColor={colors['lightTheme'].grey}
                      isSignedUrl={true}
                    />
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
