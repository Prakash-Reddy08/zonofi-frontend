import React, {useState} from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import AddChannel from '../../../Features/AddChannel';
import CreateChannel from '../../../Features/CreateChannel';

const AddChannelLayout = (props) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const onNextScreen = (id, name) => {
    setId(id);
    setName(name);
  };
  return (
    <View style={{flex: 1, marginHorizontal: 70, marginBottom: 10}}>
      {id ? (
        <AddChannel
          {...props}
          id={id}
          name={name}
          goBackOnModal={() => setId('')}
        />
      ) : (
        <CreateChannel {...props} onNext={onNextScreen} />
      )}
    </View>
  );
};

export default AddChannelLayout;
