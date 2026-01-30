import React, { useEffect, useState } from 'react';
import {
  getConfigByTableKey,
  getWorkspaceId,
  ListZoFileResponse,
  updateZoFileRequest,
  useAppSelector,
  useListZoFilePrefixesMutation,
  useUpdateZoFileObjectsMutation,
} from '@zonofi/seller-rtk-store';
import { Chips, SHARED_SVGS } from '@zonofi/shared';
import { getDocumentIcon } from './utilities';
import { KebabMenu } from '@zonofi/zo-components';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const useKnowledge = (setIsOpenDrawer: (val: boolean) => void) => {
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
            <span style={{ whiteSpace: 'nowrap' }}>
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
            </span>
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
            <div className="knowledge-actions">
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
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                styles={{ marginTop: 5 }}
              />
            </div>
          ),
        };
      });
  };

  return {
    showSuccessTooltip,
    setShowSuccessTooltip,
    documentsResponse,
    columns,
    onCloseDrawer,
    handleAddContent,
    getRowCellDataMap,
  };
};
