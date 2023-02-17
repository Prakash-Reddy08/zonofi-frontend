import React, { useEffect } from 'react';
import { View, Dimensions, Text, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Home } from '@zonofi/seller-components';

const SampleScreen = () => {
    const { width, height } = Dimensions.get('window');
    console.log('dim', width, height);
    let isIpad = false;
    if (width < 1024) {
        isIpad = true;
    }

    return (
        <LinearGradient
            colors={['#21222b', '#000000']}
            start={{ y: 0.0, x: 0.0 }}
            end={{ y: 1.0, x: 0.0 }}
            style={{
                flex: 1,
                flexDirection: 'row',
            }}
        >
            <Home />
        </LinearGradient>
    );
};

export default SampleScreen

