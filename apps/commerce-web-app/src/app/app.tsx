// import React from 'react';
// import {
//   dispatch,
//   getLinkedWorkspaces,
//   getSelectedPrincipalAccount,
//   getWorkspaceId,
//   updatePrincipalWorkspaceDetails,
//   useAppSelector,
//   useGetLoggedInUserType,
// } from '@zonofi/seller-rtk-store';
// import { AppNavigator } from './navigation';

// const App = () => {
//   const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
//   const workspaceId = useAppSelector(getWorkspaceId);
//   const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
//     (x) => x.id === selectedPrincipal?.id
//   );
//   const loggedInUserType = useGetLoggedInUserType();

//   React.useEffect(() => {
//     if (selectedPrincipal) {
//       const { id, inviteId } = selectedPrincipal || {};
//       const { spaceName, clientWorkspaceId, principalWorkspaceId } =
//         linkedWorkspace || {};
//       dispatch(
//         updatePrincipalWorkspaceDetails({
//           sellerId: ['principal', 'cfa', 'sales'].includes(loggedInUserType)
//             ? workspaceId
//             : principalWorkspaceId,
//           customerId: clientWorkspaceId,
//           inviteId: inviteId,
//           type: loggedInUserType === 'principal' ? 'S' : 'P',
//           id: id,
//           spaceName: spaceName,
//           isCfa: loggedInUserType === 'cfa',
//         })
//       );
//     }
//   }, [linkedWorkspace, loggedInUserType, selectedPrincipal, workspaceId]);

//   return <AppNavigator />;
// };

// export default App;

export default function () {
  return <div>Hi, This is Commerce</div>;
}
