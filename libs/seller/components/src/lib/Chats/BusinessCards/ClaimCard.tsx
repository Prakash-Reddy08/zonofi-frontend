import React from 'react';
import { Text, View, TouchableOpacity, Image } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import { useLinkTo } from '@react-navigation/native';
import CustomAvatar from '../../CustomAvatar';
import { imageTitle, isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import Icon from 'react-native-easy-icon';

// removed seller store

// import { useAppSelector, getSelectedPrincipal } from '@zonofi/seller-store';

const ClaimCard = (props) => {
  const linkTo = useLinkTo();
  const { currentMessage } = props;
  const isActive = currentMessage?.data?.status === 'Active';
  // const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipal);

  const statuses = [
    { code: 'INIT', name: 'Initiated', color: '#00A66D' },
    { code: 'DFT', name: 'Initiated', color: '#00A66D' },
    { code: 'RFNZ', name: 'Re-Submitted', color: '#CC9241' },
    { code: 'FNZ', name: 'Submitted', color: '#CC9241' },
    { code: 'AR', name: 'Rejected by ABI Team', color: '#B74338' },
    { code: 'AA', name: 'Approved by ABI Team', color: '#00A66D' },
    { code: 'VTR', name: 'Rejected by Finance Team ', color: '#B74338' },
    { code: 'VTA', name: 'Approved by Finance Team', color: '#00A66D' },
    { code: 'PFG', name: 'Payment File Generated', color: '#CC9241' },
    { code: 'CNI', name: 'Credit Note Issue', color: '#CC9241' },
    { code: 'LU', name: 'Ledger Updated', color: '#CC9241' },
  ];

  //@ts-ignore
  const calculateTimeLeft = () => {
    let startTime = moment(new Date()).format('HH:mm:ss');
    let endTime = currentMessage?.data?.orderConfirmationETA;
    if (startTime < endTime) {
      let timeLeft = moment
        .utc(moment(endTime, ' HH:mm:ss').diff(moment(startTime, ' HHm:ss')))
        .format('HH:mm');
      return timeLeft;
    }
  };
  const [counter, setCounter] = React.useState(0);
  const [timeLeft, setTimeLeft] = React.useState(calculateTimeLeft());

  React.useEffect(() => {
    setTimeLeft(calculateTimeLeft());
    const timer = setTimeout(() => {
      setCounter(counter + 1);
    }, 60000);
    return () => clearTimeout(timer);
  }, [counter]);

  const theme = useTheme() as any;
  const { fonts, colors, fontSize } = theme;

  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        {currentMessage?.user?.profilePic ? (
          <Image
            source={{ uri: currentMessage?.user?.profilePic }}
            style={[styles.imageStyle]}
          />
        ) : (
          <CustomAvatar
            style={[styles.imageStyle]}
            userName={currentMessage?.user?.firstName}
            source={''}
            title={imageTitle(currentMessage?.user?.firstName ?? 'o', 1)}
          />
        )}
        <View style={[styles.line, { backgroundColor: '#1ec17f' }]} />
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Text
              style={[fonts.semiBold, fontSize.p1, { color: colors.white }]}
            >
              {currentMessage?.user?.firstName}
            </Text>
            <Text
              style={[
                fonts.semiBold,
                fontSize.p0,
                { color: '#9295a5', letterSpacing: 1.2, marginTop: 1 },
              ]}
            >
              {' '}
              •{' '}
            </Text>
            <Text
              style={[
                fonts.regular,
                fontSize.p0,
                { color: '#9295a5', letterSpacing: 1.2 },
              ]}
            >
              {moment(new Date(currentMessage.createdAt)).format('hh:mm A')}
            </Text>
          </View>
          <View style={{ flex: 0.9 }}>
            <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
              {currentMessage?.text}
            </Text>
          </View>
        </View>
      </View>
      <TouchableOpacity
        style={styles.orderItemView}
        onPress={() => {
          AnalyticsService.logEvent({
            category: 'Claim App',
            action: 'claim_card_clicked',
          });
          if (!isWeb()) {
            linkTo(
              `/admin/channels/claimsappmobileview?claimId=${currentMessage?.data?.claimId}&inviteId=${currentMessage?.data?.inviteId}&workspaceId=${currentMessage?.data?.principalWorkspaceId}&appId=CLMAPP01`
            );
          } else {
            // linkTo(
            //   `/admin/principal/claims?claimId=${currentMessage?.data?.claimId}&inviteId=${selectedLinkedWorkSpace?.inviteId}&workspaceId=${currentMessage?.data?.principalWorkspaceId}&appId=CLMAPP01&mode=new`
            // );
          }
        }}
      >
        <View style={styles.topView}>
          <View style={{ width: '61%' }}>
            <Text style={[fontSize.p1, fonts.regular, { color: '#a1a3b4' }]}>
              Claim Code.{' '}
              {currentMessage?.data?.claimCode
                ? currentMessage?.data?.claimCode
                : 'NA'}
            </Text>
            {isActive ? (
              <Text style={[fontSize.p1, fonts.regular, { color: '#a1a3b4' }]}>
                Time left • {timeLeft}
              </Text>
            ) : null}
          </View>
          <View
            style={{
              width: '39%',
              alignItems: 'flex-end',
              justifyContent: 'center',
              marginLeft: 3,
            }}
          >
            <View
              style={[
                styles.statusButton,
                {
                  backgroundColor: isActive ? '#1e3334' : '#2d2e38',
                },
              ]}
            >
              <Text
                style={[
                  fonts.semiBold,
                  fontSize.p10,
                  {
                    color:
                      statuses.find(
                        (s) => s.code === currentMessage?.data?.status
                      )?.color ?? '#9295a5',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                  },
                ]}
              >
                {
                  statuses.find((s) => s.code === currentMessage?.data?.status)
                    ?.name
                }
              </Text>
            </View>
          </View>
        </View>
        <View style={styles.bottomView}>
          <Text style={[fonts.regular, fontSize.p2, { color: colors.white }]}>
            {currentMessage?.data?.claimActivityCount
              ? `Total Activities • ${currentMessage?.data?.claimActivityCount}`
              : ''}
            {'\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'}
            {currentMessage?.data?.claimedActivityCount
              ? `${!isWeb() ? '\n' : ''}Claimed Activities • ${
                  currentMessage?.data?.claimedActivityCount
                }`
              : ''}
            {currentMessage?.data?.totalAmount
              ? `\nTotal Claimed Amount • ₹${
                  currentMessage?.data?.totalAmount
                    ? currentMessage?.data?.totalAmount
                        ?.toFixed(2)
                        .replace(/\.00$/, '')
                        .toString()
                        .replace(/(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g, '$1,')
                    : '0'
                }`
              : ''}
          </Text>
          <Icon type="evilicon" name="arrow-right" size={24} color="#4a4c57" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = EStyleSheet.create({
  container: {
    marginHorizontal: '15rem',
    flex: 1,
    // marginVertical: '5rem',
  },
  imageStyle: {
    width: '40rem',
    height: '40rem',
    borderRadius: '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '2rem',
    // backgroundColor: '#1ec17f',
  },
  line: {
    height: '40rem',
    width: '2rem',
    marginLeft: '10rem',
    marginRight: '10rem',
    marginTop: '1rem',
  },
  orderItemView: {
    marginRight: '15rem',
    borderWidth: 1,
    borderColor: '#21222b',
    marginLeft: '55rem',
    marginVertical: '15rem',
    borderRadius: '6rem',
  },
  topView: {
    flexDirection: 'row',
    paddingHorizontal: '10rem',
    paddingVertical: '12rem',
    backgroundColor: '#21222b',
    // justifyContent: 'space-between',
  },
  statusButton: {
    // backgroundColor: '#1e3334',
    borderRadius: '4rem',
    paddingVertical: '3rem',
    // height: '26rem',
    // alignSelf: 'center',
    paddingHorizontal: '7rem',
    // maxWidth: '35%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  bottomView: {
    flexDirection: 'row',
    paddingHorizontal: '11rem',
    paddingVertical: '15rem',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
});

export default ClaimCard;
