// import {
//   DrawerHeader,
//   DrawerTab,
//   SVGS,
//   TabNavigator,
// } from '@zonofi/commerce-design-system';
// import {
//   CreateDivision,
//   dispatch,
//   getPrincipalWorkspaceDetails,
//   showToast,
//   useAppSelector,
//   useAssignCustomerToDivisionMutation,
//   useAssignTeamMemberToDivisionMutation,
//   useCreateOrUpdateDivisionMutation,
//   useLazyGetDivisionCustomersQuery,
//   useLazyGetDivisionsQuery,
//   useLazyGetDivisionTeamMembersQuery,
// } from '@zonofi/seller-rtk-store';
// import {
//   Button,
//   colors,
//   ErrorVariants,
//   fontConfig,
//   Strings,
//   ThemeContext,
// } from '@zonofi/shared';
// import _ from 'lodash';
// import React, { useContext, useEffect, useState } from 'react';
// import Drawer from 'react-modern-drawer';
// import 'react-modern-drawer/dist/index.css';
// import { Modal, StyleSheet, Text, View } from 'react-native';
// import { Divider } from 'react-native-paper';
// import CustomerList, { CustomerData } from '../customer-list/customer-list';
// import DivisionDetails from '../division-details/division-details';
// import SearchModal from '../search-modal/search-modal';
// import TeamMemberList, {
//   TeamMemberData,
// } from '../team-member-list/team-member-list';

// /* eslint-disable-next-line */
// export interface DivisionDetailsDrawerProps {
//   open: boolean;
//   onClose: () => void;
//   divisionId: string;
// }

// const emptyState: CreateDivision = {
//   workspaceId: '',
//   name: '',
//   code: '',
// };

// export const DivisionDetailsDrawer: React.FC<DivisionDetailsDrawerProps> = ({
//   open,
//   onClose,
//   divisionId,
// }) => {
//   const [selectedTab, setSelectedTab] = useState(0);
//   const [editable, setEditable] = useState(false);
//   const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
//   const [details, setDetails] = useState<CreateDivision>(emptyState);
//   const [customerData, setCustomersData] = useState<CustomerData[]>([]);
//   const [teamMemberData, setTeamMemberData] = useState<TeamMemberData[]>([]);
//   const [openModal, setOpenModal] = useState(false);
//   const [fetch, response] = useLazyGetDivisionsQuery();
//   const [fetchDivisionCustomers, divisionCustomers] =
//     useLazyGetDivisionCustomersQuery();
//   const [fetchDivisionTeamMembers, divisionTeamMember] =
//     useLazyGetDivisionTeamMembersQuery();
//   const [post, createOrUpdateResponse] = useCreateOrUpdateDivisionMutation();
//   const [assignCustomer, assignCustomerResponse] =
//     useAssignCustomerToDivisionMutation();
//   const [assignTeamMember, assignTeamMemberResponse] =
//     useAssignTeamMemberToDivisionMutation();
//   const currentTheme = useContext(ThemeContext);
//   const { theme } = currentTheme;

//   useEffect(() => {
//     if (_.isEmpty(divisionId)) {
//       setEditable(true);
//     } else {
//       setEditable(false);
//     }
//   }, [divisionId]);

//   useEffect(() => {
//     if (!_.isEmpty(divisionId)) {
//       if (selectedTab === 0) {
//         fetch({ workspaceId: workspaceId, id: divisionId });
//       } else if (selectedTab === 1) {
//         fetchDivisionCustomers({
//           workspaceId: workspaceId,
//           id: divisionId,
//         });
//       } else if (selectedTab === 2) {
//         fetchDivisionTeamMembers({
//           divisionId: divisionId,
//         });
//       }
//     }
//   }, [divisionId, selectedTab, workspaceId, openModal]);

//   useEffect(() => {
//     if (response.isSuccess && response.data) {
//       setDetails({
//         workspaceId: response.data.divisions[0].workspaceId,
//         name: response.data.divisions[0].name,
//         code: response.data.divisions[0].code,
//         id: response.data.divisions[0].id,
//       });
//     }
//   }, [response]);

//   useEffect(() => {
//     if (divisionCustomers.isSuccess) {
//       if (divisionCustomers.data) {
//         setCustomersData(
//           divisionCustomers.data?.map((x, i) => {
//             return {
//               id: x.userId ?? `${i}`,
//               customerCode: x.buyer.customerCode ?? '-',
//               customerName: x.buyer.name ?? '-',
//               mobile: x.buyer.phone,
//             };
//           })
//         );
//       } else {
//         setCustomersData([]);
//       }
//     }
//   }, [divisionCustomers]);

//   useEffect(() => {
//     if (divisionTeamMember.isSuccess) {
//       if (divisionTeamMember.data) {
//         setTeamMemberData(
//           divisionTeamMember.data?.map((x, i) => {
//             return {
//               id: x.teamMemberId,
//               teamMemberName: x.teamMemberName ?? '-',
//               teamMemberCode: '-',
//               role: x.userType,
//             };
//           })
//         );
//       } else {
//         setTeamMemberData([]);
//       }
//     }
//   }, [divisionTeamMember]);

//   const closeDrawer = () => {
//     setSelectedTab(0);
//     onClose();
//   };

//   const tabs = [
//     {
//       tabOption: (focus: boolean) => (
//         <DrawerTab
//           focused={focus}
//           text="Details"
//           icon={focus ? <img src={SVGS.FileGreen} /> : <img src={SVGS.File} />}
//         />
//       ),
//       tabView: (
//         <DivisionDetails
//           editable={editable}
//           divisionId={divisionId}
//           details={details}
//           updateDetails={setDetails}
//         />
//       ),
//     },
//     {
//       tabOption: (focus: boolean) => (
//         <DrawerTab
//           focused={focus}
//           text="Customers"
//           icon={
//             focus ? (
//               <img src={SVGS.UserOutlineGreen} />
//             ) : (
//               <img src={SVGS.UserOutline} />
//             )
//           }
//         />
//       ),
//       tabView: (
//         <CustomerList
//           data={customerData}
//           isLoading={divisionCustomers.isFetching}
//           variant={'division'}
//         />
//       ),
//     },
//     {
//       tabOption: (focus: boolean) => (
//         <DrawerTab
//           focused={focus}
//           text="Team Members"
//           icon={
//             focus ? <img src={SVGS.AtSignGreen} /> : <img src={SVGS.AtSign} />
//           }
//         />
//       ),
//       tabView: (
//         <TeamMemberList
//           data={teamMemberData}
//           isLoading={divisionTeamMember.isFetching}
//         />
//       ),
//     },
//   ];

//   const getButtonDetails = () => {
//     switch (selectedTab) {
//       case 0:
//         if (editable) {
//           if (!_.isEmpty(divisionId)) {
//             return {
//               buttonText: 'Save Changes',
//               onPress: onSave,
//             };
//           } else {
//             return {
//               buttonText: 'Create Division',
//               onPress: onSave,
//             };
//           }
//         } else {
//           return {
//             buttonText: 'Edit Details',
//             onPress: () => setEditable(true),
//           };
//         }
//       case 1:
//         return {
//           buttonText: 'Add Customer',
//           onPress: () => setOpenModal(true),
//         };
//       case 2:
//         return {
//           buttonText: 'Add Team Member',
//           onPress: () => setOpenModal(true),
//         };
//       default:
//         return {
//           buttonText: '',
//           onPress: () => {},
//         };
//     }
//   };

//   const onSave = () => {
//     const payload = {
//       name: details.name,
//       code: details.code,
//       workspaceId: workspaceId,
//     };
//     if (!_.isEmpty(divisionId)) {
//       post({ ...payload, id: divisionId });
//     } else {
//       post(payload);
//     }
//     setEditable(false);
//   };

//   useEffect(() => {
//     if (createOrUpdateResponse?.isSuccess) {
//       dispatch(
//         showToast({
//           canDisplay: true,
//           message: !_.isEmpty(divisionId)
//             ? 'Division updated successfully'
//             : 'Division created successfully',
//           responseStatus: 'SUCCESS',
//           type: ErrorVariants.SUCCESS,
//         })
//       );
//       closeDrawer();
//       setDetails(emptyState);
//     } else if (createOrUpdateResponse.isError) {
//       dispatch(
//         showToast({
//           canDisplay: true,
//           //@ts-ignore
//           message: !_.isEmpty(divisionId)
//             ? 'Error updating division'
//             : 'Error creating division',
//           responseStatus: 'ERROR',
//           type: ErrorVariants.DANGER,
//         })
//       );
//     }
//   }, [createOrUpdateResponse]);

//   const onSubmit = (id: string) => {
//     if (selectedTab === 1) {
//       assignCustomer({ divisionIds: [divisionId], inviteId: id , workspaceId});
//     } else if (selectedTab === 2) {
//       assignTeamMember({ divisionIds: [divisionId], teamMemberId: id, workspaceId });
//     }
//   };

//   useEffect(() => {
//     if (
//       (selectedTab === 1 &&
//         assignCustomerResponse.isSuccess &&
//         assignCustomerResponse.data) ||
//       (selectedTab === 2 &&
//         assignTeamMemberResponse.isSuccess &&
//         assignTeamMemberResponse.data)
//     ) {
//       setOpenModal(false);
//     }
//   }, [assignCustomerResponse, assignTeamMemberResponse]);

//   return (
//     <Modal visible={open} transparent animationType="fade">
//       <Drawer
//         open={open}
//         onClose={closeDrawer}
//         direction="right"
//         style={{
//           width: '35%',
//           backgroundColor: theme.drawer.background,
//           borderColor: theme.drawer.border,
//         }}
//       >
//         <DrawerHeader
//           header={Strings.DIVISION}
//           subHeader={!_.isEmpty(divisionId) ? details?.name ?? '' : ''}
//           onClose={closeDrawer}
//         />
//         <View style={styles.container}>
//           <View>
//             {!_.isEmpty(divisionId) ? (
//               <TabNavigator
//                 TabList={tabs}
//                 setSelectedTab={setSelectedTab}
//                 separator={<Divider style={styles.divider} />}
//               />
//             ) : (
//               <View>
//                 <Text
//                   style={{
//                     ...fontConfig.default.regular,
//                     fontSize: 14,
//                     color: colors.manatee.color,
//                     paddingHorizontal: '2%',
//                     paddingVertical: '1%',
//                   }}
//                 >
//                   Division Information
//                 </Text>
//                 <DivisionDetails
//                   editable={true}
//                   divisionId={divisionId}
//                   details={details}
//                   updateDetails={setDetails}
//                 />
//               </View>
//             )}
//           </View>
//         </View>
//         <View style={styles.button}>
//           <Button
//             variant={'gradient'}
//             text={getButtonDetails().buttonText}
//             onPress={getButtonDetails().onPress}
//             gradientColors={Object.values(theme.gradientButton)}
//             textStyle={styles.buttonText}
//           />
//         </View>
//       </Drawer>
//       <SearchModal
//         openModal={openModal}
//         onClose={() => setOpenModal(false)}
//         variant={selectedTab === 1 ? 'customer' : 'team-member'}
//         onSubmit={onSubmit}
//         multiSelect={false}
//       />
//     </Modal>
//   );
// };

// const styles = StyleSheet.create({
//   drawer: {
//     width: '35%',
//     backgroundColor: colors.darkGunmetal.color,
//     borderColor: colors.onyx.color,
//   },
//   container: {
//     paddingHorizontal: '3%',
//     paddingVertical: '1%',
//     justifyContent: 'space-between',
//     height: '75%',
//   },
//   buttonText: {
//     ...fontConfig.default.semiBold,
//     color: colors.white.color,
//     fontSize: 16,
//     textAlign: 'center',
//   },
//   button: { paddingHorizontal: '2%', paddingVertical: '1%' },
//   divider: {
//     backgroundColor: colors.davysGrey.primary,
//     height: 1,
//     marginVertical: 20,
//   },
// });

// export default DivisionDetailsDrawer;
