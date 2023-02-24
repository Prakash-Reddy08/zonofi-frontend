import React, { useState } from 'react';
import Drawer from 'react-modern-drawer';
import {
  StyleSheet,
  TouchableOpacity,
  Text,
  View,
  ScrollView,
  Modal,
} from 'react-native';
import 'react-modern-drawer/dist/index.css';
import {
  colors,
  DateTimePicker,
  FloatingLabelInput,
  fontConfig,
  GradientView,
  IncrementDecrementInput,
  LoadingSpinner,
  SchemeActionButtons,
  SchemeTypes,
  SelectDropDown,
  Strings,
} from '@zonofi/shared';
import moment from 'moment';
import _ from 'lodash';
import DrawerListItem from '../drawer-list-item/drawer-list-item';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useGetProductsBySKUIdsMutation,
  useLazyGetSchemeQuery,
} from '@zonofi/seller-rtk-store';
import { Divider } from 'react-native-paper';
import DiscountPopUp from '../discount-pop-up/discount-pop-up';
import SchemesDrawerHeader from '../schemes-drawer-header/schemes-drawer-header';

/* eslint-disable-next-line */
export interface SchemesDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  schemeId: number;
}
const DATETIME_DISPLAY_FORMAT = 'MMM D[,] YYYY[,] hh:mm:ss A';
const SCHEMES_LIST = [SchemeTypes.BUYXGETY, SchemeTypes.PRODUCTDISCOUNT];
const SCHEMES_LIST_DISPLAY = SCHEMES_LIST.map((item, index) => {
  return {
    mainText: _.startCase(item.split('_').join(' ')),
    id: index.toString(),
  };
});

const CUST_GRPS = [
  { mainText: 'Cus Group 1', id: '1' },
  { mainText: 'Cus Group 2', id: '2' },
  { mainText: 'Cus Group 3', id: '2' },
];

export const SchemesDetailsDrawer: React.FC<SchemesDetailsDrawerProps> = ({
  open,
  onClose,
  schemeId,
}) => {
  const [selection, setSelection] = useState<SchemeActionButtons>(
    SchemeActionButtons.CONDITIONS
  );
  const [fetch, response] = useLazyGetSchemeQuery();
  const [fetchXSKUs, responseXSKUs] = useGetProductsBySKUIdsMutation();
  const [fetchYSKUs, responseYSKUs] = useGetProductsBySKUIdsMutation();
  const [fetchSKUs, responseSKUs] = useGetProductsBySKUIdsMutation();

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );

  React.useEffect(() => {
    //TODO : Clean up needed
    if (response?.isSuccess) {
      !_.isEmpty(response?.data?.skusX) &&
        fetchXSKUs({
          body: {
            skuCodes: response?.data?.skusX,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
      !_.isEmpty(response?.data?.skusY) &&
        fetchYSKUs({
          body: {
            skuCodes: response?.data?.skusY,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
      !_.isEmpty(response?.data?.sku) &&
        fetchSKUs({
          body: {
            skuCodes: response?.data?.sku,
          },
          workspaceId: principalWorkspaceDetails?.sellerId,
        });
    }
  }, [response]);

  React?.useEffect(() => {
    if (principalWorkspaceDetails?.sellerId && schemeId) {
      fetch({
        principalWorkspaceId: principalWorkspaceDetails?.sellerId,
        id: schemeId,
      });
    }
  }, [principalWorkspaceDetails?.sellerId, schemeId]);

  const getButtonText = (type: SchemeActionButtons) => {
    switch (type) {
      case SchemeActionButtons.ACTIONS:
        return Strings.ACTIONS;
      case SchemeActionButtons.CONDITIONS:
        return Strings.CONDITIONS;
      case SchemeActionButtons.CONTENT:
        return Strings.CONTENT;
    }
  };
  const renderOptionButtons = (type: SchemeActionButtons) => {
    return (
      <TouchableOpacity
        style={[
          {
            backgroundColor:
              type === selection
                ? colors.mediumAquamarine.opacity20
                : colors.manatee.opacity20,
          },
          styles.button,
        ]}
        onPress={() => setSelection(type)}
      >
        <Text
          style={[
            {
              color:
                type === selection
                  ? colors.mediumAquamarine.color
                  : colors.manatee.color,
            },
            styles.buttonText,
          ]}
        >
          {getButtonText(type)}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={styles.drawer}
        overlayOpacity={0.2}
      >
        <GradientView
          style={{
            flex: 1,
            height: '100%',
            paddingVertical: '2%',
            paddingHorizontal: '5%',
          }}
        >
          <SchemesDrawerHeader closeDrawer={onClose} />
          {response.isFetching ? (
            <LoadingSpinner size={'large'} />
          ) : (
            <ScrollView>
              <FloatingLabelInput
                label={'Name'}
                initialValue={response.data?.name ?? ''}
                validationRules={[]}
                disabled={true}
              />
              <DateTimePicker
                displayFormat={DATETIME_DISPLAY_FORMAT}
                label={'Start Date'}
                initialValue={
                  response?.data?.startsAt &&
                  moment(response?.data?.startsAt).format(
                    DATETIME_DISPLAY_FORMAT
                  )
                }
                disabled={true}
              />
              <DateTimePicker
                displayFormat={DATETIME_DISPLAY_FORMAT}
                label={'End Date'}
                initialValue={
                  response?.data?.endsAt &&
                  moment(response?.data?.endsAt).format(DATETIME_DISPLAY_FORMAT)
                }
                disabled={true}
              />
              <SelectDropDown
                title={'Customer Groups'}
                optionList={CUST_GRPS}
                multiSelect={true}
                initialValue={CUST_GRPS}
                disabled={true}
              />
              <SelectDropDown
                title={'Scheme Type'}
                optionList={SCHEMES_LIST_DISPLAY}
                initialValue={[
                  SCHEMES_LIST_DISPLAY[
                    SCHEMES_LIST.findIndex(
                      (x) => x === response.data?.promotionType
                    )
                  ],
                ]}
                disabled={true}
              />
              <View style={styles.buttonContainer}>
                {renderOptionButtons(SchemeActionButtons.CONDITIONS)}
                {renderOptionButtons(SchemeActionButtons.ACTIONS)}
                <View style={{ width: '30%' }} />
                {/* {renderOptionButtons(SchemeActionButtons.CONTENT)} */}
              </View>
              <View style={{ paddingTop: '2%' }}>
                {response.data?.promotionType === SchemeTypes.BUYXGETY ? (
                  selection !== SchemeActionButtons.CONTENT ? (
                    selection === SchemeActionButtons.CONDITIONS ? (
                      <View>
                        <View style={styles.rowCenter}>
                          <Text
                            style={[
                              styles.text,
                              {
                                marginRight: '3%',
                              },
                            ]}
                          >
                            {Strings.X_QTY}
                          </Text>
                          <IncrementDecrementInput
                            value={response?.data?.qtyX || 0}
                            disabled={true}
                          />
                        </View>
                        <View style={{ paddingVertical: '3%' }}>
                          <Text style={styles.boldText}>
                            {Strings.SELECTED_PRODUCTS.replace(
                              'X',
                              response?.data?.skusX?.length?.toString() || '0'
                            )}
                          </Text>
                        </View>
                        {responseXSKUs?.isSuccess &&
                          !_.isEmpty(responseXSKUs?.data) &&
                          responseXSKUs?.data?.map((x) => {
                            return (
                              <DrawerListItem
                                name={x.productVariants[0].name}
                                price={x.productVariants[0].price / 100}
                                skuCode={x.productVariants[0].sku}
                                mdmCode={x.productVariants[0].hsnCode ?? ''}
                                upcCode={x.productVariants[0].hsnCode ?? ''}
                              />
                            );
                          })}
                      </View>
                    ) : (
                      <View>
                        <View style={styles.rowCenter}>
                          <Text
                            style={[
                              styles.text,
                              {
                                marginRight: '3%',
                              },
                            ]}
                          >
                            {Strings.Y_QTY}
                          </Text>
                          <IncrementDecrementInput
                            value={response?.data?.qtyY || 0}
                            disabled={true}
                          />
                        </View>
                        <View style={{ paddingVertical: '3%' }}>
                          <Text style={styles.boldText}>
                            {Strings.SELECTED_PRODUCTS.replace(
                              'X',
                              response?.data?.skusY?.length?.toString() || '0'
                            )}
                          </Text>
                        </View>
                        {responseYSKUs?.isSuccess &&
                          !_.isEmpty(responseYSKUs?.data) &&
                          responseYSKUs?.data?.map((x) => {
                            return (
                              <DrawerListItem
                                name={x.productVariants[0].name}
                                price={x.productVariants[0].price / 100}
                                skuCode={x.productVariants[0].sku}
                                mdmCode={x.productVariants[0].hsnCode ?? ''}
                                upcCode={x.productVariants[0].hsnCode ?? ''}
                              />
                            );
                          })}
                      </View>
                    )
                  ) : (
                    <View>
                      <Text style={styles.regularText}>
                        <Text
                          style={{
                            ...fontConfig.default.boldItalic,
                          }}
                        >
                          buy_x_get_y_free
                        </Text>{' '}
                        is a type of promotional offer that allows customers to
                        purchase a certain number of items (X) and receive a
                        certain number of additional items (Y) for free. Here
                        are a few examples of how a "Buy X get Y free" promotion
                        could be structured,
                      </Text>
                      <Text style={styles.regularText}>
                        <Text
                          style={{
                            ...fontConfig.default.semiBold,
                            fontSize: 14,
                          }}
                        >
                          Buy one get one free:
                        </Text>{' '}
                        Distributors can purchase one item and receive a second
                        item of the same type for free.
                      </Text>
                      <Text style={styles.regularText}>
                        <Text
                          style={{
                            ...fontConfig.default.semiBold,
                            fontSize: 14,
                          }}
                        >
                          Buy two get one free:
                        </Text>{' '}
                        Distributors can purchase two items and receive a third
                        item of the same type for free.
                      </Text>
                      <Text
                        style={{
                          ...fontConfig.default.semiBold,
                          fontSize: 14,
                          color: colors.manatee.color,
                          lineHeight: 19,
                          paddingTop: '1%',
                        }}
                      >
                        Conditions
                      </Text>
                      <Text style={[styles.regularText, { paddingTop: 0 }]}>
                        Specify the number of items (qtyX) that must be
                        purchased in order to qualify for the promotion, as well
                        as the specific product variants (variantIdsX) that are
                        eligible for the promotion
                      </Text>
                      <Text
                        style={{
                          ...fontConfig.default.semiBold,
                          fontSize: 14,
                          color: colors.manatee.color,
                          lineHeight: 19,
                          paddingTop: '1%',
                        }}
                      >
                        Actions
                      </Text>
                      <Text style={[styles.regularText, { paddingTop: 0 }]}>
                        Specify the number of free items (qtyY) that will be
                        given to the distributor, as well as the specific
                        product variants(variantIdsY) that will be given for
                        free.{' '}
                      </Text>
                    </View>
                  )
                ) : selection === SchemeActionButtons.CONDITIONS ? (
                  <View>
                    <View style={styles.rowCenter}>
                      <Text
                        style={[
                          styles.text,
                          {
                            marginRight: '3%',
                          },
                        ]}
                      >
                        {'MIN QTY'}
                      </Text>
                      <IncrementDecrementInput
                        value={response?.data?.minimumQty || 0}
                        disabled={true}
                      />
                    </View>
                    <View style={{ paddingVertical: '3%' }}>
                      <Text style={styles.boldText}>
                        {Strings.SELECTED_PRODUCTS.replace(
                          'X',
                          response?.data?.sku?.length?.toString() || '0'
                        )}
                      </Text>
                    </View>
                    {responseSKUs?.isSuccess &&
                      !_.isEmpty(responseSKUs?.data) &&
                      responseSKUs?.data?.map((x) => {
                        return (
                          <DrawerListItem
                            name={x.productVariants[0].name}
                            price={x.productVariants[0].price / 100}
                            skuCode={x.productVariants[0].sku}
                            mdmCode={x.productVariants[0].hsnCode ?? ''}
                            upcCode={x.productVariants[0].hsnCode ?? ''}
                          />
                        );
                      })}
                  </View>
                ) : selection === SchemeActionButtons.ACTIONS ? (
                  <View style={styles.borderStyle}>
                    <View style={styles.padding}>
                      <Text style={styles.text}>
                        {`Discount Order By ${
                          response.data?.discountPercentage ?? 0
                        }%`}
                      </Text>
                    </View>
                    <Divider style={styles.divider} />
                    <View style={[styles.padding, styles.rowCenter]}>
                      <DiscountPopUp isPercent={true} disable={true} />
                      <View style={{ width: '50%' }}>
                        <IncrementDecrementInput
                          value={response?.data?.discountPercentage || 0}
                          disabled={true}
                          percentage={true}
                        />
                      </View>
                    </View>
                  </View>
                ) : (
                  <View />
                )}
              </View>
            </ScrollView>
          )}
        </GradientView>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: '35%',
  },
  button: {
    paddingVertical: '2%',
    borderRadius: 4,
    width: '30%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    ...fontConfig.default.bold,
    fontSize: 16,
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 16,
    color: colors.white.color,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.manatee.color,
    lineHeight: 19,
    paddingVertical: '1%',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '2%',
  },
  rowCenter: { flexDirection: 'row', alignItems: 'center' },
  borderStyle: {
    borderColor: colors.onyx.color,
    borderWidth: 1,
    borderRadius: 6,
  },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 1,
  },
  padding: { paddingHorizontal: '3%', paddingVertical: '2%' },
});

export default SchemesDetailsDrawer;
