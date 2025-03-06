import React, { useEffect, useState } from 'react';
import './whatsapp-templates-details.scss';
import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
import CustomHeader from '../custom-header/custom-header';
import {
  AllInclusiveTable,
  isFetchBaseQueryError,
  LinearGradientCard,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
import { useWhatsappTemplate } from './components/useWhatsappTemplate';
import { color, fontSize, height } from '@mui/system';
import { WabaTemplateDetails } from './components/WabaTemplateDetails';
import { EmptyView } from '@zonofi/commerce-design-system';
import { Toast, ToastType } from '../toast/toast';
import { useTemplateCustomMutation } from '@zonofi/seller-rtk-store';

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
  extraComponents?: JSX.Element | null;
}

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
    deleteTemplateApiResponse,
    searchTemplateApiResponse,
    selectedTab,
    setSelectedTab,
    templateDetails,
    setTemplateDetails,
    handleGetTemplateList,
    templateCustom,
    templateCustomResponse,
  } = useWhatsappTemplate();

  console.log('Initial Json : ', initialJson);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setWhatsappTemplateDrawer(true);
  //   }, 2000);

  //   return () => clearTimeout(timer); // Cleanup to prevent memory leaks
  // }, []);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
    extraComponents: null,
  });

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

  useEffect(() => {
    console.log('Template Custom Response : ', templateCustomResponse);
  }, [templateCustomResponse]);

  useEffect(() => {
    if (
      templateCustomResponse &&
      templateCustomResponse?.error &&
      isFetchBaseQueryError(templateCustomResponse?.error) &&
      (templateCustomResponse?.error.data as any)?.statusCode
    ) {
      if ((templateCustomResponse?.error.data as any)?.statusCode === 400) {
        setToastMsg({
          toast: true,
          toastType: ToastType.ERROR,
          msg: templateCustomResponse?.data?.message || '',
          title: 'Update Error!',
        });
      }
      if ((templateCustomResponse?.error.data as any)?.statusCode === 500) {
        setToastMsg({
          toast: true,
          toastType: ToastType.ERROR,
          msg:
            templateCustomResponse?.data?.message || 'Internal Server Error !',
          title: 'Update Error!',
        });
      }
      setTimeout(() => {
        setToastMsg({
          toast: false,
          toastType: ToastType.ERROR,
          title: '',
          msg: '',
        });
      }, 3000);
    }
  }, [
    templateCustomResponse,
    deleteTemplateApiResponse,
    searchTemplateApiResponse,
  ]);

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
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
        extraComponents={toastMsg.extraComponents}
      />
      <WabaTemplateDetails
        whatsappTemplateDrawer={whatsappTemplateDrawer}
        setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
        initialJson={initialJson}
        templateDetails={templateDetails}
        setTemplateDetails={setTemplateDetails}
        handleGetTemplateList={handleGetTemplateList}
        templateCustom={templateCustom}
        templateCustomResponse={templateCustomResponse}
      />
    </div>
  );
};
