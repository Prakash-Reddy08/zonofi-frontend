// import moment from 'moment-timezone';
// import React, { useContext, useState } from 'react';
// import { View, Text, TouchableOpacity, Modal, Pressable } from 'react-native';
// import LinearGradient from 'react-native-linear-gradient';
// import { Colors } from '../../colors';
// import { DateRangePicker } from 'react-date-range';
// import Icon from 'react-native-easy-icon';
// import { ThemeContext, colors } from '@zonofi/shared';

// interface DateRangePickerModalProps {
//   getRangeDates: (fromDate: string, toDate: string) => void;
//   openDialog: boolean;
//   closeDialog: () => void;
// }

// const DateRangePickerModal: React.FC<DateRangePickerModalProps> = ({
//   getRangeDates,
//   openDialog,
//   closeDialog,
// }) => {
//   const currentTheme = useContext(ThemeContext);
//   const { theme } = currentTheme;
//   const [selectionRange, setSelectionRange] = useState({
//     startDate: new Date(moment().startOf('month').format('YYYY-MM-DD')),
//     endDate: new Date(moment().endOf('month').format('YYYY-MM-DD')),
//     key: 'selection',
//   });

//   const convertToDDMMYYYFormat = (date: Date | string) => {
//     return moment(date).format('DD/MM/YYYY');
//   };
//   return (
//     <Modal transparent visible={openDialog}>
//       <div
//         style={{
//           position: 'absolute',
//           top: 0,
//           left: 0,
//           bottom: 0,
//           right: 0,
//           background: 'rgba(0, 0, 0, 0.6)',
//           backdropFilter: 'blur(8px)',
//         }}
//       />
//       <View
//         style={{
//           width: '100%',
//           height: '100%',

//           flexDirection: 'row',
//           alignItems: 'center',
//           justifyContent: 'center',
//         }}
//       >
//         <View
//           style={{
//             backgroundColor: theme.drawer.background,
//             width: 490,
//             height: 535,
//             alignItems: 'center',
//             borderRadius: 22,
//           }}
//         >
//           <View
//             style={{
//               flexDirection: 'column',
//               alignItems: 'center',
//               width: '100%',
//             }}
//           >
//             <TouchableOpacity
//               style={{
//                 marginLeft: 'auto',
//                 alignSelf: 'flex-end',
//                 paddingRight: '2%',
//                 marginTop: 15,
//               }}
//               onPress={closeDialog}
//             >
//               <Icon
//                 color={theme.text.primary}
//                 size={22}
//                 name="close"
//                 type="antdesign"
//               />
//             </TouchableOpacity>
//             <Text
//               style={{
//                 color: theme.dateRangePicker.heading,
//                 fontFamily: 'Fira Sans',
//                 fontSize: 20,
//                 paddingBottom: 5,
//               }}
//             >
//               Select Date Range
//             </Text>
//             <Text
//               style={{
//                 alignSelf: 'center',
//                 color: theme.dateRangePicker.heading,
//                 fontFamily: 'Fira Sans',
//                 fontSize: 14,
//                 paddingBottom: 4,
//               }}
//             >
//               {`${convertToDDMMYYYFormat(
//                 selectionRange.startDate
//               )} to ${convertToDDMMYYYFormat(selectionRange.endDate)}`}
//             </Text>

//             <View>
//               <DateRangePicker
//                 className={
//                   theme.enableEdit
//                     ? 'darkModeCalenderWrapper'
//                     : 'lightModeCalenderWrapper'
//                 }
//                 ranges={[selectionRange]}
//                 onChange={(date) => {
//                   setSelectionRange({
//                     startDate: date.selection.startDate,
//                     endDate: date.selection.endDate,
//                     key: 'selection',
//                   });
//                 }}
//                 showMonthAndYearPickers={false}
//                 rangeColors={[
//                   theme.enableEdit
//                     ? colors.venetianRed.color
//                     : colors.steelBlue.color,
//                 ]}
//               />
//             </View>
//             <Pressable
//               style={{
//                 width: '80%',
//                 height: 40,
//                 justifyContent: 'center',
//                 alignSelf: 'center',
//                 borderRadius: 6,
//               }}
//               onPress={() => {
//                 getRangeDates(
//                   convertToDDMMYYYFormat(selectionRange.startDate),
//                   convertToDDMMYYYFormat(selectionRange.endDate)
//                 );
//                 closeDialog();
//               }}
//             >
//               <LinearGradient
//                 colors={Object.values(theme.gradientFilter)}
//                 start={{ y: 0.0, x: 0.0 }}
//                 end={{ y: 0.0, x: 1.0 }}
//                 style={{
//                   width: 330,
//                   height: 40,
//                   justifyContent: 'center',
//                   alignSelf: 'center',
//                   borderRadius: 6,
//                 }}
//               >
//                 <TouchableOpacity
//                   style={{
//                     alignSelf: 'center',
//                     width: '100%',
//                     height: '100%',
//                     borderRadius: 6,
//                     justifyContent: 'center',
//                   }}
//                   onPress={() => {
//                     getRangeDates(
//                       convertToDDMMYYYFormat(selectionRange.startDate),
//                       convertToDDMMYYYFormat(selectionRange.endDate)
//                     );
//                     closeDialog();
//                   }}
//                 >
//                   <Text
//                     style={{
//                       color: Colors.zonoWhite,
//                       fontFamily: 'Fira Sans',
//                       fontSize: 17,
//                       textAlign: 'center',
//                     }}
//                   >
//                     Apply
//                   </Text>
//                 </TouchableOpacity>
//               </LinearGradient>
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// };

// export default DateRangePickerModal;
