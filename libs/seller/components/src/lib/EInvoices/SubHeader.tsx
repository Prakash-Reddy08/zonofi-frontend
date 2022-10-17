import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { useTheme, Switch } from 'react-native-paper';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';

const SubHeader = (props) => {
  const theme: any = useTheme();
  const { colors, fonts, fontSize } = theme;

  const {
    onPreviousPage,
    onNextPage,
    totalInvoices,
    startRecord,
    endRecord,
    onToggleSwitch,
    pageNo,
    isSwitchOn,
  } = props;
  let isNextPageDisable = Math.ceil(totalInvoices / 10);
  return (
    <View style={styles.container}>
      <View style={{ paddingLeft: 25, flexDirection: 'row' }}>
        <Text
          style={[
            fonts.regular,
            fontSize.p0,
            { color: colors.white, paddingRight: 10 },
          ]}
        >
          Show search
        </Text>
        <Switch
          value={isSwitchOn}
          onValueChange={onToggleSwitch}
          color={'#00c17f'}
          style={{ height: 15 }}
        />
      </View>
      {totalInvoices > 0 && (
        <View
          style={{
            paddingRight: 25,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Text
            style={[
              fonts.regular,
              fontSize.p1,
              { color: colors.white, paddingRight: 4 },
            ]}
          >
            {`${startRecord}-${endRecord} of ${totalInvoices}`}
          </Text>
          <TouchableOpacity
            onPress={() => {
              if (pageNo > 1) {
                onPreviousPage();
              }
            }}
          >
            <Icon
              type="evilicon"
              name="arrow-left"
              size={22}
              color={pageNo === 1 ? '#4a4c58' : '#9295a5'}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              if (pageNo < isNextPageDisable) {
                onNextPage();
              }
            }}
          >
            <Icon
              type="evilicon"
              name="arrow-right"
              size={22}
              color={pageNo === isNextPageDisable ? '#4a4c58' : '#9295a5'}
            />
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    height: 40,
    backgroundColor: '#292933',
    width: '100%',
    justifyContent: 'space-between',
    flexDirection: 'row',
    alignItems: 'center',
  },
});

export default SubHeader;
