import React, { useState } from 'react';
import { View } from 'react-native';
import EmptyOrder from './EmptyOrder';

const EmptyOrderContainer = (props: any) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View>
      <EmptyOrder {...props} />
    </View>
  );
};

export default EmptyOrderContainer;
