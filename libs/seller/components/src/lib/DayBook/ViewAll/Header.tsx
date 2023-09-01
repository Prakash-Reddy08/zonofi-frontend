import React, { useContext } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ActivityIndicator,
  ViewStyle,
} from 'react-native';
import { Colors } from '../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import Popup from 'reactjs-popup';
import DayPicker from '../DateFilter/DayPicker/DayPicker';
import DayFilterPickerModal from '../DateFilter/DayFilterPickerModal/DayFilterPickerModal';
import { DayFilterOption } from '../types/enum';
import {
  getDateFilters,
  useAppSelector,
  SelectedDateFilterType,
} from '@zonofi/seller-rtk-store';
import { updateDateFilters, getFiscalDates } from '../helpers/helpers';
import moment from 'moment-timezone';
import { ArrowBack, FileDownload } from '../../Icons';
import { SVGS } from '../../Assets';
import { isUndefined } from 'lodash';
import {
  ALL_ROUTES,
  ThemeContext,
  colors,
  getZonoMoneyRoute,
} from '@zonofi/shared';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

const Header = ({ title, ...props }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const location = useLocation();
  const path = location.pathname.split('/');
  const routeName = path[path.length - 1];
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const isSummary = [
    'teamCollectionSummary',
    'outstandingByRoute',
    'outstandingByTeamMember',
  ].includes(routeName);
  const isBothFormatsDownload = [
    'dueByCustomerReport',
    'dueByRoute',
    'teamCollection',
    'teamCollectionSummary',
    'outstandingByRoute',
    'outstandingByTeamMember',
    'customerLedgerSummary',
  ].includes(routeName);
  const isDateRangeRequired = [
    'teamCollectionSummary',
    'customerLedgerSummary',
    'dueByRoute',
    'dueByCustomerReport',
    'teamMemberOutstandingSummary',
  ].includes(routeName);
  const isFromDaybookPage = JSON.parse(searchParams.get('isDaybook')) === true;
  const selectedDateFilters = useAppSelector(getDateFilters);
  const date = selectedDateFilters[SelectedDateFilterType.DAYBOOK];

  const goBack = () => {
    navigate(ALL_ROUTES.REPORTS_PAGE.path);
  };
  const navigateDaybookPage = () => {
    updateDaybookFilterInfo();
    if (isFromDaybookPage) {
      navigate(
        getZonoMoneyRoute(
          ALL_ROUTES.DAYBOOK_BASE_ROUTE.path,
          ALL_ROUTES.DAYBOOK_DETAILS.path
        )
      );
    } else {
      window.history.back();
    }
  };
  const updateDaybookFilterInfo = () => {
    routeName === 'teamCollection' && props.setDateKey(true);
    updateDateFilters(
      SelectedDateFilterType.DAYBOOK,
      moment(
        getFiscalDates(moment(date.endDate, 'DD/MM/YYYY')).thisFiscalStart,
        'YYYY-MM-DD'
      ).format('DD/MM/YYYY'),
      date.endDate,
      date.type
    );
    updateDateFilters(
      SelectedDateFilterType.DUE_BY_CUSTOMER,
      moment(
        getFiscalDates(moment(date.endDate, 'DD/MM/YYYY')).thisFiscalStart,
        'YYYY-MM-DD'
      ).format('DD/MM/YYYY'),
      date.endDate,
      date.type
    );
    updateDateFilters(
      SelectedDateFilterType.DUE_BY_ROUTE,
      moment(
        getFiscalDates(moment(date.endDate, 'DD/MM/YYYY')).thisFiscalStart,
        'YYYY-MM-DD'
      ).format('DD/MM/YYYY'),
      date.endDate,
      date.type
    );
    updateDateFilters(
      SelectedDateFilterType.TEAM_MEMBER_COLLECTION,
      date.endDate,
      date.endDate,
      date.type
    );
    updateDateFilters(
      SelectedDateFilterType.OUTSTANDING_TEAM_MEMBER_SUMMARY,
      date.endDate,
      date.endDate,
      date.type
    );
    updateDateFilters(
      SelectedDateFilterType.CUSTOMER_LEDGER_SUMMARYY,
      date.endDate,
      date.endDate,
      date.type
    );
  };

  const downloadButton = (text, download) => {
    return (
      <TouchableOpacity
        onPress={() => download()}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          paddingVertical: 8,
        }}
      >
        <Text
          style={{
            color: theme.text.primary,
            fontSize: 14,
            fontWeight: 'bold',
            fontFamily: 'Fira Sans',
          }}
        >
          {text}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View
      style={[
        styles.headerContainer,
        {
          backgroundColor: theme.header.primary,
        },
      ]}
    >
      <View style={styles.titleContainer}>
        <TouchableOpacity
          onPress={() => {
            isSummary ? goBack() : navigateDaybookPage();
          }}
        >
          <ArrowBack color={theme.text.primary} />
        </TouchableOpacity>
        <Text
          style={[
            styles.headerText,
            {
              color: theme.text.primary,
            },
          ]}
        >
          {title}
        </Text>
      </View>
      <View
        style={
          {
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            alignItems: 'center',
            width: '70%',
            gap: 50,
            height: '100%',
          } as ViewStyle
        }
      >
        <Popup
          trigger={
            <View
              style={{
                height: '56%',
                // width:
                //   props.selectedId === DayFilterOption.Date_Range
                //     ? props.isTeamRoute ||
                //       props.isOutstandingByRoute ||
                //       props.isOutstandingByTeamMember
                //       ? '28%'
                //       : '19%'
                //     : '19%',
              }}
            >
              {props.selectedId === DayFilterOption.Select_Date ? (
                <DayPicker
                  placeholder={props.selectedDay}
                  selectedId={DayFilterOption.Select_Date}
                  getDateSelectedId={(dateSelectedId) => {
                    props.getDateSelectedId(dateSelectedId);
                  }}
                />
              ) : (
                <DayPicker
                  placeholder={props.selectedId}
                  selectedId={props.selectedId}
                  getDateSelectedId={(dateSelectedId) => {
                    props.getDateSelectedId(dateSelectedId);
                  }}
                />
              )}
            </View>
          }
        >
          <DayFilterPickerModal
            getDateSelectedId={(dateSelectedId) => {
              props.getDateSelectedId(dateSelectedId);
            }}
            selectedId={props.selectedId}
            isDateRangeRequired={isDateRangeRequired}
          />
        </Popup>
        {props.disableDownload &&
          (!isBothFormatsDownload ? (
            <TouchableOpacity
              style={styles.downloadIconTouchable}
              onPress={() => props.handleCSV()}
            >
              {props.isDownload ? (
                <FileDownload color={'#9295A5'} height="20" width="20" />
              ) : (
                <ActivityIndicator
                  size="small"
                  color="#fff"
                  style={styles.loadingStyle}
                />
              )}
            </TouchableOpacity>
          ) : (
            <Popup
              position={'bottom right'}
              trigger={
                <View style={styles.downloadIconTouchable}>
                  {props.isDownload ? (
                    <FileDownload color={'#9295A5'} height="20" width="20" />
                  ) : (
                    <ActivityIndicator
                      size="small"
                      color="#fff"
                      style={styles.loadingStyle}
                    />
                  )}
                </View>
              }
            >
              <View
                style={[
                  styles.popOverView,
                  { backgroundColor: theme.dropDown.primary },
                ]}
              >
                <Text
                  style={[
                    styles.popOverTitle,
                    { color: colors.manatee.primary },
                  ]}
                >
                  MORE OPTIONS
                </Text>
                {downloadButton('Download as PDF', props?.handlePDF)}
                {downloadButton('Download as CSV', props?.handleCSV)}
              </View>
            </Popup>
          ))}
        {props.showPagination && (
          <View style={styles.pagination}>
            <Text style={styles.totalRecordText}>
              {!isUndefined(props.startRecord) && !isUndefined(props.endRecord)
                ? `${props.startRecord}-${props.endRecord} of ${props.totalCount}`
                : ''}
            </Text>
            <TouchableOpacity
              disabled={props.pageNo === 1 ? true : false}
              onPress={() => {
                props.onPreviousPage();
              }}
              style={styles.leftArrowStyle}
            >
              <img
                src={
                  props.pageNo === 1
                    ? SVGS.LeftArrowCircleIcon
                    : SVGS.LeftArrowCircleIconActive
                }
                alt=""
              />
            </TouchableOpacity>
            <TouchableOpacity
              disabled={props.pageNo === props.lastPage ? true : false}
              onPress={() => {
                props.onNextPage();
              }}
              style={styles.rightArrowStyle}
            >
              <img
                src={
                  props.pageNo === props.lastPage
                    ? SVGS.RightArrowCircleIcon
                    : SVGS.RightArrowCircleIconActive
                }
                alt=""
              />
            </TouchableOpacity>
          </View>
        )}
      </View>
      {/* )} */}
    </View>
  );
};

const styles = EStyleSheet.create({
  buttonDisabledStyle: {
    width: '99rem',
    height: '42rem',
    borderRadius: '6px',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#383941',
    marginRight: '7rem',
  },
  buttonText: {
    fontSize: 16,
    fontFamily: 'Fira Sans',
    fontWeight: '600',
    letterSpacing: 0,
    color: '#FFFFFF',
    textTransform: 'capitalize',
    opacity: 1,
  },
  headerContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingRight: 20,
    paddingLeft: 20,
    justifyContent: 'space-between',
  },
  titleContainer: {
    height: '100%',
    width: '30%',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    color: Colors.zonoWhite,
    letterSpacing: 0,
    textAlign: 'left',
    opacity: 1,
    fontSize: '20rem',
    lineHeight: '24rem',
    fontWeight: 'bold',
    marginLeft: '10rem',
  },
  totalRecordText: {
    color: 'white',
    textAlign: 'right',
    fontSize: 16,
    fontFamily: 'Fira Sans',
  },
  leftArrowStyle: {
    marginLeft: 5,
    marginRight: 5,
  },
  rightArrowStyle: {
    marginRight: 5,
  },
  pagination: {
    display: 'flex',
    flexDirection: 'row',
    marginLeft: 10,
  },
  popOverView: {
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    width: 188,
    right: -5,
  },
  popOverTitle: {
    color: '#9295a5',
    marginTop: 15,
    marginBottom: 10,
    letterSpacing: 1,
    fontSize: 10,
  },
  downloadIconTouchable: {
    width: '40rem',
    height: '40rem',
    backgroundColor: '#34353e',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: '1%',
    marginLeft: '1%',
    borderRadius: 4,
  },
});
export default Header;
