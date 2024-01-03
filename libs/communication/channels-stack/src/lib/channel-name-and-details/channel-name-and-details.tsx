import * as React from 'react';

export interface IChannelNameAndDetailsProps {}

export default function ChannelNameAndDetails(
  props: IChannelNameAndDetailsProps
) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'flex-start',
        justifyContent: 'flex-start',
      }}
    ></div>
  );
}
