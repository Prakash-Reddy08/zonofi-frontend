import React from 'react';

import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
  Strings,
} from '@zonofi/shared';
import EasyIcon from 'react-native-easy-icon';
import {
  getPrincipalWorkspaceDetails,
  OrderLine,
  useAppSelector,
  useLazyGetActiveOrderQuery,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';

export interface OrderCartItemProps {
  item: OrderLine;
}

enum Action {
  add = 'add',
  remove = 'remove',
  delete = 'delete',
}
export const OrderCartItem: React.FC<OrderCartItemProps> = ({ item }) => {
  const [post, response] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [fetchActiveOrder] = useLazyGetActiveOrderQuery();

  // React.useEffect(() => {
  //   if (response?.isSuccess)
  //     fetchActiveOrder({
  //       sellerWorkspaceId: selectedPrincipal?.sellerId,
  //       customerInviteId: selectedPrincipal?.inviteId,
  //     });
  // }, [response]);

  const changeQuantity = (action: Action) => {
    !response.isLoading &&
      post({
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        body: {
          customerId: selectedPrincipal?.inviteId,
          lines: [
            {
              productVariantId: item?.productVariantId,
              quantity: getQuantity(action),
            },
          ],
        },
      });
    function getQuantity(action: Action) {
      switch (action) {
        case Action.add:
          return item?.quantity + 1;
        case Action.delete:
          return item?.quantity - 1;
        case Action.remove:
          return 0;
        default:
          throw new Error('invalid action');
      }
    }
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: response?.isLoading
            ? colors.manatee.color
            : 'transparent',
        },
      ]}
    >
      <View>
        <Text style={styles.regular12Manatee}>
        </Text>
        <Text style={styles.regular12Manatee}>
          {Strings.SKU_NUMBER_X.replace('X', item.sku)}
        </Text>
        <View>
        <View style={{flexDirection: 'row'}}>
        <Text style={[styles.regular16White, styles.pTop3]}>
          {item.skuName}
        </Text>
        <View style={styles.pTop3}> 
        { item.discount && <EasyIcon 
                            type="material-community"
                            name="sale"
                            size={20}
                            color= {colors.darkGunmetal.tertiary} />
        }
        </View>
        </View>
        </View>  
        <Text style={[styles.regular14White, styles.pTop5, styles.pBottom10]}>
          {item.skuName}
        </Text>
        <View style={styles.flexRow}>
          {item.discount ? (
            <View style={styles.flexRow}>
              <Text style={styles.regular24White}>
                {Strings.AMOUNT_RUPPES.replace(
                  'X',
                    item.unitPrice.toLocaleString()
                )}
              </Text>

              <Text
                style={[  
                  styles.regular14Manatee,
                  styles.strikeThroughTextDecoration,
                ]}
              >
                {Strings.AMOUNT_RUPPES.replace(
                  'X',
                  item.unitPrice.toLocaleString()
                )}
              </Text>
            </View>
          ) : (
            <Text style={styles.regular24White}>
              {Strings.AMOUNT_RUPPES.replace(
                'X',
                item.unitPrice.toLocaleString()
              )}
            </Text>
          )}
        </View>
      </View>
      <View style={styles.flexEndColumn}>
        <TouchableOpacity
          style={styles.trashButton}
          onPress={() => {
            changeQuantity(Action.remove);
          }}
        >
          <EasyIcon
            type="feather"
            name="trash-2"
            color={colors.white.color}
            size={22}
          />
        </TouchableOpacity>
        
        <View style={styles.counterContainer}> 
          <EasyIcon
            onPress={() => {
              changeQuantity(Action.delete);
            }}
            type="antdesign"
            name="minus"
            color={colors.white.color}
            size={22}
            style={styles.incrementButtons}
          />

          <View style={styles.count}>
            <Text style={styles.medium16White}>{item.quantity}</Text>
          </View>

          <EasyIcon
            onPress={() => {
              changeQuantity(Action.add);
            }}
            type="antdesign"
            name="plus"
            size={22}
            color={colors.white.color}
            style={styles.incrementButtons}
          />
          </View>
        </View>
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
  },
  regular12Manatee: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 12,
  },
  regular14Manatee: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  regular16White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 16,
  },
  regular24White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 24,
  },
  medium16White: {
    ...fontConfig.default.medium,
    fontSize: 16,
    color: colors.white.color,
  },
  pTop3: { paddingTop: hvp(3) },
  pTop5: {
    paddingTop: hvp(5),
  },
  pBottom10: { paddingBottom: hvp(10) },
  regular14White: {
    color: colors.white.color,
    ...fontConfig.default.regular,
    fontSize: 14,
  },
  flexRow: { flexDirection: 'row' },
  strikeThroughTextDecoration: {
    textDecorationLine: 'line-through',
    textDecorationColor: colors.manatee.color,
    textDecorationStyle: 'solid',
  },
  flexEndColumn: { flexDirection: 'column', alignItems: 'flex-end' },
  trashButton: {
    backgroundColor: colors.onyx.color,
    height: hvp(40),
    width: hvp(40),
    borderRadius: hvp(40) / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
    counterContainer: {
    flexDirection: 'row',
    backgroundColor: colors.onyx.color,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: hvp(22),
  },
  count: {
    backgroundColor: colors.darkGunmetal.color,
    padding: 12,
    marginVertical: 2,
  },
  incrementButtons: { paddingHorizontal: 10, paddingVertical: 5 },
});
