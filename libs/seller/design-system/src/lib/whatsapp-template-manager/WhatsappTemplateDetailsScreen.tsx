import React, { useEffect, useState } from 'react';
import './whatsapp-templates-details.scss';
import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
import CustomHeader from '../custom-header/custom-header';
import {
  AllInclusiveTable,
  LinearGradientCard,
  SHARED_SVGS,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
import { useWhatsappTemplate } from './components/useWhatsappTemplate';
import { color, fontSize } from '@mui/system';
import { WabaTemplateDetails } from './components/WabaTemplateDetails';

export const WhatsappTemplateDetailsScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const tabs = ['Default Templates', 'Custom Templates'];

  const {
    getRowData,
    columns,
    whatsappTemplateDrawer,
    setWhatsappTemplateDrawer,
    wabaTemplateList,
    initialJson,
    handleGetTemplateList,
  } = useWhatsappTemplate();

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setWhatsappTemplateDrawer(true);
  //   }, 2000);

  //   return () => clearTimeout(timer); // Cleanup to prevent memory leaks
  // }, []);

  useEffect(() => {
    handleGetTemplateList();
  }, []);

  const CreateTemplate = () => {
    return (
      <div
        className="whatsapp-add-template"
        onClick={() => {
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
              'columns',
              'calendar',
              'other',
              'pagination',
            ]}
            tabs={{
              setSelectedTab: setSelectedTab,
              selectedTab: selectedTab,
              tabContent: tabs,
              // tabStyles: selectedTab
              //   ? { backgroundColor: '#32A7E8', color: 'white' }
              //   : { backgroundColor: 'transparent', color: 'black' },
            }}
            filter={{
              stringInputItemOptions: [],
            }}
            pagination={{
              startRecord: 0,
              endRecord: 0,
              totalRecords: 0,
              pageNo: 1,
              setPageNo: () => {},
              lastPage: 1,
            }}
            extraJSXElements={[<CreateTemplate />]}
          />
          <AppliedSmartFilterView />
          <div className="waba-templates-details-table-wrapper">
            <AllInclusiveTable
              columns={columns}
              data={getRowData() || []}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
              wrapperClassName={'fixActionColumn'}
            />
          </div>
        </div>
      </LinearGradientCard>
      <WabaTemplateDetails
        whatsappTemplateDrawer={whatsappTemplateDrawer}
        setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
        initialJson={initialJson}
      />
    </div>
  );
};
