import { ChatSVGS } from '@zonofi/chats-common';

export const getDocTypeIcon = (type: string) => {
  switch (type) {
    case 'csv':
      return <ChatSVGS.CsvFile />;
    case 'xlsx':
      return <ChatSVGS.XlsFile />;
    case 'pdf':
      return <ChatSVGS.PdfFile />;
    case 'txt':
      return <ChatSVGS.TextFile />;
    default:
      return <ChatSVGS.UnknownFile />;
  }
};
