import React, { useEffect, useState } from 'react';
import './grow-customer-details-screen.scss';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ALL_ROUTES } from '@zonofi/shared';
import {
  GrowCustomerDetailsConversation,
  GrowCustomerDetailsConversationsList,
  GrowCustomerDetailsExtraInfo,
  GrowCustomerDetailsLedger,
} from '@zonofi/grow-stack';
import {
  CustomerGroupConversations,
  CustomerSearchResponse,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';

export const GrowCustomerDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const customerId = params?.get('id');

  const workspaceId = useAppSelector(getWorkspaceId);

  const [customerData, setCustomerData] = useState<CustomerSearchResponse>();

  const [conversationId, setConversationId] = useState<string>(
    'afe6040d-d1d2-4483-9a6f-b5efb377eab2'
  );

  const [showCustomerConversations, setShowCustomerConversations] =
    useState<boolean>(false);

  const [getCustomerDetailsAPI, getCustomerDetailsAPIResponse] =
    useLazySearchCustomerQuery();

  const onBack = () => {
    navigate(ALL_ROUTES.GROW_DASHBOARD.path);
  };

  const onConversationBackClick = () => {
    setShowCustomerConversations(false);
    setConversationId('');
  };

  const updateCustomerDetails = (key: string, val: any) => {
    setCustomerData((prevData) => {
      return {
        ...prevData,
        [key]: val,
      };
    });
  };

  useEffect(() => {
    if (customerId) {
      getCustomerDetailsAPI({
        workspaceId: workspaceId,
        inviteId: customerId,
        includeInactive: true,
        includeCFA: false,
        includeTeamMembers: true,
      });
    }
  }, [customerId]);

  useEffect(() => {
    if (getCustomerDetailsAPIResponse?.isSuccess) {
      setCustomerData(getCustomerDetailsAPIResponse?.data);
    }
  }, [getCustomerDetailsAPIResponse]);

  const data: CustomerGroupConversations[] = [
    {
      customerId: 'customerId',
      workspaceId: 'workspaceId',
      status: 'status',
      createdAt: 'createdAt',
      lastMessageAt: 'lastMessageAt',
      summary:
        'lorem ipsum dolor sit amet asdkjfsklda flkasdjf sdjfkljklj lorem ipsum dolor sit amet asdkjfsklda flkasdjf sdjfkljklj ',
      metadata: {
        tags: ['tags'],
        assignedTo: [
          {
            teamMemberName: 'teamMemberName',
            teamMemberId: 'teamMemberId',
          },
        ],
        customerType: 'customerType',
      },
    },
    {
      customerId: 'customerId',
      workspaceId: 'workspaceId',
      status: 'status',
      createdAt: 'createdAt',
      lastMessageAt: 'lastMessageAt',
      summary:
        'lorem ipsum dolor sit amet asdkjfsklda flkasdjf sdjfkljklj lorem ipsum dolor sit amet asdkjfsklda flkasdjf sdjfkljklj ',
      metadata: {
        tags: ['open'],
        assignedTo: [
          {
            teamMemberName: 'teamMemberName',
            teamMemberId: 'teamMemberId',
          },
        ],
        customerType: 'customerType',
      },
    },
  ];
  return (
    <div className="grow-customer-details">
      {/* <div
        className="grow-customer-details-header"
        onClick={(e) => {
          e.stopPropagation();
          onBack();
        }}
      >
        <Z_SVGS.CloseCross />
        <span className="seller-font-size-heading primary-font-semibold">
          {customerData?.companyName ?? '-'}
        </span>
      </div> */}
      <div className="grow-customer-details-body">
        <div className="grow-customer-details-body-left">
          <GrowCustomerDetailsLedger customerData={customerData} />
          <GrowCustomerDetailsExtraInfo
            customerData={customerData}
            updateCustomerDetails={updateCustomerDetails}
          />
        </div>
        <div className="grow-customer-details-body-right">
          {showCustomerConversations ? (
            <GrowCustomerDetailsConversation
              conversationId={conversationId}
              onBackClick={onConversationBackClick}
            />
          ) : (
            <>
              <GrowCustomerDetailsConversationsList
                data={data}
                showFilters
                setShowCustomerConversations={setShowCustomerConversations}
                setConversationId={setConversationId}
              />
              <GrowCustomerDetailsConversationsList data={data} />
            </>
          )}
        </div>
      </div>
    </div>
  );
};
