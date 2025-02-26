import React, { useState } from 'react';
import './whatsapp-templates-details.scss';
import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
import CustomHeader from '../custom-header/custom-header';
import { LinearGradientCard, SHARED_SVGS } from '@zonofi/shared';
import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';

export const WhatsappTemplateDetailsScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  const tabs = ['Default Templates', 'Custom Templates'];
  return (
    <div className="waba-templates-details">
      <WabaTemplatesDetailsHeader />
      <WabaTemplatesDetailsInformation />

      <LinearGradientCard
        cardStyle={{
          marginTop: 12,
          borderRadius: 4,
          flex: 1,
          zIndex: -1,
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
            extraJSXElements={[
              <div className="whatsapp-add-template">
                <img
                  src={SHARED_SVGS.AddCircle}
                  alt="plus icon"
                  width={20}
                  height={20}
                />
                <span className="whatsapp-add-template-text">Add Template</span>
              </div>,
            ]}
          />
          <AppliedSmartFilterView />
        </div>
      </LinearGradientCard>
    </div>
  );
};
