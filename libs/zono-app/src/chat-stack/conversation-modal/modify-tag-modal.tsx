import React, { forwardRef, useEffect, useState } from 'react';
import { Pressable, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { globalStyles, colors } from '../../styles';
import {
  BottomSheetModalWrapper,
  SelectedTabData,
  SelectionTabs,
  Text,
} from '../../common';
import { ACTUAL_WIDTH } from '../../constants';
import { SVGS } from '../../assets';
import { camelCase, startCase } from 'lodash';
import Icon from 'react-native-easy-icon';
import { MessageEnvelope } from '@zonofi/common';
import {
  MessageSubTagType,
  useGetMessageActionsMap,
  useManageTags,
} from '@zonofi/chats-common';
import { Strings } from '../../locales';

interface ModifyTagModal {
  onClose: () => void;
  envelope: MessageEnvelope;
}

interface TabsData {
  id: 'order' | 'financial' | 'support';
  title: string;
  isSelected: boolean;
}

const Tabs: TabsData[] = [
  {
    id: 'order',
    title: Strings.ORDER,
    isSelected: true,
  },
  {
    id: 'financial',
    title: Strings.FINANCIAL,
    isSelected: false,
  },
  {
    id: 'support',
    title: Strings.SUPPORT,
    isSelected: false,
  },
];

const TAG_MAP = {
  order: [
    'create_order',
    'modify_order',
    'cancel_order',
    'order_enquiry',
    'product_enquiry',
    'delivery_enquiry',
    'return',
    'stock_update',
    'negotiation',
    'discount',
  ],
  financial: ['payment', 'invoice', 'ledger', 'credit_note', 'refund'],
  support: ['issue', 'support_request', 'query'],
};

interface TagListItem {
  title: string;
  isSelected: boolean;
}

export const ModifyTagModal = forwardRef<BottomSheetModal, ModifyTagModal>(
  ({ onClose, envelope }, ref) => {
    const snapPoints = React.useMemo(() => ['50%', '70%'], []);
    const [headerTabs, setHeaderTabs] = useState(Tabs);
    const { messageTag } = useGetMessageActionsMap(envelope);
    const { handleTagUpdate, isTagLoading } = useManageTags({
      envelope,
      onSuccess: onClose,
    });
    const [tagsList, setTagsList] = useState<TagListItem[]>([]);

    const onSelectedTabPress = (item: SelectedTabData) => {
      const updatedTabs = headerTabs.map((tab) => ({
        ...tab,
        isSelected: tab.id === item.id,
      }));
      setHeaderTabs(updatedTabs);
    };

    useEffect(() => {
      const selectedHeader = headerTabs.find((x) => x.isSelected);
      if (selectedHeader) {
        const selectedTag = selectedHeader.id;
        const list = TAG_MAP[selectedTag];
        const currentSubTag = messageTag?.sub_tag;
        setTagsList(
          list.map((item) => ({
            title: item,
            isSelected: currentSubTag === item,
          }))
        );
      } else {
        setTagsList([]);
      }
    }, [headerTabs, messageTag?.sub_tag]);

    const onItemPress = (item: { title: string; isSelected: boolean }) => {
      const updatedTagsList = tagsList.map((tag) => {
        if (tag.title === item.title) {
          return {
            ...tag,
            isSelected: !tag.isSelected,
          };
        }
        return { ...tag, isSelected: false };
      });
      setTagsList(updatedTagsList);
    };

    const onSave = () => {
      const selectedTag = tagsList.find((tag) => tag.isSelected);
      if (selectedTag) {
        handleTagUpdate({
          tag: messageTag?.tag || 'business',
          sub_tag: (selectedTag?.title || '') as MessageSubTagType,
        });
      }
    };

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        handleIndicatorStyle={[
          {
            backgroundColor: colors['lightTheme'].silverSand,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
        onBackdropPress={onClose}
        onBackAction={onClose}
      >
        <View
          style={[
            globalStyles.flex1,
            globalStyles.gap16,
            globalStyles.pB16,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
            <View
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pH20,
                globalStyles.mV12,
              ]}
            >
              <TouchableOpacity activeOpacity={0.7} onPress={onClose}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>

              <Text
                style={[
                  globalStyles.ttHovesDemiBold18,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {Strings.MODIFY_TAGS}
              </Text>

              <TouchableOpacity
                activeOpacity={0.7}
                onPress={onSave}
                disabled={isTagLoading}
              >
                {isTagLoading ? (
                  <ActivityIndicator
                    size={'small'}
                    color={colors['lightTheme'].brandiesBlue}
                  />
                ) : (
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold16,
                      { color: colors['lightTheme'].brandiesBlue },
                    ]}
                  >
                    {Strings.SAVE}
                  </Text>
                )}
              </TouchableOpacity>
            </View>
            <SelectionTabs
              selectionTabs={headerTabs}
              onSelectedTabPress={onSelectedTabPress}
            />
          </View>
          <View
            style={[
              globalStyles.flexRowAlCenterJcCenter,
              globalStyles.mH16,
              { backgroundColor: colors['lightTheme'].lightIceBlue },
            ]}
          >
            <SVGS.SmallInfoIcon />
            <Text
              style={[
                globalStyles.ttHovesRegular12,
                { color: colors['lightTheme'].textPrimary },
              ]}
            >
              {Strings.TAGS_CAN_USED}
            </Text>
          </View>
          <View
            style={[
              { backgroundColor: colors['lightTheme'].white },
              globalStyles.mH16,
              globalStyles.borderRd12,
              globalStyles.pH16,
              globalStyles.pV8,
            ]}
          >
            {tagsList.map(({ title, isSelected }) => (
              <Pressable
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.mV8,
                  globalStyles.gap8,
                ]}
                onPress={() => onItemPress({ title, isSelected })}
              >
                <Icon
                  type={isSelected ? 'ionicon' : 'feather'}
                  name={isSelected ? 'checkbox' : 'square'}
                  size={24}
                  color={colors['lightTheme'].black}
                />

                <Text
                  style={[
                    globalStyles.ttHovesRegular16,
                    { color: colors['lightTheme'].textPrimary },
                  ]}
                >
                  {`# ${startCase(camelCase(title))}`}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </BottomSheetModalWrapper>
    );
  }
);
