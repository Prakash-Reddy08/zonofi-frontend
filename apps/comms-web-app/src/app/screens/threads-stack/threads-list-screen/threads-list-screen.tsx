import React, { useEffect, useRef, useState } from 'react';
import { ConversationView } from '../../conversation/conversation-view';
import {
  AddMemberToGroupDrawer,
  ThreadsListLeftContainer,
} from '@zonofi/comms-threads-stack';
import {
  useAppSelector,
  dispatch,
  getActionToastData,
  updateActionToastDataVisibility,
  getChatActionDrawer,
  updateCurrentChannel,
  updateChatActionDrawer,
  MultiToastType,
  useLazyGetConnectedUsersDataApiQuery,
  getWorkspaceId,
  getAllConnectedWabaAccounts,
  isOpenDrawerProps,
  getCurrentChannel,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  updateOpenDrawer,
  selectDrawer,
} from '@zonofi/seller-rtk-store';
import './threads-list-screen.scss';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MultiToast } from '@zonofi/seller-design-system';
import { ChatActionType } from '@zonofi/common';
import { isEmpty, isUndefined } from 'lodash';
import { ThreadsRight } from './threads-right';
import { IdentificationConfirmationModal } from '@zonofi/comms-threads-stack/identify-customer';
import { CreateGroupThreadDrawer } from '@zonofi/comms-threads-stack';
import { CustomerAddDrawerV2 } from '@zonofi/commerce-customers-stack';
import {
  AddSalesTeamDrawer,
  OpenMemberDrawerProps,
  SalesTeamDetailsList,
} from '@zonofi/sales-team-stack';
import { ZoToast } from '@zonofi/zo-components';
import { ALL_ROUTES, SHARED_SVGS, WarningModal } from '@zonofi/shared';
import { Box, Modal } from '@mui/material';
import { GroupGuestModal } from '../guest-modal/group-guest-modal';

type AddMemberMode = 'createGroup' | 'addToExistingGroup';

export const ThreadsListScreen: React.FC = () => {
  const navigate = useNavigate();
  const [openMemberDrawer, setOpenMemberDrawer] =
    useState<OpenMemberDrawerProps>({
      open: false,
      drawer: 'New',
    });
  const [updateGuestModal, setUpdateGuestModal] = useState<boolean>(false);
  const [addSalesTeamDetails, setAddSalesTeamDetails] =
    useState<SalesTeamDetailsList>({
      name: '',
      mobile: '',
      email: '',
      code: '',
      role: '',
      type: '',
    });
  const [detailsDrawerState, setDetailsDrawerState] = React.useState(false);
  const channel = useAppSelector(getCurrentChannel);
  const channelId = channel?.id;
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const listRef = useRef<HTMLDivElement | null>(null);
  const listRefGroupMessages = useRef<HTMLDivElement | null>(null);
  const openCreateGroupDrawer = useAppSelector(selectDrawer);
  const [openAddMemberDrawer, setOpenAddMembersDrawer] = useState<{
    open: boolean;
    type: string;
  }>({
    open: false,
    type: 'edit',
  });
  const [groupTeamMembers, setGroupTeamMembers] = useState<any[]>([]);
  const [groupCustomers, setGroupCustomers] = useState<any[]>([]);
  const [groupCreationToast, setGroupCreationToast] = useState<{
    display: boolean;
    message: string;
  }>({
    display: false,
    message: '',
  });
  const [resetDrawerState, setResetDrawerState] = useState<boolean>(false);

  const [addMemberMode, setAddMemberMode] = useState<AddMemberMode | null>(
    null
  );
  const [tagCustomerWarningData, setTagCustomerWarningData] = useState<{
    open: boolean;
    content: string;
    isLoading?: boolean;
    onConfirm: () => void;
  }>({
    open: false,
    content: '',
    onConfirm: () => {},
  });

  const [viewportWidth, setViewportWidth] = React.useState(window.innerWidth);
  const [getConnectedWabaWahaAccounts] = useLazyGetConnectedUsersDataApiQuery();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  // const [searchParams] = useSearchParams();
  // const paramChannelId = searchParams.get('channelId');
  const connectedWabaAccounts = useAppSelector(getAllConnectedWabaAccounts);
  const [identifyModal, setIdentifyModal] = useState(false);
  const [addCustomerModal, setAddCustomerModal] = useState<isOpenDrawerProps>({
    open: false,
    type: 'new',
  });
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const onIdentifyPress = () => {
    setIdentifyModal(true);
  };

  const onAddCustomer = (
    id?: string,
    displayName?: string,
    phoneNumber?: string
  ) => {
    setIdentifyModal(false);
    setAddCustomerModal({ open: true, type: 'new' });
    // The Redux state is already updated in thread-list-item.tsx
  };

  const identifyCustomer = () => {
    setIdentifyModal(false);
    setAddCustomerModal({ open: true, type: 'edit' });
  };

  const setDetailsDrawer = (val: boolean) => {
    setDetailsDrawerState(val);
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: val ? ChatActionType.DETAILS : ChatActionType.NONE,
        suggestions: [],
        entityId: null,
        tab: 0,
        customerId: '',
        timetoken: '',
      })
    );
  };

  const openSalesTeamMemberDrawer = (
    displayName: string,
    phoneNumber: string
  ) => {
    setOpenMemberDrawer({
      open: true,
      drawer: 'New',
    });
    setAddSalesTeamDetails({
      ...addSalesTeamDetails,
      name: displayName,
      mobile: phoneNumber,
    });
  };

  const onOpenCreateGroupDrawer = () => {
    dispatch(updateOpenDrawer({ open: true, drawer: 'new' }));

    setResetDrawerState(false);
  };

  const onCloseCreateGroupDrawer = () => {
    setResetDrawerState(true);
    dispatch(updateOpenDrawer({ open: false }));
  };

  const onCloseAddMemberDrawer = () => {
    setOpenAddMembersDrawer({
      open: false,
      type: 'new',
    });
  };

  const onAddTeamMembers = (members: any[]) => {
    setGroupTeamMembers(members);
    onCloseAddMemberDrawer();
  };

  const onAddCustomers = (customers: any[]) => {
    setGroupCustomers(customers);
    onCloseAddMemberDrawer();
  };

  const removeTeamMembers = (ids: string[]) => {
    setGroupTeamMembers((prev) => prev.filter((m) => !ids.includes(m.id)));
  };

  const removeCustomers = (ids: string[]) => {
    setGroupCustomers((prev) => prev.filter((m) => !ids.includes(m.id)));
  };

  const onAddMembersForNewGroup = () => {
    setAddMemberMode('createGroup');
    setOpenAddMembersDrawer({
      open: true,
      type: 'new',
    });
  };

  const onAddMembersToExistingGroup = () => {
    setAddMemberMode('addToExistingGroup');
    setOpenAddMembersDrawer({
      open: true,
      type: 'new',
    });
    // The Redux state is already updated in thread-list-item.tsx if called from member action
  };

  const actionToastData = useAppSelector(getActionToastData);

  React.useEffect(() => {
    if (connectedWabaAccounts.length === 0) {
      getConnectedWabaWahaAccounts({ sellerWorkspaceId });
    }
    setGroupCustomers([]);
    setGroupTeamMembers([]);
  }, []);

  // useEffect(() => {
  //   if (paramChannelId) {
  //     dispatch(updateCurrentChannel(paramChannelId));
  //   }
  // }, [paramChannelId]);

  useEffect(() => {
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (openAddMemberDrawer?.open) {
      const updateTeamMembers =
        channel?.teamMembers?.map((each) => ({
          id: each?.inviteId,
          mobile: each?.phoneNumber,
          name: each?.employeeName,
          title: '',
          userType: each?.userType,
        })) || [];
      const companyTeamMembers =
        channel?.companyTeamMembers?.map((each) => ({
          id: each?.inviteId,
          mobile: each?.phoneNumber,
          name: each?.companyName,
          title: '',
          userType: '',
        })) || [];
      const teamMemberList = [...updateTeamMembers, ...companyTeamMembers];

      const updateCustomer =
        channel?.customers?.map((each) => ({
          id: each?.inviteId,
          mobile: each?.phoneNumber,
          name: each.name,
        })) || [];

      setGroupTeamMembers(teamMemberList);
      setGroupCustomers(updateCustomer);
    } else {
      // setGroupCustomers([]);
      // setGroupTeamMembers([]);
    }
  }, [openAddMemberDrawer]);

  useEffect(() => {
    let timer;
    if (groupCreationToast.display) {
      timer = setTimeout(() => {
        setGroupCreationToast({ message: '', display: false });
      }, 3000);
    }
    return () => clearTimeout(timer);
  }, [groupCreationToast.display]);

  useEffect(() => {
    if (resetDrawerState) {
      setGroupTeamMembers([]);
      setGroupCustomers([]);
    }
  }, [resetDrawerState]);

  useEffect(() => {
    if (threadTabNavigationValue === ChannelTypeEnum.GROUPTHREAD) {
      navigate(ALL_ROUTES.THREAD_GROUPS_ROUTE.path);
    } else if (threadTabNavigationValue === ChannelTypeEnum.CUSTOMER) {
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
    }
  }, [threadTabNavigationValue]);

  return (
    <div className="threads-root">
      {((viewportWidth <= 766 && isUndefined(channelId)) ||
        viewportWidth > 766) && (
        <ThreadsListLeftContainer
          onOpenCreateGroupDrawer={onOpenCreateGroupDrawer}
        />
      )}
      {(viewportWidth > 766 ||
        (!isEmpty(channelId) &&
          actionDrawer?.type === ChatActionType.NONE)) && (
        <div className={`threads-conversation-container`}>
          <ConversationView
            setDetailsDrawer={setDetailsDrawer}
            isBackShow={viewportWidth <= 766}
            listRef={listRef}
            listRefGroupMessages={listRefGroupMessages}
            onIdentifyPress={onIdentifyPress}
          />
        </div>
      )}
      <ThreadsRight
        viewportWidth={viewportWidth}
        detailsDrawerState={detailsDrawerState}
        setOpenAddMembersDrawer={setOpenAddMembersDrawer}
        setDetailsDrawer={setDetailsDrawer}
        listRef={listRef}
        listRefGroupMessages={listRefGroupMessages}
        onIdentifyPress={onIdentifyPress}
        openSalesTeamMemberDrawer={openSalesTeamMemberDrawer}
        onAddCustomer={onAddCustomer}
        onAddMembersClick={onAddMembersToExistingGroup}
        setTagCustomerWarningData={setTagCustomerWarningData}
        setGroupCreationToast={setGroupCreationToast}
        tagCustomerWarningData={tagCustomerWarningData}
      />
      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type || MultiToastType.SUCCESS,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      <IdentificationConfirmationModal
        open={identifyModal}
        onClose={() => setIdentifyModal(false)}
        onAddCustomer={identifyCustomer}
      />
      <CustomerAddDrawerV2
        getCustomers={() => {}}
        isOpenDrawer={addCustomerModal}
        setIsOpenDrawer={setAddCustomerModal}
        customerDetailsResponse={channel?.customerInfo}
        editOpenedFromList={false}
        getCustomerDetailsIsLoading={false}
        setIsOpenDeatilsDrawer={() => {}}
      />

      <AddSalesTeamDrawer
        openMemberDrawer={openMemberDrawer}
        addSalesTeamDetails={addSalesTeamDetails}
        setAddSalesTeamDetails={setAddSalesTeamDetails}
        setOpen={() => {
          setOpenMemberDrawer({
            open: false,
            drawer: 'New',
          });
          setAddSalesTeamDetails((prev) => ({
            ...prev,
            name: '',
            mobile: '',
            email: '',
            code: '',
            role: '',
          }));
        }}
        action="comms"
      />
      <CreateGroupThreadDrawer
        openCreateGroupDrawer={openCreateGroupDrawer}
        onClose={onCloseCreateGroupDrawer}
        onOpenAddMemberDrawer={onAddMembersForNewGroup}
        groupCustomers={groupCustomers}
        groupTeamMembers={groupTeamMembers}
        removeCustomers={removeCustomers}
        removeTeamMembers={removeTeamMembers}
        setGroupCreationToast={setGroupCreationToast}
        resetDrawerState={resetDrawerState}
      />
      <AddMemberToGroupDrawer
        drawerVariant={
          openAddMemberDrawer?.type === 'edit' ? 'customers' : 'both'
        }
        addGuestCustomer={() => {
          onAddCustomer();
        }}
        setUpdateGuestModal={setUpdateGuestModal}
        openAddMemberDrawer={openAddMemberDrawer}
        onClose={onCloseAddMemberDrawer}
        {...(addMemberMode === 'createGroup' && {
          groupCustomers: groupCustomers,
          groupTeamMembers: groupTeamMembers,
          onAddCustomers: onAddCustomers,
          onAddMembers: onAddTeamMembers,
          resetTrigger: resetDrawerState,
        })}
        {...(addMemberMode === 'addToExistingGroup' && {
          dataForInternalHandler: {
            channelId: channelId || '',
            channelName: channel?.channelName || '',
            channelType: channel?.channelType || '',
          },
          groupCustomers: groupCustomers,
          groupTeamMembers: groupTeamMembers,
          resetOnClose: true,
          useInternalHandler: true,
        })}
      />
      <Modal
        open={updateGuestModal}
        onClose={() => setUpdateGuestModal(false)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'max-content',
            bgcolor: 'background.paper',
            boxShadow: 24,
            borderRadius: 2,
          }}
        >
          <GroupGuestModal
            setUpdateGuestModal={setUpdateGuestModal}
            setGroupCreationToast={setGroupCreationToast}
            setOpenAddMembersDrawer={setOpenAddMembersDrawer}
          />
        </Box>
      </Modal>
      <ZoToast
        displayToast={groupCreationToast?.display}
        toastMessage={groupCreationToast?.message}
        startAdornment={<SHARED_SVGS.VerificationSuccess />}
      />
      <WarningModal
        open={tagCustomerWarningData.open}
        onClose={() =>
          setTagCustomerWarningData({
            open: false,
            content: '',
            onConfirm: () => {},
          })
        }
        cancelButton={{
          text: 'Cancel',
          onPress: () =>
            setTagCustomerWarningData({
              open: false,
              content: '',
              onConfirm: () => {},
            }),
        }}
        primaryButton={{
          text: 'Confirm',
          onPress: () => tagCustomerWarningData.onConfirm(),
        }}
        content={tagCustomerWarningData.content}
        primaryButtonLoading={tagCustomerWarningData.isLoading}
      />
    </div>
  );
};
