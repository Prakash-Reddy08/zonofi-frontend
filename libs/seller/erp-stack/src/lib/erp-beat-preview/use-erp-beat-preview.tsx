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
import { useReactTableCell } from '@zonofi/seller-utilities';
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
  const dummyData = [
    {
      id: 232,
      teamMember: 'Gavin Peterson',
      records: 4,
      startDate: '10/05/2025',
      endDate: '14/05/2025',
      scheduleData: [
        {
          id: 2,
          scheduledDate: '11/05/2025',
          type: 'Scheduled',
          customers: [
            'Prakash Reddy',
            'Customer 2',
            'Customer 3',
            'Customer 4',
          ],
          taskStatus: 'Failed',
          reason: 'Date Mismatch',
          mappingStatus: 'New',
        },
        {
          id: 3,
          scheduledDate: '12/05/2025',
          type: 'Scheduled',
          customers: ['Anjali Verma', 'Customer 2', 'Customer 3'],
          taskStatus: 'Completed',
          reason: null,
          mappingStatus: 'In Progress',
        },
        {
          id: 4,
          scheduledDate: '13/05/2025',
          type: 'Scheduled',
          customers: ['Ravi Kumar', 'Customer 2'],
          taskStatus: 'Failed',
          reason: 'Customer Absent',
          mappingStatus: 'Pending',
        },
        {
          id: 5,
          scheduledDate: '14/05/2025',
          type: 'Scheduled',
          customers: [
            'Neha Sharma',
            'Customer 2',
            'Customer 3',
            'Customer 4',
            'Customer 5',
            'Customer 6',
          ],
          taskStatus: 'successful',
          reason: null,
          mappingStatus: 'Done',
        },
      ],
    },
    {
      id: 232,
      teamMember: 'New sd fksd',
      records: 4,
      startDate: '10/05/2025',
      endDate: '14/05/2025',
      scheduleData: [
        {
          id: 2,
          scheduledDate: '11/05/2025',
          type: 'Scheduled',
          customers: [
            'Prakash Reddy',
            'Customer 2',
            'Customer 3',
            'Customer 4',
          ],
          taskStatus: 'Failed',
          reason: 'Date Mismatch',
          mappingStatus: 'New',
        },
        {
          id: 3,
          scheduledDate: '12/05/2025',
          type: 'Scheduled',
          customers: ['Anjali Verma', 'Customer 2', 'Customer 3'],
          taskStatus: 'Completed',
          reason: null,
          mappingStatus: 'successful',
        },
        {
          id: 4,
          scheduledDate: '13/05/2025',
          type: 'Scheduled',
          customers: ['Ravi Kumar', 'Customer 2'],
          taskStatus: 'Failed',
          reason: 'Customer Absent',
          mappingStatus: 'Pending',
        },
        {
          id: 5,
          scheduledDate: '14/05/2025',
          type: 'Scheduled',
          customers: [
            'Neha Sharma',
            'Customer 2',
            'Customer 3',
            'Customer 4',
            'Customer 5',
            'Customer 6',
          ],
          taskStatus: 'In Progress',
          reason: null,
          mappingStatus: 'successful',
        },
      ],
    },
  ];

  const getData = useCallback(() => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData = [];
    let newIndex = 0;

    dummyData?.forEach((item: any) => {
      let isEdited = editedRecords?.find((i) => i?.id === item?.id);

      if (isEdited) {
        item = isEdited;
      }
      rowIndexToRowSpanCount.set(newIndex, item?.scheduleData?.length || 1);
      ++newIndex;
      const chips = item?.scheduleData?.[0]?.customers?.map((data: any) => ({
        backgroundColor: '#F5F5F5',
        color: '#000',
        text: data,
      }));
      columnData.push({
        checkBox: <img src={SHARED_SVGS.CheckBoxDefault} />,
        teamMember: (
          <ZoCustomerDetails
            customer={{
              companyName: item?.name || 'N/A',
              customerName: (item.records || 0) + ' Records',
              id: item?.id,
              isLocked: false,
              mobileNumber: '',
            }}
          />
        ),
        startDate: item?.startDate,
        endDate: item?.endDate,
        scheduleDate: item?.scheduleData?.[0]?.scheduledDate,
        type: item?.scheduleData?.[0]?.type,
        taskStatus: item?.scheduleData?.[0]?.taskStatus
          ? getTaskTag(item?.scheduleData?.[0]?.taskStatus)
          : '',
        reason: (
          <div
            style={{ maxWidth: 200, fontSize: 12, ...theme.fontConfig.regular }}
          >
            {item?.scheduleData?.[0]?.mdmerror?.message ?? '-'}
          </div>
        ),
        customers: <Chips tags={chips} />,
        mappingStatus: (
          <MappingStatusTag
            status={
              item?.scheduleData?.[0]?.mapping_status === 'MAPPING_NOT_FOUND'
                ? 'NEW'
                : item?.scheduleData?.[0]?.mapping_status
            }
            entity={MasterEnum.BEATPLAN_MASTER}
            subText={getMappingBasedOnText(
              item?.scheduleData?.[0]?.mapping_criteria?.criteria || ''
            )}
          />
        ),
      });
      for (let i = 1; i < item?.scheduleData?.length; i++) {
        const chips = item?.scheduleData?.[i]?.customers?.map((data: any) => ({
          backgroundColor: '#F5F5F5',
          color: '#000',
          text: data,
        }));
        ++newIndex;
        columnData.push({
          checkBox: <img src={SHARED_SVGS.CheckBoxDefault} />,
          teamMember: null,
          startDate: null,
          endDate: null,
          scheduleDate: item?.scheduleData?.[i]?.scheduledDate,
          type: item?.scheduleData?.[i]?.type,
          taskStatus: item?.scheduleData?.[i]?.taskStatus
            ? getTaskTag(item?.scheduleData?.[i]?.taskStatus)
            : '',
          reason: (
            <div
              style={{
                maxWidth: 200,
                fontSize: 12,
                ...theme.fontConfig.regular,
              }}
            >
              {item?.scheduleData?.[i]?.mdmerror?.message ?? '-'}
            </div>
          ),
          customers: <Chips tags={chips} />,
          mappingStatus: (
            <MappingStatusTag
              status={
                item?.scheduleData?.[i]?.mapping_status === 'MAPPING_NOT_FOUND'
                  ? 'NEW'
                  : item?.scheduleData?.[i]?.mapping_status
              }
              entity={MasterEnum.BEATPLAN_MASTER}
              subText={getMappingBasedOnText(
                item?.scheduleData?.[i]?.mapping_criteria?.criteria || ''
              )}
            />
          ),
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
