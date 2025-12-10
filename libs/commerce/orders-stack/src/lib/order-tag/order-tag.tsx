import React, {
  useState,
  useContext,
  useEffect,
  useRef,
  Dispatch,
  SetStateAction,
} from 'react';
import './orderTag.css';
import { triggerToast } from '@zonofi/seller-design-system';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import {
  CustomPopUp,
  ThemeContext,
  colors,
  CustomSvg,
  CustomFooter,
  SHARED_SVGS,
  WarningModal,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  useLazyTagListQuery,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useCreateTagMutation,
  useApplyTagMutation,
  useListOrdersMutation,
  NotificationTypeEnum,
} from '@zonofi/seller-rtk-store';
import { titleTruncate } from '@zonofi/common';

interface OrderTagProps {
  orderRes: any;
  itemProp: any;
  isFooter?: boolean;
  fetchOrderRes?: any;
  activateOrder?: any;
  handleActiveorder?: any;
  handleCheckBox?: any;
  setSelectedIds?: Dispatch<SetStateAction<{}[]>>;
  selectedIds?: { id: any; refOrderNumber: any }[];
  setHandleCheckBox?: (value: boolean) => void;
}

interface warningModal {
  warningMsg: any;
  action: () => void;
}

const TAG_COLORS = {
  Morning: '#FFE1D9',
  Evening: '#E5F9B3',
  AfterNoon: '#C8FAF9',
  every2hours: 'blue',
};

const OrderTagComponent: React.FC<OrderTagProps> = ({
  orderRes,
  itemProp,
  isFooter = false,
  fetchOrderRes,
  activateOrder,
  handleActiveorder,
  handleCheckBox,
  setSelectedIds,
  selectedIds,
  setHandleCheckBox,
}) => {
  const orderTagIdsRes = orderRes.map((eachId) => eachId?.id);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  // const [tags, setTags] = useState<string[]>(orderRes);
  const currentTheme = useContext(ThemeContext);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [warningModal, setWarningModal] = useState<warningModal>({
    warningMsg: '',
    action: () => {},
  });

  const inputRefs = useRef([]);
  const AddRef = useRef(null);
  const [popup, setPopup] = useState({
    open: false,
    id: '',
  });

  const principalWorkspaceDetails = useAppSelector(
    getPrincipalWorkspaceDetails
  );
  const [newTag, setNewTag] = useState<string>('');
  const [isAddingNewTag, setIsAddingNewTag] = useState<boolean>(false);

  const [activeTag, setActiveTag] = useState<any>();

  const [fetchTag, fetchTagResponse] = useLazyTagListQuery();
  const [createTag, createTagResponse] = useCreateTagMutation();

  const [applyTag, applyTagResponse] = useApplyTagMutation();
  const [fetch, response] = useListOrdersMutation();

  useEffect(() => {
    if (createTagResponse?.isSuccess) {
      const createTagOrder = {
        id: createTagResponse?.data?.id,
        name: createTagResponse?.data?.name,
      };
      handleApplyClick(createTagOrder);
    }
  }, [createTagResponse?.isSuccess]);

  const handleUpdateTagTickIcon = () => {
    if (newTag && principalWorkspaceDetails?.sellerId) {
      createTag({
        workspaceId: principalWorkspaceDetails?.sellerId,
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
        name: newTag,
        isStatic: true,
      });
    }
    setPopup({
      open: false,
      id: '',
    });

    if (newTag.trim() !== '') {
      setNewTag('');
      setIsAddingNewTag(false);
    }
    // if (fetchOrderRes) {
    //   fetch(fetchOrderRes());
    // }
  };

  function getRandomLightColor(tag) {
    const getRandomValue = () => Math.floor(Math.random() * 56) + 200;

    // Generate light RGB values
    const red = getRandomValue();
    const green = getRandomValue();
    const blue = getRandomValue();

    const toHex = (value) => value.toString(16).padStart(2, '0');
    const tagColorExist = tag?.name in TAG_COLORS;
    if (!tagColorExist) {
      TAG_COLORS[tag?.name] = `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
    }

    return `#${toHex(red)}${toHex(green)}${toHex(blue)}`;
  }

  const handleEditTag = (index: number) => {
    setEditIndex(index);
    setNewTag(fetchTagResponse?.data[index]?.name);
    setIsAddingNewTag(false);
    setTimeout(() => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].focus();
      }
    }, 0);
  };

  const handleDelete = () => {
    setOpenWarningModal(true);
    createTag({
      workspaceId: principalWorkspaceDetails?.sellerId,
      sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
      id: activeTag?.id,
      isArchived: true,
    });
    const timer = setTimeout(() => {
      if (fetchOrderRes) {
        fetch(fetchOrderRes());
      }
    }, 1000);
    return () => clearTimeout(timer);
  };

  const handleSaveEdit = (index: number) => {
    if (newTag && principalWorkspaceDetails?.sellerId) {
      createTag({
        workspaceId: principalWorkspaceDetails?.sellerId,
        sellerWorkspaceId: principalWorkspaceDetails?.sellerId,
        name: newTag,
        id: index,
      });
    }
    if (editIndex !== null) {
      // const updatedTags = tags.map((tag, index) =>
      //   index === editIndex ? newTag.trim() : tag
      // );
      // setTags(updatedTags);
      setEditIndex(null);
      setNewTag('');
    }
    const timer = setTimeout(() => {
      if (fetchOrderRes) {
        fetch(fetchOrderRes());
      }
    }, 1000);
    return () => clearTimeout(timer);
    if (fetchOrderRes) {
      fetch(fetchOrderRes());
    }
  };

  const handleCancelEdit = () => {
    setEditIndex(null);
    setNewTag('');
  };

  const handleNewTagClick = () => {
    setIsAddingNewTag(true);
    setNewTag('');
    setTimeout(() => {
      if (AddRef.current) {
        AddRef.current.focus();
      }
    }, 0);
    setEditIndex(null);
  };

  const handleCancelTag = (tag: any) => {
    if (principalWorkspaceDetails?.sellerId) {
      applyTag({
        workspaceId: principalWorkspaceDetails?.sellerId,
        body: {
          workspaceId: principalWorkspaceDetails?.sellerId,
          orderIds: [itemProp],
          tagId: tag?.id,
          toBeRemoved: true,
        },
      });
    }
    if (fetchOrderRes) {
      fetch(fetchOrderRes());
    }
  };

  const handleApplyClick = (tag: any) => {
    if (principalWorkspaceDetails?.sellerId) {
      let orderIdsRes: string[] = [];

      if (Array.isArray(itemProp)) {
        orderIdsRes = itemProp.map((item) => item?.id);
      } else {
        orderIdsRes = [itemProp];
      }

      applyTag({
        workspaceId: principalWorkspaceDetails?.sellerId,
        body: {
          workspaceId: principalWorkspaceDetails?.sellerId,
          orderIds: orderIdsRes,
          tagId: tag?.id,
        },
      });
      if (orderIdsRes.length > 1) {
        triggerToast({
          title: ` Assigned Tag to ${orderIdsRes?.length} Orders`,
          body: `You have assigned ${tag?.name} tag to  ${orderIdsRes?.length}  orders`,
          orderId: undefined,
          inviteId: undefined,
          notificationType: NotificationTypeEnum?.TEXT,
          channelId: undefined,
          poFileId: undefined,
          orderType: undefined,
        });
      }
    }
    const timer = setTimeout(() => {
      if (fetchOrderRes) {
        fetch(fetchOrderRes());
      }
    }, 1000);
    return () => clearTimeout(timer);
  };

  // const [selectedIds, setSelectedIds] = useState<any[]>(itemProp || []);

  useEffect(() => {
    setSelectedIds ?? (itemProp || []);
  }, [itemProp]); // Update selectedItems when itemProp changes

  // const handleClearSelection = () => {
  //   setSelectedIds??([]); // Reset selection
  //   if (typeof handleActiveorder === 'function') {
  //     handleActiveorder([]); // Notify parent component
  //   }
  // };

  const handleClearSelection = () => {
    if (setSelectedIds) {
      setSelectedIds([]); // Reset selection properly
    }
    if (typeof handleActiveorder === 'function') {
      handleActiveorder([]); // Notify parent component
    }
  };

  useEffect(() => {
    if (popup.open && principalWorkspaceDetails?.sellerId) {
      fetchTag({
        workspaceId: principalWorkspaceDetails.sellerId,
        sellerWorkspaceId: principalWorkspaceDetails.sellerId,
      });
    }
  }, []);

  useEffect(() => {
    if (popup.open && principalWorkspaceDetails?.sellerId) {
      fetchTag({
        workspaceId: principalWorkspaceDetails.sellerId,
        sellerWorkspaceId: principalWorkspaceDetails.sellerId,
      });
    }
  }, [popup.open, principalWorkspaceDetails, fetchTag]);

  const warningMsg = (
    <WarningModal
      open={openWarningModal}
      onClose={() => setOpenWarningModal(false)}
      heading={'Warning!'}
      content={`Are you sure you want to remove ${activeTag?.name} Tag`}
      cancelButton={{
        text: 'Discard',
        onPress: () => setOpenWarningModal(false),
      }}
      primaryButton={{
        text: 'Remove',
        onPress: () => {
          warningModal?.action();
          setPopup({
            open: false,
            id: '',
          });
          handleDelete();

          setOpenWarningModal(false);
        },
      }}
    />
  );
  const isExistTag = (tag) => {
    const resultTagId = orderTagIdsRes.includes(tag?.id);
    return resultTagId;
  };

  const FooterIcon: React.FC<any> = () => {
    const isDisabled = selectedIds.length === 0;
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <button
          className="order-tag-footer-button-container"
          style={{
            backgroundColor: isDisabled ? '#999' : '#32A7E8',
            border: isDisabled ? '#999' : '#32A7E8',
            width: '132px',
            height: '44px',
            marginRight: 0,
            padding: '0 14px',
            cursor: isDisabled ? 'default' : 'pointer',
            // opacity: isDisabled ? 0.6 : 1,
            opacity: selectedIds.length === 0 ? 1 : 1,
          }}
          disabled={isDisabled}
        >
          {/* <Image
          source={{ uri: SHARED_SVGS.orderTagIcon }}
          style={{
            height: 12,
            width: 12,
            marginTop: 4,
            marginRight: 7,
            tintColor: '#414854',
          }}
        /> */}
          <Text
            style={{
              color: '#FFF',
              fontFamily: currentTheme.theme.fontConfig.semiBold.fontFamily,
              fontSize: 14,
              marginRight: 8,
            }}
          >
            Assign Tags
          </Text>
          {/* <Image
          source={{ uri: SHARED_SVGS.UpIcon }}
          style={{
            height: 6,
            width: 12,
            marginTop: 4,
            marginRight: 7,
            tintColor: '#414854',
          }}
        /> */}

          <CustomSvg
            svg={SVGS.DropdownUpArrowNew}
            colors={{
              fill: '#FFFFFF',
            }}
            height={18}
            width={18}
          />
        </button>
      </div>
    );
  };

  const OrderTagDisplay = () => {
    return (
      <div className="content_sec_top">
        <div className="list">
          {orderRes
            .slice(0, activateOrder === itemProp ? orderRes.length : 1)
            .map((eachTag, index) => (
              <div
                className="content_sec"
                style={{
                  backgroundColor:
                    TAG_COLORS[eachTag.name] || getRandomLightColor(eachTag),
                }}
              >
                <Image
                  source={{ uri: SHARED_SVGS.orderTagIcon }}
                  style={{
                    height: 12,
                    width: 12,
                    tintColor: 'black',
                  }}
                />
                <div className="content-text">
                  <Text style={{ fontSize: 12 }}>
                    {titleTruncate(eachTag?.name, 10)}
                  </Text>
                </div>
                <TouchableOpacity
                  onPress={() => {
                    handleCancelTag(eachTag);
                    setEditIndex(null);
                  }}
                >
                  <Image
                    source={{ uri: SHARED_SVGS.CloseIconOutline }}
                    style={{
                      height: 12,
                      width: 12,
                      tintColor: 'black',
                    }}
                  />
                </TouchableOpacity>
              </div>
            ))}
        </div>
        <div className="addmore">
          {orderRes.length > 1 && activateOrder !== itemProp && (
            <button>+ {orderRes.length - 1}</button>
          )}
        </div>
      </div>
    );
  };

  const IconText: React.FC<any> = () => {
    return (
      <View>
        {orderRes.length > 0 ? (
          <div className="order_addtag_sec">
            <OrderTagDisplay />
            <div className="tag-addicon">
              <button
                onClick={() =>
                  setPopup({
                    open: true,
                    id: itemProp?.toString(),
                  })
                }
              >
                +
              </button>
            </div>
          </div>
        ) : (
          <View
            style={[
              styles.buttonStyle,
              {
                marginBottom: 1.5,
                padding: 0,

                borderColor: '#32A7E8',
              },
            ]}
          >
            <button style={styles.normalbutton}>
              <Image
                source={{ uri: SHARED_SVGS.orderTagIcon }}
                style={{
                  height: 12,
                  width: 12,
                  marginRight: 5,
                }}
              />
              <Text
                style={{
                  color: '#33A7E8',
                  fontFamily: currentTheme.theme.fontConfig.semiBold.fontFamily,
                  fontSize: 12,
                }}
              >
                Add Tag
              </Text>
            </button>
          </View>
        )}
      </View>
    );
  };

  return isFooter ? (
    <CustomFooter
      footerWidth="100%"
      customInnerStyles={{
        height: '70px',
        paddingLeft: 16,
        paddingRight: 16,
        borderRadius: '8px',
        position: 'relative',
        top: '0px',
      }}
      left={
        // <div className="customFooter-left-tag" style={{ color:'#fff'}}>
        //   {itemProp?.length} Orders Selected
        // </div>
        <div
          className="customFooter-left-tag"
          style={{
            color: '#fff',
            display: 'flex',
            alignItems: 'center',
            marginLeft: 0,
          }}
        >
          <span style={{ fontSize: '16px' }}>
            {selectedIds?.length} Orders Selected
          </span>
          {selectedIds?.length > 0 && (
            <button
              style={{
                marginLeft: 16,
                background: 'transparent',
                border: 'none',
                color: '#DD360C', // Red color to indicate clear action
                fontSize: '16px',
                cursor: 'pointer',
                fontWeight: '600',
              }}
              onClick={handleClearSelection}
            >
              Clear Selection
            </button>
          )}
        </div>
      }
      right={
        <div
          className="order-tag-customFooter-right"
          style={{ display: 'flex', alignItems: 'center', gap: '20px' }}
        >
          <View>
            <CustomPopUp
              width={212}
              height={112}
              open={popup?.id === itemProp?.id?.toString()}
              onOpen={() => {
                setPopup({
                  open: true,
                  id: itemProp?.id?.toString(),
                });
              }}
              icon={<FooterIcon />}
              event="click"
              // position={['bottom right', 'bottom right']}
              position={['top right']} // keep this if your lib reads it
              content={
                <View
                  style={[
                    {
                      borderColor: colors.chineseWhite.primary,
                    },
                    styles.modelContainer,
                  ]}
                >
                  <View>
                    <div
                      style={{
                        maxHeight: '180px',
                        overflow: 'scroll',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      {fetchTagResponse?.data?.map((tag, index) => (
                        <View key={index} style={styles.tagRow}>
                          {editIndex === index ? (
                            <div className="edittagRow">
                              <Image
                                source={{ uri: SHARED_SVGS.orderTagIcon }}
                                style={{
                                  height: 12,
                                  width: 12,
                                  marginLeft: 12,
                                  tintColor: '#414854',
                                }}
                              />
                              <input
                                color="gray"
                                ref={(el) => (inputRefs.current[index] = el)}
                                value={newTag}
                                onChange={(e) => setNewTag(e.target.value)}
                                style={styles.input}
                                placeholder="Enter new tag"
                              />
                              <div className="TickIconContianer">
                                <TouchableOpacity
                                  onPress={() => handleSaveEdit(tag.id)}
                                  style={[
                                    styles.button,
                                    { width: 17, padding: 0, marginLeft: 4 },
                                  ]}
                                >
                                  <Image
                                    source={{ uri: SHARED_SVGS?.TickIcon }}
                                    style={{
                                      height: 17,
                                      marginRight: 5,
                                      tintColor: 'gray',
                                      opacity: 1,
                                    }}
                                  />
                                </TouchableOpacity>
                                <TouchableOpacity
                                  onPress={handleCancelEdit}
                                  style={[
                                    styles.button,
                                    { width: 15, padding: 0, marginLeft: 2 },
                                  ]}
                                >
                                  <Image
                                    source={{ uri: SHARED_SVGS?.Default }}
                                    style={{
                                      height: 20,

                                      opacity: 1,
                                      tintColor: 'gray',
                                    }}
                                  />
                                </TouchableOpacity>
                              </div>
                            </div>
                          ) : (
                            <div style={styles.topButton}>
                              <TouchableOpacity
                                onPress={() => {
                                  setPopup({
                                    open: false,
                                    id: '',
                                  });
                                  handleApplyClick(tag);
                                }}
                                style={[
                                  styles.tagButton,
                                  {
                                    backgroundColor:
                                      TAG_COLORS[tag?.name] ||
                                      getRandomLightColor(tag),
                                  },
                                ]}
                              >
                                {' '}
                                <Image
                                  source={{ uri: SHARED_SVGS.orderTagIcon }}
                                  style={{
                                    height: 12,
                                    width: 12,
                                    marginRight: 5,
                                    tintColor: '#414854',
                                  }}
                                />
                                <Text
                                  style={[
                                    styles.tagText,
                                    {
                                      fontFamily:
                                        currentTheme.theme.fontConfig.regular
                                          .fontFamily,
                                      fontSize: 12,
                                    },
                                  ]}
                                >
                                  {titleTruncate(tag.name, 20)}
                                </Text>
                              </TouchableOpacity>

                              <div
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px',
                                }}
                              >
                                <TouchableOpacity
                                  onPress={() => handleEditTag(index)}
                                  style={styles.editDelete}
                                >
                                  <Text style={styles.buttonText}>
                                    {' '}
                                    <SHARED_SVGS.EditIconNew
                                      style={{
                                        height: 16,
                                        width: 16,
                                        opacity: 1,
                                      }}
                                    />
                                  </Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                  onPress={() => {
                                    setOpenWarningModal(true);
                                    setActiveTag(tag);
                                  }}
                                  style={styles.editDelete}
                                >
                                  {' '}
                                  <Image
                                    source={{
                                      uri: SHARED_SVGS.DeleteIconNew,
                                    }}
                                    style={{
                                      height: 16,
                                      width: 16,
                                      opacity: 1,
                                      tintColor: '#DD360C',
                                    }}
                                  />
                                </TouchableOpacity>
                              </div>
                            </div>
                          )}
                        </View>
                      ))}
                    </div>
                    {isAddingNewTag ? (
                      <View style={styles.newTagContainer}>
                        <Image
                          source={{ uri: SHARED_SVGS.orderTagIcon }}
                          style={{
                            height: 14,
                            width: 14,
                            marginRight: 2,
                            marginTop: 2,
                            marginLeft: 8,
                            tintColor: 'black',
                          }}
                        />
                        <input
                          ref={AddRef}
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          style={styles.input}
                          placeholder="Tag name"
                        />
                        <div className="TickIconContianer">
                          <TouchableOpacity
                            onPress={handleUpdateTagTickIcon}
                            style={[
                              styles.button,
                              { width: 15, padding: 0, marginLeft: 2 },
                            ]}
                          >
                            <Image
                              source={{ uri: SHARED_SVGS.TickIcon }}
                              style={{
                                height: 15,
                                width: 15,
                                tintColor: 'black',
                                opacity: 1,
                                marginRight: 2,
                              }}
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => setIsAddingNewTag(false)}
                            style={[
                              styles.button,
                              { width: 15, padding: 0, marginLeft: 2 },
                            ]}
                          >
                            <Image
                              source={{ uri: SHARED_SVGS.Default }}
                              style={{
                                height: 18,
                                width: 18,
                                opacity: 1,
                                tintColor: 'black',
                              }}
                            />
                          </TouchableOpacity>
                        </div>
                      </View>
                    ) : (
                      <View />
                    )}
                    <div className="addTagMessage">
                      <TouchableOpacity
                        style={styles.addTagMessage}
                        onPress={handleNewTagClick}
                        disabled={isAddingNewTag}
                      >
                        <Image
                          source={{ uri: SHARED_SVGS.Plus }}
                          style={{
                            height: 9,
                            width: 9,
                            margin: 4,
                            marginTop: 6,
                            marginLeft: 10,
                          }}
                        />
                        <Text
                          style={[
                            styles.addTagText,
                            {
                              fontFamily:
                                currentTheme.theme.fontConfig.medium.fontFamily,
                              fontSize: 14,
                            },
                          ]}
                        >
                          Add Tag
                        </Text>
                      </TouchableOpacity>
                    </div>
                  </View>
                </View>
              }
            />
            {warningMsg}
          </View>
          <div
            className="close_icon_customFot"
            style={{
              // backgroundColor: '#EBF6FD', // Apply hover background color
              width: 44,
              height: 44,
              minHeight: 44,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center', // Center the icon properly
              gap: 8,
              paddingLeft: 0,
              borderRadius: 4, // Optional for rounded edges
              cursor: 'pointer',
            }}
            // onPress={() => {
            //   setSelectedIds([]);
            //   setCategoryEdit(false);
            // }}
            // onClick={() => {
            //   // Add logic to close footer
            //   setSelectedIds ?? ([]);
            //   setHandleCheckBox??(false)
            // }}
            onClick={() => {
              if (setSelectedIds) setSelectedIds([]);
              if (setHandleCheckBox) setHandleCheckBox(false);
            }}
          >
            <img
              src={SHARED_SVGS.CloseWhiteIcon}
              className="icon"
              height={24}
              color={'#fff'} // Change icon color on hover
            />
          </div>
        </div>
      }
    />
  ) : (
    <View>
      <CustomPopUp
        open={popup?.id === itemProp?.toString()}
        onOpen={() => {
          setPopup({
            open: true,
            id: itemProp?.toString(),
          });
        }}
        icon={<IconText />}
        event="click"
        // position={['bottom right', 'bottom right']}
        position={['top right']} // keep this if your lib reads it
        content={
          <View
            style={[
              {
                borderColor: colors.chineseWhite.primary,
              },
              styles.modelContainer,
            ]}
          >
            <View>
              <div
                style={{
                  maxHeight: '180px',
                  overflow: 'scroll',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                {fetchTagResponse?.data?.map((tag, index) => (
                  <View key={index} style={styles.tagRow}>
                    {editIndex === index ? (
                      <div className="edittagRow">
                        <Image
                          source={{ uri: SHARED_SVGS.orderTagIcon }}
                          style={{
                            height: 12,
                            width: 12,
                            marginLeft: 12,
                            tintColor: '#414854',
                          }}
                        />
                        <input
                          color="gray"
                          ref={(el) => (inputRefs.current[index] = el)}
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          style={styles.input}
                          placeholder="Enter new tag"
                        />
                        <div className="TickIconContianer">
                          <TouchableOpacity
                            onPress={() => handleSaveEdit(tag.id)}
                            style={[
                              styles.button,
                              { width: 17, padding: 0, marginLeft: 4 },
                            ]}
                          >
                            <Image
                              source={{ uri: SHARED_SVGS?.TickIcon }}
                              style={{
                                height: 17,
                                marginRight: 5,
                                tintColor: 'gray',
                                opacity: 1,
                              }}
                            />
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={handleCancelEdit}
                            style={[
                              styles.button,
                              { width: 15, padding: 0, marginLeft: 2 },
                            ]}
                          >
                            <Image
                              source={{ uri: SHARED_SVGS?.Default }}
                              style={{
                                height: 20,

                                opacity: 1,
                                tintColor: 'gray',
                              }}
                            />
                          </TouchableOpacity>
                        </div>
                      </div>
                    ) : (
                      <div className="topButton" style={styles.topButton}>
                        <TouchableOpacity
                          onPress={() => {
                            setPopup({
                              open: false,
                              id: '',
                            });
                            handleApplyClick(tag);
                          }}
                          style={[
                            styles.tagButton,
                            {
                              backgroundColor:
                                TAG_COLORS[tag?.name] ||
                                getRandomLightColor(tag),
                            },
                          ]}
                        >
                          {' '}
                          <Image
                            source={{ uri: SHARED_SVGS.orderTagIcon }}
                            style={{
                              height: 12,
                              width: 12,
                              marginRight: 5,
                              tintColor: '#414854',
                            }}
                          />
                          <Text
                            style={[
                              styles.tagText,
                              {
                                fontFamily:
                                  currentTheme.theme.fontConfig.regular
                                    .fontFamily,
                                fontSize: 12,
                              },
                            ]}
                          >
                            {titleTruncate(tag.name, 15)}
                          </Text>
                          {isExistTag(tag) && (
                            <TouchableOpacity
                              onPress={() => {
                                handleCancelTag(tag);
                                setEditIndex(null);
                              }}
                            >
                              <Image
                                source={{ uri: SHARED_SVGS.CloseIconOutline }}
                                style={{
                                  height: 12,
                                  width: 12,
                                  tintColor: 'black',
                                }}
                              />
                            </TouchableOpacity>
                          )}
                        </TouchableOpacity>

                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                          }}
                        >
                          <TouchableOpacity
                            onPress={() => handleEditTag(index)}
                            style={styles.editDelete}
                          >
                            <Text style={styles.buttonText}>
                              {' '}
                              <SHARED_SVGS.EditIconNew
                                style={{
                                  height: 16,
                                  width: 16,
                                  opacity: 1,
                                }}
                              />
                            </Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => {
                              setOpenWarningModal(true);
                              setActiveTag(tag);
                            }}
                            style={styles.editDelete}
                          >
                            {' '}
                            <Image
                              source={{ uri: SHARED_SVGS.DeleteIconNew }}
                              style={{
                                height: 16,
                                width: 16,
                                opacity: 1,
                                tintColor: '#DD360C',
                              }}
                            />
                          </TouchableOpacity>
                        </div>
                      </div>
                    )}
                  </View>
                ))}
              </div>
              {isAddingNewTag ? (
                <View style={styles.newTagContainer}>
                  <Image
                    source={{ uri: SHARED_SVGS.orderTagIcon }}
                    style={{
                      height: 14,
                      width: 14,
                      marginRight: 2,
                      marginTop: 2,
                      marginLeft: 8,
                      tintColor: 'black',
                    }}
                  />
                  <input
                    ref={AddRef}
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    style={styles.input}
                    placeholder="Tag name"
                  />
                  <div className="TickIconContianer">
                    <TouchableOpacity
                      onPress={handleUpdateTagTickIcon}
                      style={[
                        styles.button,
                        { width: 15, padding: 0, marginLeft: 2 },
                      ]}
                    >
                      <Image
                        source={{ uri: SHARED_SVGS.TickIcon }}
                        style={{
                          height: 15,
                          width: 15,
                          tintColor: 'black',
                          opacity: 1,
                          marginRight: 2,
                        }}
                      />
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => setIsAddingNewTag(false)}
                      style={[
                        styles.button,
                        { width: 15, padding: 0, marginLeft: 2 },
                      ]}
                    >
                      <Image
                        source={{ uri: SHARED_SVGS.Default }}
                        style={{
                          height: 18,
                          width: 18,
                          opacity: 1,
                          tintColor: 'black',
                        }}
                      />
                    </TouchableOpacity>
                  </div>
                </View>
              ) : (
                <View />
              )}
              <div className="addTagMessage">
                <TouchableOpacity
                  style={styles.addTagMessage}
                  onPress={handleNewTagClick}
                  disabled={isAddingNewTag}
                >
                  <Image
                    source={{ uri: SHARED_SVGS.Plus }}
                    style={{
                      height: 9,
                      width: 9,
                      margin: 4,
                      marginTop: 6,
                      marginLeft: 10,
                    }}
                  />
                  <Text
                    style={[
                      styles.addTagText,
                      {
                        fontFamily:
                          currentTheme.theme.fontConfig.medium.fontFamily,
                        fontSize: 14,
                      },
                    ]}
                  >
                    Add Tag
                  </Text>
                </TouchableOpacity>
              </div>
            </View>
          </View>
        }
      />
      {warningMsg}
    </View>
  );
};

export const OrderTag = React.memo(OrderTagComponent);

const styles = StyleSheet.create({
  footerButton: {
    flexDirection: 'row',
    alignContent: 'center',
    borderRadius: 2,
    borderStyle: 'solid',
  },
  container: {
    flexDirection: 'row', // Align items in a row
    display: 'flex',
    alignItems: 'center', // Center items vertically
  },

  buttonStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
    borderRadius: 4,
    borderStyle: 'solid',
    marginRight: 20,
  },
  msgStyle: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topButton: {
    flexDirection: 'row',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingLeft: 8,
    paddingRight: 8,
  },
  modelContainer: {
    marginTop: -60,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 2,
    display: 'flex',
    flexDirection: 'column',
    borderWidth: 1,
    borderRadius: 6,
    borderStyle: 'solid',
    width: 212,
    height: 'auto',
    borderColor: '#DFE0E0',
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 0,
    maxHeight: 260,
    overflow: 'hidden',
    // overflowY: 'scroll',
  },
  tagRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 0,
  },
  tagButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 2,
    paddingHorizontal: 4,
    backgroundColor: '#FFE1D9',
    borderRadius: 4,
  },
  tagText: {
    fontSize: 16,
    marginRight: 10,
  },
  input: {
    borderColor: 'none',
    borderWidth: 0,
    borderRadius: 4,
    fontSize: 12,
    padding: 4,
    color: 'black',
    marginRight: 5,
    width: '58%',
    // border: 'none',
    backgroundColor: '#E8F4FA',
  },
  button: {
    height: 30,
    borderRadius: 6,
    justifyContent: 'center',
    paddingHorizontal: 10,
    marginLeft: 10,
  },
  editDelete: {
    height: 34,
    borderRadius: 6,
    justifyContent: 'center',
  },
  buttonText: {
    color: 'black',
    fontSize: 14,
    display: 'flex',
    alignItems: 'center',
  },
  addTagMessage: {
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
  },
  addTagText: {
    color: '#33A7E8',
    fontSize: 16,
  },
  newTagContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F4FA',
  },
  normalbutton: {
    flexDirection: 'row',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 4,
  },
  saveButton: {
    backgroundColor: '#4CAF50', // Green color for Save
  },
  cancelButton: {
    backgroundColor: '#F44336', // Red color for Cancel
  },
  addButton: {
    backgroundColor: '#33A7E8', // Blue color for Add New Tag
  },
});
