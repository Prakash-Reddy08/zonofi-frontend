import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import { Avatar } from "../../../../../shared/src/lib/avatar/avatar"
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View, Image, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput, shadow } from 'react-native-paper';

import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface CustomerCfaListProps {
  data: Cfa[];
  isLoading: boolean;
  type: string;
}

export const CustomerCfaList: React.FC<CustomerCfaListProps> = ({
  data,
  isLoading,
  type,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const divs = [
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
    { divName: 'Medicine', divNumber: 'L1TCCR' },
  ];

  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  const [showDivisions, setShowDivisions] = useState(0);

  useEffect(() => {
    setCfaDetails(data);
  }, [data]);

  type pro = {
    ind: number;
    data: any
  };

  const DivisionComponent = (props: pro) => {

    const [divisions, setDivisions] = useState(props.data.divisions);
    const [showAllDivs, setShowAll] = useState(false);

    useEffect(() => {
      setDivisions(showAllDivs ? props.data.divisions : props.data.divisions.slice(0, 5));
    }, [showAllDivs]);


    return (
      <View
        style={styles.mainView}
      >
        <View
          style={{ display: 'flex', flexDirection: 'column', width: '100%', 
            ...theme.fontConfig.regular }}
        >
          <View style={{ display: 'flex', flexDirection: 'row', width: '100%'}}>
            <View style={{width: '15%',}}>
            <span style={{ textDecoration: 'none', marginRight: 22, marginTop: 4  }}>
        <Avatar
          title={props.data.name}
          cfa={true}
          profileUrl={''}
          size={52}
        />
      </span>
            </View>
            <View style={{width: '85%'}}>
            <View
            style={styles.cfaDiv}
          >
           
              <Text style={styles.headerGrey}
              >
                CFA Name
              </Text>
              <Text style={styles.headerGrey}>CFA ID</Text>
            
          </View>
          <View
            style={styles.cfaDetails}
          >
            <Text style={styles.headerBlack}>{props.data.name}</Text>
            <Text style={styles.headerBlack}>#{props.data.cfaCode}</Text>
          </View>
            </View>
          </View>
          <hr
            style={{
              width: '100%',
              height: '0.8px',
              backgroundColor: colors.lightGrey.color,
            }}
          />
          {showDivisions === props.ind ? (
            <View
              style={styles.flexCol}
            >
              <View
                style={styles.divDetails}
              >
                <Text style={styles.headerWhite}>Division Name</Text>
                <Text style={styles.headerWhite}>Division Number</Text>
              </View>
              <hr
                style={{
                  width: '100%',
                  backgroundColor: colors.lightGrey.color,
                  opacity: 0.3,
                }}
              />
              <View style={{ overflow: 'scroll', maxHeight: '370px' }}>
                {divisions.map((i: { name: string | null | undefined, code: string | null | undefined}) => {
                  return (
                    <View
                      style={styles.divName}
                    >
                      <Text style={styles.divNameColor}>{i?.name}</Text>
                      <Text style={styles.divNumColor}>
                        {i?.code}
                      </Text>
                    </View>
                  );
                })}
              </View>
              {props.data.divisions.length > 5 ? (
                <TouchableOpacity
                  onPress={() => {
                    setShowAll(!showAllDivs);
                  }}
                >
                  {showAllDivs ? (
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <Text  style={styles.touchText}>View Less</Text>
                      <View style={{ marginTop: 2 }}>
                        <Icon
                          type="material"
                          name="keyboard-arrow-up"
                          size={30}
                          color={colors.steelBlue.color}
                          style={{ paddingRight: 5 }}
                        />
                      </View>
                    </View>
                  ) : (
                    <View
                      style={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <Text style={styles.touchText}>View More</Text>
                      <View style={{ marginTop: 2 }}>
                        <Icon
                          type="material"
                          name="keyboard-arrow-down"
                          size={30}
                          color={colors.steelBlue.color}
                          style={{ paddingRight: 5 }}
                        />
                      </View>
                    </View>
                  )}
                </TouchableOpacity>
              ) : (
                ''
              )}
            </View>
          ) : (
            <>
              {' '}
              <TouchableOpacity
                onPress={() => {
                  setShowDivisions(props.ind);
                }}
              >
                <View
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <Text style={styles.touchText}>View {props.data.divisions.length} Divisions</Text>
                  <View style={{ marginTop: 2 }}>
                    <Icon
                      type="material"
                      name="keyboard-arrow-down"
                      size={30}
                      color={colors.linkColor.color}
                      style={{ paddingRight: 5 }}
                    />
                  </View>
                </View>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, maxHeight: '85%', marginLeft: '3%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View style={{ overflow: 'scroll', maxHeight: '550px'}}>
          {cfaDetails?.length > 0 ? (
            cfaDetails?.map((i, index) => <DivisionComponent ind={index} data={i}/>)
          ) : (
            <View
              style={{
                justifyContent: 'center',
                alignItems: 'center',
                marginTop: '50%',
              }}
            >
              <EmptyView
                image={SVGS.NoCFA}
                header={`No CFAs are linked to the ${type}`}
                subHeader={''}
                action={{ text: 'Clear search', function: () => {} }}
              />
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    fontSize: 13,
    color: colors.labelColor.grey,
    // lineHeight: 18,
  },
  divider: {
    height: 2,
    backgroundColor: colors.manatee.opacity20,
    marginHorizontal: '3.5%',
  },
  flexCol: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
  },
  headerGrey: {
    color : colors.lightGrey.color
  },
  headerBlack: {
    color: colors.eerieBlack.teritiary,
    fontSize: 16,
    fontWeight: '600',
  },
  headerWhite: {
    color: colors.white.secondary,
    fontSize: 12,
  },
  
  cfaDiv: {
    fontSize: '14px',
    color: colors.gray.primary,
    marginTop: '5px',
    marginBottom: '5px',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '100%',
  },
  divName: {
    marginTop: '10px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    flexDirection: 'row',
    width: '98%',
  },
  divNameColor: {
    fontSize: 14,
    color : colors.eerieBlack.teritiary,
  },
  divNumColor: {
    fontSize: 14,
    color : colors.gray.primary,
  },
  touchText: {
  fontSize: 14,  
  color: colors.steelBlue.color,
  fontWeight: '600'
  },
  mainView: {
    width: wp(32.5),
    borderWidth: 1,
    borderColor: colors.americanSilver.opacity50,
    borderRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 15,
    marginVertical: 5,
    boxShadow: '0px 3px 6px #00000029',
    marginBottom: 12,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  cfaDetails: {
    marginTop: '5px',
    marginBottom: '5px',
    display: 'flex',
    flexDirection: 'row', 
    justifyContent: 'space-between',
    width: '100%',
  },
  divDetails: {
    display: 'flex',
    fontSize: '12px',
    fontWeight: '600',
    flexDirection: 'row',
    paddingVertical: 4,
    justifyContent: 'space-between',
    width: '100%',
    color: colors.gray.color,
  },
  flexView: {
    display: 'flex',
    justifyContent: 'space-between',
    width: '100%',
  },
  arrowDown: {
    alignSelf: 'center',
    position: 'absolute',
    transition: 'width 3s',
    transitionDelay: '1s',
    top: -18,
    height: 36,
    width: 36,
  },
  arrowUp: {
    alignSelf: 'center',
    position: 'relative',
    fontSize: '15px',
  },
  text2: {
    color: colors.white.color,
    fontSize: 18,
  },

  span1: {
    color: colors.white.color,
    fontSize: 13,
  },
  white: { color: colors.white.color },
  margin: { marginTop: '3%', marginLeft: '1%' },
  dropDown: { marginTop: '1%', width: '15vw' },
  icon: {
    height: 24,
    width: 24,
    borderRadius: 12,
    backgroundColor: '#9295A51A',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  subContainer: { justifyContent: 'space-between', marginLeft: 10 },
});

export default CustomerCfaList;
