import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  CheckinSearchModal,
  colors,
  CustomerCheckinCard,
  DateRange,
  globalStyles,
  Strings,
  SVGS,
  TopHeader,
} from '@zonofi/zono-app';
import moment from 'moment';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { DatePickerModal } from 'react-native-paper-dates';
import { QuickLinksStackNavProps } from '../../navigation';
const mockData = [
  {
    id: 'd48e3d30-d79b-4232-9d0f-5f76c9c7ef82',
    createdDate: '2024-07-10T04:00:05.127Z',
    updatedDate: '2024-08-08T01:22:47.775Z',
    teamMemberId: '6a12994d-b8f1-4aa0-b820-a7b81365d4ea',
    customerId: '7c81a838-1a2b-4037-be0a-f0e195b2ad4e',
    lat: '17.4524762',
    lng: '78.3645647',
    visitedDateTime: '2024-07-10T04:00:03.070Z',
    workspaceId: '6f3c81f1-13a3-4e0f-bfde-a2b71f2636bf',
    locationStatus: 'correct',
    customerDetails: {
      phone: '0916330233020',
      name: 'Ably_Enterprise',
      companyName: 'Ably Enterprises Pvt. Ltd.',
      physicalAddress: {
        address1: 'Gachibowli',
        address2: '216/8, Anjaiah nagar',
      },
      cityName: 'Kothuguda',
      location: null,
    },
    teamMemberDetails: {
      employeeCode: '778999',
      employeeName: 'Thor',
    },
    activities: {
      orders: [
        {
          id: 28609,
          orderPlacedAt: '2024-07-10T11:15:29.173Z',
          totalWithTax: 1200,
          totalQuantity: 1,
          totalLineItems: 10,
          refOrderNumber: 'VSRINC-211',
        },
        {
          id: 28610,
          orderPlacedAt: '2024-07-10T11:17:46.777Z',
          totalWithTax: 784,
          totalQuantity: 1,
          totalLineItems: 2,
          refOrderNumber: 'VSRINC-212',
        },
      ],
      payments: [
        {
          paymentCollected: '0',
        },
      ],
    },
  },
  {
    id: '24b2782d-4472-420f-b370-7876b754ee0a',
    createdDate: '2024-09-19T01:36:52.098Z',
    updatedDate: '2024-09-19T01:36:52.098Z',
    teamMemberId: 'a6516570-6d72-4009-ae60-94a2c83a4dd8',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.4420501',
    lng: '78.3636051',
    visitedDateTime: '2024-09-19 07:06:52.135',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'correct',
    activities: {
      orders: [
        {
          id: '2024-09-19 07:06:52.135',
          orderPlacedAt: '2024-09-19 07:06:52.135',
          totalQuantity: 20,
          refOrderNumber: 'waghmareFoods-2926',
          totalLineItems: 10,
          totalWithTax: 2000,
        },
        {
          id: '2024-09-19 07:06:52.135',
          orderPlacedAt: '2024-09-19 07:06:52.135',
          totalQuantity: 20,
          refOrderNumber: 'waghmareFoods-2926',
          totalLineItems: 10,
          totalWithTax: 2000,
        },
      ],
    },
    teamMemberDetails: {
      id: '1fb50b00-19c9-486e-b844-cce86b707d69',
      inviteId: 'a6516570-6d72-4009-ae60-94a2c83a4dd8',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: '9876789',
      employeeName: 'venky',
      email: 'venky@gmail.com',
    },
  },
  {
    id: '31b8424d-9583-4e5c-96a4-0bbfc961728c',
    createdDate: '2024-09-26T01:45:40.830Z',
    updatedDate: '2024-09-26T01:45:40.830Z',
    teamMemberId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.4524797',
    lng: '78.3645619',
    visitedDateTime: '2024-09-26 07:15:35.729',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'correct',
    teamMemberDetails: {
      id: '96d06eca-b0cc-4429-801f-214e9a957ddd',
      inviteId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: 'SM9876',
      employeeName: 'Samant singh',
      email: 'samanttestsales001@yopmail.com',
    },
  },
  {
    id: '4125127e-2914-480e-91f2-75e9f161385a',
    createdDate: '2024-09-18T08:57:17.940Z',
    updatedDate: '2024-09-18T08:57:17.940Z',
    teamMemberId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.4524927',
    lng: '78.364553',
    visitedDateTime: '2024-09-18 14:27:19.104',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'correct',
    teamMemberDetails: {
      id: '96d06eca-b0cc-4429-801f-214e9a957ddd',
      inviteId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: 'SM9876',
      employeeName: 'Samant singh',
      email: 'samanttestsales001@yopmail.com',
    },
  },
  {
    id: '5c2026c0-fecf-47a2-924d-db540591dd4c',
    createdDate: '2024-09-24T05:53:14.665Z',
    updatedDate: '2024-09-24T05:53:14.665Z',
    teamMemberId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.4524775',
    lng: '78.3645626',
    visitedDateTime: '2024-09-24 11:23:14.150',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'in-correct',
    teamMemberDetails: {
      id: '96d06eca-b0cc-4429-801f-214e9a957ddd',
      inviteId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: 'SM9876',
      employeeName: 'Samant singh',
      email: 'samanttestsales001@yopmail.com',
    },
  },
  {
    id: 'd8c83bc1-0028-4da6-94c2-1d630f8ba17a',
    createdDate: '2024-09-11T04:19:32.372Z',
    updatedDate: '2024-09-11T04:19:32.372Z',
    teamMemberId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.4524865',
    lng: '78.3645531',
    visitedDateTime: '2024-09-11 09:49:33.005',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'correct',
    teamMemberDetails: {
      id: '96d06eca-b0cc-4429-801f-214e9a957ddd',
      inviteId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: 'SM9876',
      employeeName: 'Samant singh',
      email: 'samanttestsales001@yopmail.com',
    },
  },
  {
    id: 'de219476-c46a-40a3-8b51-03cfaf2c1ac1',
    createdDate: '2024-09-02T05:46:03.654Z',
    updatedDate: '2024-09-02T05:46:03.654Z',
    teamMemberId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
    customerId: '44288e11-f7ed-4272-b64d-50774c8cadd3',
    lat: '17.452505',
    lng: '78.3645439',
    visitedDateTime: '2024-09-02 11:16:03.862',
    workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
    locationStatus: 'correct',
    teamMemberDetails: {
      id: '96d06eca-b0cc-4429-801f-214e9a957ddd',
      inviteId: 'c1b01270-587c-43f1-88cf-250dc8bd91c4',
      workspaceId: '09650635-c7d6-4a3c-af9b-4187449fb16e',
      employeeCode: 'SM9876',
      employeeName: 'Samant singh',
      email: 'samanttestsales001@yopmail.com',
    },
  },
];

export const CustomerCheckinListScreen: React.FC<
  QuickLinksStackNavProps<'CustomerCheckinListScreen'>
> = ({ navigation }) => {
  // state variable
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });
  const [openDateRange, setOpenDateRange] = React.useState(false);
  // ref
  const checkinSearchModalRef = React.useRef<BottomSheetModal>(null);
  // action handlers
  const onActionClick = (isBack = true) => {
    const action = isBack ? 'subtract' : 'add';

    setDateRange((prev) => {
      const noOfDays =
        moment(prev.endDate).diff(moment(prev.startDate), 'days') || 1;
      return {
        startDate: moment(prev.startDate)[action](noOfDays, 'days').toString(),
        endDate: moment(prev.endDate)[action](noOfDays, 'days').toString(),
      };
    });
  };
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);
  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({
        startDate: startDate,
        endDate: endDate,
      });
    },
    [setOpenDateRange, setDateRange]
  );

  const dateActions = [
    {
      icon: <SVGS.ArrowBackBlack />,
      isBack: true,
      hitSlop: 'left',
    },
    {
      icon: <SVGS.ArrowForwardBlack />,
      hitSlop: 'right',
    },
  ];

  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].cloudedPearl },
      ]}
    >
      <TopHeader
        headerText={Strings.CHECKIN_LIST}
        subHeaderText={selectedPrincipal?.spaceName || ''}
        onGoBack={() => {
          navigation.canGoBack() && navigation.goBack();
        }}
        onSearchClick={() => {
          checkinSearchModalRef.current?.present();
        }}
      />
      <View
        style={[
          globalStyles.pH16,
          globalStyles.pV12,
          globalStyles.borderTop1,
          globalStyles.flexRowJcSpaceBetn,
          {
            borderTopColor: colors['lightTheme'].grayishblue,
            backgroundColor: colors['lightTheme'].white,
          },
        ]}
      >
        <TouchableOpacity
          onPress={() => {
            setOpenDateRange(true);
          }}
          style={[
            globalStyles.flexRow,
            globalStyles.alignSelfFlexStart,
            globalStyles.pV6,
            globalStyles.pH16,
            globalStyles.borderR42,
            globalStyles.borderWidth1,
            globalStyles.gap8,
          ]}
        >
          <SVGS.CalendarIcon style={globalStyles.mT2} />
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              {
                color: colors['lightTheme'].black,
              },
            ]}
          >
            {`${moment(dateRange.startDate).format('Do MMM YYYY')}  - ${moment(
              dateRange.endDate
            ).format('Do MMM YYYY')}`}
          </Text>
        </TouchableOpacity>
        <View style={globalStyles.flexRow}>
          {dateActions.map((item, index) => (
            <TouchableOpacity
              key={index}
              hitSlop={{
                top: 10,
                bottom: 10,
                [item.hitSlop]: 20,
              }}
              onPress={() => onActionClick(item?.isBack)}
            >
              {item.icon}
            </TouchableOpacity>
          ))}
        </View>
      </View>
      <FlashList
        data={mockData}
        renderItem={({ item }) => (
          <CustomerCheckinCard item={item} isLoading={false} />
        )}
        contentContainerStyle={{
          paddingBottom: 16,
        }}
        estimatedItemSize={100}
      />
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={
          dateRange.endDate
            ? moment(dateRange.endDate).toDate()
            : moment(dateRange.startDate).toDate()
        }
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
      <CheckinSearchModal ref={checkinSearchModalRef} data={mockData} />
    </View>
  );
};
