import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ImageURISource } from 'react-native';
import MapView, { Circle, Marker } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import Geocoder from 'react-native-geocoding';
import {
    ACTUAL_WIDTH,
    colors,
    CustomerStackNavProps,
    Divider,
    globalStyles,
    PNGS,
    Strings,
    TopHeader,
    ScreenWrapper,
    Text
} from '@zonofi/zono-app';
import { getConfigValue } from '@zonofi/common';

Geocoder.init(getConfigValue('GOOGLE_MAP_API_KEY'));

export const SelectLocationScreen: React.FC<CustomerStackNavProps<'SelectLocationScreen'>> = ({
    navigation,
    route,
}) => {
    const handleGoBack = () => {
        navigation.canGoBack() && navigation.goBack();
    };

    const [location, setLocation] = useState({
        latitude: 0,
        longitude: 0,
    });

    const [address, setAddress] = useState('');

    useEffect(() => {
        Geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                setLocation({ latitude, longitude });

                try {
                    const geoResponse = await Geocoder.from(latitude, longitude);
                    console.log('geoResponse:-=-=-=-=->', geoResponse.results?.[0]);

                    const formattedAddress = geoResponse.results?.[0]?.formatted_address || '';
                    setAddress(formattedAddress);
                } catch (geoError) {
                    console.error('Geocoding Error:', geoError);
                }
            },
            (error) => {
                console.error('Location Error:', error);
            },
            {
                enableHighAccuracy: true,
                timeout: 15000,
                //@ts-ignore
                showLocationDialog: true,
            }
        );
    }, []);

    return (
        <ScreenWrapper>
            <TopHeader
                headerText={Strings.ADD_CUSTOMER}
                onCrossPress={handleGoBack}
                subHeaderTextWidth={ACTUAL_WIDTH * 0.8}
            />
            <Divider style={{ backgroundColor: colors['lightTheme'].mistGray }} />

            <View style={[globalStyles.flex1]}>
                {location.latitude !== 0 && location.longitude !== 0 && (
                    <MapView
                        style={styles.map}
                        region={{
                            latitude: location.latitude,
                            longitude: location.longitude,
                            latitudeDelta: 0.015,
                            longitudeDelta: 0.015,
                        }}
                    >
                        <Marker
                            coordinate={location}
                            icon={PNGS.CurrentLocation as ImageURISource}
                            title={Strings.YOUR_LOCATION}
                        />
                        <Circle
                            center={location}
                            radius={500}
                            strokeColor={colors['lightTheme'].checkGreen}
                            fillColor={colors['lightTheme'].limeGreen12}
                        />
                    </MapView>
                )}
                <View style={{ position: 'absolute', bottom: 0 }}>
                    <Text>
                        {'Your Location'}
                    </Text>
                    <View>
                        <Text>
                            {address}
                        </Text>
                        <Text>
                            Lat & Lon: {location.latitude.toFixed(7)} & {location.longitude.toFixed(7)}
                        </Text>
                    </View>
                </View>

            </View>
        </ScreenWrapper>
    );
};

const styles = StyleSheet.create({
    map: {
        ...StyleSheet.absoluteFillObject,
    },

});
