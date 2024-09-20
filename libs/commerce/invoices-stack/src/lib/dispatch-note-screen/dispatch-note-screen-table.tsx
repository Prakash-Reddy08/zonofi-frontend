import React, { useContext } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './dispatch-note-screen.scss';
import useDispatchNote from './hooks/useDispatchNote';

export const DispatchNoteTableScreen = () => {
  const { theme } = useContext(ThemeContext);
  const { columns } = useDispatchNote();

  const CreatePriceList = () => {
    return (
      <div className="create-dispatch">
        <div className="create-dispatch-height" onClick={() => {}}>
          <div className="create-dispatch-button">
            <img
              alt="add-circle"
              src={SHARED_SVGS.AddCircle}
              width="12px"
              height="12px"
              style={{ marginTop: '2px' }}
            />
            <span
              style={{
                fontSize: '16px',
                lineHeight: '16px',
                ...theme.fontConfig.semiBold,
                color: '#33A7E8',
              }}
            >
              Create Dispatch
            </span>
          </div>
        </div>
      </div>
    );
  };
  return (
    <div>
      <div style={{ padding: '0px 16px' }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'columns',
            'filter',
            'other',
            'break',
            'pagination',
          ]}
          heading={{ text: 'Dispatch Note', fontSize: 16 }}
          pagination={{
            startRecord: 0,
            endRecord: 0,
            totalRecords: 0,
            setPageNo: () => {},
            pageNo: 1,
            lastPage: 20,
            setPageSize: () => {},
            pageSize: 20,
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
            ],
          }}
          search={{
            handleKeyEnter: () => {},
            searchData: [],
            placeholderText: 'Search by Name, Code',
          }}
          extraJSXElements={[<CreatePriceList />]}
        />
      </div>
      <div style={{ flex: 1, overflow: 'hidden' }}>
        <AllInclusiveTable
          columns={columns}
          data={[]}
          wrapperClassName={'fixActionColumn'}
        />
      </div>
    </div>
  );
};

export default DispatchNoteTableScreen;
