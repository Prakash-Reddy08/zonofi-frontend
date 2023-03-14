import React from 'react';
import { useLazyGetWorkspaceQuery } from '@zonofi/seller-rtk-store';
import { View } from 'react-native';


const CustomersAppWebView: React.FC = () => {
  const CommerceWebApp = React.lazy(
    async () => await import('commerce-web-app/Module')
  );
  const [fetchworkspace, res] = useLazyGetWorkspaceQuery()
  
  React.useEffect(() => {
    fetchworkspace()
  },[])

  const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImlkIjoiODNkM2ZkNWYtZmQzMy00ZjhjLWFlOWYtYjIyMWFlOGQwYjk1In0sImlhdCI6MTY3NzQ4NDk4NCwiZXhwIjoxNjc5OTA0MTg0fQ.w7OpZD4r0LlhSlFghzkhT_5Z-CsrygTdYWWb3n7og9s'
   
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
                  {}
                  <CommerceWebApp 
                    token={token}
                  />
                </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default CustomersAppWebView;