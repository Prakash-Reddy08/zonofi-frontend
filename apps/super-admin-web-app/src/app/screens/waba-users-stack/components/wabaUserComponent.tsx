import React, { useEffect, useState } from 'react';
import { SHARED_SVGS, Tooltip, USERS_LIST } from '@zonofi/shared';
import {
  dispatch,
  getLastUpdatedSuper,
  getPaginationKey,
  getRefreshWabaUsersList,
  getUpdatedWabaUsersList,
  updateLastUpdatedSuper,
  updateRefreshWabaUsersList,
  updateVersionList,
  updateWabaScreenLoading,
  updateWabaUsersList,
  useAppSelector,
  useLazyGetVersionListQuery,
  useLazyGetWabaMasterTemplateListQuery,
  useLazyGetWabaUsersListQuery,
} from '@zonofi/seller-rtk-store';
import { useNavigate } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  wabaMasterTemplateConfig,
  wabaTemplateConfig,
} from '@zonofi/super-admin-components';
import { GetStatus, KebabMenu } from '@zonofi/zo-components';

export const useWabaUserComponent = () => {
  const navigate = useNavigate();

  //redux states
  const getRefreshWabaUserList = useAppSelector(getRefreshWabaUsersList);
  const pagination = useAppSelector(getPaginationKey);
  const lastUpdated = useAppSelector(getLastUpdatedSuper);

  // API getters and setters
  const [getWabaUsersList, getWabaUsersListResponse] =
    useLazyGetWabaUsersListQuery();
  const [getVersionList, getVersionListResponse] = useLazyGetVersionListQuery();
  const [getWabaMasterTemplateList, getWabaMasterTemplateListResponse] =
    useLazyGetWabaMasterTemplateListQuery();

  // local states
  const [versionUpgradeDrawer, setVersionUpgradeDrawer] =
    useState<boolean>(false);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination);
  const [selectedTab, setSelectedTab] = useState<number>(0);
  const [pageNoMaster, setPageNoMaster] = useState(1);
  const [selectedWabaUser, setSelectedWabaUser] = useState<any>({});
  const [wabaUserScreenTableData, setWabaUserScreenTableData] = useState<any[]>(
    []
  );
  const [masterTemplateDetails, setMasterTemplateDetails] = useState<any>({});
  const [masterTemplateItemData, setMasterTemplateItemData] = useState<any>({});
  const [updatedDate, setUpdatedDate] = useState<string>('');
  const [initialMasterJson, setInitialMasterjson] = useState<any>({
    name: 'my_first_template',
    category: 'MARKETING',
    language: 'en',
    components: [
      {
        type: 'HEADER',
        format: 'IMAGE',
        example: {
          header_handle: [
            'https://sample-videos.com/img/Sample-png-image-500kb.png',
          ],
        },
      },
      {
        type: 'BODY',
        text: 'Hello {{1}}, this is your template tutorial. This part right here is the body of the message that will be sent to the user.',
        example: {
          body_text: [['Romit']],
        },
      },
      {
        type: 'BUTTONS',
        buttons: [
          {
            type: 'PHONE_NUMBER',
            text: 'Call Us',
            phone_number: '917089379345',
          },
          {
            type: 'URL',
            text: 'Visit',
            url: 'https://redington.com/{{1}}',
            example: ['https://redington.com/events'],
          },
        ],
      },
      {
        type: 'FOOTER',
        text: 'This portion is the header. Use it as required',
      },
    ],
  });

  const [initialUsers, setInitialUsers] = useState<any[]>([
    {
      principal: 'John Doe',
      wabaphonenumber: '+1234567890',
      wabaId: 'WABA001',
      projectName: 'Project Alpha',
      currentVersion: '1.0.0',
      newVersion: '1.1.0',
      action: 'Update',
    },
    {
      principal: 'Jane Smith',
      wabaphonenumber: '+1987654321',
      wabaId: 'WABA002',
      projectName: 'Project Beta',
      currentVersion: '2.3.1',
      newVersion: '2.4.0',
      action: 'Update',
    },
    {
      principal: 'Alice Johnson asit biswal Css ',
      wabaphonenumber: '+1122334455',
      wabaId: 'WABA003',
      projectName: 'Project Gamma',
      currentVersion: '3.5.2',
      newVersion: '3.6.0',
      action: 'Review',
    },
    {
      principal: 'Bob Brown',
      wabaphonenumber: '+2233445566',
      wabaId: 'WABA004',
      projectName: 'Project Delta',
      currentVersion: '4.0.0',
      newVersion: '4.1.2',
      action: 'Pending',
    },
    {
      principal: 'Charlie White',
      wabaphonenumber: '+3344556677',
      wabaId: 'WABA005',
      projectName: 'Project Epsilon',
      currentVersion: '5.2.1',
      newVersion: '5.3.0',
      action: 'Update',
    },
    {
      principal: 'Daniel Green',
      wabaphonenumber: '+4455667788',
      wabaId: 'WABA006',
      projectName: 'Project Zeta',
      currentVersion: '6.1.3',
      newVersion: '6.2.5',
      action: 'Approved',
    },
    {
      principal: 'Ella Black',
      wabaphonenumber: '+5566778899',
      wabaId: 'WABA007',
      projectName: 'Project Eta',
      currentVersion: '7.0.2',
      newVersion: '7.1.0',
      action: 'Review',
    },
    {
      principal: 'Frank Wilson',
      wabaphonenumber: '+6677889900',
      wabaId: 'WABA008',
      projectName: 'Project Theta',
      currentVersion: '8.4.0',
      newVersion: '8.5.1',
      action: 'Pending',
    },
  ]);

  const wabakebabMenuOptions = () => {
    return [
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.EditPencilIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
      {
        text: 'Version Upgrade',
        icon: SHARED_SVGS.superAdminUpdateIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
          setVersionUpgradeDrawer(true);
        },
      },
      {
        text: 'Edit Details',
        icon: SHARED_SVGS.superAdminRewindIcon,
        fontColor: '#000000',
        onClick: (id) => {
          console.log('click meee');
        },
      },
    ];
  };

  // get waba users
  const handleGetWabaUsersList = async () => {
    await getWabaUsersList({
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
    });
  };

  const handleGetMasterTemplateList = async () => {
    await getWabaMasterTemplateList({
      params: {
        pageNo: pageNoMaster,
        pageSize,
      },
    });
  };

  // Pending..:
  // const handleGetTemplateList = async () => {
  //   await getWabaMasterTemplateList({
  //     workspaceId: workspaceId,
  //     pageNo: pageNo,
  //     pageSize: pageSize,
  //   });
  //   dispatch(updateRefreshWabaUsersList(false));
  // }

  const handleGetVersionList = async () => {
    await getVersionList();
    dispatch(updateRefreshWabaUsersList(false));
  };

  const getDaysSinceLastUpdate = (lastUpdatedTime: string): number => {
    const lastUpdate = new Date(lastUpdatedTime);
    const now = new Date();
    const differenceInTime = now.getTime() - lastUpdate.getTime();
    return Math.floor(differenceInTime / (1000 * 60 * 60 * 24));
  };

  const columns = useReactTableCell(
    wabaMasterTemplateConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const wabaTemplatesAction = (item: any) => {
    return [
      {
        text: 'Edit',
        icon: SHARED_SVGS?.PencilLargeWabaMaster,
        fontColor: '#262626',
        onClick: async () => {
          console.log('Item receied in Kebab Menu for Edit: ', item);
          // To open the new template screen for edit
        },
      },
      // {
      //   text: 'Delete',
      //   icon: SHARED_SVGS?.DeleteIcon,
      //   fontColor: '#262626',
      //   onClick: async () => {
      //     await deleteTemplateApi({
      //       sellerWorkspaceId: workspaceId,
      //       payload: {
      //         templateName: item?.templateName,
      //         wabaId: item?.wabaId,
      //         language: item?.language,
      //       },
      //     });
      //   },
      // },
    ];
  };

  const navigateToTemplateEdit = ({
    selectedTab = true,
    template,
    templateDetails = {},
    updatedDateArg,
  }: {
    templateDetails?: any;
    selectedTab: boolean;
    updatedDateArg: string;
    template: any;
  }) => {
    // console.log('Received Template: ', templateDetails);
    console.log('Received updatedDate: ', updatedDateArg);
    // setInitialMasterjson(templateDetails);
    // setMasterTemplateDetails(templateDetails);
    setMasterTemplateItemData(template);
    setUpdatedDate(updatedDateArg);
    dispatch(
      updateLastUpdatedSuper({
        lastUpdated: `${getDaysSinceLastUpdate(updatedDateArg)}`,
        updatedDate: updatedDateArg,
      })
    );
    // Update according to new design : Drawer => Separate Full Screen
    // setWhatsappTemplateDrawer({
    //   open: true,
    //   screen: selectedTab === true ? 'edit' : 'view',
    // });
    console.log(
      'InitialJson : ',
      initialMasterJson,
      ' masterTemplateItemData : ',
      masterTemplateItemData
    );
  };

  const getColor = (status: string) => {
    switch (status) {
      // case 'OK':
      //   return { bgColor: '#FFEBC2', fontColor: '#734D00' };
      case 'Approved':
        return { bgColor: '#CCEFE0', fontColor: '#135439' };
      case 'Rejected':
        return { bgColor: '#F7CFC5', fontColor: '#631805' };
      // case 'In Review':
      //   return { bgColor: '#F0F0F0', fontColor: '#1F1F1F' };
      default:
        return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'Approved';
      case 'rejected':
        return 'Rejected';
      case 'success':
        return 'Approved';
      case 'fail':
        return 'Rejected';
      case 'pending':
        return 'In Review';
      default:
        return status;
    }
  };

  // get Waba Master Template List row data :
  const getRowData = () => {
    return (
      getWabaMasterTemplateListResponse?.data?.data?.map((item, key) => ({
        sNo: key + 1 + (pageNo - 1) * pageSize,
        templateName: (
          <div className="waba-getRow" key={item?.id}>
            <div
              className="waba-getRow-container"
              key={item?.id}
              onClick={() => {
                selectedTab === 1
                  ? navigateToTemplateEdit({
                      selectedTab: true,
                      updatedDateArg: item?.updatedDate,
                      template: item,
                    })
                  : navigateToTemplateEdit({
                      selectedTab: false,
                      updatedDateArg: item?.updatedDate,
                      template: item,
                    });
              }}
            >
              <span className="waba-getRow-container-text" key={item?.id}>
                {item?.name && item?.name?.length > 0 && item?.name}
              </span>
              {/* <div className="whatsapp-getRow-container-recent">
                  <span className="whatsapp-getRow-container-recent-text">
                    New
                  </span>
                </div> */}
            </div>
            <span className="waba-getRow-text" key={item?.id}>
              {item?.category
                ?.toLowerCase()
                ?.replace(/^\w/, (c) => c.toUpperCase())}
            </span>
          </div>
        ),
        Language: (
          <div className="waba-getRow-language" key={item?.id}>
            <span className="waba-getRow-language-text">
              {item?.language === 'en' ? 'English' : 'Hindi'}
            </span>
            <Tooltip
              title={item?.components?.find((obj) => obj.type === 'BODY')?.text}
            >
              <span>
                {((text) =>
                  text.length > 60 ? text.slice(0, 60) + '...' : text)(
                  item?.components?.find((obj) => obj.type === 'BODY')?.text ||
                    ''
                )}
              </span>
            </Tooltip>
            {/* <TexWithTruncate
                title={
                  item?.templateDetails?.components?.find(
                    (obj) => obj.type === 'BODY'
                  )?.text ||
                  item?.templateBody?.components?.find(
                    (obj) => obj.type === 'BODY'
                  )?.text
                }
                truncateValue={60}
              /> */}
          </div>
        ),
        // status: (
        //   <GetStatus
        //     text={getStatusLabel(item?.templateDetails?.status || item?.status)}
        //     bgColor={
        //       getColor(
        //         getStatusLabel(item?.templateDetails?.status || item?.status)
        //       ).bgColor
        //     }
        //     fontColor={
        //       getColor(
        //         getStatusLabel(item?.templateDetails?.status || item?.status)
        //       ).fontColor
        //     }
        //   />
        // ),
        lastEdited: `${
          lastUpdated?.find(
            (template) => template?.updatedDate === item?.updatedDate
          )?.lastUpdated || '0'
        } days ago`,
        action: (
          <div className="waba-getRow-kebab-menu">
            <KebabMenu options={wabaTemplatesAction(item)} CamId={item?.id} />
          </div>
        ),
      })) ?? []
    );
  };

  // useEffects
  useEffect(() => {
    if (selectedTab === 0) {
      dispatch(updateWabaScreenLoading(true));
      (async () => {
        await handleGetWabaUsersList();
      })();
    }
    if (selectedTab === 1) {
      dispatch(updateWabaScreenLoading(true));
      (async () => {
        await handleGetMasterTemplateList();
      })();
    }

    return () => {
      dispatch(updateWabaScreenLoading(false));
    };
  }, [pageNo, pageNoMaster, pageSize, selectedTab]);

  useEffect(() => {
    (async () => await handleGetVersionList())();
  }, []);

  useEffect(() => {
    if (getWabaUsersListResponse && getWabaUsersListResponse?.isSuccess) {
      dispatch(updateWabaUsersList(getWabaUsersListResponse?.data?.data));
      // setInitialUsers(getWabaUsersListResponse?.data);
    }
  }, [getWabaUsersListResponse]);

  useEffect(() => {
    if (getVersionListResponse && getVersionListResponse?.isSuccess) {
      dispatch(updateVersionList(getVersionListResponse?.data?.data));
    }
  }, [getVersionListResponse]);

  useEffect(() => {
    if (
      (getVersionListResponse && getVersionListResponse?.isLoading) ||
      (getWabaMasterTemplateListResponse &&
        getWabaMasterTemplateListResponse?.isLoading) ||
      (getWabaUsersListResponse && getWabaUsersListResponse?.isLoading)
    ) {
      dispatch(updateWabaScreenLoading(true));
    }

    return () => {
      dispatch(updateWabaScreenLoading(false));
    };
  }, [
    getVersionListResponse,
    getWabaUsersListResponse,
    getWabaMasterTemplateListResponse,
  ]);

  useEffect(() => {
    if (selectedTab === 0) {
      if (getWabaUsersListResponse && getWabaUsersListResponse?.isSuccess) {
        dispatch(updateWabaUsersList(getWabaUsersListResponse?.data?.data));
        // setInitialUsers(getWabaUsersListResponse?.data);
      }
    } else {
      if (
        getWabaMasterTemplateListResponse &&
        getWabaMasterTemplateListResponse?.isSuccess
      ) {
        setWabaUserScreenTableData(getRowData());
      }
    }
    return () => {
      dispatch(updateWabaScreenLoading(false));
    };
  }, [
    selectedTab,
    getWabaUsersListResponse,
    getWabaMasterTemplateListResponse,
  ]);

  useEffect(() => {
    if (getRefreshWabaUserList) {
      console.log('RefreshClicked');
      dispatch(updateWabaScreenLoading(true));
      if (selectedTab === 0) {
        (async () => {
          await handleGetWabaUsersList();
        })();
      } else {
        (async () => {
          await handleGetMasterTemplateList();
        })();
      }
    }
    dispatch(updateRefreshWabaUsersList(false));
  }, [getRefreshWabaUserList]);

  useEffect(() => {
    console.log(
      'PageNo : ',
      pageNo,
      ' pageNoMaster : ',
      pageNoMaster,
      ' pageSize : ',
      pageSize
    );
  }, [pageNoMaster, pageNo, pageSize]);

  return {
    wabakebabMenuOptions,
    versionUpgradeDrawer,
    setVersionUpgradeDrawer,
    selectedTab,
    setSelectedTab,
    initialUsers,
    setInitialUsers,
    selectedWabaUser,
    setSelectedWabaUser,
    handleGetWabaUsersList,
    getWabaUsersListResponse,
    getWabaUsersList,
    columns,
    wabaUserScreenTableData,
    pageNo,
    setPageNo,
    pageNoMaster,
    setPageNoMaster,
    pageSize,
    setPageSize,
    getWabaMasterTemplateListResponse,
    handleGetMasterTemplateList,
    handleGetVersionList,
    getVersionListResponse,
    initialMasterJson,
    masterTemplateDetails,
    masterTemplateItemData,
  };
};
