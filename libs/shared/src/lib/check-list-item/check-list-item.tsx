import React from 'react';
import { Text, StyleSheet, View } from 'react-native';
import { TouchableOpacity } from '@gorhom/bottom-sheet';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import Icon from 'react-native-easy-icon';
import { CustomerRecordsEntity } from '@zonofi/seller-rtk-store';
import _ from 'lodash';

interface CheckListItemProps {
  listItem: CustomerRecordsEntity;
  selectedId: string;
  onPress: (id: string) => void;
}

export const CheckListItem: React.FC<CheckListItemProps> = ({
  listItem,
  selectedId,
  onPress,
}) => {
  return (
    <View style={styles.container}>
      {
        <TouchableOpacity
          onPress={() => {
            onPress(listItem.id);
          }}
        >
          <Text style={styles.regularText}>{listItem.companyName}</Text>
        </TouchableOpacity>
      }
      {selectedId === listItem.id ? (
        <Icon
          type="material"
          name="check-circle"
          color={colors.jade.secondary}
          size={20}
        />
      ) : (
        <Icon
          type="material"
          name="circle"
          color={colors.chineseBlack.secondary}
          size={20}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 16,
    color: colors.white.color,
  },
  container: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 10,
  },
});
