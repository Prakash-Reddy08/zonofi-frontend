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
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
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
      // const name =
      return {
        docName: (
          <div className="knowledge-document">
            <img src={getDocumentIcon(ext)} alt={ext} />
          </div>
        ),
        status: tags.some(
          ({ Key, Value }) => Key === 'indexed' && Value === 'true'
        )
          ? 'indexed'
          : 'not indexed',
        tags: tags
          .filter(({ Key }) => Key !== 'indexed')
          .map(({ Key }) => Key)
          .join(','),
        actions: <KebabMenu options={[]} />,
      };
    });
  };

  return (
    <div className="agent-section-view">
      <div className="container left-panel">
        <KnowledgeInfoCarousel />
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(documentsResponse?.data?.data || [])}
          overrideCellWidth
        />
      </div>
      <ChatPreview />
    </div>
  );
};
