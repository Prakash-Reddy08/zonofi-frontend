import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { CheckBox, EmptyStateView } from '../common';
import React from 'react';
import Icon from 'react-native-easy-icon';
import { PoDetailsPrimaryInfo } from './po-details-primary-info';
import {
  PoFile,
  dispatch,
  getSelectedPos,
  store,
  updateSelectedPos,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { PoFileTemplateStatus } from '../types';
import _ from 'lodash';
import { ImportSourceEnum } from '../types';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { FlashList } from '@shopify/flash-list/src';
import { useFocusEffect } from '@react-navigation/native';

interface UploadOrderViewProps {
  onPressNavigation: (id: string) => void;
  cartData: PoFile[];
  onDeletePress: (id: string) => void;
}

export const UploadOrderView: React.FC<UploadOrderViewProps> = ({
  onPressNavigation,
  cartData,
  onDeletePress,
}) => {
  const [currPage, setCurrPage] = React.useState(1);
  const [data, setData] = React.useState<PoFile[]>([]);
  const itemsPerPage = 20;

  const handleEndReached = () => {
    // Calculate the maximum number of pages
    const maxPage = Math.ceil(cartData.length / itemsPerPage);

    // If the current page is less than the maximum page, increment the page
    if (currPage < maxPage) {
      setCurrPage(currPage + 1);
    }
  };

  React.useEffect(() => {
    if (!_.isNil(cartData) && !_.isEmpty(cartData) && currPage >= 1) {
      const uploadData = cartData?.filter(
        (x) => x.importSource === ImportSourceEnum.UPLOAD
      );
      // Calculate the start and end indices for the current page
      const startIndex = (currPage - 1) * itemsPerPage;
      const endIndex = startIndex + itemsPerPage;
      const d = uploadData
        ?.sort((a, b) => b.uploadedDate.localeCompare(a.uploadedDate))
        ?.slice(startIndex, endIndex); // Get the items for the current page

      setData((prevData) => [...prevData, ...d]);
    }
  }, [currPage, cartData]);

  const renderItem = React.useCallback(
    ({ item }) => (
      <UploadOrderItemMemo
        onPressNavigation={onPressNavigation}
        item={item}
        onDeletePress={onDeletePress}
      />
    ),
    []
  );

  return (
    <FlashList
      data={data}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={[globalStyles.mT12]} />}
      ListEmptyComponent={() => (
        <EmptyStateView
          headerText={Strings.EMPTY_CART}
          icon={<SVGS.EmptyCart />}
          subHeaderText={Strings.YOU_DONT_HAVE_ORDERS.replace(
            'X',
            Strings.UPLOAD
          )}
        />
      )}
      ListHeaderComponent={() => <View style={[globalStyles.mT12]} />}
      estimatedItemSize={120}
      renderItem={renderItem}
      onEndReached={handleEndReached}
      onEndReachedThreshold={0.2}
    />
  );
};

interface UploadOrderItemProps {
  item: PoFile;
  onPressNavigation: (id: string) => void;
  onDeletePress: (id: string) => void;
}

const UploadOrderItem: React.FC<UploadOrderItemProps> = ({
  item,
  onPressNavigation,
  onDeletePress,
}) => {
  const lastItemId = React.useRef(item.id);
  const [selected, setSelected] = React.useState(false);
  const selectedPos = getSelectedPos(store.getState());
  const onItemPress = (poId: string) => {
    dispatch(updateSelectedPos(poId));
  };
  if (item.id !== lastItemId.current) {
    lastItemId.current = item.id;
    const selectedPosSelected = selectedPos.includes(item.id);
    setSelected(selectedPosSelected);
  }

  return (
    <View
      style={[
        globalStyles.flexRowAlFlexStartJcSpaceBetn,
        globalStyles.flex1,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.mH12,
        globalStyles.borderRd8,
        { backgroundColor: colors['lightTheme'].secondary },
        globalStyles.shadowLight,
      ]}
    >
      <CheckBox
        disabled={
          !item.lines?.some(
            (x) => x.status === PoFileTemplateStatus.ORDER_CREATED
          )
        }
        isSelected={selected}
        onPress={() => {
          setSelected(!selected);
          onItemPress(item.id);
        }}
      />

      <PoDetailsPrimaryInfo item={item} />
      <TouchableOpacity
        onPress={() => onDeletePress(item.id)}
        style={[globalStyles.alignSelfCenter]}
      >
        <Icon
          name="trash"
          type="evilicon"
          color={colors['lightTheme'].grey}
          size={25}
          style={[globalStyles.mR16]}
        />
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => {
          onPressNavigation(item.id);
        }}
        style={[globalStyles.alignSelfCenter]}
      >
        <Icon
          name="chevron-thin-right"
          type="entypo"
          color={colors['lightTheme'].crayolaBlue}
          size={30}
          style={[globalStyles.alignSelfCenter]}
        />
      </TouchableOpacity>
    </View>
  );
};

const UploadOrderItemMemo = React.memo(UploadOrderItem);
