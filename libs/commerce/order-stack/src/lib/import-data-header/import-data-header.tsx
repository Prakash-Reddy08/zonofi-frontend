import React from 'react';
import { colors } from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme, Button } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';


// interface ImportDataHeaderProps {
//   navigate: () => void;
// }

export const ImportDataHeader: React.FC = () => {
    const theme = useTheme() as any;
    const { colors, fonts, fontSize } = theme;    

  return (
    <View style={styles.mainContainer}>
       <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <Icon
            type="ionicon"
            name="chevron-back"
            color={'white'}
            size={32}
            style={styles.iconBack}
            onPress={() => window.history.back()}
          />
          <Text style={{color: '#ffffff', fontSize: 20}}>Import Data</Text>
       </View>
      <View style={styles.subViewContainer}>
          <TouchableOpacity>
            <Button
              uppercase={false}
              style={[styles.button]}
              onPress={() => {}}
            >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p1,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Create Ticket
            </Text>
          </Button>
          </TouchableOpacity>
          <TouchableOpacity>
            <LinearGradient
                colors={['#49CCA0', '#00AA70']}
                start={{ y: 0.0, x: 0.0 }}
                end={{ y: 0.0, x: 1.0 }}
                style={styles.linearGradient}
            >
              <Text
                style={[
                    fonts.semiBold,
                    fontSize.p1,
                    
                    { color: colors.white, letterSpacing: 0 },
                ]}
                >
                  Add To Cart
               </Text>
              </LinearGradient>
            </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
    mainContainer: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'space-between',
      backgroundColor: colors.darkGunmetal.primary,
      padding: 10,
      height: 63,
    },
    subViewContainer: {
      display: 'flex',
      flexDirection: 'row',
      justifyContent: 'center',
      alignSelf: 'center',
    },
    iconBack: {
      alignItems: 'center',
      justifyContent: 'center',
      marginLeft: 2,
      marginTop: -2,
      marginRight: 6,
    },
    linearGradient: {
      borderRadius: 5,
      width: 141,
      height: 34,
      justifyContent: 'center',
      alignItems: 'center',
    },
    button: {
      width: 141,
      height: 34,
      borderRadius: 6,
      backgroundColor: '#EB7554',
      marginRight: 6,
    },
  });
  
  export default ImportDataHeader;