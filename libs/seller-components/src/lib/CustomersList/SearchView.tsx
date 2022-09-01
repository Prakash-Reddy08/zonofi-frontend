import { MaterialIcons } from '@expo/vector-icons';
import React from 'react';
import { View,  TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

const SearchView = (props) => {
    return (
        <View>
            <View>
                <TouchableOpacity >
                    <MaterialIcons
                        name="search"
                        size={30}
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = EStyleSheet.create({
    inputView: {
        width: '80%',
        borderWidth: 1,
        borderColor: '#34353e',
        height: '48rem',
        borderRadius: '6rem',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: '15rem',
    },
    item: {
        backgroundColor: '#1a1b23',
        // height: '34rem',
        borderRadius: '20rem',
        paddingVertical: '6rem',
        paddingHorizontal: '10rem',
        marginVertical: '14rem',
        marginHorizontal: '5rem',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
    },
    circleStyle: {
        width: '22rem',
        height: '22rem',
        borderWidth: 1,
        borderRadius: '11rem',
        marginLeft: '8rem',
        alignItems: 'center',
        justifyContent: 'center',
    },
    iconStyle: {
        fontSize: '20rem',
        marginLeft: '-2rem',
    },
});

export default SearchView;