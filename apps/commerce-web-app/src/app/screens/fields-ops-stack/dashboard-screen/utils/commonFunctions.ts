function formatIndianCurrency(paiseStr: string | number): string {
  const paise = parseFloat(
    (typeof paiseStr === 'number' ? paiseStr.toString() : paiseStr) || '0'
  );
  const rupees = paise / 100; // Convert paise to rupees

  if (rupees >= 10_000_000) {
    return `₹${(rupees / 10_000_000).toFixed(2)}Cr`;
  } else if (rupees >= 1_000_000) {
    return `₹${(rupees / 1_00_000).toFixed(2)}L`;
  } else if (rupees >= 1_000) {
    return `₹${(rupees / 1_000).toFixed(2)}K`;
  } else {
    return `₹${rupees.toFixed(2)}`;
  }
}

export { formatIndianCurrency };
