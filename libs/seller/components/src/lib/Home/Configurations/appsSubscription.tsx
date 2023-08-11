import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect } from 'react'
import EStyleSheet from 'react-native-extended-stylesheet';
import {Text, ScrollView} from 'react-native'
import { AppItem } from './appItem';
import {getPrincipalWorkspaceDetails, getWorkspaceId, useAppSelector, useLazyUserSubscriptionQuery, getSelectedPrincipal} from '@zonofi/seller-rtk-store'

interface AppsSubscriptionProps {

}

export const AppsSubscription: React.FC<AppsSubscriptionProps> = () => {
    const currentTheme = useContext(ThemeContext);
    const { theme } = currentTheme;
    const workspaceId = useAppSelector(getWorkspaceId);
    const [getAppSubscriptions, appSubscriptionResponse] = useLazyUserSubscriptionQuery()
    const principalWorkspaceDetails = useAppSelector(
      getPrincipalWorkspaceDetails
    );
    const selectedPrincipal = useAppSelector(getSelectedPrincipal)
    useEffect(() => {
      getAppSubscriptions({workspaceId, sellerWorkspaceId: workspaceId})
    },[])

    console.log('apps47', selectedPrincipal )

    return (
        <LinearGradientCard cardStyle={styles.cardStyle}>
          <Text
            style={[
              {
                fontSize: 20,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              },
            ]}
          >
            Apps Subscription
          </Text>
          <Text
            style={{
              color: theme.enableEdit ? theme.text.primary : '#808285',
              fontSize: 14,
              marginTop: 2,
            }}
          >
           In order to unable or disable APP modules for CFA and Distributors.
          </Text>
          <ScrollView
            showsHorizontalScrollIndicator={false}
            keyboardShouldPersistTaps="always"
            contentContainerStyle={[styles.container]}
            scrollEnabled={
              true
            }
          >
            
          </ScrollView>
        </LinearGradientCard>
      );
}

const styles = EStyleSheet.create({
    cardStyle: {
      marginLeft: 10,
      marginRight: 'auto',
      borderRadius: 5,
      marginTop: 20,
      paddingTop: 10,
      paddingHorizontal: 20,
      width: '83.5%',
      height: '94%',
      marginHorizontal: 10,
      position: 'relative',
      zIndex: 0,
    }
  });