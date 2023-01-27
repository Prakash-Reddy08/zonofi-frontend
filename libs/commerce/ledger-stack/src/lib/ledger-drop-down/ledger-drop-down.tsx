import {
  CheckListItem,
  colors,
  fontConfig,
  titleTruncate,
} from '@zonofi/shared';
import React, { useRef, useState } from 'react';
import {
  Modal,
  Text,
  TouchableOpacity,
  View,
  StyleSheet,
  FlatList,
} from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
/* eslint-disable-next-line */
export interface LedgerDropDownProps {
  customerList: { name: string; code: string }[];
}

export const LedgerDropDown: React.FC<LedgerDropDownProps> = ({
  customerList,
}) => {
  const [selected, setSelected] = useState(customerList[0]);
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const [focus, setFocus] = useState(false);
  const DropdownButton = useRef(undefined);

  const [dropdown, setDropdown] = useState({ top: 0, left: 0, width: 0 });

  const toggleDropdown = (): void => {
    focus ? setFocus(false) : openDropdown();
  };

  const openDropdown = (): void => {
    if (DropdownButton && DropdownButton.current) {
      DropdownButton?.current?.measure(
        (
          _fx: number,
          _fy: number,
          w: number,
          h: number,
          px: number,
          py: number
        ) => {
          setDropdown({ top: py + h, left: px, width: w });
        }
      );
    }
    setFocus(true);
  };

  console.log(dropdown, 'dropdown');

  const onItemPress = (id: string) => {
    setSelectedItem([id]);
    setSelected(
      customerList.find((x) => x.code === id) ?? { name: '', code: '' }
    );
  };

  return (
    <TouchableOpacity
      onPress={toggleDropdown}
      ref={DropdownButton}
      style={{ width: '10%' }}
    >
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Text
          style={{
            ...fontConfig.default.regular,
            fontSize: 20,
            color: colors.white.color,
            lineHeight: 24,
          }}
        >
          {titleTruncate(selected?.name, 15)}
        </Text>
        <img src={SVGS.DropDown} />
      </View>
      <Text
        style={{
          ...fontConfig.default.regular,
          fontSize: 13,
          color: colors.metallicSilver.primaryShade,
          lineHeight: 36,
        }}
      >
        {selected?.code}
      </Text>
      {focus && (
        <Modal visible={focus} transparent animationType="none">
          <TouchableOpacity
            style={styles.overlay}
            onPress={() => setFocus(false)}
          >
            <View
              style={[
                styles.list,
                {
                  top: dropdown.top,
                  left: dropdown.left,
                },
              ]}
            >
              <FlatList
                data={customerList}
                renderItem={({ item }) => (
                  <CheckListItem
                    listItem={{
                      id: item?.code,
                      value: item?.name,
                    }}
                    onPress={onItemPress}
                    selectedIds={selectedItem}
                  />
                )}
                scrollEnabled={true}
                nestedScrollEnabled={true}
              />
            </View>
          </TouchableOpacity>
        </Modal>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  list: {
    maxHeight: '30vh',
    position: 'absolute',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.manatee.color,
    borderRadius: 6,
    shadowColor: colors.black.color,
    shadowRadius: 4,
    shadowOffset: { height: 4, width: 0 },
    shadowOpacity: 0.5,
    paddingHorizontal: 5,
  },
  overlay: {
    width: '100%',
    height: '100%',
  },
});

export default LedgerDropDown;
