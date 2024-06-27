interface PhysicalAddress {
  address1?: string;
  address2?: string;
}

export function formatAddress(
  physicalAddress: PhysicalAddress,
  cityName: string
) {
  const addressParts: string[] = [
    physicalAddress?.address1 || '',
    physicalAddress?.address2 || '',
    cityName,
  ].filter((part) => part);

  return addressParts.join(', ');
}
