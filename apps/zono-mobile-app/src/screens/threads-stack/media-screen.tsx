import { ScrollView, View } from 'react-native';
import { ScreenWrapper, ThreadsStackNavProps } from '@zonofi/zono-app';
import {
  DownloadItem,
  EmptyStateView,
  ImageZoomModal,
  MediaList,
  SVGS,
  Strings,
  ThreadDetailItemProps,
  ThreadDetailSection,
  TopHeader,
  colors,
  globalStyles,
  Text,
} from '@zonofi/zono-app';
import {
  getCurrentChannel,
  useAppSelector,
  useLazyGetSignedUrlListQuery,
} from '@zonofi/seller-rtk-store';
import PagerView from 'react-native-pager-view';
import { StyleSheet } from 'react-native';
import React from 'react';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { ImageFileExtensions } from '@zonofi/common';

const getDocType = (type: string) => {
  switch (type) {
    case 'csv':
    case 'xlsx':
      return <SVGS.XlsFile />;
    case 'pdf':
      return <SVGS.PdfFile />;
    case 'txt':
      return <SVGS.TextFile />;
    default:
      return <SVGS.UnknownFile />;
  }
};

const removeFileExtension = (filename: string) => {
  // Find the last occurrence of the dot
  const lastDotIndex = filename.lastIndexOf('.');

  // If there's no dot or the dot is the first character, return the filename as is
  if (lastDotIndex === -1 || lastDotIndex === 0) {
    return filename;
  }

  // Return the substring from the start to the last dot
  return filename.substring(0, lastDotIndex);
};

export const MediaScreen: React.FC<ThreadsStackNavProps<'MediaScreen'>> = ({
  navigation,
}) => {
  const [fetchMedia, responseMedia] = useLazyGetSignedUrlListQuery();
  const channel = useAppSelector(getCurrentChannel);
  const { channelName, id: channelId } = channel || {};
  const [isZoomModalOpen, setIsZoomModelOpen] = React.useState(false);
  const [selectedImageUrl, setSelectedImageUrl] = React.useState('');
  const [selectedTab, setSelectedTab] = React.useState(0);
  const pagerViewRef = React.useRef<PagerView>();
  const onSelectTab = (tabIndex: number) => {
    pagerViewRef.current?.setPage(tabIndex);
    setSelectedTab(tabIndex);
  };

  const onCloseZoomModal = () => {
    setIsZoomModelOpen(false);
  };

  const onZoomImage = (url: string) => {
    setSelectedImageUrl(url);
    setIsZoomModelOpen(true);
  };

  const tabBarData = [
    {
      headerText: Strings.MEDIA,
    },
    {
      headerText: Strings.DOCS,
    },
  ];

  const mediaData = React.useMemo(
    () =>
      responseMedia?.data?.filter((x) =>
        ImageFileExtensions.includes(x.type)
      ) || [],
    [responseMedia]
  );

  const docsData = React.useMemo(
    () =>
      responseMedia?.data?.filter(
        (x) => !ImageFileExtensions.includes(x.type)
      ) || [],
    [responseMedia]
  );

  React.useEffect(() => {
    fetchMedia({
      id: channelId,
      destination: 'channels',
      path: 'channels',
    });
  }, [channelId]);

  const docsList: ThreadDetailItemProps[] = docsData.map((item) => ({
    leftIcon: getDocType(item.type),
    descText: item.filename,
    subDescText: item.type,
    onPress: () => {},
    showRightIcon: true,
    rightIcon: (
      <DownloadItem
        disabled={false}
        fileName={removeFileExtension(item.filename)}
        isUrl={true}
        apiEndPoint={item.file}
        format={item.type}
        onClose={() => {}}
        isShowText={false}
        isSignedUrl={true}
        iconColor={colors['lightTheme'].primaryTextBlack}
      />
    ),
  }));
  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].background }]}
    >
      <TopHeader
        headerText={Strings.MEDIA}
        subHeaderText={startCase(camelCase(channelName))}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
      />
      <TabView
        selectedTab={selectedTab}
        onSelectTab={onSelectTab}
        tabBarData={tabBarData}
      />
      <PagerView
        initialPage={0}
        ref={pagerViewRef}
        style={globalStyles.flex1}
        onPageSelected={(e) => {
          setSelectedTab(e.nativeEvent.position);
        }}
        useNext={false}
      >
        <MediaList
          key={1}
          media={mediaData}
          onZoomImage={onZoomImage}
          isLoading={responseMedia.isFetching || responseMedia.isLoading}
        />
        <ScrollView>
          {docsList?.length ? (
            <ThreadDetailSection showAll={'always'} items={docsList} key={2} />
          ) : (
            <EmptyStateView
              headerText={Strings.NO_DOC_FOUND}
              icon={
                <Icon
                  name={'file-document-multiple'}
                  type={'material-community'}
                  size={32}
                  color={colors['lightTheme'].black}
                />
              }
            />
          )}
        </ScrollView>
      </PagerView>
      <ImageZoomModal
        isOpen={isZoomModalOpen}
        onClose={onCloseZoomModal}
        url={selectedImageUrl}
      />
    </ScreenWrapper>
  );
};
interface TabViewProps {
  selectedTab: number;
  onSelectTab: (index: number) => void;
  tabBarData: { headerText: string }[];
}
const TabView: React.FC<TabViewProps> = ({
  selectedTab,
  onSelectTab,
  tabBarData,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.pH12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      {tabBarData.map(({ headerText }, index) => (
        <View
          key={index}
          style={[
            globalStyles.flexRowAlCenterJcFlexStart,
            globalStyles.gap4,
            selectedTab === index ? styles.selectedTab : styles.tab,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.textAlignCenter,
              globalStyles.alignSelfCenter,
              {
                color:
                  selectedTab === index
                    ? colors['lightTheme'].black
                    : colors['lightTheme'].textPrimaryGrey,
              },
            ]}
            onPress={() => onSelectTab(index)}
          >
            {headerText}
          </Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  selectedTab: {
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: '#000000',
    paddingHorizontal: 16,
  },
  tab: {
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 2,
    borderBottomColor: colors['lightTheme'].transparent,
  },
  bubbleContainer: {
    backgroundColor: colors['lightTheme'].cherryRed,
  },
});
