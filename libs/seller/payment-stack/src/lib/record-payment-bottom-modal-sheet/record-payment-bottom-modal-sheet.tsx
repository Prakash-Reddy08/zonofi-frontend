import React, { forwardRef } from 'react';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import { StyleSheet, Text } from 'react-native';
import { Strings } from '@zonofi/zono-money-helpers';
import { FormValue } from '@zonofi/zono-money-helpers';
import {
  BottomSheetModal,
  BottomSheetView,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { RecordPaymentForms } from '../record-payment-forms/record-payment-forms';

interface RecordPaymentBottomModalSheetProps {
  ref?: React.ForwardedRef<BottomSheetModalMethods>;
}
export const RecordPaymentBottomModalSheet: React.FC<RecordPaymentBottomModalSheetProps> =
  forwardRef(({}, ref) => {
    const [formValues, setFormValues] = React.useState<FormValue[]>([]);
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    const activeOffsetX = [-999, 999];
    const activeOffsetY = [-20, 20];
    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);

    const calibrateFormValues = (formValues: FormValue[]) => {
      setFormValues(formValues);
    };

    return (
      <BottomSheetModal
        ref={ref}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        activeOffsetX={activeOffsetX}
        activeOffsetY={activeOffsetY}
        style={styles.gunMetalBackgroundColor}
        handleIndicatorStyle={styles.quartzBackgroundColor}
        handleStyle={styles.gunMetalBackgroundColor}
      >
        <BottomSheetView
          style={styles.bottomSheetViewContainer}
          onLayout={handleContentLayout}
        >
          <Text style={styles.header}>{Strings.MODE_OF_PAYMNT}</Text>
          <RecordPaymentForms calibrateFormValues={calibrateFormValues} />
        </BottomSheetView>
      </BottomSheetModal>
    );
  });

const styles = StyleSheet.create({
  gunMetalBackgroundColor: {
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  bottomSheetViewContainer: {
    flex: 1,
    backgroundColor: colors.darkGunmetal.tertiary,
  },
  quartzBackgroundColor: {
    backgroundColor: colors.quartz.color,
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 22,
    textAlign: 'center',
    color: colors.white.color,
  },
});
