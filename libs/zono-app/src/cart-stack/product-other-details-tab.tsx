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

interface ProductOtherDetailsTabProps {}

export const ProductOtherDetailsTab: React.FC<
  ProductOtherDetailsTabProps
> = () => {
  return (
    <ScrollView style={[globalStyles.mH12]}>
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
          {Strings.STOCK_SALES}
        </Text>
        <View
          style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT16]}
        >
          <HeaderWithSub
            header={Strings.CRR_STOCK}
            sub={'400'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subColor={colors['lightTheme'].cashyGreen}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.SALES_30_DAYS}
            sub={'1000'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
          <HeaderWithSub
            header={Strings.INV_DAYS}
            sub={'20'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
          />
        </View>
        <View style={[globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.CFA_STOCK}
            sub={'High'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subColor={colors['lightTheme'].cashyGreen}
            subPositionEnd={false}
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
          {Strings.PROD_ATTR}
        </Text>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.SRT_ORDR}
            sub={'3'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MIN_ORDR_QTY}
            sub={Strings.PCS_X.replace('X', '50')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.MAX_ORDR_QTY}
            sub={Strings.PCS_X.replace('X', '50')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
        <View style={[globalStyles.flexRowAlCenter, globalStyles.mT16]}>
          <HeaderWithSub
            header={Strings.QTY_MULTI}
            sub={'1'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.PROD_EXP}
            sub={'-'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.ZINS}
            sub={'20'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            subColor={colors['lightTheme'].cherryRed}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
        <HeaderWithSub
          header={Strings.COND}
          sub={'None'}
          headerFontStyle={globalStyles.poppinMedium10}
          subFontStyle={globalStyles.poppinRegular14}
          subPositionEnd={false}
          containerStyle={[globalStyles.flex1, globalStyles.mT16]}
        />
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
            header={Strings.GROSS_WGHT}
            sub={Strings.X_KG.replace('X', '2')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.NET_WGHT}
            sub={Strings.X_KG.replace('X', '2.5')}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
          <HeaderWithSub
            header={Strings.VOL}
            sub={'10'}
            headerFontStyle={globalStyles.poppinMedium10}
            subFontStyle={globalStyles.poppinRegular14}
            subPositionEnd={false}
            containerStyle={[globalStyles.flex1]}
          />
        </View>
      </View>
    </ScrollView>
  );
};
