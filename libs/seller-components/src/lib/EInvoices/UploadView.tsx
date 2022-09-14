import React, { useState, useRef } from 'react';
import {
  Pressable,
  SectionList,
  Text,
  View,
  TouchableWithoutFeedback,
  Animated,
  Easing,
} from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import ProgressInvoicesList from './ProgressInvoicesList';

const UploadView = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const [open, setOpen] = useState(true);
  const animatedController = useRef(new Animated.Value(0)).current;
  const { progressInvoices, handleUpload } = props;

  const arrowAngle = animatedController.interpolate({
    inputRange: [0, 1],
    outputRange: ['0rad', `${Math.PI}rad`],
  });

  const toggleListItem = () => {
    if (!open) {
      Animated.timing(animatedController, {
        duration: 300,
        toValue: 0,
        useNativeDriver: false,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      }).start();
    } else {
      Animated.timing(animatedController, {
        duration: 300,
        toValue: 1,
        easing: Easing.bezier(0.4, 0.0, 0.2, 1),
        useNativeDriver: false,
      }).start();
    }
    setOpen(!open);
  };

  const getSectionListData = () => {
    let listData = [];

    let fileInvObj = {};

    progressInvoices.map((inv) => {
      if (inv.invoiceNo) {
        let messages;
        if (inv.status === 'F') {
          messages = Object.values(inv.errors).map((err: any) => {
            return err.message;
          });
        }
        let itemData: any = {
          name: inv.invoiceNo,
          status: inv.status,
          type: 'inv',
          messages: messages,
        };
        if (fileInvObj[`${inv.filename}`]) {
          fileInvObj[`${inv.filename}`] = [
            ...fileInvObj[`${inv.filename}`],
            itemData,
          ];
        } else {
          fileInvObj[`${inv.filename}`] = [itemData];
        }
      } else {
        console.log('ret', inv);
        let error: any = Object.values(inv.errors)[0];
        let itemData = {
          name: inv.filename,
          status: inv.status,
          type: 'file',
          messages: error.message,
        };

        fileInvObj[`${inv.filename}`] = [itemData];
      }
    });

    Object.entries(fileInvObj).forEach(([key, value]) => {
      listData.push({
        title: key,
        data: value,
      });
    });

    return listData;
  };

  const listData = getSectionListData();

  return (
    <View style={styles.container}>
      <TouchableWithoutFeedback onPress={toggleListItem}>
        <View style={styles.headerView}>
          <Text style={[fonts.regular, fontSize.p0, { color: colors.white }]}>
            Uploading {progressInvoices?.length} Invoices
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <Animated.View style={{ transform: [{ rotateZ: arrowAngle }] }}>
              <Icon
                type="feather"
                name="chevron-down"
                size={22}
                color="#9295a5"
              />
            </Animated.View>
            <TouchableWithoutFeedback
              onPress={() => props.handleShowUploadView(false)}
            >
              <Icon type="ionicon" name="md-close" size={18} color="#9295a5" />
            </TouchableWithoutFeedback>
          </View>
        </View>
      </TouchableWithoutFeedback>
      {open && (
        <SectionList
          contentContainerStyle={[{ marginHorizontal: 12, overflow: 'hidden' }]}
          showsHorizontalScrollIndicator={false}
          sections={listData}
          keyExtractor={(item, index) => item + index}
          renderItem={({ item }) => {
            return <ProgressInvoicesList item={item} />;
          }}
          renderSectionHeader={({ section: { title } }) => (
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: colors.white, paddingVertical: 8 },
              ]}
            >
              {title}
            </Text>
          )}
          renderSectionFooter={() => (
            <View
              style={{
                borderColor: '#34353e',
                borderWidth: 0.4,
                marginVertical: 3,
              }}
            />
          )}
          ListFooterComponent={() => {
            return (
              <Pressable onPress={handleUpload} style={styles.addButtonView}>
                <Icon
                  type="ionicon"
                  name="add"
                  size={18}
                  color="#fff"
                  style={{
                    marginRight: 5,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginTop: -3,
                  }}
                />
                <Text style={[fonts.semiBold, fontSize.p0, styles.textStyle]}>
                  ADD MORE
                </Text>
              </Pressable>
            );
          }}
        />
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    backgroundColor: '#21222b',
    width: 270,
    maxHeight: 256,
    borderRadius: 6,
  },
  headerView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#34353e',
    height: 42,
    borderTopLeftRadius: 6,
    paddingHorizontal: 12,
    borderTopRightRadius: 6,
  },
  addButtonView: {
    width: 245,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderRadius: 4,
    borderStyle: 'dashed',
    borderWidth: 1,
    borderColor: '#9295a5',
    flexDirection: 'row',
    marginVertical: 12,
  },
  textStyle: {
    color: '#fff',
    letterSpacing: 1.2,
  },
});

export default UploadView;
