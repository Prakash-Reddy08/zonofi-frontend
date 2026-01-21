import React from 'react';
import './dispatch-note-details-content.scss';
import { TransporterVehicleDetails } from '../components/transporter-vehicle';
import { DestinationDetails } from '../components/destination';
import { DispatchDetails } from '../components';
import { TermsAndDelivery } from '../components/terms-of-delivery';
import { ReferenceDetails } from '../components/reference';
import { ListSkeleton } from '../../components';
import { DispatchListDetailsRes } from '@zonofi/zono-money-store';

interface DispatchNoteDetailsProps {
  dispatchNoteDetails: DispatchListDetailsRes | undefined;
  isLoading: boolean;
}

export const DispatchNoteDetailsContent: React.FC<DispatchNoteDetailsProps> = ({
  dispatchNoteDetails,
  isLoading,
}) => {
  return (
    <div className="dispatch-note-detail">
      {isLoading || !dispatchNoteDetails ? (
        <ListSkeleton />
      ) : (
        <>
          <DispatchDetails dispatchNoteDetails={dispatchNoteDetails} />
          <TransporterVehicleDetails
            dispatchNoteDetails={dispatchNoteDetails}
          />
          <DestinationDetails dispatchNoteDetails={dispatchNoteDetails} />
          <TermsAndDelivery dispatchNoteDetails={dispatchNoteDetails} />
          <ReferenceDetails dispatchNoteDetails={dispatchNoteDetails} />
        </>
      )}
    </div>
  );
};
