//@ts-nocheck
import React, { useEffect } from 'react';
import './embedded-signup-screen.scss';
import { MessageCircle } from 'lucide-react';
import { useEmbeddedSignupCallbackMutation } from '@zonofi/zono-money-store';
import { useSearchParams } from 'react-router-dom';
export const EmbeddedSignupScreen: React.FC = () => {
  let facebookSDKLoaded = false;
  const [embeddedSignupCallback, embeddedSignupCallbackResponse] =
    useEmbeddedSignupCallbackMutation();
  const [searchParams] = useSearchParams();
  const esLinkId = searchParams.get('esLinkId');
  const sellerWorkspaceId = searchParams.get('sellerWorkspaceId');
  console.log('esLinkId', esLinkId);
  useEffect(() => {
    // Facebook Pixel initialization
    /* eslint-disable */
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod
          ? n.callMethod.apply(n, arguments)
          : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    })(
      window,
      document,
      'script',
      'https://connect.facebook.net/en_US/fbevents.js'
    );
    window.fbq('init', 'your-pixel-id-goes-here');
    window.fbq('track', 'PageView');

    window.fbAsyncInit = function () {
      window.FB.init({
        appId: '603092012610009',
        cookie: true,
        xfbml: true,
        version: 'v19.0',
      });

      facebookSDKLoaded = true;
    };

    (function (d, s, id) {
      var js,
        fjs = d.getElementsByTagName(s)[0];
      if (d.getElementById(id)) return;
      js = d.createElement(s);
      js.id = id;
      js.src = 'https://connect.facebook.net/en_US/sdk.js';
      fjs.parentNode.insertBefore(js, fjs);
    })(document, 'script', 'facebook-jssdk');

    window.addEventListener('message', (event) => {
      if (
        event.origin !== 'https://www.facebook.com' &&
        event.origin !== 'https://web.facebook.com'
      )
        return;
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'WA_EMBEDDED_SIGNUP') {
          console.log('message event: ', data); // remove after testing
          // your code goes here
          embeddedSignupCallback({
            sellerWorkspaceId: sellerWorkspaceId,
            event: data.event,
            esLinkID: esLinkId,
            data: {
              phone_number_id: data.phone_number_id,
              waba_id: data.waba_id,
            },
          });
        }
      } catch {
        console.log('message event: ', event.data); // remove after testing
        // your code goes here
      }
    });

    return () => {
      // Clean up the event listener on component unmount
      window.removeEventListener('message', () => {});
    };
  }, []);

  const launchWhatsAppSignup = () => {
    if (facebookSDKLoaded && typeof window.FB !== 'undefined') {
      window.fbq('trackCustom', 'WhatsAppOnboardingStart', {
        appId: '603092012610009',
        feature: 'whatsapp_embedded_signup',
      });
      window.FB.login(
        function (response) {
          console.log(response, 'response ===========>');
          embeddedSignupCallback({
            event: 'START',
            esLinkID: esLinkId,
            sellerWorkspaceId: sellerWorkspaceId,
            data: {
              phone_number_id: '',
              waba_id: '',
            },
          });
          if (response.authResponse) {
            console.log(response, 'response');
          } else {
            console.log('User cancelled login or did not fully authorize.');
          }
        },
        {
          config_id: '656976636768601',
          response_type: 'code',
          override_default_response_type: true,
          extras: {
            featureType: '',
            sessionInfoVersion: '3',
            setup: { solutionID: '973279847657464' },
          },
        }
      );
    } else {
      setTimeout(launchWhatsAppSignup, 100);
    }
  };

  return (
    <div className="app-container">
      {/* Header */}
      <header className="header">
        <div className="header__content">
          <img
            src="https://zotok.com/wp-content/uploads/2023/03/zotok-logo.png"
            alt="Zotok Logo"
            className="header__logo"
          />
        </div>
      </header>

      {/* Main Content */}
      <div className="main-content">
        <div className="card">
          {/* WhatsApp Logo */}
          <div className="card__logo-container">
            <div className="card__logo-wrapper">
              <div className="card__logo-wrapper-inner">
                <div className="card__logo">
                  <MessageCircle size={40} />
                </div>
              </div>
            </div>
          </div>

          {/* Title and Description */}
          <div className="card__title">
            <h1>WhatsApp Account Manager</h1>
            <p>You can get started to sign up with whatsapp business manager</p>
          </div>

          {/* Form */}
          <div className="card__form">
            <div className="card__form-input">
              <div className="card__form-input-prefix">
                <div className="card__form-input-prefix-initials">{'NH'}</div>
              </div>
              <div className="card__form-input-content">
                <div className="card__form-input-content-label">Firm Name</div>
                <input
                  type="text"
                  disabled
                  value={'FIrm Name'}
                  onChange={() => {}}
                  placeholder="Enter your firm name"
                />
              </div>
            </div>
          </div>

          {/* Button */}
          <button onClick={launchWhatsAppSignup} className="card__button">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};
