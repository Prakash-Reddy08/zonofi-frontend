import React, { useEffect, useState } from 'react';
import { ChatPreview } from '../chat-preview/chat-preview';
import { KnowledgeInfoCarousel } from './knowledge-info-carousel';
import {
  createZoFilePrefixRequest,
  getConfigByTableKey,
  getWorkspaceId,
  ListZoFileResponse,
  updateZoFileRequest,
  useAppSelector,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Chips,
  ConditionalWrapper,
  SHARED_SVGS,
} from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { KebabMenu } from '@zonofi/zo-components';
import './knowledge.scss';
import { AddContentDrawer } from './add-content-drawer';
import { Spinner } from './loading-spinner';

// Group extensions by icon to reduce repetition
const extensionIconGroups = [
  { extensions: ['doc', 'docx', 'txt'], icon: SHARED_SVGS.DocumentColor },
  { extensions: ['xls', 'xlsx', 'csv'], icon: SHARED_SVGS.DocumentIcon },
  { extensions: ['pdf'], icon: SHARED_SVGS.PdfIcon },
];

const getDocumentIcon = (ext: string) => {
  if (!ext || typeof ext !== 'string') return SHARED_SVGS.DocumentColor;
  const normalizedExt = ext.trim().toLowerCase();
  const group = extensionIconGroups.find((g) =>
    g.extensions.includes(normalizedExt)
  );
  return group ? group.icon : SHARED_SVGS.DocumentColor;
};

export interface KnowledgeProps {
  isOpenDrawer: boolean;
  setIsOpenDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Knowledge: React.FC<KnowledgeProps> = ({
  isOpenDrawer,
  setIsOpenDrawer,
}) => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('agentKnowledgeConfig')
  );

  const [showSuccessTooltip, setShowSuccessTooltip] = useState<boolean>(false);

  const [fetchDocments, documentsResponse] = useListZoFilePrefixesMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const columns = useReactTableCell(columnConfig);
  const [handleFileApi, handleFileApiRes] = useUpdateZoFileObjectsMutation();
  const [deleteDocument, deleteDocumentResponse] =
    useUpdateZoFileObjectsMutation();

  const onCloseDrawer = () => {
    setIsOpenDrawer(false);
  };

  const handleAddContent = () => {
    fetchDocments({
      params: { sellerWorkspaceId: workspaceId },
      body: { documentType: 'knowledge' },
    });
  };

  const handleDeleteFile = (
    isDir: boolean,
    id: string,
    documentType: string
  ) => {
    const payload: updateZoFileRequest = {
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [
          {
            action: 'delete',
            type: isDir ? 'folder' : 'file',
            suffix: id,
            documentType: documentType,
          },
        ],
      },
    };
    deleteDocument(payload);
  };

  const handleViewFile = (isDir: boolean, id: string, documentType: string) => {
    const payload: updateZoFileRequest = {
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [
          {
            action: 'view',
            type: isDir ? 'folder' : 'file',
            suffix: id,
            documentType: documentType,
          },
        ],
      },
    };
    handleFileApi(payload);
  };

  const handleDownloadFile = (
    isDir: boolean,
    id: string,
    documentType: string
  ) => {
    const payload: updateZoFileRequest = {
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        request: [
          {
            action: 'download',
            type: isDir ? 'folder' : 'file',
            suffix: id,
            documentType: documentType,
          },
        ],
      },
    };
    handleFileApi(payload);
  };

  useEffect(() => {
    fetchDocments({
      params: { sellerWorkspaceId: workspaceId },
      body: { documentType: 'knowledge' },
    });
  }, []);

  useEffect(() => {
    if (
      handleFileApiRes.isSuccess &&
      handleFileApiRes?.data?.data?.[0]?.presignedUrl
    ) {
      console.log('handleFileApiRes: ', handleFileApiRes?.data);
      const presignedUrl = handleFileApiRes?.data?.data?.[0]?.presignedUrl;
      if (presignedUrl) {
        window.open(presignedUrl, '_blank');
      } else {
        // Handle error case
        console.error('Presigned URL not found');
      }
    }
  }, [handleFileApiRes]);

  useEffect(() => {
    if (deleteDocumentResponse.isSuccess) {
      console.log('deleteDocumentResponse: ', deleteDocumentResponse?.data);
      fetchDocments({
        params: { sellerWorkspaceId: workspaceId },
        body: { documentType: 'knowledge' },
      });
    }
  }, [deleteDocumentResponse]);

  const getRowCellDataMap = (data: ListZoFileResponse[]) => {
    return data
      .filter(({ name, documentType }) => name !== documentType)
      ?.map(({ name, tags, isDir, id, subType, documentType }) => {
        const splitedName = name.split('.');
        const ext = splitedName.slice(-1)[0];
        console.log('splitedName : ', splitedName, ' ext : ', ext);
        const filename = isDir ? name : splitedName.slice(0, -1).join('.');
        return {
          docName: (
            <div className="knowledge-document">
              <img src={getDocumentIcon(ext)} alt={ext} />
              <div className="primary-font-regular">{name}</div>
            </div>
          ),
          status: (
            <Chips
              tags={
                tags?.some(
                  ({ Key, Value }) => Key === 'indexed' && Value === 'true'
                )
                  ? [
                      {
                        text: 'Indexed',
                        color: '#1E855A',
                        backgroundColor: '#CCEFE0',
                      },
                    ]
                  : [
                      {
                        text: 'Not Indexed',
                        color: '#DD360C',
                        backgroundColor: '#FCEBE7',
                      },
                    ]
              }
              fontSize="12px"
            />
          ),
          tags: (
            <Chips
              tags={
                tags
                  ?.filter(({ Key }) => Key !== 'indexed')
                  ?.map(({ Key }) => ({
                    backgroundColor: '#F5F5F5',
                    color: '#000',
                    text: Key,
                  })) || []
              }
            />
          ),
          actions: (
            <KebabMenu
              options={[
                {
                  text: 'View',
                  icon: SHARED_SVGS.blackEyeSvg,
                  onClick: () => {
                    handleViewFile(isDir, id, documentType);
                  },
                  disabled: isDir,
                },
                { isDivider: true },
                {
                  text: 'Download',
                  icon: SHARED_SVGS.DownloadComponent,
                  onClick: () => {
                    handleDownloadFile(isDir, id, documentType);
                  },
                },
                { isDivider: true },
                {
                  text: 'Delete',
                  icon: SHARED_SVGS.DeleteIcon,
                  fontColor: '#DD360C',
                  onClick: () => {
                    handleDeleteFile(isDir, id, documentType);
                  },
                },
              ]}
            />
          ),
        };
      });
  };

  return (
    <>
      <div className="agent-section-view">
        <div className="container left-panel">
          <KnowledgeInfoCarousel />
          <ConditionalWrapper
            condition={documentsResponse.isLoading}
            wrapper={(children) => (
              <div className="loader-wrapper-transparent">
                {children}
                <div className="loader">
                  <Spinner color="var(--secondary-green-p-g6)" size="medium" />
                </div>
              </div>
            )}
          >
            {documentsResponse?.isSuccess && !documentsResponse?.isLoading && (
              <div className="agent-knowledege-list-view">
                <AllInclusiveTable
                  columns={columns}
                  data={getRowCellDataMap(
                    documentsResponse?.data?.data?.files || []
                  )}
                  overrideCellWidth
                  wrapperClassName={'fixActionColumn agent-list-view'}
                />
              </div>
            )}
          </ConditionalWrapper>
        </div>
        <ChatPreview />
      </div>
      <AddContentDrawer
        isOpenDrawer={isOpenDrawer}
        onCloseDrawer={onCloseDrawer}
        setShowSuccessTooltip={setShowSuccessTooltip}
        handleAddContent={handleAddContent}
      />
      {showSuccessTooltip && (
        <div className="ai-agent-tooltip">
          <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
          <span className="primary-font-regular">
            Content Added Successfully
          </span>
        </div>
      )}
    </>
  );
};
