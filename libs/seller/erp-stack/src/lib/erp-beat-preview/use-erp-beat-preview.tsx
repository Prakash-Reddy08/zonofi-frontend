import {
  BeatPlanSchedules,
  BulkImportDataRecord,
  BulkImportStatus,
  ColumnConfig,
  MasterEnum,
  getPaginationKey,
  useAppSelector,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useUpdateProcessingStatusMutation,
} from '@zonofi/seller-rtk-store';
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
import { useReactTableCell } from '@zonofi/seller-utilities';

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
    case 'analysed':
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
  const [itemsToBeUpdated, setItemsToBeUpdated] = useState<
    Record<string, BeatPlanSchedules[]>
  >({});
  const [updateProcessingStatusAPI, updateProcessingStatusAPIResponse] =
    useUpdateProcessingStatusMutation();
  const [uploadBatchDetailsAPI, uploadBatchDetailsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateUploadBatchAPI, updateUploadBatchAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const isAllChecked = useMemo(() => {
    let res = true;
    const length = uploadBatchDetailsAPIResponse?.data?.records?.length || 0;
    for (let i = 0; i < length; i++) {
      const element = uploadBatchDetailsAPIResponse?.data?.records?.[i];
      if (!element) continue;
      const isEdited = itemsToBeUpdated?.[element?.id];
      if (isEdited) {
        if (isEdited.some((i) => !i?.toBeProcessed)) {
          res = false;
          break;
        }
      } else if (element?.beatPlanSchedules?.some((i) => !i?.toBeProcessed)) {
        res = false;
        break;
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
      body: Object.keys(itemsToBeUpdated)?.map((key) => {
        const value = itemsToBeUpdated[key];
        return {
          id: key,
          beatPlanSchedules: value.map((i) => {
            return {
              id: i?.id,
              toBeProcessed: i?.toBeProcessed,
            };
          }),
          toBeProcessed: true,
        };
      }),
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
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId || '',
      params: {
        entity: MasterEnum.BEATPLAN_MASTER,
        selectAll: true,
      },
    });
  };

  const unselectAll = () => {
    updateProcessingStatusAPI({
      uploadBatchId: uploadBatchId || '',
      params: {
        entity: MasterEnum.BEATPLAN_MASTER,
        selectAll: false,
      },
    });
  };
  const toggleParentSelection = (
    beatPlanSchedules: BeatPlanSchedules[],
    parentId: string
  ) => {
    const areAllChildrenChecked = beatPlanSchedules?.every(
      (i) => i?.toBeProcessed
    );
    if (areAllChildrenChecked) {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            return {
              ...i,
              toBeProcessed: false,
            };
          }),
        };
      });
    } else {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            return {
              ...i,
              toBeProcessed: true,
            };
          }),
        };
      });
    }
  };

  const toggleChildSelection = (
    beatPlanSchedules: BeatPlanSchedules[],
    parentId: string,
    childId: string | undefined,
    item: BulkImportDataRecord
  ) => {
    const isChildChecked = itemsToBeUpdated?.[parentId]
      ? itemsToBeUpdated?.[parentId]?.find((i) => i?.id === childId)
          ?.toBeProcessed
      : item?.beatPlanSchedules?.find((i) => i?.id === childId)?.toBeProcessed;
    if (isChildChecked) {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            if (i?.id === childId) {
              return {
                ...i,
                toBeProcessed: false,
              };
            }
            return i;
          }),
        };
      });
    } else {
      setItemsToBeUpdated((prevState) => {
        return {
          ...prevState,
          [parentId]: beatPlanSchedules?.map((i) => {
            if (i?.id === childId) {
              return {
                ...i,
                toBeProcessed: true,
              };
            }
            return i;
          }),
        };
      });
    }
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
    routes: { name: 'Routes', field: 'component' },
    taskStatus: { name: 'Task Status', field: 'component' },
    reason: { name: 'Reason', field: 'component' },
    // mappingStatus: { name: 'Mapping Status', field: 'component' },
  };

  const columns = useReactTableCell(
    erpCustomerColumnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    {
      handleCheckboxClick: isAllChecked ? unselectAll : selectAll,
      checkboxIcon: isAllChecked
        ? SHARED_SVGS.CheckBoxZonoBlue
        : SHARED_SVGS.CheckBoxDefault,
    },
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

  const getData = () => {
    const rowIndexToRowSpanCount = new Map<number, number>();
    const rowToColIndexToRender = new Map<number, number[]>();
    const columnData = [];
    let newIndex = 0;

    uploadBatchDetailsAPIResponse?.data?.records.forEach((item) => {
      const isEdited = itemsToBeUpdated?.[item?.id];
      let beatPlanSchedules = item?.beatPlanSchedules;
      if (isEdited) {
        beatPlanSchedules = isEdited;
      }
      const isParentChecked = itemsToBeUpdated?.[item?.id]?.every(
        (i) => i?.toBeProcessed
      );
      rowIndexToRowSpanCount.set(
        newIndex,
        (item?.beatPlanSchedules?.length || 1) + 1
      );
      ++newIndex;
      columnData.push({
        checkBox: (
          <img
            src={
              isParentChecked
                ? SHARED_SVGS.CheckBoxZonoBlue
                : SHARED_SVGS.CheckBoxDefault
            }
            alt=""
            onClick={() =>
              toggleParentSelection(beatPlanSchedules || [], item?.id)
            }
          />
        ),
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
      for (let i = 0; i < (item?.beatPlanSchedules?.length || 0); i++) {
        const customerChips = [
          {
            backgroundColor: '#F5F5F5',
            color: '#000',
            text: item?.beatPlanSchedules?.[i]?.customerName || '',
          },
        ];
        const routeChips = [
          {
            backgroundColor: '#F5F5F5',
            color: '#000',
            text: item?.beatPlanSchedules?.[i]?.routeName || '',
          },
        ];
        const isChecked = itemsToBeUpdated?.[item?.id]
          ? itemsToBeUpdated?.[item?.id]?.find(
              (idx) => idx?.id === item?.beatPlanSchedules?.[i]?.id
            )?.toBeProcessed
          : item?.beatPlanSchedules?.[i]?.toBeProcessed;
        ++newIndex;
        columnData.push({
          checkBox: (
            <img
              src={
                isChecked
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.CheckBoxDefault
              }
              onClick={() =>
                toggleChildSelection(
                  beatPlanSchedules || [],
                  item?.id,
                  item?.beatPlanSchedules?.[i]?.id,
                  item
                )
              }
              alt=""
            />
          ),
          teamMember: null,
          startDate: null,
          endDate: null,
          scheduleDate: item?.beatPlanSchedules?.[i]?.scheduledDate
            ? moment(item?.beatPlanSchedules?.[i]?.scheduledDate).format(
                'DD/MM/YYYY'
              )
            : '-',
          type: item?.beatPlanSchedules?.[i]?.scheduleStatus || '-',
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
          customers: item?.beatPlanSchedules?.[i]?.customerName ? (
            <Chips tags={customerChips} />
          ) : (
            '-'
          ),
          routes: item?.beatPlanSchedules?.[i]?.routeName ? (
            <Chips tags={routeChips} />
          ) : (
            '-'
          ),
          mappingStatus: null,
        });
        rowToColIndexToRender.set(
          columnData.length - 1,
          [0, 4, 5, 6, 7, 8, 9, 10]
        );
      }
    });
    return { columnData, rowIndexToRowSpanCount, rowToColIndexToRender };
  };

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
  }, [
    uploadBatchId,
    pageSize,
    pageNo,
    isProcessing,
    updateProcessingStatusAPIResponse,
  ]);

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
