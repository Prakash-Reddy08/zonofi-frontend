import { ScrollView, StatusBar, View } from 'react-native';
import {
  Text,
  SVGS,
  colors,
  Strings,
  globalStyles,
  CustomerItemView,
  BuyerToSellerStackNavProps,
} from '@zonofi/zono-app';
import { AllContactsData } from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const CampaignStatusScreen: React.FC<
  BuyerToSellerStackNavProps<'CampaignStatusScreen'>
> = ({ navigation }) => {
  const insets = useSafeAreaInsets();

  const campaignStatusData: AllContactsData[] = [
    {
      id: '1',
      phone: '0917698123456',
      customerDetails: {
        name: 'John Doe',
        telephone: '0917698123456',
        companyName: '',
        status: 'send',
        customerCode: '',
      },
    },
    {
      id: '2',
      phone: '0919123456789',
      customerDetails: {
        name: 'Alice Singh',
        telephone: '0919123456789',
        companyName: '',
        status: 'failed',
        customerCode: '',
      },
    },
    {
      id: '3',
      phone: '0919345678901',
      customerDetails: {
        name: 'Rahul Sharma',
        telephone: '0919345678901',
        companyName: '',
        status: 'send',
        customerCode: '',
      },
    },
    {
      id: '4',
      phone: '0919008123456',
      customerDetails: {
        name: 'Priya Verma',
        telephone: '0919008123456',
        companyName: '',
        status: 'failed',
        customerCode: '',
      },
    },
    {
      id: '5',
      phone: '0918889345678',
      customerDetails: {
        name: 'Vikas Gupta',
        telephone: '0918889345678',
        companyName: '',
        status: 'sending',
        customerCode: '',
      },
    },
    {
      id: '6',
      phone: '0917695432109',
      customerDetails: {
        name: 'Anita Reddy',
        telephone: '0917695432109',
        companyName: '',
        status: 'failed',
        customerCode: '',
      },
    },
    {
      id: '7',
      phone: '0916798901234',
      customerDetails: {
        name: 'Suresh Kumar',
        telephone: '0916798901234',
        companyName: '',
        status: 'send',
        customerCode: '',
      },
    },
    {
      id: '8',
      phone: '0919554332211',
      customerDetails: {
        name: 'Neha Patel',
        telephone: '0919554332211',
        companyName: '',
        status: 'send',
        customerCode: '',
      },
    },
    {
      id: '9',
      phone: '0919988776655',
      customerDetails: {
        name: 'Arvind Yadav',
        telephone: '0919988776655',
        companyName: '',
        status: 'failed',
        customerCode: '',
      },
    },
    {
      id: '10',
      phone: '0919293847560',
      customerDetails: {
        name: 'Rita Desai',
        telephone: '0919293847560',
        companyName: '',
        status: 'sending',
        customerCode: '',
      },
    },
  ];

  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].background} />
      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].background,
            marginTop: insets.top,
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[globalStyles.pB50]}
        >
          <View style={[globalStyles.alCentJcCenter, globalStyles.mT36]}>
            <SVGS.VerifiedGreen />
            <Text
              style={[
                globalStyles.ttHovesDemiBold16,
                globalStyles.textAlignCenter,
                globalStyles.mT8,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.CAMPAIGN_SENT_SUCCESS}
            </Text>
          </View>
          <View style={[globalStyles.mH24, globalStyles.mT24]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold10,
                globalStyles.letterSpaceOneAndtwoTenth,
                globalStyles.mB12,
                { color: colors['lightTheme'].black },
              ]}
            >
              {Strings.CAMPAIGN_STATUS}
            </Text>
          </View>
          {campaignStatusData?.map((item, index) => {
            return (
              <View key={index}>
                <CustomerItemView
                  item={item}
                  index={index}
                  isDisabled={true}
                  datalength={campaignStatusData?.length}
                  showStatus
                />
              </View>
            );
          })}
        </ScrollView>
      </View>
    </>
  );
};
