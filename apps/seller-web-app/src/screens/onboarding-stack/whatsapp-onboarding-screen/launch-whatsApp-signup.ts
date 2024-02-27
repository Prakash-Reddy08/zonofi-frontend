// import ReactPixel from 'react-facebook-pixel';

// Facebook Login with JavaScript SDK
function launchWhatsAppSignup(
  successCallback: () => void,
  errorCallback: () => void,
  preLoginHandler?: () => void
) {
  const loginCallback = (response: any) => {
    
    if (response.authResponse) {
      const code = response?.authResponse?.code;
      // The returned code must be transmitted to your backend,
      // which will perform a server-to-server call from there to our servers for an access token
      console.log('embed signpup code ', code);
      console.log('authResponse => ', response?.authResponse);
      successCallback();
    } else {
      console.log('User cancelled login or did not fully authorize.', response);
      errorCallback();
    }
  };
  const loginOptions = {
    config_id: '702761898638017', // configuration ID goes here
    response_type: 'code', // must be set to 'code' for System User access token
    override_default_response_type: true, // when true, any response types passed in the "response_type" will take precedence over the default types
    //   extras: {
    //     setup: {
    //       business: {
    //         name: 'Acme Inc.',
    //         email: 'johndoe@acme.com',
    //         phone: {
    //           code: 1,
    //           number: '6505551234',
    //         },
    //         website: 'https://www.acme.com',
    //         address: {
    //           streetAddress1: '1 Acme Way',
    //           city: 'Acme Town',
    //           state: 'CA',
    //           zipPostal: '94000',
    //           country: 'US',
    //         },
    //         timezone: 'UTC-08:00',
    //       },
    //       phone: {
    //         displayName: 'Acme Inc',
    //         category: 'ENTERTAIN',
    //         description: 'Acme Inc. is a leading entertainment company.',
    //       },
    //     },
    //   },
  };
  // Conversion tracking code
  // ReactPixel.trackCustom('WhatsAppOnboardingStart', {
  //   appId: '3246686405552397',
  //   feature: 'whatsapp_embedded_signup',
  // });

  // Launch Facebook login
  // @ts-ignore
  if (FB && FB.login) {
    // callback to handle pre login task like setting background blur on onboarding model open
    preLoginHandler?.();
    // JavaScript SDK configuration and setup
    // @ts-ignore
    // FB.init({
    //   appId: '3246686405552397', // Facebook App ID
    //   cookie: true, // enable cookies
    //   xfbml: true, // parse social plugins on this page
    //   version: 'v19.0', //Graph API version
    // });
    // @ts-ignore
    FB.login(loginCallback, loginOptions);
  }
}

export { launchWhatsAppSignup };
