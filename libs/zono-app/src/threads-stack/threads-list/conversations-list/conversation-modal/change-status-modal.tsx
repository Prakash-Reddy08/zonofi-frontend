import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, Divider, Text } from '../../../../common';
import { colors, globalStyles } from '../../../../styles';
import { SVGS } from '../../../../assets';
import { ACTUAL_WIDTH } from '../../../../constants';
import Icon from 'react-native-easy-icon';
import { Strings } from '../../../../locales';
import {
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  updateCurrentConversation,
  useAppSelector,
  useUpdateStatusMutation,
} from '@zonofi/seller-rtk-store';
import { ModalHeaderWithClose } from './modal-header-with-close';

interface ChangeStatusModalProps {
  id: string;
  name: string;
  status: string;
  onClose?: () => void;
}

enum MoreModalType {
  PARENT = 'Parent',
  CHILD = 'Child',
}

export const ChangeStatusModal = forwardRef(
  (props: ChangeStatusModalProps, ref: Ref<BottomSheetModal>) => {
    const statusChildOptions = useMemo(
      () => [
        {
          key: 0,
          icon: <SVGS.ChatMessagePurple />,
          title: Strings.OPEN,
          status: 'Open',
        },
        {
          key: 1,
          icon: <SVGS.SandTimerBrown />,
          title: Strings.IN_PROGRESS,
          status: 'InProgress',
        },
        {
          key: 2,
          icon: <SVGS.SandTimerBrown />,
          title: Strings.AASIGNED,
          status: 'Assigned',
        },
        {
          key: 3,
          icon: <SVGS.FlagGreen />,
          title: Strings.CLOSE,
          status: 'Close',
        },
      ],
      []
    );

    const workspaceId = useAppSelector(getWorkspaceId);

    const [modalType, setModalType] = useState(MoreModalType.PARENT);
    const { id, name, status, onClose } = props;
    const [selectedStatus, setSelectedStatus] = useState<string>('');

    const [updateStatusApi, updateStatusResponse] = useUpdateStatusMutation();

    useEffect(() => {
      setSelectedStatus(status);
    }, [status]);

    const handleClose = () => {
      setModalType(MoreModalType.PARENT);
      onClose?.();
    };

    const onUpdateStatus = (currentStatus: string) => {
      setSelectedStatus(currentStatus);
      updateStatusApi({
        conversationId: id,
        sellerWorkspaceId: workspaceId,
        status: currentStatus,
      });
    };

    useEffect(() => {
      if (updateStatusResponse.isSuccess && updateStatusResponse.data?.data) {
        dispatch(updateCurrentConversation(updateStatusResponse.data?.data));
        handleClose();
        setTimeout(() => {
          dispatch(
            showToast({
              canDisplay: true,
              message: updateStatusResponse.data?.message,
              responseStatus: 'Success',
              type: ErrorVariants.SUCCESS,
            })
          );
        }, 100);
      }
    }, [updateStatusResponse]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        enablePanDownToClose
        enableDynamicSizing
        onBackdropPress={handleClose}
        handleComponent={null}
      >
        <BottomSheetView
          style={[
            globalStyles.borderRdTop16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          <View
            style={[
              globalStyles.borderRdTop16,
              globalStyles.pV20,
              globalStyles.pH16,
              { backgroundColor: colors['lightTheme'].whisperBlue },
            ]}
          >
            <ModalHeaderWithClose
              title={Strings.MORE}
              subTitle={name}
              handleClose={handleClose}
            />

            {modalType === MoreModalType.PARENT ? (
              <TouchableOpacity
                activeOpacity={0.7}
                style={[
                  globalStyles.pV16,
                  globalStyles.pL16,
                  globalStyles.pR6,
                  globalStyles.flexRowAlCenterJcSpaceBetn,
                  globalStyles.borderRd12,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
                onPress={() => setModalType(MoreModalType.CHILD)}
              >
                <View
                  style={[globalStyles.gap12, globalStyles.flexRowAlCenter]}
                >
                  <SVGS.ChangeStatus />
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].jetBlack },
                    ]}
                  >
                    {Strings.CHANGE_STATUS}
                  </Text>
                </View>

                <SVGS.ArrowForwardBlack />
              </TouchableOpacity>
            ) : (
              <View
                style={[
                  globalStyles.borderRd12,
                  globalStyles.pL16,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                {statusChildOptions.map((item, index) => {
                  const isSelected = item.status === selectedStatus;

                  return (
                    <View key={item.key}>
                      <TouchableOpacity
                        activeOpacity={0.7}
                        style={[
                          globalStyles.flexRowAlCenterJcSpaceBetn,
                          globalStyles.pV16,
                        ]}
                        onPress={() => onUpdateStatus(item.status)}
                      >
                        <View
                          style={[
                            globalStyles.flexRowAlCenter,
                            globalStyles.gap12,
                          ]}
                        >
                          {item.icon}
                          <Text
                            style={[
                              globalStyles.ttHovesDemiBold16,
                              { color: colors['lightTheme'].jetBlack },
                            ]}
                          >
                            {item.title}
                          </Text>
                        </View>
                        <Icon
                          type={'material'}
                          name={
                            isSelected ? 'radio-button-on' : 'radio-button-off'
                          }
                          color={
                            isSelected
                              ? colors['lightTheme'].jetBlack
                              : colors['lightTheme'].dimGray
                          }
                          size={22}
                          style={[globalStyles.pR16]}
                        />
                      </TouchableOpacity>
                      {index !== statusChildOptions.length - 1 && (
                        <Divider
                          style={[
                            globalStyles.alignSelfFlexEnd,
                            {
                              width: ACTUAL_WIDTH * 0.815,
                              backgroundColor: colors['lightTheme'].snowColor,
                            },
                          ]}
                        />
                      )}
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
