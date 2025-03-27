// import { Drawer, Button, TextField } from '@mui/material';
// import React, { useContext, useEffect, useState } from 'react';
// import {
//   ThemeContext,
//   SHARED_SVGS,
//   TemplatePreview,
//   NewSwitchTabs,
//   TemplateForm,
// } from '@zonofi/shared';
// // import EditableJson from './editableJson';
// import JsonEditorComponent from './editableJson';
// import { useWabaTemplateDetails } from './useWabaTemplateDetails';
// import {
//   ComponentTypeEnum,
//   dispatch,
//   getLastUpdated,
//   updateTemplateCategory,
//   updateTemplateComponents,
//   updateTemplateLanguage,
//   updateTemplateName,
//   useAppSelector,
// } from '@zonofi/seller-rtk-store';
// import { Spinner } from '../../loading-spinner/loading-spinner';
// import { FileUploadOutput } from '@zonofi/common';

// interface WabaTemplateDetailsProps {
//   initialJson: any;
//   templateDetails: any;
//   setTemplateDetails: (templateDetails: any) => void;
//   handleGetTemplateList: () => void;
//   templateCustom: any;
//   templateCustomResponse: any;
//   updatedDate: string;
//   templateItemData: any;
// }

// export const WabaTemplateDetailsSuper: React.FC<WabaTemplateDetailsProps> = ({
//   initialJson,
//   templateDetails,
//   setTemplateDetails,
//   handleGetTemplateList,
//   templateCustom,
//   templateCustomResponse,
//   updatedDate,
//   templateItemData,
// }) => {
//   console.log('Received Initial Json : ', initialJson);
//   // const {
//   //   updatedJson,
//   //   setUpdatedJson,
//   //   templateName,
//   //   setTemplateName,
//   //   onPublish,
//   //   selectedTemplateTab,
//   //   setSelectedTemplateTab,
//   //   tabs,
//   // } = useWabaTemplateDetails({
//   //   initialJson,
//   //   templateDetails,
//   //   setTemplateDetails,
//   //   handleGetTemplateList,
//   //   templateCustom,
//   //   templateCustomResponse,
//   // });

//   // const initialDefaultTemplate = {
//   //   name: 'my_first_template',
//   //   category: 'MARKETING',
//   //   language: 'en',
//   //   components: [
//   //     {
//   //       type: 'HEADER',
//   //       format: 'IMAGE',
//   //       example: {
//   //         header_handle: [
//   //           'https://sample-videos.com/img/Sample-png-image-500kb.png',
//   //         ],
//   //       },
//   //     },
//   //     {
//   //       type: 'BODY',
//   //       text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
//   //       example: {
//   //         body_text: [['Romit']],
//   //       },
//   //     },
//   //     {
//   //       type: 'BUTTONS',
//   //       buttons: [
//   //         {
//   //           type: 'PHONE_NUMBER',
//   //           text: 'Call Us',
//   //           phone_number: '917089379345',
//   //         },
//   //         {
//   //           type: 'URL',
//   //           text: 'Visit',
//   //           url: 'https://redington.com/{{1}}',
//   //           example: ['https://redington.com/events'],
//   //         },
//   //       ],
//   //     },
//   //     {
//   //       type: 'FOOTER',
//   //       text: 'This portion is the header. Use it as required',
//   //     },
//   //   ],
//   // };
//   const lastUpdated = useAppSelector(getLastUpdated);
//   const [lastEdited, setLastEdited] = useState<string>('');
//   const currentTheme = useContext(ThemeContext);
//   const { theme } = currentTheme;
//   // const initialDefaultTemplate = {
//   //   name: 'my_first_template',
//   //   category: 'MARKETING',
//   //   language: 'en',
//   //   components: [
//   //     {
//   //       type: 'HEADER',
//   //       format: 'IMAGE',
//   //       example: {
//   //         header_handle: [
//   //           'https://sample-videos.com/img/Sample-png-image-500kb.png',
//   //         ],
//   //       },
//   //     },
//   //     {
//   //       type: 'BODY',
//   //       text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
//   //       example: {
//   //         body_text: [['Romit']],
//   //       },
//   //     },
//   //     {
//   //       type: 'BUTTONS',
//   //       buttons: [
//   //         {
//   //           type: 'PHONE_NUMBER',
//   //           text: 'Call Us',
//   //           phone_number: '917089379345',
//   //         },
//   //         {
//   //           type: 'URL',
//   //           text: 'Visit',
//   //           url: 'https://redington.com/{{1}}',
//   //           example: ['https://redington.com/events'],
//   //         },
//   //       ],
//   //     },
//   //     {
//   //       type: 'FOOTER',
//   //       text: 'This portion is the header. Use it as required',
//   //     },
//   //   ],
//   // };
//   const lastUpdated = useAppSelector(getLastUpdated);
//   const [lastEdited, setLastEdited] = useState<string>('');
//   const currentTheme = useContext(ThemeContext);
//   const { theme } = currentTheme;

//   const [uploadedFile, setUploadedFile] = useState<
//     FileUploadOutput | any | undefined
//   >({});
//   const [isFileLoading, setIsFileLoading] = useState<boolean>(false);
//   const [uploadedFile, setUploadedFile] = useState<
//     FileUploadOutput | any | undefined
//   >({});
//   const [isFileLoading, setIsFileLoading] = useState<boolean>(false);

//   const [headerMedia, setHeaderMedia] = useState<{
//     url: string;
//     type: File['type'];
//     file: File | null;
//   } | null>(null);
//   const [headerMedia, setHeaderMedia] = useState<{
//     url: string;
//     type: File['type'];
//     file: File | null;
//   } | null>(null);

//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setTemplateName(event.target.value);
//   };
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setTemplateName(event.target.value);
//   };

//   // Function to save JSON Editor changes to Redux
//   const handleSaveJson = () => {
//     dispatch(updateTemplateName(updatedJson.name));
//     dispatch(updateTemplateLanguage(updatedJson.language));
//     dispatch(updateTemplateCategory(updatedJson.category));
//     dispatch(updateTemplateComponents(updatedJson.components));
//   };

//   useEffect(() => {
//     if (lastUpdated && updatedDate) {
//       setLastEdited(
//         lastUpdated?.find((item) => item?.updatedDate === updatedDate)
//           ?.lastUpdated || ''
//       );
//     }
//   }, [lastUpdated, updatedDate]);
//   useEffect(() => {
//     if (lastUpdated && updatedDate) {
//       setLastEdited(
//         lastUpdated?.find((item) => item?.updatedDate === updatedDate)
//           ?.lastUpdated || ''
//       );
//     }
//   }, [lastUpdated, updatedDate]);

//   // useEffect(() => {
//   //   if (
//   //     (whatsappTemplateDrawer?.screen === 'edit' ||
//   //       whatsappTemplateDrawer?.screen === 'view') &&
//   //     templateDetails
//   //   ) {
//   //     const template = templateDetails;
//   //     dispatch(updateTemplateName(template?.name || ''));
//   //     dispatch(
//   //       updateTemplateLanguage(
//   //         template?.language ||
//   //           templateItemData?.language ||
//   //           templateItemData?.templateBody?.language ||
//   //           ''
//   //       )
//   //     );
//   //     dispatch(
//   //       updateTemplateCategory(
//   //         template.category ||
//   //           templateItemData?.category ||
//   //           templateItemData?.templateBody?.category ||
//   //           ''
//   //       )
//   //     );
//   //     dispatch(
//   //       updateTemplateComponents(
//   //         template.components ||
//   //           templateItemData?.templateBody?.components ||
//   //           []
//   //       )
//   //     );
//   //   } else {
//   //     dispatch(updateTemplateName(''));
//   //     dispatch(updateTemplateLanguage(''));
//   //     dispatch(updateTemplateCategory(''));
//   //     dispatch(
//   //       updateTemplateComponents([
//   //         {
//   //           type: ComponentTypeEnum.BODY,
//   //           text: '',
//   //           example: { body_text: [] },
//   //         },
//   //       ])
//   //     );
//   //   }
//   // }, [templateDetails]);

//   return (
//     // <Drawer
//     //   open={whatsappTemplateDrawer?.open}
//     //   onClose={() =>
//     //     setWhatsappTemplateDrawer({
//     //       open: false,
//     //       screen: '',
//     //     })
//     //   }
//     //   anchor="right"
//     //   PaperProps={{
//     //     sx: {
//     //       width: '85%',
//     //       height: '100vh',
//     //       overflowX: 'hidden',
//     //       zIndex: 999999,
//     //       backgroundColor: '#ECF0F5',
//     //     },
//     //   }}
//     // >
//     //   <div
//     //     className="templateDetails_drawer"
//     //     style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
//     //   >
//     //     <div className="template-details-container-head">
//     //       <div className="template-container-headerleft">
//     //         {whatsappTemplateDrawer?.screen === 'edit' && (
//     //           <img
//     //             src={SHARED_SVGS?.EditPencilIcon}
//     //             alt="editPencil"
//     //             width={20}
//     //             height={20}
//     //           />
//     //         )}
//     //         <span className='template-container-headerleft-text"'>
//     //           {whatsappTemplateDrawer?.screen === 'add'
//     //             ? 'Add'
//     //             : whatsappTemplateDrawer?.screen === 'edit'
//     //             ? 'Modify'
//     //             : ''}{' '}
//     //           Template{' '}
//     //           {`${whatsappTemplateDrawer?.screen === 'view' ? 'Details' : ''}`}
//     //         </span>
//     //       </div>
//     //       <Button
//     //         variant="text"
//     //         startIcon={
//     //           <img
//     //             src={SHARED_SVGS?.CloseCrossIcon}
//     //             alt="closeCross"
//     //             width={20}
//     //             height={20}
//     //             onClick={() =>
//     //               setWhatsappTemplateDrawer({
//     //                 open: false,
//     //                 screen: '',
//     //               })
//     //             }
//     //           />
//     //         }
//     //         sx={{
//     //           '& .MuiButton-startIcon': {
//     //             marginLeft: '0px !important',
//     //             marginRight: '0px !important',
//     //           },
//     //         }}
//     //         className="closeIcon"
//     //         style={{
//     //           fontFamily: theme.fontConfig.regular.fontFamily,
//     //           width: '40px',
//     //           height: '40px',
//     //           borderRadius: '50px',
//     //           minWidth: 'inherit',
//     //         }}
//     //       />
//     //     </div>
//     //     <div className="template-container-details">
//     //       <div className="template-left-container-details">
//     //         <div className="template-details-tabs-container">
//     //           <NewSwitchTabs
//     //             tabs={tabs}
//     //             setSelectedTab={setSelectedTemplateTab}
//     //             selectedTab={selectedTemplateTab}
//     //             tabButtonStyle={{
//     //               height: 44,
//     //             }}
//     //           />
//     //         </div>
//     //         {selectedTemplateTab === 0 ? (
//     //           <div className="templateForm_sec">
//     //             {/* <TemplateForm
//     //               wabaTemplateDrawer={whatsappTemplateDrawer}
//     //               templateDetails={templateDetails}
//     //               setUpdatedJson={setUpdatedJson}
//     //               updatedJson={updatedJson}
//     //               templateItemData={templateItemData}
//     //               headerMedia={headerMedia}
//     //               setHeaderMedia={setHeaderMedia}
//     //               uploadedFile={uploadedFile}
//     //               setUploadedFile={setUploadedFile}
//     //               isFileLoading={isFileLoading}
//     //               setIsFileLoading={setIsFileLoading}
//     //             /> */}
//     //           </div>
//     //         ) : (
//     //           <div className="templateJson_sec">
//     //             <div className="head_sec">
//     //               <label>
//     //                 Template Json<span>*</span>
//     //               </label>
//     //               {whatsappTemplateDrawer?.screen === 'edit' && (
//     //                 <span className="last_info">
//     //                   {lastEdited ? `${lastEdited} days ago` : `Just Now`}
//     //                 </span>
//     //               )}
//     //             </div>
//     //             <div className="details_sec">
//     //               <div
//     //                 className="dataSec"
//     //                 style={{
//     //                   fontFamily: theme.fontConfig.regular.fontFamily,
//     //                   fontSize: '14px',
//     //                 }}
//     //               >
//     //                 <JsonEditorComponent
//     //                   setUpdateJson={setUpdatedJson}
//     //                   updateJson={updatedJson}
//     //                   disableEdit={
//     //                     whatsappTemplateDrawer?.screen === 'view' ||
//     //                     templateCustomResponse?.isLoading
//     //                   }
//     //                   onSave={handleSaveJson}
//     //                 />
//     //               </div>
//     //               {/* <div className="ft_sec">
//     //                 50 Lines • 2 Lines modified • 1 Errors found: Line no. 48
//     //               </div> */}
//     //             </div>
//     //           </div>
//     //         )}
//     //       </div>
//     //       <div className="template-right-container-details">
//     //         <div className="template-right-container-details-header primary-font-semibold">
//     //           Template Preview
//     //         </div>
//     //         <div className="template-right-container-details-preview">
//     //           <TemplatePreview
//     //             headerMedia={headerMedia}
//     //             uploadedFile={uploadedFile}
//     //             isFileLoading={isFileLoading}
//     //           />
//     //         </div>
//     //       </div>
//     //     </div>
//     //     {whatsappTemplateDrawer?.screen !== 'view' && (
//     //       <div className="template-container-footer">
//     //         <Button
//     //           variant="text"
//     //           startIcon={
//     //             <img
//     //               src={SHARED_SVGS?.ResetIcon}
//     //               alt="ResetIcon"
//     //               width={20}
//     //               height={20}
//     //               style={{ marginRight: 0 }}
//     //             />
//     //           }
//     //           className="resetIcon"
//     //           style={{ fontFamily: theme.fontConfig.regular.fontFamily }}
//     //           onClick={() => setUpdatedJson(initialJson)}
//     //         >
//     //           Reset Changes
//     //         </Button>
//     //         <Button
//     //           variant="contained"
//     //           startIcon={
//     //             !templateCustomResponse?.isLoading && (
//     //               <img
//     //                 src={SHARED_SVGS?.PublishIcon}
//     //                 alt="PublishIcon"
//     //                 width={20}
//     //                 height={20}
//     //                 style={{ marginRight: 0 }}
//     //               />
//     //             )
//     //           }
//     //           className="publishicon"
//     //           style={{
//     //             fontFamily: theme.fontConfig.regular.fontFamily,
//     //             boxShadow: 'none',
//     //           }}
//     //           onClick={() =>
//     //             onPublish(
//     //               whatsappTemplateDrawer?.screen === 'add' ? true : false
//     //             )
//     //           }
//     //           disabled={templateCustomResponse?.isLoading}
//     //         >
//     //           {templateCustomResponse?.isLoading ? (
//     //             <Spinner color="white" size="small" key={'spinner'} />
//     //           ) : (
//     //             'Publish Template'
//     //           )}
//     //         </Button>
//     //       </div>
//     //     )}
//     //   </div>
//     // </Drawer>
//     <></>
//   );
// };
