import { ChatSVGS } from '@zonofi/chats-common';
import { ICellRendererParams } from 'ag-grid-community';
import React from 'react';
import { TailSpin } from 'react-loader-spinner';

export const DeleteRenderer: React.FC<
  ICellRendererParams<any> & { context: any; rowIndex: number }
> = (props) => {
  const { data, context, rowIndex } = props;

  if (data?.isLoading) {
    return <TailSpin height={20} width={20} />;
  }

  if (!data?.productVariantId && !data?.poFileLineId) return <></>;

  return (
    <button
      onClick={() => context.onDeleteProduct(rowIndex)}
      className="create-order-workbook-table-delete"
    >
      <ChatSVGS.Delete />
    </button>
  );
};
