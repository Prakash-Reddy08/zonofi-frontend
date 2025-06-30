import {
  BulkImportDataRecord,
  BulkImportStatus,
  ColumnConfig,
  MasterEnum,
  getPaginationKey,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/shared';
import {
  CFA_COMMERCE_APP_ROUTES,
  Chips,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { MappingStatusTag } from '../helpers';
import { ZoCustomerDetails } from '@zonofi/zo-components';
import moment from 'moment';

export const getTaskTag = (status) => {
  const { theme } = useContext(ThemeContext);
  const parentStyle = {
    padding: 2,
    borderRadius: 4,
    paddingLeft: 4,
    paddingRight: 4,
  };
  switch (status?.toLowerCase()) {
    case 'processing':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#CBC3E3',
          }}
        >
          <span
            style={{
              color: '#5100C6',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'uploading':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#d6d4fa',
          }}
        >
          <span
            style={{
              color: '#3356E8',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'failed':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFD6D2',
          }}
        >
          <span
            style={{
              color: '#C93631',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'success':
    case 'successful':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#E0FFD2',
          }}
        >
          <span
            style={{
              color: '#4F9E52',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'skipped':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFF3DC',
          }}
        >
          <span
            style={{
              color: '#B27800',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'sent_to_queue':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFF3DC',
          }}
        >
          <span
            style={{
              color: '#B27800',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            SENT TO QUEUE
          </span>
        </div>
      );
    default:
      return <div style={{}}>-</div>;
  }
};

export const useERPBeatPreview = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const uploadBatchId = params.get('uploadBatchId');
  const pagination = useAppSelector(getPaginationKey);
  const [isProcessing, setIsProcessing] = useState(true);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [editedRecords, setEditedRecords] = useState<BulkImportDataRecord[]>(
    []
  );

  const [uploadBatchDetailsAPI, uploadBatchDetailsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateUploadBatchAPI, updateUploadBatchAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const isAllChecked = useMemo(() => {
    let res = true;
    if (uploadBatchDetailsAPIResponse?.data?.records) {
      for (
        let i = 0;
        i < uploadBatchDetailsAPIResponse?.data?.records?.length;
        i++
      ) {
        const element = uploadBatchDetailsAPIResponse?.data?.records?.[i];
        let isEdited = editedRecords?.find((i) => i?.id === element?.id);
        if (isEdited) {
          if (!isEdited?.toBeProcessed) {
            res = false;
            break;
          }
        } else if (!element?.toBeProcessed) {
          res = false;
          break;
        }
      }
    }
    return res;
  }, [uploadBatchDetailsAPIResponse, editedRecords]);

  const onCompleteProcessing = () => {
    setIsProcessing(false);
  };

  const onClickUpdateUploadBatch = () => {
    updateUploadBatchAPI({
      uploadBatchId: uploadBatchId || '',
      body:
        editedRecords?.map((item) => {
          return {
            id: item?.id,
            phone: item?.phone,
            distributorCode: item?.distributorCode,
            customerDetails_companyName: item?.customerDetails_companyName,
            mapping_status: item?.mapping_status,
            mapping_criteria: item?.mapping_criteria,
            mapping_selected: item?.mapping_selected,
            toBeProcessed: item?.toBeProcessed,
          };
        }) || [],
      params: {
        isConfirmed: true,
      },
    });
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const selectAll = () => {
    console.log('called selectAll');
    let temp = uploadBatchDetailsAPIResponse?.data?.records?.map((i) => {
      return {
        ...i,
        toBeProcessed: true,
      };
    });

    let tempEditedRecords = [...editedRecords];
    if (temp) {
      for (let i = 0; i < temp?.length; i++) {
        const element = temp?.[i];

        const originalRecord =
          uploadBatchDetailsAPIResponse?.data?.records?.filter(
            (i) => i?.id === element?.id
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id
          );
        }
      }
    }

    setEditedRecords(tempEditedRecords);
  };

  const unselectAll = () => {
    console.log('called unselectAll');
    let temp = uploadBatchDetailsAPIResponse?.data?.records?.map((i) => {
      return {
        ...i,
        toBeProcessed: false,
      };
    });

    let tempEditedRecords = [...editedRecords];
    if (temp) {
      for (let i = 0; i < temp?.length; i++) {
        const element = temp?.[i];

        const originalRecord =
          uploadBatchDetailsAPIResponse?.data?.records?.filter(
            (i) => i?.id === element?.id
          )?.[0];

        let isEdited = originalRecord?.toBeProcessed !== element?.toBeProcessed;

        if (isEdited) {
          tempEditedRecords.push(element);
        } else {
          tempEditedRecords = tempEditedRecords?.filter(
            (i) => i?.id !== element?.id
          );
        }
      }
    }

    setEditedRecords(tempEditedRecords);
  };

  const erpCustomerColumnConfig: Record<any, ColumnConfig> = {
    checkBox: {
      name: '',
      field: 'checkbox',
      isCheckboxField: true,
    },
    teamMember: {
      name: 'Team Member',
      field: 'component',
    },
    startDate: { name: 'Start Date' },
    endDate: { name: 'End Date' },
    scheduleDate: { name: 'Schedule Date' },
    type: { name: 'Type' },
    customers: { name: 'Customers', field: 'component' },
    taskStatus: { name: 'Task Status', field: 'component' },
    reason: { name: 'Reason', field: 'component' },
    mappingStatus: { name: 'Mapping Status', field: 'component' },
  };

  const columns = useReactTableCell(
    erpCustomerColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    undefined,
    isAllChecked ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault
  );

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      switch (key) {
        case 'PHONE_NUMBER':
        case 'DISTRIBUTOR_PHONE':
          return 'Phone Number';
        case 'DISTRIBUTOR_EMAIL':
          return 'Distributor Email';
        case 'DISTRIBUTOR_CODE':
          return 'Distributor Code';
        case 'FIRM_NAME':
          return 'Firm Name';
        default:
          return '';
      }
    };

    if (!key) {
      return <></>;
    }

    if (key === 'NEW') {
      return (
        <span
          style={{
            color: '#414854',
          }}
          className="seller-font-size-small primary-font-italic"
        >
          We will add as new customer
        </span>
      );
    }

    return (
      <span
        style={{ color: '#414854' }}
        className="seller-font-size-small primary-font-italic"
      >
        Mapping based on{' '}
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    const originalRecord = uploadBatchDetailsAPIResponse?.data?.records?.filter(
      (i) => i?.id === temp?.id
    )?.[0];
    const isEdited = originalRecord?.toBeProcessed !== temp?.toBeProcessed;

    let eRecords = [...editedRecords];
    if (isEdited) {
      eRecords?.push(temp);
      setEditedRecords(eRecords);
    } else {
      setEditedRecords(eRecords?.filter((i) => i?.id !== temp?.id));
    }
  };

  const renderCheckbox = (item: BulkImportDataRecord, disabled: boolean) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={() => toggleSelection(item)}
        style={{
          padding: '0px 32px',
        }}
      />
    );
  };
  const dummyData = {
    mappingStatusAndCounts: {
      EXISTING: 0,
      MAPPING_FOUND: 0,
      MAPPED_PARTIALLY: 0,
      MAPPING_NOT_FOUND: 0,
      null: 2,
    },
    dateFilter: [],
    records: [
      {
        id: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
        companyCode: 'ZO-T54445',
        teamMemberName: 'Yasaswini',
        teamMemberId: 'ae58ad35-8e11-411b-849d-9f2b8e6007d8',
        startDate: '2025-06-15T18:30:00.000Z',
        endDate: '2025-06-22T18:30:00.000Z',
        beatType: '',
        createdAt: '2025-06-29T01:31:48.000Z',
        updatedAt: '2025-06-29T09:00:46.000Z',
        uploadBatchId: '62d719c4-b517-456c-aeb3-55c65a805cf9',
        messageId: null,
        isMsgConsumed: false,
        upload_status: 'ANALYSED',
        toBeProcessed: true,
        mapping_status: null,
        beatPlanSchedules: [
          {
            id: '6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a',
            customerName: 'Vijay P',
            customerId: null,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-22T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: false,
            mdmerror: {
              id: 362721,
              entity: 'BEATPLAN_MASTER',
              entityCode: null,
              message: 'Customer not found',
              entityObj:
                '{"data": {"id": "6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a", "beatPlanId": "e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9", "teamMemberId": null}, "metaData": {"module": "BEATPLAN_MASTER", "beatPlanScheduleId": "6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a", "entity": "BEATPLAN_MASTER", "InterfaceName": "Beat Plan Master", "InterfaceId": "ZPHARMA_DISTRIBUTOR", "CorelationId": "", "DistributorId": "1100fefe-8a36-4a99-bb00-1cd315c5fb5a-0000015e"}}',
              FailedEntity: null,
              FailedEntityCode: null,
              companyCode: 'ZO-T54445',
              messageId: null,
              beatPlanScheduleId: '6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a',
              retriggerPayload: false,
              retriggeredErpSyncId: null,
              createdAt: '2025-06-29T09:00:46.000Z',
            },
          },
          {
            id: '530e1fa9-ef88-495f-89a4-c85f4d3fd379',
            customerName: 'Vijay Purohit ',
            customerId: true,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-19T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: true,
            mdmerror: null,
          },
          {
            id: '3d0e2120-13fe-4556-81b2-aea59ddb36c1',
            customerName: 'Apexxx Traderss',
            customerId: true,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-15T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: true,
            mdmerror: null,
          },
          {
            id: '27b6a921-d29a-4496-a1c6-499f1f265b34',
            customerName: 'Apexxx Traderss',
            customerId: true,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-18T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: true,
            mdmerror: null,
          },
        ],
        mdmerror: null,
      },
      {
        id: 'e6bb28e2-5e79-4710-a92d-a8ff2729c4ef',
        companyCode: '',
        teamMemberName: 'Yasaswini',
        teamMemberId: 'ae58ad35-8e11-411b-849d-9f2b8e6007d8',
        startDate: '2025-06-15T18:30:00.000Z',
        endDate: null,
        beatType: '',
        createdAt: '2025-06-29T01:26:00.000Z',
        updatedAt: '2025-06-29T09:02:21.000Z',
        uploadBatchId: '62d719c4-b517-456c-aeb3-55c65a805cf9',
        messageId: null,
        isMsgConsumed: false,
        upload_status: 'ANALYSED',
        toBeProcessed: true,
        mapping_status: null,
        beatPlanSchedules: [
          {
            id: 'ff6f3908-3042-4dda-b65d-c6bf64666238',
            customerName: 'Bala Ramesh',
            customerId: null,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-27T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:02:21.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: false,
            mdmerror: {
              id: 362722,
              entity: 'BEATPLAN_MASTER',
              entityCode: null,
              message:
                'Scheduled date must be between start date and end date.',
              entityObj:
                '{"data": {"id": "ff6f3908-3042-4dda-b65d-c6bf64666238", "beatPlanId": "e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9", "teamMemberId": null}, "metaData": {"module": "BEATPLAN_MASTER", "beatPlanScheduleId": "ff6f3908-3042-4dda-b65d-c6bf64666238", "entity": "BEATPLAN_MASTER", "InterfaceName": "Beat Plan Master", "InterfaceId": "ZPHARMA_DISTRIBUTOR", "CorelationId": "", "DistributorId": "1100fefe-8a36-4a99-bb00-1cd315c5fb5a-0000015e"}}',
              FailedEntity: null,
              FailedEntityCode: 'f21c3604-57be-4f20-bdd9-40556b5b0977',
              companyCode: 'ZO-T54445',
              messageId: null,
              beatPlanScheduleId: 'ff6f3908-3042-4dda-b65d-c6bf64666238',
              retriggerPayload: false,
              retriggeredErpSyncId: null,
              createdAt: '2025-06-29T09:02:21.000Z',
            },
          },

          {
            id: '82a4d43d-a25b-4d72-b826-5459610722a4',
            customerName: 'Apexxx Traderss',
            customerId: true,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-21T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:02:21.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: true,
            mdmerror: null,
          },
          {
            id: '6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a',
            customerName: 'Vijay P',
            customerId: null,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-22T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: false,
            mdmerror: {
              id: 362721,
              entity: 'BEATPLAN_MASTER',
              entityCode: null,
              message: 'Customer not found',
              entityObj:
                '{"data": {"id": "6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a", "beatPlanId": "e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9", "teamMemberId": null}, "metaData": {"module": "BEATPLAN_MASTER", "beatPlanScheduleId": "6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a", "entity": "BEATPLAN_MASTER", "InterfaceName": "Beat Plan Master", "InterfaceId": "ZPHARMA_DISTRIBUTOR", "CorelationId": "", "DistributorId": "1100fefe-8a36-4a99-bb00-1cd315c5fb5a-0000015e"}}',
              FailedEntity: null,
              FailedEntityCode: null,
              companyCode: 'ZO-T54445',
              messageId: null,
              beatPlanScheduleId: '6bd8c7e0-db29-49f4-9a3b-99223c0bcd3a',
              retriggerPayload: false,
              retriggeredErpSyncId: null,
              createdAt: '2025-06-29T09:00:46.000Z',
            },
          },
          {
            id: '530e1fa9-ef88-495f-89a4-c85f4d3fd379',
            customerName: 'Vijay Purohit ',
            customerId: true,
            routeName: null,
            routeId: null,
            scheduledDate: '2025-06-19T18:30:00.000Z',
            createdAt: '2025-06-29T01:32:16.000Z',
            updatedAt: '2025-06-29T09:00:46.000Z',
            beatPlanId: 'e0fd01f4-e7b8-4745-ab21-6e9fd6a450f9',
            upload_status: null,
            toBeProcessed: true,
            mdmerror: null,
          },
        ],
        mdmerror: null,
      },
    ],
    recordsCount: 2,
    id: '62d719c4-b517-456c-aeb3-55c65a805cf9',
    createdAt: '2025-06-29T00:01:51.000Z',
    updatedAt: '2025-06-29T00:01:51.000Z',
    totalRecords: 2,
    processedRecords: 0,
    notProcessedRecords: 0,
    failedRecords: 0,
    successfulRecords: 0,
    status: 'ANALYSED',
    entity: 'BEATPLAN_MASTER',
    companyCode: 'ZO-T54445',
    workspaceId: '2e622324-6198-4388-a93a-ea858b2934a4',
    reprocessCount: 0,
    fileName: 'beatplan-customer-Sample Beat Plan 1.xlsx',
    parentUploadBatches: null,
    erpSyncBatchId: 'bd4bf0c4-553c-4cce-8b34-4cbb44e5a699',
    enqueuedAt: null,
    queuePositionsCount: 0,
    startRecord: 1,
    endRecord: 2,
  };

  const getData = useCallback(() => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData = [];
    let newIndex = 0;

    dummyData?.records.forEach((item) => {
      //   let isEdited = editedRecords?.find((i) => i?.id === item?.id);

      //   if (isEdited) {
      //     item = isEdited;
      //   }
      rowIndexToRowSpanCount.set(
        newIndex,
        (item?.beatPlanSchedules?.length || 1) + 1
      );
      ++newIndex;
      columnData.push({
        checkBox: <img src={SHARED_SVGS.CheckBoxDefault} />,
        teamMember: (
          <ZoCustomerDetails
            customer={{
              companyName: item?.teamMemberName || 'N/A',
              customerName: '',
              id: item?.id,
              isLocked: false,
              mobileNumber: '',
            }}
          />
        ),
        startDate: item?.startDate
          ? moment(item?.startDate).format('DD/MM/YYYY')
          : '-',
        endDate: item?.endDate
          ? moment(item?.endDate).format('DD/MM/YYYY')
          : '-',
        scheduleDate: null,
        type: null,
        taskStatus: null,
        reason: null,
        customers: null,
        mappingStatus: item?.mapping_status ? (
          <MappingStatusTag
            status={
              item?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.mapping_status
            }
            entity={MasterEnum.BEATPLAN_MASTER}
          />
        ) : (
          '-'
        ),
      });
      for (let i = 0; i < item?.beatPlanSchedules?.length; i++) {
        const chips = [
          {
            backgroundColor: '#F5F5F5',
            color: '#000',
            text: item?.beatPlanSchedules?.[i]?.customerName,
          },
        ];
        ++newIndex;
        columnData.push({
          checkBox: <img src={SHARED_SVGS.CheckBoxDefault} />,
          teamMember: null,
          startDate: null,
          endDate: null,
          scheduleDate: item?.beatPlanSchedules?.[i]?.scheduledDate
            ? moment(item?.beatPlanSchedules?.[i]?.scheduledDate).format(
                'DD/MM/YYYY'
              )
            : '-',
          type: '-',
          taskStatus: item?.beatPlanSchedules?.[i]?.upload_status
            ? getTaskTag(item?.beatPlanSchedules?.[i]?.upload_status)
            : '',
          reason: (
            <div
              style={{
                maxWidth: 200,
                fontSize: 12,
                ...theme.fontConfig.regular,
              }}
            >
              {item?.beatPlanSchedules?.[i]?.mdmerror?.message ?? '-'}
            </div>
          ),
          customers: <Chips tags={chips} />,
          mappingStatus: null,
        });
        rowToColIndexToRender.set(columnData.length - 1, [0, 4, 5, 6, 7, 8, 9]);
      }
    });
    return { columnData, rowIndexToRowSpanCount, rowToColIndexToRender };
  }, [uploadBatchDetailsAPIResponse, editedRecords]);

  useEffect(() => {
    if (uploadBatchId && !isProcessing) {
      uploadBatchDetailsAPI({
        uploadBatchId: uploadBatchId || '',
        params: {
          entity: MasterEnum.BEATPLAN_MASTER,
          pageNo: pageNo,
          pageSize: pageSize,
        },
        body: {
          in: {},
          date: {},
        },
      });
    }
  }, [uploadBatchId, pageSize, pageNo, isProcessing]);

  useEffect(() => {
    if (updateUploadBatchAPIResponse?.isSuccess) {
      navigate(CFA_COMMERCE_APP_ROUTES.CUSTOMERS_LIST, {
        state: {
          showBulkUploadSuccessModal: true,
        },
      });
    }
  }, [updateUploadBatchAPIResponse]);

  console.log('editedRecords: ', editedRecords);
  const { columnData, rowIndexToRowSpanCount, rowToColIndexToRender } =
    getData();
  return {
    isProcessing,
    uploadBatchId,
    onCompleteProcessing,
    uploadBatchDetailsAPIResponse,
    pageNo,
    setPageNo,
    setPageSize,
    pageSize,
    pagination,
    onSelectPage,
    columns,
    getData,
    onClickUpdateUploadBatch,
    updateUploadBatchAPIResponse,
    columnData,
    rowIndexToRowSpanCount,
    rowToColIndexToRender,
  };
};
