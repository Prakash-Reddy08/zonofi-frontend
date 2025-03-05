import React, { useEffect, useState } from 'react';
import './whatsapp-templates-details.scss';
import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
import CustomHeader from '../custom-header/custom-header';
import {
  AllInclusiveTable,
  LinearGradientCard,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
import { useWhatsappTemplate } from './components/useWhatsappTemplate';
import { color, fontSize, height } from '@mui/system';
import { WabaTemplateDetails } from './components/WabaTemplateDetails';
import { EmptyView } from '@zonofi/commerce-design-system';

export const WhatsappTemplateDetailsScreen: React.FC = () => {
  const tabs = ['Default Templates', 'Custom Templates'];

  const {
    getRowData,
    columns,
    whatsappTemplateDrawer,
    setWhatsappTemplateDrawer,
    wabaTemplateList,
    initialJson,
    setInitialJson,
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    getTemplateListDataResponse,
    selectedTab,
    setSelectedTab,
    templateDetails,
    setTemplateDetails,
    handleGetTemplateList,
  } = useWhatsappTemplate();

  console.log('Initial Json : ', initialJson);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setWhatsappTemplateDrawer(true);
  //   }, 2000);

  //   return () => clearTimeout(timer); // Cleanup to prevent memory leaks
  // }, []);

  const CreateTemplate = () => {
    return (
      <div
        className="whatsapp-add-template"
        onClick={() => {
          setInitialJson({});
          setWhatsappTemplateDrawer({
            open: true,
            screen: 'add',
          });
        }}
      >
        <img
          src={SHARED_SVGS.AddCircle}
          alt="plus icon"
          width={20}
          height={20}
        />
        <span className="whatsapp-add-template-text">Add Template</span>
      </div>
    );
  };
  return (
    <div className="waba-templates-details">
      <WabaTemplatesDetailsHeader wabaTemplateList={wabaTemplateList} />
      <WabaTemplatesDetailsInformation wabaTemplateList={wabaTemplateList} />

      <LinearGradientCard
        cardStyle={{
          marginTop: 12,
          borderRadius: 4,
          flex: 1,
          zIndex: 1,
        }}
      >
        <div style={{ paddingRight: 16, paddingLeft: 16 }}>
          <CustomHeader
            left={['tabs']}
            right={[
              'search',
              'filter',
              'refresh',
              'columns',
              'calendar',
              'other',
              'pagination',
            ]}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
              tabStyles: selectedTab
                ? {
                    backgroundColor: '#32A7E8 !important',
                    color: 'white !important',
                  }
                : {
                    backgroundColor: 'transparent !important',
                    color: 'black !important',
                  },
            }}
            filter={{
              stringInputItemOptions: [],
            }}
            pagination={{
              startRecord:
                getTemplateListDataResponse?.data?.pagination?.startRecord || 0,
              endRecord:
                getTemplateListDataResponse?.data?.pagination?.endRecord || 0,
              totalRecords:
                getTemplateListDataResponse?.data?.pagination?.total || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (getTemplateListDataResponse?.data?.pagination?.total || 0) /
                  pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            extraJSXElements={selectedTab ? [<CreateTemplate />] : []}
          />
        </div>
        <AppliedSmartFilterView />
        <div className="waba-templates-details-table-wrapper">
          {getTemplateListDataResponse.isLoading ? (
            <div style={{ flex: 1, display: 'flex' }}>
              <TableSkeleton columnCount={5} />
            </div>
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getRowData() || []}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
              wrapperClassName={'fixTemplateActionColumn'}
            />
          )}
        </div>
      </LinearGradientCard>
      <WabaTemplateDetails
        whatsappTemplateDrawer={whatsappTemplateDrawer}
        setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
        initialJson={initialJson}
        templateDetails={templateDetails}
        setTemplateDetails={setTemplateDetails}
        handleGetTemplateList={handleGetTemplateList}
      />
    </div>
  );
};
