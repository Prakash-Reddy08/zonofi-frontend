import { Media } from '@zonofi/seller-rtk-store';
import {
  Image,
  Modal,
  Pressable,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { TextMessage } from '../text-message';
import { displayDateTime } from '@zonofi/pubnub-common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { DownloadItem } from '../../order-stack';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { ImageViewer } from '../../common';

interface Props {
  text?: string;
  media: Media[];
  isOwn: boolean;
  latestTimeToken: string;
  fname: string;
}

export const MediaMessage: React.FC<Props> = ({
  text,
  media,
  isOwn,
  latestTimeToken,
  fname,
}) => {
  const firstMedia = media?.[0];
  const name = firstMedia?.name;
  const cntType = firstMedia?.cntType;
  const [showImageModal, setShowImageModal] = React.useState(false);
  const [showHeader, setShowHeader] = React.useState(true);
  const part = isOwn ? 'right' : 'left';
  return (
    <>
      <View
        style={[
          globalStyles.gap4,
          globalStyles.chatBox,
          isOwn ? globalStyles.chatBoxRight : globalStyles.chatBoxLeft,
          {
            maxWidth: ACTUAL_WIDTH * 0.6,
            paddingHorizontal: 0,
            paddingTop: isOwn && 0,
          },
        ]}
      >
        {isOwn && fname && (
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.pH16,
              { color: colors['lightTheme'].chat[part].headerName },
            ]}
          >
            {fname}
          </Text>
        )}
        <View>
          <TouchableOpacity
            style={[
              globalStyles.posAbsolute,
              {
                zIndex: 5,
                right: 16,
                top: 8,
              },
            ]}
          >
            {firstMedia?.cntType.startsWith('image') &&
              (Boolean(firstMedia?.path) || Boolean(firstMedia?.cUrl)) && (
                <DownloadItem
                  fileName={name}
                  format={'image/jpeg'}
                  onClose={() => {}}
                  apiEndPoint={firstMedia?.path || firstMedia?.cUrl}
                  isUrl={true}
                  isShowText={false}
                  iconColor={colors['lightTheme'].grey}
                  isSignedUrl={true}
                />
              )}
          </TouchableOpacity>
          {firstMedia?.cntType.startsWith('image') ? (
            <Image
              source={{ uri: firstMedia?.path || firstMedia?.cUrl }}
              width={ACTUAL_WIDTH * 0.6}
              height={ACTUAL_HEIGHT * 0.2}
              style={[isOwn && globalStyles.borderRdTop16]}
            />
          ) : (
            <View
              style={[
                globalStyles.borderRd4,
                globalStyles.pH12,
                globalStyles.pV16,
                globalStyles.flexRowAlCenter,
                globalStyles.gap12,
              ]}
            >
              {cntType === 'application/pdf' ? <SVGS.PdfIcon /> : null}
              <View style={[globalStyles.gap4]}>
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    {
                      color: colors['lightTheme'].black,
                    },
                  ]}
                >
                  {name}
                </Text>
                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].grey },
                  ]}
                >
                  {name?.slice(name?.lastIndexOf('.') + 1)?.toUpperCase()}
                </Text>
              </View>
              <DownloadItem
                fileName={name}
                format={cntType}
                onClose={() => {}}
                apiEndPoint={firstMedia?.path || firstMedia?.cUrl}
                isUrl={true}
                isShowText={false}
                iconColor={colors['lightTheme'].grey}
                isSignedUrl={true}
              />
            </View>
          )}
        </View>
        {text.length ? (
          <Text
            style={[
              globalStyles.pH16,
              globalStyles.ttHovesRegular16,
              { color: colors['lightTheme'].chat[part].text },
            ]}
          >
            {text}
          </Text>
        ) : null}

        <Text
          style={[
            globalStyles.ttHovesRegular14,
            globalStyles.pH16,
            { color: colors['lightTheme'].chat[part].time },
          ]}
        >
          {displayDateTime(latestTimeToken || '0', 'time')}
        </Text>
      </View>

      <Modal
        animationType="slide"
        transparent={false}
        visible={showImageModal}
        onRequestClose={() => {
          setShowImageModal(!showImageModal);
        }}
        statusBarTranslucent={false}
      >
        <StatusBar
          backgroundColor={colors['lightTheme'].black}
          translucent={false}
          barStyle={'light-content'}
        />
        <View>
          <View
            style={[
              {
                backgroundColor: colors['lightTheme'].black,
              },
            ]}
          >
            <Pressable
              style={[globalStyles.pH16, globalStyles.pV8]}
              onPress={() => {
                setShowImageModal(false);
              }}
            >
              <Icon
                name={'arrow-back-sharp'}
                type="ionicon"
                size={24}
                color={colors['lightTheme'].white}
              />
            </Pressable>
          </View>

          <Pressable
            onPress={() => {
              setShowHeader(!showHeader);
            }}
            style={[
              globalStyles.alignItemsCenter,
              {
                borderWidth: 1,
              },
            ]}
          >
            <ImageViewer
              cropWidth={ACTUAL_WIDTH}
              cropHeight={ACTUAL_HEIGHT}
              imageWidth={ACTUAL_WIDTH}
              imageHeight={ACTUAL_HEIGHT * 0.8}
              onClick={() => {
                setShowHeader((prev) => !prev);
              }}
              style={{ alignItems: 'center', borderWidth: 5 }}
            >
              <Image
                progressiveRenderingEnabled={true}
                source={{ uri: firstMedia.path || firstMedia.cUrl }}
                width={ACTUAL_WIDTH}
                height={ACTUAL_HEIGHT * 0.8}
              />
            </ImageViewer>
          </Pressable>
        </View>
      </Modal>
    </>
  );
};
