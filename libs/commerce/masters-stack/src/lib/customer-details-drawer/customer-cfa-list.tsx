import { EmptyView, SVGS } from '@zonofi/commerce-design-system';
import { Cfa } from '@zonofi/seller-rtk-store';
import {
  colors,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TextInput } from 'react-native-paper';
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
  const divs = [{divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}, {divName: "Medicine", divNumber: "L1TCCR"}]

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [value, setValue] = useState('');
  const [cfaDetails, setCfaDetails] = useState(data);
  const [showAllDivs, setShowAll] = useState(false);
  const [divisions, setDivisions] = useState(divs);
  const [showDivisions, setShowDivisions] = useState(0);


  useEffect(() => {
    setCfaDetails(data);
  }, [data]);



  useEffect(() => {
   setDivisions( showAllDivs ? divs : divs.slice(0,5)) 
  }, [showAllDivs])

  type pro = {
    ind: number
  }

  const DivisionComponent = (props : pro) => {
    return (
      <View
      style={{
        width: wp(32.5),
        borderWidth: 1,
        borderColor: colors.lightGrey.color,
        borderRadius: 6,
        paddingHorizontal: 12,
        paddingVertical: 8,
        marginVertical: 10,
        alignItems: 'center',
      }}
    >
      <div style={{display: "flex", flexDirection: "column", width: "100%",}}> 
     <div style={{ fontSize: "15px",
    color: colors.gray.color, marginTop: "5px", marginBottom: "5px", display : "flex", justifyContent: 'space-between', width: '100%'}}
               >
      <div>CFA Name</div>
      <div>CFA ID</div>
     </div>
     <div style={{fontWeight: "600", marginTop: "5px", marginBottom: "5px", display : "flex", justifyContent: 'space-between', width: '100%'}}>
      <div>Sri karilali Amman Agency</div>
      <div>#778892</div>
     </div>
     <hr style={{
      width:"100%",
      height: "1.5px",
      backgroundColor: colors.lightGrey.color,
     }}/>
     {showDivisions === props.ind ?
      <div style={{display : "flex", flexDirection: "column", width: '100%'}}>
     <div style={{display : "flex", fontSize: "12px", fontWeight: "600", justifyContent: 'space-between', width: '100%', color: colors.gray.color, }}>
      <div>Division Name</div>
      <div>Division Number</div>
     </div>
     <hr style={{
      width:"100%",
      backgroundColor: colors.lightGrey.color,
      opacity: 0.3,

     }}/>
     <div style={{overflow:"scroll", maxHeight: "370px"}}>{
     divisions?.map((i, index) => {
      return (
        <div style={{ marginTop: "10px", marginBottom: "10px", display : "flex", justifyContent: 'space-between', width: '100%',}}>
        <div>{i?.divName}</div>
        <div style={{color: colors.gray.color}} >{i?.divNumber}</div>
       </div>
      )
     }) 
     }
     </div> 
     {divs?.length > 5 ? <div style={{color: colors.linkColor.color, fontWeight: "400"}} onClick={() => {
      setShowAll(!showAllDivs)
     }}>{showAllDivs ? "View Less" : "View More"}</div> : "" }
     </div>
     : <div style={{color: colors.linkColor.color, fontWeight: "400"}} onClick={() => {
      setShowDivisions(props.ind)
     }}>View {divs?.length} Divisions</div>}
     </div>
    </View>
    )
  }


  return (
    <View style={{ flex: 1, maxHeight: '85%', marginLeft: "3%"}}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View style={{overflow:"scroll", maxHeight: "550px"}}>
            {divs?.length > 0 ? divs?.map((i, index) =>  <DivisionComponent ind={index}/> ): <View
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
            </View>}
         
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
