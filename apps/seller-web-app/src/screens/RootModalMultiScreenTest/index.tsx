import React, {useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import CreateWorkspaceContainer from '../../../Features/CreateWorkspace';
import FirmDetails from '../../../Features/FirmDetails';
import Location from '../../../Features/Location';
import SuccessWorkspace from '../../../Features/SuccessWorkspace';

const CreateWorkspaceInsideAppLayout = (props) => {
  const [screen, setScreen] = useState(props.url.split('/')[3]);
  //   const onNextScreen = (id) => {
  //     setId(id);
  //   };
  useEffect(() => {
    setScreen(props.url.split('/')[3]);
  }, [props.url]);

  const handleGoBack = () => {};

  return (
    <View style={{flex: 1, marginHorizontal: 70, marginBottom: 10}}>
      {screen === 'form' ? (
        // <AddChannel {...props} id={id} goBackOnModal={() => setId('')} />
        <CreateWorkspaceContainer {...props} />
      ) : screen === 'firm-details' ? (
        <FirmDetails {...props} handleGoBack={handleGoBack} />
      ) : screen === 'location' ? (
        <Location {...props} />
      ) : (
        <SuccessWorkspace {...props} />
      )}
    </View>
  );
};

export default CreateWorkspaceInsideAppLayout;
