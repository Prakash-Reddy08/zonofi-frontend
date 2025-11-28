import { forwardRef, Ref, useRef, useState } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import {
  AnimatedTextInput,
  BottomSheetModalWrapper,
  DualButtonRow,
  Text,
  TouchableEvent,
} from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { Strings } from '../../../locales';
import { SVGS } from '../../../assets';
import { AnimatedTextInputRef, InputKeyboardType } from '../../../types';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

interface AddTagsModalProps {
  handleClose: () => void;
  onCreateNewPress: (tagName: string) => void;
  onCreateLoading?: boolean;
}

export const AddTagsModal = forwardRef(
  (
    { handleClose, onCreateNewPress, onCreateLoading }: AddTagsModalProps,
    ref: Ref<BottomSheetModal>
  ) => {
    const inputRef = useRef<AnimatedTextInputRef>();
    const scrollViewRef = useRef<KeyboardAwareScrollView>(null);

    const [isNewTag, setIsNewTag] = useState<boolean>(false);
    const [tagName, setTagName] = useState<string>('');

    const onClose = () => {
      setTagName('');
      setIsNewTag(false);
      handleClose();
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        enablePanDownToClose
        enableDynamicSizing
        onBackdropPress={onClose}
        onDismiss={onClose}
      >
        <BottomSheetView
          style={[
            globalStyles.borderRdTop16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          <View style={[globalStyles.borderRdTop16]}>
            <View
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.pH20,
                globalStyles.pT20,
                globalStyles.pB16,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              <TouchableEvent onPress={onClose}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableEvent>

              <View style={[globalStyles.centerItem]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                >
                  {Strings.ADD_TAG}
                </Text>
              </View>
            </View>
            <KeyboardAwareScrollView
              ref={scrollViewRef}
              keyboardShouldPersistTaps="handled"
              enableOnAndroid
              showsVerticalScrollIndicator={false}
              extraScrollHeight={20}
              enableAutomaticScroll
            >
              <View
                style={[
                  globalStyles.mV20,
                  globalStyles.mH20,
                  globalStyles.pV32,
                  isNewTag ? globalStyles.pH20 : globalStyles.pH40,
                  globalStyles.borderRd6,
                  !isNewTag && globalStyles.alCentJcCenter,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                {isNewTag ? (
                  <AnimatedTextInput
                    //@ts-ignore
                    ref={inputRef}
                    editable={true}
                    value={tagName}
                    label={'Enter Tag Name'}
                    onChangeText={(text) => setTagName(text)}
                    textInputheight={47}
                    containerStyle={[globalStyles.width100]}
                    keyboardType={InputKeyboardType.TEXT}
                    labelText={globalStyles.ttHovesMedium15.fontFamily}
                    bordercolor={colors['lightTheme'].textSecondary}
                    labeltextColor={colors['lightTheme'].textSecondary}
                    textFontStyle={globalStyles.ttHovesMedium16}
                    // autofocus={true}
                  />
                ) : (
                  <>
                    <SVGS.Tag width={45} height={45} />
                    <Text
                      style={[
                        globalStyles.ttHovesMedium16,
                        globalStyles.mT6,
                        { color: colors['lightTheme'].secondaryBlack },
                      ]}
                    >
                      {'No Tags Found'}
                    </Text>

                    <TouchableEvent
                      onPress={() => setIsNewTag(true)}
                      style={[
                        globalStyles.mT24,
                        globalStyles.borderWidth2,
                        globalStyles.borderRd12,
                        globalStyles.pV12,
                        globalStyles.width100,
                        globalStyles.alCentJcCenter,
                        { borderColor: colors['lightTheme'].black },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesDemiBold16,
                          { color: colors['lightTheme'].black },
                        ]}
                      >
                        {'Create New Tag'}
                      </Text>
                    </TouchableEvent>
                  </>
                )}
              </View>
            </KeyboardAwareScrollView>

            {isNewTag && (
              <View style={[globalStyles.pH20, globalStyles.pV20]}>
                <DualButtonRow
                  leftButtonText={'Cancel'}
                  leftOnPress={onClose}
                  rightButtonText={Strings.CREATE_NEW}
                  rightOnPress={() => {
                    onCreateNewPress?.(tagName);
                    setTagName('');
                  }}
                  rightButtonLoader={onCreateLoading}
                />
              </View>
            )}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
