import { TabNavigator } from '@zonofi/commerce-design-system';
import { Button, colors, fontConfig, Strings } from '@zonofi/shared';
import React from 'react';
import Drawer from 'react-modern-drawer';
import 'react-modern-drawer/dist/index.css';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import CfaCustomerList from '../cfa-customer-list/cfa-customer-list';
import LocationDetails from '../location-details/location-details';

/* eslint-disable-next-line */
export interface CfaDetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  locationId: string;
}

export const CfaDetailsDrawer: React.FC<CfaDetailsDrawerProps> = ({
  open,
  onClose,
  locationId,
}) => {
  const tabs = [
    { tabName: 'Details', tabView: <LocationDetails /> },
    { tabName: 'Customers', tabView: <CfaCustomerList /> },
  ];
  return (
    <Modal visible={open} transparent animationType="fade">
      <Drawer
        open={open}
        onClose={onClose}
        direction="right"
        style={styles.drawer}
        overlayOpacity={0.2}
      >
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.heading}>{Strings.CFA}</Text>
            <Button
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              variant="gradient"
              text={Strings.ADD}
              textStyle={styles.buttonText}
              style={styles.button}
            />
          </View>
          <Divider style={styles.divider} />
          <View style={{ paddingHorizontal: '2%' }}>
            <TabNavigator TabList={tabs} />
          </View>
        </View>
      </Drawer>
    </Modal>
  );
};

const styles = StyleSheet.create({
  drawer: {
    width: '35%',
    backgroundColor: colors.darkGunmetal.color,
    borderColor: colors.onyx.color,
  },
  container: {
    paddingHorizontal: '3%',
    paddingVertical: '2%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: '1%',
  },
  heading: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 12,
    textAlign: 'center',
  },
  button: { width: '5vw', paddingVertical: 5, borderRadius: 3 },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
});
export default CfaDetailsDrawer;
