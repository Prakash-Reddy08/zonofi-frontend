import React, { Ref } from 'react';
import { View, Image } from 'react-native';
import { CollectMediaItem } from '../../../types';
import { colors, globalStyles } from '../../../styles';
import {
  BottomSheetModalWrapper,
  FullScreenModalWrapper,
  FullScreenModalWrapperHandle,
  TopHeader,
} from '../../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../../constants';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { isIos } from '@zonofi/common';

interface ViewImageModalProps {
  item: CollectMediaItem | null;
  onClose: () => void;
}

export const ViewImageModal = React.forwardRef(
  (props: ViewImageModalProps, ref: Ref<FullScreenModalWrapperHandle>) => {
    const { item, onClose } = props;
    const currentChannel = useAppSelector(getCurrentChannel);

    return (
      <FullScreenModalWrapper ref={ref}>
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
      </FullScreenModalWrapper>
    );
  },
);
