import React, { useContext, useEffect, useState } from 'react';
// import {
//   ALL_ROUTES,
//   ListingPageBaseLayout,
//   ListingPageBodyBaseLayout,
//   ThemeContext,
// } from '@zonofi/shared';
// import { CustomHeader } from '@zonofi/seller-design-system';
// import { LoginOnBehalfModal, SupportCustomersList } from '@zonofi/support';
// import {
//   CreateUserResponse,
//   WorkspaceRoleEntry,
//   dispatch,
//   getConfigByTableKey,
//   getUserData,
//   updateUser,
//   useAppSelector,
//   useGetLoggedInUserType,
//   useLazyGetUserPermissionsQuery,
//   useLazyGetWorkspaceQuery,
//   useLoginOnBehalfMutation,
// } from '@zonofi/seller-rtk-store';
// import { useReactTableCell } from '@zonofi/seller-utilities';
import { View } from 'react-native';
import { useNavigate } from 'react-router-dom';

const Customers: React.FC = () => {
  // const { theme } = useContext(ThemeContext);
  // const columnConfig = useAppSelector(getConfigByTableKey('supportCustomers'));
  // const columns = useReactTableCell(columnConfig);
  // const [onLoginOnBehalf, onLoginOnBehalfResponse] = useLoginOnBehalfMutation();
  // const [getUserPermissions] = useLazyGetUserPermissionsQuery();
  // const [fetchWorkspaces] = useLazyGetWorkspaceQuery();
  const [loginOnBehalf, setLoginOnBehalf] = useState(false);
  const [selectedUserData, setSelectedUserData] = useState<any>({
    startDate: '',
    endDate: '',
    cfaId: '',
    userType: '',
    workspace: {
      id: '',
      spaceName: '',
      code: null,
      location: null,
      address: null,
      userId: '',
      createdDate: '',
      updatedDate: '',
      updatedBy: null,
      profilePic: null,
      timeZone: '',
      isBuyer: false,
      isSeller: false,
      defaultCurrencyCode: '',
      isoLanguageCode: null,
      isoCountryCode: '',
    },
    workspaceRole: {
      id: '',
      createdDate: '',
      updatedDate: '',
      title: '',
      slug: '',
      isActive: false,
      description: '',
      isSeller: false,
      isBuyer: false,
      parentRoleId: null,
    },
  });

  const onSelectCustomer = (data: any) => {
    setSelectedUserData(data);
    setLoginOnBehalf(true);
  };

  const navigate = useNavigate();
  // const userData = useAppSelector(getUserData);
  // const loggedInUserType = useGetLoggedInUserType();

  // useEffect(() => {
  //   if (onLoginOnBehalfResponse.isSuccess) {
  //       setTimeout(() => {
  //         getUserPermissions()
  //           .unwrap()
  //           .then((response) => {
  //             fetchWorkspaces().then((workspaceResponse) => {
  //               const userData: CreateUserResponse = {
  //                 id: '',
  //                 mobile: '',
  //                 firstName: selectedUserData.workspace.spaceName,
  //                 workspaceRoles: [selectedUserData.workspaceRole.slug],
  //                 workspaceId: workspaceResponse.data?.[0]?.id,
  //                 role: '',
  //                 ...workspaceResponse.data?.[0]?.user,
  //               };
  //               dispatch(updateUser(userData));
  //             });
  //           });
  //       }, 400);
  //   }
  // }, [onLoginOnBehalfResponse]);

  // useEffect(() => {
  //   console.log(loggedInUserType, userData);
  //   if (
  //     ['cfa', 'sales', 'principal', 'distributor'].includes(loggedInUserType)
  //   ) {
  //     setTimeout(() => {
  //       navigate('/admin/home');
  //       // window.location.reload();
  //     }, 2000);
  //   }
  // }, [loggedInUserType]);

  // const onConfirm = () => {
  //   onLoginOnBehalf({ workspaceId: selectedUserData.workspace.id });
  //   setLoginOnBehalf(false);
  // };
  console.log('modalOpen: ', loginOnBehalf);

  return <span>hello support web app</span>

  // return (
  //   <ListingPageBaseLayout
  //     colors={Object.values([
  //       theme.table.linearGradient.primary,
  //       theme.table.linearGradient.secondary,
  //     ])}
  //   >
  //     <View style={{ paddingVertical: 10, paddingHorizontal: 4 }}>
  //       <CustomHeader
  //         left={['heading']}
  //         right={[]}
  //         heading={{ text: 'Customers' }}
  //         subHeading={{
  //           text: 'Below are the list of all principals and distributors assigned to you.',
  //         }}
  //       />
  //     </View>
  //     <ListingPageBodyBaseLayout>
  //       <SupportCustomersList
  //         columns={columns}
  //         onSelectCustomer={onSelectCustomer}
  //       />
  //     </ListingPageBodyBaseLayout>
  //     <LoginOnBehalfModal
  //       onConfirm={onConfirm}
  //       modalOpen={loginOnBehalf}
  //       onClose={() => setLoginOnBehalf(false)}
  //       selectedUserData={selectedUserData}
  //     />
  //   </ListingPageBaseLayout>
  // );
};

export const SupportCustomersScreen = Customers;
