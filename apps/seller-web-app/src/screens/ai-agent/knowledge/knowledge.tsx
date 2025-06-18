import React, { useEffect } from 'react';
import { ChatPreview } from '../chat-preview/chat-preview';
import { KnowledgeInfoCarousel } from './knowledge-info-carousel';
import {
  getConfigByTableKey,
  getWorkspaceId,
  ListZoFileResponse,
  useAppSelector,
  useListZoFilePrefixesMutation,
} from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, Chips, SHARED_SVGS } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { KebabMenu } from '@zonofi/zo-components';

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

export const Knowledge: React.FC = () => {
  const columnConfig = useAppSelector(
    getConfigByTableKey('agentKnowledgeConfig')
  );
  const [fetchDocments, documentsResponse] = useListZoFilePrefixesMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    fetchDocments({
      params: { sellerWorkspaceId: workspaceId },
      body: { documentType: 'knowledge' },
    });
  }, []);

  const getRowCellDataMap = (data: ListZoFileResponse[]) => {
    return data.map(({ name, tags }) => {
      const splitedName = name.split('.');
      const ext = splitedName.slice(-1)[0];
      const filename = splitedName.slice(0, -1).join('.');
      return {
        docName: (
          <div className="knowledge-document">
            <img src={getDocumentIcon(ext)} alt={ext} />
            <div className="primary-font-regular">{filename}</div>
          </div>
        ),
        status: (
          <Chips
            tags={
              tags.some(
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
            tags={tags
              .filter(({ Key }) => Key !== 'indexed')
              .map(({ Key }) => ({
                backgroundColor: '#F5F5F5',
                color: '#000',
                text: Key,
              }))}
          />
        ),
        actions: <KebabMenu options={[]} />,
      };
    });
  };

  return (
    <div className="agent-section-view">
      <div className="container left-panel">
        <KnowledgeInfoCarousel />

        <div
          style={{
            flex: 1,
            overflow: 'auto',
            position: 'relative',
            flexDirection: 'column',
            zIndex: -1,
            display: 'flex',
          }}
          className="agent-knowledege-list-view"
        >
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(documentsResponse?.data?.data || [])}
            overrideCellWidth
            wrapperClassName={'fixActionColumn agent-list-view'}
          />
        </div>
      </div>
      <ChatPreview />
    </div>
  );
};
