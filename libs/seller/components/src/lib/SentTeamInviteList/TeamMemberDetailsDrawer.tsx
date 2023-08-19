import {
    DrawerHeader,
    DrawerTab,
    SVGS,
    TabNavigator,
  } from '@zonofi/commerce-design-system';
  import {
    dispatch,
    getPrincipalWorkspaceDetails,
    showToast,
    useAppSelector,
  } from '@zonofi/seller-rtk-store';
  import {
    Button,
    colors,
    ErrorVariants,
    fontConfig,
    Strings,
    ThemeContext,
  } from '@zonofi/shared';
  import _ from 'lodash';
  import React, { useContext, useEffect, useState} from 'react';
  import Drawer from 'react-modern-drawer';
  import 'react-modern-drawer/dist/index.css';
  import { Modal, StyleSheet, Text, View, Image  } from 'react-native';
  import { Divider } from 'react-native-paper';
  
  /* eslint-disable-next-line */
  export interface TeamMemberDetailsDrawerProps {
    open: boolean;
    onClose: () => void;
    TeamMemberId: string;
  }
  
  
  export const TeamMemberDetailsDrawer: React.FC<TeamMemberDetailsDrawerProps> = ({
    open,
    onClose,
    TeamMemberId,
  }) => {
    const [selectedTab, setSelectedTab] = useState(0);
    const [editable, setEditable] = useState(false);
    const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
    const [openModal, setOpenModal] = useState(false);

    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
  
    useEffect(() => {
      if (_.isEmpty(TeamMemberId)) {
        setEditable(true);
      } else {
        setEditable(false);
      }
    }, [TeamMemberId]);
  
    useEffect(() => {
      if (!_.isEmpty(TeamMemberId)) {
        if (selectedTab === 0) {
          // dbwjd
        } else if (selectedTab === 1) {
          //dwbd
        } else if (selectedTab === 2) {
         //wd
        }
      }
    }, [TeamMemberId, selectedTab, workspaceId, openModal]);
  
    useEffect(() => {
      //hfw
    }, []);
  

  ;
    const closeDrawer = () => {
      setSelectedTab(0);
      onClose();
    };
  
    const tabs = [
      {
        tabOption: (focus: boolean) => (
          <DrawerTab
            focused={focus}
            text="Details"
            icon={focus ? <Image source={{uri: SVGS.FileGreen}} /> : <Image source={{uri: SVGS.File}} />}
          />
        ),
        tabView: (
        //   <TeamMemberDetails
        //     editable={editable}
        //     TeamMemberId={TeamMemberId}
        //     details={details}
        //     updateDetails={setDetails}
        //   />
        null
        ),
      },
      {
        tabOption: (focus: boolean) => (
          <DrawerTab
            focused={focus}
            text="Customers"
            icon={
              focus ? (
                <img src={SVGS.UserOutlineGreen} />
              ) : (
                <img src={SVGS.UserOutline} />
              )
            }
          />
        ),
        tabView: (
        //   <CustomerList
        //     data={customerData}
        //     isLoading={TeamMemberCustomers.isFetching}
        //     variant={'TeamMember'}
        //   />
        null
        ),
      },
      {
        tabOption: (focus: boolean) => (
          <DrawerTab
            focused={focus}
            text="Team Members"
            icon={
              focus ? <img src={SVGS.AtSignGreen} /> : <img src={SVGS.AtSign} />
            }
          />
        ),
        tabView: (
        //   <TeamMemberList
        //     data={teamMemberData}
        //     isLoading={TeamMemberTeamMember.isFetching}
        //   />
        null
        ),
      },
    ];
  
    const getButtonDetails = () => {
      switch (selectedTab) {
        case 0:
          if (editable) {
            if (!_.isEmpty(TeamMemberId)) {
              return {
                buttonText: 'Save Changes',
                onPress: () => {},
              };
            } else {
              return {
                buttonText: 'Create TeamMember',
                onPress: () => {},
              };
            }
          } else {
            return {
              buttonText: 'Edit Details',
              onPress: () => setEditable(true),
            };
          }
        case 1:
          return {
            buttonText: 'Add Customer',
            onPress: () => setOpenModal(true),
          };
        case 2:
          return {
            buttonText: 'Add Team Member',
            onPress: () => setOpenModal(true),
          };
        default:
          return {
            buttonText: '',
            onPress: () => {},
          };
      }
    };
  
  
    useEffect(() => {
    //   if (createOrUpdateResponse?.isSuccess) {
    //     dispatch(
    //       showToast({
    //         canDisplay: true,
    //         message: !_.isEmpty(TeamMemberId)
    //           ? 'TeamMember updated successfully'
    //           : 'TeamMember created successfully',
    //         responseStatus: 'SUCCESS',
    //         type: ErrorVariants.SUCCESS,
    //       })
    //     );
    //     closeDrawer();
    //     setDetails(emptyState);
    //   } else if (createOrUpdateResponse.isError) {
    //     dispatch(
    //       showToast({
    //         canDisplay: true,
    //         //@ts-ignore
    //         message: !_.isEmpty(TeamMemberId)
    //           ? 'Error updating TeamMember'
    //           : 'Error creating TeamMember',
    //         responseStatus: 'ERROR',
    //         type: ErrorVariants.DANGER,
    //       })
    //     );
    //   }
    }, []);
  
    return (
      <Modal visible={open} transparent animationType="fade">
        <Drawer
          open={open}
          onClose={closeDrawer}
          direction="right"
          style={{
            width: '35%',
            backgroundColor: theme.drawer.background,
            borderColor: theme.drawer.border,
          }}
        >
          <DrawerHeader
            header={Strings.TEAM_MEMBER_DETAILS}
            subHeader={''}
            onClose={closeDrawer}
          />

            <TabNavigator
                  TabList={tabs}
                  setSelectedTab={setSelectedTab}
                  separator={<Divider style={styles.divider} />}
                />
          <View style={styles.button}>
            <Button
              variant={'gradient'}
              text={getButtonDetails().buttonText}
              onPress={getButtonDetails().onPress}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={styles.buttonText}
            />
          </View>
        </Drawer>
      </Modal>
    );
  };
  
  const styles = StyleSheet.create({
    drawer: {
      width: '35%',
      backgroundColor: colors.darkGunmetal.color,
      borderColor: colors.onyx.color,
    },
    container: {
      paddingHorizontal: '3%',
      paddingVertical: '1%',
      justifyContent: 'space-between',
      height: '75%',
    },
    buttonText: {
      ...fontConfig.default.semiBold,
      color: colors.white.color,
      fontSize: 16,
      textAlign: 'center',
    },
    button: { paddingHorizontal: '2%', paddingVertical: '1%' },
    divider: {
      backgroundColor: colors.davysGrey.primary,
      height: 1,
      marginVertical: 20,
    },
  });
  
  export default TeamMemberDetailsDrawer;
  