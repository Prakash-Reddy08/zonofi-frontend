import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Image, View } from 'react-native';
import Logo from '../../Assets/ZonoLogoSimple.png';
import EStyleSheet from 'react-native-extended-stylesheet';
import RenderTableList from './RenderTableList';
import NoImports from './NoImports';
import ReactTable from './ReactTable';

const RenderTableandImportActions = (props) => {
  const {
    data,
    hasNextPage,
    loadNextPage,
    isNextPageLoading,
    isGSTCredentialProvided,
    columns,
    handleUpload,
    tableBodyRef,
  } = props;

  const renderLogo = () => <Image style={styles.logo} source={Logo} />;

  console.log('loading', props.loading, data);
  return (
    <View style={{ paddingHorizontal: 5, height: '100%', zIndex: -1 }}>
      {/* {props.loading && (
        <View style={{justifyContent: 'center', alignItems: 'center', flex:1}}>
          <ActivityIndicator size={40} color="#fff" />
        </View>
      )} */}
      {data?.length > 0 ? (
        <div style={{ height: '100%' }}>
          <ReactTable
            columns={columns}
            data={data}
            loadNextPage={loadNextPage}
            hasNextPage={hasNextPage}
            isNextPageLoading={isNextPageLoading}
            isGSTCredentialProvided={isGSTCredentialProvided}
            handleUpload={handleUpload}
            loading={props.loading}
            tableBodyRef={tableBodyRef}
          />
        </div>
      ) : (
        !props.loading && (
          <NoImports
            isGSTCredentialProvided={isGSTCredentialProvided}
            handleUpload={handleUpload}
          />
        )
      )}
      {renderLogo()}
    </View>
  );
};

const styles = EStyleSheet.create({
  logo: {
    position: 'absolute',
    width: 246,
    height: 240,
    bottom: -30,
    right: -40,
    opacity: 0.1,
    zIndex: '-999',
  },
});

export default RenderTableandImportActions;
