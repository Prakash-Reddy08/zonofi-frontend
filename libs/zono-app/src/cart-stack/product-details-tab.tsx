import { ScrollView, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Text } from 'react-native';
import Icon from 'react-native-easy-icon';
import { HeaderWithInfo } from './header-with-info';
import { Strings } from '../constants';
import { HeaderWithSub } from '../bottom-navigation-stack';
import { SalesTag } from './sales-tag';
import { Divider } from 'react-native-paper';
import { SchemesListItem } from './schemes-list-item';

interface ProductDetailsTabProps {}
const DATA = [
  {
    x: 60,
    y: 5,
    status: 'active',
    dateRange: '24 July 2023 - 23 Sep 2023',
    text: 'Buy minimum 60 pices to avail 5% Discount. Max purchase quantity is 200 pices.',
    schemecode: 'J2CBLT',
  },
  {
    x: 120,
    y: 10,
    status: 'active',
    dateRange: '24 July 2023 - 23 Sep 2023',
    schemecode: '23SDCT',
    text: 'Buy minimum 120 pices to avail 8% Discount. Max purchase quantity is 400 pices.',
  },
  {
    x: 100,
    y: 12,
    status: 'active',
    dateRange: '24 July 2023 - 23 Sep 2023',
    schemecode: 'W2CBLT',
    text: 'Buy minimum 120 pices to avail 8% Discount. Max purchase quantity is 400 pices.',
  },
];

export const ProductDetailsTab: React.FC<ProductDetailsTabProps> = () => {
  return (
    <ScrollView style={[globalStyles.mH12]}>
      <View
        style={[
          globalStyles.flexColumn,
          globalStyles.pH12,
          globalStyles.pV16,
          globalStyles.borderRd8,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <View style={[globalStyles.flexRowAlCenter]}>
          <Text
            style={[
              globalStyles.poppinMedium10,
              { color: colors['lightTheme'].grey },
            ]}
          >
            TMNQPKJNCKSN
          </Text>
          <View
            style={[
              globalStyles.flexRowAlCenterJcCenter,
              globalStyles.p4,
              globalStyles.borderRd4,
              {
                backgroundColor: colors['lightTheme'].magentaViolet10Opacity,
              },
            ]}
          >
            <Icon name="pricetag-outline" type="ionicon" size={8} />
            <Text
              style={[
                globalStyles.poppinSemiBold10,
                globalStyles.mL4,
                { color: colors['lightTheme'].magentaViolet },
              ]}
            >
              NEW
            </Text>
          </View>
        </View>
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            globalStyles.mV5,
            { color: colors['lightTheme'].crayolaBlue },
          ]}
        >
          Johnson baby shampoo 100ml
        </Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT25]}
        >
          <HeaderWithInfo
            amount={65}
            firstSub={Strings.PTS}
            secondSub={'18% GST is applicable'}
          />
          <HeaderWithInfo
            amount={10}
            firstSub={Strings.YOUR_MARGIN}
            secondSub={Strings.X_PERCENT.replace('X', '12')}
          />
          <HeaderWithInfo
            amount={490}
            firstSub={Strings.CRR_STOCK}
            secondSub={Strings.PACK_SIZE_X.replace('X', '10')}
            stock={true}
          />
        </View>
      </View>
      <View
        style={[
          globalStyles.p12,
          globalStyles.borderRd8,
          globalStyles.mT12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.PROD_IDF_PRICN}
        </Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT16]}
        >
          <HeaderWithSub
            header={Strings.UPC}
            sub={'S001-M002'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />
          <HeaderWithSub
            header={Strings.HSN_CODE}
            sub={'283'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.DIVSN}
            sub={'Skin Care'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.UPC}
            sub={'S001-M002'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />

          <View style={[globalStyles.mL60]}>
            <Text
              style={[
                globalStyles.poppinMedium10,
                { color: colors['lightTheme'].grey },
              ]}
            >
              {Strings.COLL}
            </Text>
            <View style={[globalStyles.flexRowAlCenter]}>
              <SalesTag text={Strings.SUMMR_SALE} />
              <SalesTag text={Strings.END_SEASON_SALE} />
            </View>
          </View>
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mT12]} />
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.PTR}
            sub={Strings.RUPEE_X.replace('X', '75.00')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
          />
          <HeaderWithSub
            header={Strings.MRP}
            sub={Strings.RUPEE_X.replace('X', '82.00')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.mL40]}
          />
        </View>
      </View>
      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mT12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            globalStyles.p12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.SCHEMES}
        </Text>
        <View style={[globalStyles.p12]}>
          {DATA.map((item, index) => (
            <SchemesListItem
              qty={item.x}
              schemeCode={item.schemecode}
              dataLength={DATA.length}
              dateRange={item.dateRange}
              discount={item.y}
              index={index}
              infoText={item.text}
            />
          ))}
        </View>
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.p8,
            { backgroundColor: colors['lightTheme'].lightGoldernRod },
          ]}
        >
          <Icon
            type="foundation"
            name="info"
            color={colors['lightTheme'].metallicSunburst}
            size={14}
          />
          <Text
            style={[
              globalStyles.poppinMedium10,
              globalStyles.mL8,
              { color: colors['lightTheme'].metallicSunburst },
            ]}
          >
            {Strings.SCHEME_AUTO_APPLIED}
          </Text>
        </View>
      </View>

      <View
        style={[
          globalStyles.borderRd8,
          globalStyles.mT12,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold16,
            globalStyles.p12,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          {Strings.BASE_UNIT_PACK_SIZE}
        </Text>

        <View style={[globalStyles.flexRowAlCenterJcSpaceAr, globalStyles.p12]}>
          <HeaderWithSub
            header={Strings.BASE_UOM}
            sub={Strings.BOX}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.PACK_SIZE.replace(':', '')}
            sub={Strings.PCS_X.replace('X', '10')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.BOX_QTY}
            sub={Strings.BOX_X.replace('X', '1')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
        </View>
      </View>
    </ScrollView>
  );
};
