import React, { useContext, useEffect, useState } from 'react';
import { Modal, View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import Drawer from 'react-modern-drawer';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import {
  useGetOrdersLogsMutation,
  getWorkspaceId,
  useAppSelector,
  OrderLogsTypes,
  Audit,
  getSelectedPrincipalAccount,
  getLinkedWorkspaces,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '@zonofi/commerce-design-system';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface OrdersLogsProps {
  open: boolean;
  closeDrawer: () => void;
  orderId: number;
}

export const OrderLogs: React.FC<OrdersLogsProps> = ({
  open,
  closeDrawer,
  orderId,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [getAuditLogs, auditLogsResponse] = useGetOrdersLogsMutation();
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const loggedInUserType = useGetLoggedInUserType();

  const selectedPrincipalWorkspaceId = linkedWorkSpaces?.find(
    (x) => x.id === selectedLinkedWorkSpace?.id
  )?.principalWorkspaceId;
  const workspaceId = useAppSelector(getWorkspaceId);

  const customerWorkspaceId =
    loggedInUserType === 'distributor'
      ? selectedPrincipalWorkspaceId ?? ''
      : workspaceId;

  const [isHovered, setIsHovered] = useState(false);

  const handlePressIn = () => {
    setIsHovered(true);
  };

  const handlePressOut = () => {
    setIsHovered(false);
  };

  const fontStyles = {
    color: theme.text.primary,
    fontFamily: theme.fontConfig.regular.fontFamily,
  };

  useEffect(() => {
    open &&
      getAuditLogs({
        workspaceId: customerWorkspaceId,
        orderId,
        action: OrderLogsTypes.UPDATE,
      });
  }, [open]);

  const getContent = (content: string) => (
    <Text
      style={[Styles.text14, fontStyles, Styles.content, { color: '#808285' }]}
    >
      {content}
    </Text>
  );

  const getTime = (time: string, updatedBy: string) => (
    <Text
      style={[
        Styles.text10,
        fontStyles,
        { color: '#808285', marginVertical: 4 },
      ]}
    >{`By ${updatedBy ?? '-'} ・ ${time}`}</Text>
  );

  const getModifiedLogs = (data: Audit) => {
    return (
      <View style={[Styles.flexRow, { marginVertical: 8 }]}>
        <View style={Styles.bullet} />
        <View style={Styles.flexColumn}>
          <Text style={[Styles.text14, fontStyles, Styles.content]}>
            {`Order Quantity modified from ${
              data?.updatedFields?.oldQuantity ?? '-'
            } to ${data?.updatedFields?.quantity ?? '-'} `}
            {getContent('for product | ')}
            {getContent(`${data?.sku ?? '-'} | ${data?.productName ?? '-'} `)}
            {!_.isUndefined(data?.sequence) && !_.isNull(data?.sequence) && (
              <Text style={[Styles.text14, fontStyles, Styles.content]}>
                {getContent('in sequence number')}
                {` ${data?.sequence + 1}.`}
              </Text>
            )}
          </Text>
          {getTime(data?.time, data?.updatedBy)}
        </View>
      </View>
    );
  };

  const getDeletedLogs = (data: Audit) => {
    return (
      <View style={[Styles.flexRow, { marginVertical: 8 }]}>
        <View style={Styles.bullet} />
        <View style={Styles.flexColumn}>
          <Text style={[Styles.text14, fontStyles, Styles.content]}>
            {`Item deleted ${data?.sku ?? '-'} | ${
              data?.productName ?? '-'
            } | ${data?.updatedFields?.oldQuantity ?? '-'} Qty deleted `}
            {!_.isUndefined(data?.sequence) && !_.isNull(data?.sequence) && (
              <Text style={[Styles.text14, fontStyles, Styles.content]}>
                {getContent('in sequence number')}
                {` ${data?.sequence + 1}.`}
              </Text>
            )}
          </Text>
          {getTime(data?.time, data?.updatedBy)}
        </View>
      </View>
    );
  };

  const getCreatedLogs = (data: Audit) => {
    return (
      <View style={[Styles.flexRow, { marginVertical: 8 }]}>
        <View style={Styles.bullet} />
        <View style={Styles.flexColumn}>
          <Text style={[Styles.text14, fontStyles, Styles.content]}>
            {getContent('New product added,')}{' '}
            {`${data?.sku ?? '-'} | ${data?.productName ?? '-'} | ${
              data?.updatedFields.quantity ?? '-'
            }`}
          </Text>
          {getTime(data?.time, data?.updatedBy)}
        </View>
      </View>
    );
  };

  const getRemappedLogs = (data: Audit) => {
    return (
      <View style={[Styles.flexRow, { marginVertical: 8 }]}>
        <View style={Styles.bullet} />
        <View style={Styles.flexColumn}>
          <Text style={[Styles.text14, fontStyles, Styles.content]}>
            {`${data?.oldSku ?? '-'} |  ${data?.oldProductName ?? '-'} | ${
              data?.updatedFields?.oldQuantity ?? '-'
            } `}
            {getContent('remapped to')}
            {` ${data?.sku ?? '-'} | ${data?.productName ?? '-'} | ${
              data?.updatedFields?.quantity ?? '-'
            } `}
            {!_.isUndefined(data?.sequence) && !_.isNull(data?.sequence) && (
              <Text style={[Styles.text14, fontStyles, Styles.content]}>
                {getContent('in sequence number')}
                {` ${data?.sequence + 1}.`}
              </Text>
            )}
          </Text>
          {getTime(data?.time, data?.updatedBy)}
        </View>
      </View>
    );
  };

  const renderLogItem = (data: Audit) => {
    switch (data?.action) {
      case OrderLogsTypes.INSERT:
        return getCreatedLogs(data);
      case OrderLogsTypes.UPDATE:
        return getModifiedLogs(data);
      case OrderLogsTypes.REMAPPED:
        return getRemappedLogs(data);
      case OrderLogsTypes.DELETE:
        return getDeletedLogs(data);
      default:
        return null;
    }
  };

  const renderHeader = () => (
    <View
      style={[
        {
          backgroundColor: theme.drawer.header,
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
          height: 64,
        },
      ]}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Image
          source={{ uri: SVGS.TimeLine }}
          style={{ height: 30, width: 30, marginRight: 8 }}
        />
        <Text
          style={{
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontSize: 22,
            color: theme.text.primary,
          }}
        >
          Order Log
        </Text>
      </View>
      {isHovered ? (
        <img
          alt="x"
          src={SVGS.HoverActive}
          onMouseLeave={handlePressOut}
          onClick={() => closeDrawer()}
          style={{ cursor: 'pointer' }}
        />
      ) : (
        <img
          alt="x"
          src={SVGS.Default}
          onMouseEnter={handlePressIn}
          onClick={() => closeDrawer()}
          style={{ cursor: 'pointer' }}
        />
      )}
    </View>
  );

  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={closeDrawer}
        direction="right"
        style={{
          backgroundColor: theme.drawer.background,
          width: '35%',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        }}
        overlayOpacity={0.2}
      >
        {auditLogsResponse?.isLoading ? (
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            {renderHeader()}
            <LoadingSpinner size={'large'} />
          </View>
        ) : !_.isEmpty(auditLogsResponse?.data) ? (
          <View
            // @ts-ignore
            style={{ height: '100vh' }}
          >
            {renderHeader()}
            <ScrollView
              showsVerticalScrollIndicator={true}
              contentContainerStyle={Styles.container}
            >
              {auditLogsResponse?.data &&
                Object.keys(auditLogsResponse?.data)?.map((x) => (
                  <View style={Styles.flexColumn}>
                    <Text
                      style={[
                        Styles.text10,
                        fontStyles,
                        {
                          marginTop: 6,
                          marginBottom: 3,
                          fontFamily: theme.fontConfig.semiBold.fontFamily,
                        },
                      ]}
                    >
                      {x ?? ''}
                    </Text>
                    {auditLogsResponse?.data?.[x]?.map((y: Audit) =>
                      renderLogItem(y)
                    )}
                  </View>
                ))}
            </ScrollView>
          </View>
        ) : (
          <>
            {renderHeader()}
            <View style={Styles.emptyView}>
              <Text style={[fontStyles, { fontSize: 16 }]}>
                No Order Logs Found..
              </Text>
            </View>
          </>
        )}
      </Drawer>
    </Modal>
  );
};

export default OrderLogs;

const Styles = StyleSheet.create({
  container: {
    padding: 28,
    flexDirection: 'column',
  },
  flexColumn: {
    flexDirection: 'column',
  },
  flexRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  text14: {
    fontSize: 14,
  },
  text10: {
    fontSize: 10,
  },
  content: {
    width: '100%',
    maxWidth: 391,
  },
  bullet: {
    backgroundColor: '#DFE0E0',
    height: 12,
    width: 12,
    borderRadius: 12,
    marginRight: 12,
  },
  emptyView: {
    // @ts-ignore
    height: '90vh',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
