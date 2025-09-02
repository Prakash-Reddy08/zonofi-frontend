import React from 'react';
import './order-note.scss';
import { useOrderNote } from './use-order-note';
import { JsonEditor } from 'json-edit-react';

export const OrderNoteScreen: React.FC = () => {
  const { orderNoteData, setOrderNoteData, updateOrderNote } = useOrderNote();

  return (
    <div className="order-note-schema-editor">
      // TODO : Add JSON Editor
      <JsonEditor
        data={orderNoteData}
        setData={setOrderNoteData}
        restrictEdit={false}
        restrictTypeSelection={false}
        restrictDelete={false}
        restrictAdd={false}
        restrictDrag={true}
        viewOnly={false}
        className={'json-editor-component'}
        collapse={false}
      />
    </div>
  );
};
