import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import './agent-intents.scss';
import { useAgentsIntents } from './use-agents-intents';
import { ZoInputText, ZoInputTextArea } from '@zonofi/zo-components';

export const AgentIntents: React.FC = () => {
  const {
    startRecord,
    endRecord,
    totalCount,
    setPageNo,
    pageNo,
    pageSize,
    onSelectPage,
    intentslist,
    inputList,
    setInputList,
  } = useAgentsIntents();
  return (
    <div className="agent-intents-container">
      <div className="agent-intents-container-header">
        <CustomHeader
          left={['heading']}
          right={['search', 'break', 'pagination']}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalCount,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalCount / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          heading={{
            text: 'Intents',
          }}

          // search={{
          //   handleKeyEnter: handleKeyEnter,
          //   renderSearchCard: () => null,
          //   onCancelSearch: onClearSearch,
          //   searchData: [],
          //   showSearchCard: false,
          //   isLoading: false,
          //   showEnterIcon: true,
          //   placeholderText: 'Search by Customer Name, Customer Code',
          // }}
          // SiftScreenType={SiftScreenEnum.SEGMENTS_DETAILS_SCREEN}
        />
      </div>
      <div className="agent-intents-container-body">
        {intentslist?.map((each) => {
          if (each?.id === inputList?.id) {
            return (
              <div>
                <div>
                  <span>Edit Intent</span>

                  <ZoInputText
                    name="Intent name"
                    title="Intent Name"
                    placeholder="Enter Intent Name"
                    onBlur={() => {}}
                    inputFieldProps={{
                      name: 'metricValue',
                      value: inputList?.title,
                      onChange: (e) => {
                        setInputList((prev) => ({
                          ...prev,
                          title: e?.target.value,
                        }));
                      },
                    }}
                  />
                  <ZoInputTextArea
                    onChange={(e) => {
                      setInputList((prev) => ({
                        ...prev,
                        description: e?.target.value,
                      }));
                    }}
                    placeholder="Enter Prompt"
                    value={inputList.description}
                  />
                </div>
              </div>
            );
          }
          return (
            <div>
              <div>Title: {each?.title}</div>
              <div>Type: {each?.type}</div>
              <div>Description: {each?.description}</div>
              <button onClick={() => setInputList(each)}>Edit Intent</button>
              <hr />
            </div>
          );
        })}
      </div>
    </div>
  );
};
