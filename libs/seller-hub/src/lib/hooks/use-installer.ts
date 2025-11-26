import { useState, useEffect, useRef } from 'react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function useInstaller() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const canInstallRef = useRef(false);
  const [platform, setPlatform] = useState('unknown'); // ios | chromium | firefox | standalone | unsupported

  useEffect(() => {
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIos = /iphone|ipad|ipod/.test(userAgent);
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true;

    // Detect Chromium
    const isChromium =
      window.matchMedia('(display-mode: browser)').matches &&
      'onbeforeinstallprompt' in window;

    // Detect Firefox (basic)
    const isFirefox = userAgent.includes('firefox');

    if (isStandalone) {
      setPlatform('standalone');
      canInstallRef.current = false;
      return;
    }

    if (isChromium) {
      const handleBeforeInstallPrompt = (e: Event) => {
        e.preventDefault();
        setDeferredPrompt(e as BeforeInstallPromptEvent);
        canInstallRef.current = true;
        setPlatform('chromium');
      };

      window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      return () => {
        window.removeEventListener(
          'beforeinstallprompt',
          handleBeforeInstallPrompt
        );
      };
    }

    if (isFirefox) {
      setPlatform('firefox');
      canInstallRef.current = true; // Show custom guide
      return;
    }

    if (isIos) {
      setPlatform('ios');
      canInstallRef.current = true; // Show custom guide
      return;
    }

    setPlatform('unsupported');
    canInstallRef.current = false;
    return;
  }, []);

  const promptInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    canInstallRef.current = false;
    return choice;
  };

  const handleInstall = async () => {
    if (platform === 'chromium' && promptInstall) {
      await promptInstall();
    } else if (platform === 'firefox') {
      alert(
        'To install this app:\n\n1. Tap the browser menu (three dots).\n2. Choose "Install" or "Add to Home Screen".'
      );
    } else if (platform === 'ios') {
      alert(
        'To install this app:\n\n1. Tap the Share button in Safari (bottom toolbar).\n2. Scroll down and tap "Add to Home Screen".'
      );
    } else {
      alert('This device or browser does not support installing this PWA.');
    }
  };

  return {
    canInstall: canInstallRef.current,
    handleInstall,
  };
}
