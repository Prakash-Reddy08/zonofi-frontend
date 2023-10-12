import React, { Ref, forwardRef, useState } from 'react';
import { BlurBackground, DownloadItem } from '../common';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { TouchableOpacity, View, Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { Divider } from 'react-native-paper';

interface DownloadLedgerModalProps {
  onClose: () => void;
  onDownload: (type: string) => void;
  isLoading: boolean;
}

export const DownloadLedgerModal: React.FC = forwardRef(
  (props: DownloadLedgerModalProps, ref: Ref<BottomSheetModal>) => {
    const { onClose, onDownload, isLoading } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const [downloadFormat, setDownloadFormat] = useState('');

    const onPressDownload = (type: string) => {
      onDownload(type);
      setDownloadFormat(type);
    };

    return (
      <BottomSheetModal
        ref={ref}
        index={0}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        handleIndicatorStyle={{ height: 0 }}
        backdropComponent={() => <BlurBackground />}
      >
        <BottomSheetView
          style={[globalStyles.flex1]}
          onLayout={handleContentLayout}
        >
          <View
            style={[
              globalStyles.pV12,
              globalStyles.topBorderR24,
              {
                backgroundColor: colors['lightTheme'].secondary,
              },
            ]}
          >
            <View
              style={[
                globalStyles.pH12,
                globalStyles.flexRowAlCenterJcSpaceBetn,
              ]}
            >
              <TouchableOpacity onPress={onClose}>
                <Icon
                  type="antdesign"
                  name="close"
                  size={22}
                  color={colors['lightTheme'].textSecondary}
                />
              </TouchableOpacity>
              <Text
                style={[
                  globalStyles.poppinSemiBold18,
                  globalStyles.textAlignCenter,
                  { color: colors['lightTheme'].textPrimary },
                ]}
              >
                {Strings.DOWNLOAD_LEDGER}
              </Text>
              <View />
            </View>
            <Divider style={[globalStyles.divider]} />
            <View style={[globalStyles.pH24, globalStyles.pV12]}>
              <DownloadItem
                displayText="as PDF"
                fileName={'ledger_report'}
                onDownload={() => onPressDownload('pdf')}
                isLoading={downloadFormat === 'pdf' && isLoading}
                format="pdf"
              />
              <DownloadItem
                displayText="as CSV"
                fileName={'ledger_report'}
                onDownload={() => onPressDownload('csv')}
                isLoading={downloadFormat === 'csv' && isLoading}
                format="csv"
              />
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    );
  }
);
