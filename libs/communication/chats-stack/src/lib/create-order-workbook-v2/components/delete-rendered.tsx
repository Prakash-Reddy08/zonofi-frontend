import { ChatSVGS } from '@zonofi/chats-common';
import { ICellRendererParams } from 'ag-grid-community';
import React, { useEffect, useRef } from 'react';
import { TailSpin } from 'react-loader-spinner';

export const DeleteRenderer: React.FC<
  ICellRendererParams<any> & { context: any }
> = (props) => {
  const { data, context, eGridCell } = props;

  const innerElementRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleFocus = (event: FocusEvent) => {
      if (event.target === eGridCell) {
        innerElementRef.current?.focus();
      }
    };

    eGridCell.addEventListener('focus', handleFocus);
    return () => {
      eGridCell.removeEventListener('focus', handleFocus);
    };
  }, [eGridCell]);

  if (data?.isLoading) {
    return <TailSpin height={20} width={20} />;
  }

  if (!data?.productVariantId && !data?.poFileLineId) return <></>;

  return (
    <button
      ref={innerElementRef}
      onClick={() => context.onDeleteProduct(data)}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          context.onDeleteProduct(data);
        }
      }}
      className="create-order-workbook-table-delete"
    >
      <ChatSVGS.Delete />
    </button>
  );
};
