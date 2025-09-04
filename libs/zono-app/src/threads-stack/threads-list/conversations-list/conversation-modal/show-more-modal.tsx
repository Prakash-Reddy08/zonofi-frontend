import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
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

interface ShowMoreModalProps {
  id: string;
  name: string;
  status: string;
  onClose?: () => void;
}

enum MoreModalType {
  PARENT = 'Parent',
  CHILD = 'Child',
}

const statusChildOptions = [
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
];

export const ShowMoreModal = forwardRef(
  (props: ShowMoreModalProps, ref: Ref<BottomSheetModal>) => {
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
            }),
          );
        }, 100);
      }
    }, [updateStatusResponse]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={modalType === MoreModalType.PARENT ? ['20%'] : ['42%']}
        enablePanDownToClose
        enableDynamicSizing={false}
        onBackdropPress={handleClose}
        handleComponent={null}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.borderRdTop16,
            globalStyles.pV20,
            globalStyles.pH16,
            { backgroundColor: colors['lightTheme'].whisperBlue },
          ]}
        >
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mB16]}
          >
            <View>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].jetBlack },
                ]}
              >
                {Strings.MORE}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].textFive },
                ]}
              >
                {name}
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                globalStyles.p6,
                globalStyles.borderRd100,
                { backgroundColor: colors['lightTheme'].mistGray },
              ]}
              onPress={handleClose}
            >
              <SVGS.CrossBlack width={16} height={16} />
            </TouchableOpacity>
          </View>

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
              <View style={[globalStyles.gap12, globalStyles.flexRowAlCenter]}>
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
                  <>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      key={item.key}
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
                  </>
                );
              })}
            </View>
          )}
        </View>
      </BottomSheetModalWrapper>
    );
  },
);
