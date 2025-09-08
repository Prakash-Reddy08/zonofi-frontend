import { forwardRef, Ref } from 'react';
import { View } from 'react-native';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper, Text } from '../../../common';
import { colors, globalStyles } from '../../../styles';
import { ModalHeaderWithClose } from '../conversations-list/conversation-modal';
import { ConversationData, CustomerTypeKey } from '@zonofi/seller-rtk-store';
import {
  CustomerClassMap,
  findStatusCategory,
  StatusClassMap,
} from '../conversations-list';
import { camelCase, startCase } from 'lodash';

interface ConversationInfoModalProps {
  conversation: ConversationData;
  handleClose: () => void;
}

export const ConversationInfoModal = forwardRef(
  (props: ConversationInfoModalProps, ref: Ref<BottomSheetModal>) => {
    const { conversation, handleClose } = props;
    const {
      customerName = '',
      status = '',
      metadata: { assignedTo = [], tags = [], customerType = '' },
    } = conversation as ConversationData;

    const statusClass = StatusClassMap[findStatusCategory(status)];

    const conversationInfoData = [
      {
        key: 0,
        label: 'Status',
        value: startCase(status),
        textColor: statusClass.color,
      },
      ...(assignedTo.length > 0
        ? [
            {
              key: 1,
              label: 'Assignee',
              value: assignedTo
                .map(({ teamMemberName }) => teamMemberName)
                .join(', '),
              textColor: colors['lightTheme'].jetBlack,
            },
          ]
        : []),
      ...(customerType
        ? [
            {
              key: 2,
              label: 'Lead',
              value: startCase(camelCase(customerType)),
              textColor:
                CustomerClassMap[customerType as CustomerTypeKey].color,
              backgroundColor:
                CustomerClassMap[customerType as CustomerTypeKey]
                  .backgroundColor,
            },
          ]
        : []),
      ...(tags.length > 0
        ? [
            {
              key: 3,
              label: 'Tags',
              value: tags.map((tag) => startCase(camelCase(tag))).join(', '),
              textColor: colors['lightTheme'].jetBlack,
            },
          ]
        : []),
    ];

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
              title={'Conversation Details'}
              subTitle={customerName}
              handleClose={handleClose}
            />

            <Text
              style={[
                globalStyles.ttHovesDemiBold12,
                globalStyles.mL16,
                { color: colors['lightTheme'].dimGray },
              ]}
            >
              {'PROPERTIES'}
            </Text>

            <View
              style={[
                globalStyles.p16,
                globalStyles.borderRd12,
                globalStyles.mT8,
                globalStyles.gap16,
                { backgroundColor: colors['lightTheme'].white },
              ]}
            >
              {conversationInfoData.map((item, index) => {
                return (
                  <View key={index} style={[globalStyles.gap4]}>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium14,
                        { color: colors['lightTheme'].dimGray },
                      ]}
                    >
                      {item.label}
                    </Text>
                    <Text
                      style={[
                        item.backgroundColor
                          ? globalStyles.ttHovesDemiBold12
                          : globalStyles.ttHovesMedium16,
                        { color: item.textColor },
                        item.backgroundColor
                          ? {
                              backgroundColor: item.backgroundColor,
                              paddingHorizontal: 6,
                              paddingVertical: 4,
                              borderRadius: 6,
                              alignSelf: 'flex-start',
                            }
                          : {},
                      ]}
                    >
                      {item.value}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  },
);
