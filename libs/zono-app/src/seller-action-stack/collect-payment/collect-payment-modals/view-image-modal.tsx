import React, { Ref } from 'react';
import { View, Image } from 'react-native';
import { CollectMediaItem } from '../../../types';
import { colors, globalStyles } from '../../../styles';
import { BottomSheetModalWrapper, TopHeader } from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../../constants';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';
import { isIos } from '@zonofi/common';

interface ViewImageModalProps {
  item: CollectMediaItem | null;
  onClose: () => void;
}

export const ViewImageModal = React.forwardRef(
  (props: ViewImageModalProps, ref: Ref<BottomSheetModal>) => {
    const { item, onClose } = props;
    const currentChannel = useAppSelector(getCurrentChannel);

    const snapPoints = React.useMemo(() => ['100%'], []);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors['lightTheme'].white,
        }}
        enablePanDownToClose={false}
        onBackdropPress={onClose}
        handleIndicatorStyle={{ width: 0 }}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            isIos() && globalStyles.pT36,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <View
            style={[
              globalStyles.flex1,
              { backgroundColor: colors['lightTheme'].black },
            ]}
          >
            <TopHeader
              headerText={Strings.VIEW_IMAGE}
              subHeaderText={currentChannel?.channelName}
              onGoBack={onClose}
              containerStyles={{ marginTop: isIos() ? 0 : 5 }}
            />
            {item?.path && (
              <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
                <Image
                  source={{ uri: item?.path }}
                  style={{
                    width: ACTUAL_WIDTH * 0.9,
                    height: ACTUAL_HEIGHT * 0.8,
                  }}
                  resizeMode={'contain'}
                />
              </View>
            )}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
