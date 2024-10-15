export function getLocationName(lat, lng) {
  const apiKey = 'AIzaSyDOWj9hk771hopkgxU5nf0M4hYbpFgGrYw';
  const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?latlng=${lat},${lng}&key=${apiKey}`;

  fetch(geocodeUrl)
    .then((response) => response.json())
    .then((data) => {
      if (data.status === 'OK') {
        const results = data.results;
        if (results.length > 0) {
          // The formatted address is the location name
          const locationName = results[0].formatted_address;
          console.log('Location Name:', locationName);
          return locationName
        } else {
          console.log('No results found for the given coordinates.');
        }
      } else {
        console.error('Geocoding error:', data.status);
      }
    })
    .catch((error) => console.error('Error with fetch:', error));
}
