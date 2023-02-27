import React, { Suspense } from 'react';

import { View } from 'react-native';
import { connect } from 'react-redux';


const HomeView: React.FC<any> = ({
  workspaceData,
  token,
  route,
}) => {

  const SampleScreen = React.lazy(
    async () => await import('commerce-web-app/SampleScreen')
  );

  return (
    <View style={{ flex: 1 }}>
      <View style={{ flexDirection: 'row', flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={{ flex: 1, flexDirection: 'row' }}>
            <View
              style={{
                flex: 1,
                backgroundColor: '#21222b',
              }}
            >
                <View style={{ flex: 1, backgroundColor: 'red', height: 600 }}>
                  <SampleScreen />
                </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HomeView;
