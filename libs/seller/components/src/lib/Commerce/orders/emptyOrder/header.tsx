import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import EStyleSheet from 'react-native-extended-stylesheet';
import OrderSummary from './OrderSummary';

const EmptyScreenHeader = (props: any) => {
  return (
    <View style={styles.mainContainer}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '20%',
        }}
      >
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
        />

        <View
          style={{
            display: 'flex',
            width: '92%',
          }}
        >
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
            }}
          >
            <Text
              style={{
                fontSize: 20,
                color: '#FFFFFF',
                opacity: 1,
                width: '64%',
              }}
            >
              20180-248U23
            </Text>
            <View
              style={[
                {
                  borderRadius: 4,
                  flexWrap: 'wrap',
                  paddingHorizontal: 6,
                  width: 64,
                  height: 21,
                  marginTop: 2,
                  backgroundColor: '#2F4445',
                },
              ]}
            >
              <Text
                style={[
                  {
                    color: '#64E6BA',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    fontSize: 12,
                    margin: 'auto',
                  },
                ]}
              >
                Billed
              </Text>
            </View>
          </View>

          <View
            style={{
              marginTop: 11,
            }}
          >
            <Text
              style={{
                color: '#A1A3B4',
                fontSize: 12,
                textTransform: 'capitalize',
                opacity: 0.46,
              }}
            >
              CFA Selected
            </Text>
          </View>

          <View
            style={{
              marginTop: 3,
            }}
          >
            <Text
              style={{
                color: '#A1A3B4',
                fontSize: 16,
              }}
            >
              Secunderabad
            </Text>
          </View>
        </View>
      </View>
      <View
        style={{
          width: '65%',
          marginRight: '3%',
        }}
      >
        <OrderSummary summaryData={[]} />
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#21222b',
    padding: 10,
    height: 107,
    
  },
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
    marginTop: -2,
  },
});

export default EmptyScreenHeader;
