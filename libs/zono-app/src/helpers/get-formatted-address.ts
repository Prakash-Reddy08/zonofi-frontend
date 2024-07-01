interface PhysicalAddress {
  address1?: string;
  address2?: string;
}

export function formatAddress(
  physicalAddress: PhysicalAddress,
  cityName?: string
) {
  const capitalizeFirstLetter = (str: string | undefined) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  const addressParts: string[] = [
    capitalizeFirstLetter(physicalAddress?.address1),
    capitalizeFirstLetter(physicalAddress?.address2),
    cityName ? capitalizeFirstLetter(cityName) : '',
  ].filter((part) => part);

  return addressParts.join(', ');
}
