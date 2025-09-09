import * as ReactDOM from 'react-dom/client';
import AppWidget from './app/app-widget';
import { WidgetConfig } from './types/widget';

// Global widget class
class ChatWidget {
  private root: ReactDOM.Root | null = null;
  private container: HTMLElement | null = null;
  private config: WidgetConfig;

  constructor(config: WidgetConfig = {}) {
    this.config = {
      containerId: 'zonofi-chat-widget',
      position: 'bottom-right',
      theme: 'light',
      zIndex: 9999,
      ...config,
    };
  }

  init() {
    // Inject CSS styles
    this.injectStyles();

    // Create container if it doesn't exist
    this.container = document.getElementById(this.config.containerId!);

    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = this.config.containerId!;
      document.body.appendChild(this.container);
    }

    // Apply container styles for positioning
    this.applyContainerStyles();

    // Render the React app
    this.root = ReactDOM.createRoot(this.container);
    this.root.render(<AppWidget config={this.config} />);
  }

  private injectStyles() {
    // Check if styles are already injected
    if (document.getElementById('zonofi-widget-styles')) return;

    const styleElement = document.createElement('style');
    styleElement.id = 'zonofi-widget-styles';
    styleElement.textContent = `
      /* Zonofi Chat Widget Styles */
      #zonofi-chat-widget {
        all: initial;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif !important;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
        box-sizing: border-box;
      }
      
      #zonofi-chat-widget * {
        box-sizing: border-box;
      }
      
      .zonofi-widget-container {
        position: fixed;
        pointer-events: none;
        z-index: ${this.config.zIndex};
      }
      
      .zonofi-widget-container button {
        pointer-events: auto !important;
        position: fixed !important;
        background-color: #007bff !important;
        color: white !important;
        border: none !important;
        border-radius: 50px !important;
        padding: 12px 24px !important;
        font-size: 14px !important;
        font-weight: 500 !important;
        cursor: pointer !important;
        box-shadow: 0 4px 12px rgba(0, 123, 255, 0.3) !important;
        transition: all 0.3s ease !important;
        z-index: ${this.config.zIndex! + 1} !important;
        text-transform: none !important;
        min-width: auto !important;
        font-family: inherit !important;
      }
      
      .zonofi-widget-container button:hover {
        transform: scale(1.05) !important;
        box-shadow: 0 6px 16px rgba(0, 123, 255, 0.4) !important;
      }
      
      .zonofi-widget-container button:focus {
        outline: 2px solid rgba(0, 123, 255, 0.5) !important;
        outline-offset: 2px !important;
      }
      
      .zonofi-chat-popup {
        z-index: ${this.config.zIndex! + 2} !important;
        pointer-events: auto !important;
        font-family: inherit !important;
        animation: zonofi-fade-in 0.2s ease-out !important;
      }
      
      .zonofi-chat-popup > div {
        background-color: white !important;
        border-radius: 12px !important;
        box-shadow: 0 8px 32px rgba(0, 0, 0, 0.12) !important;
        overflow: hidden !important;
        max-width: 400px !important;
        max-height: 600px !important;
        border: 1px solid rgba(0, 0, 0, 0.08) !important;
      }
      
      @keyframes zonofi-fade-in {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
      }
      
      @media (max-width: 768px) {
        .zonofi-widget-container button {
          padding: 10px 20px !important;
          font-size: 13px !important;
        }
        
        .zonofi-chat-popup > div {
          max-width: calc(100vw - 30px) !important;
          max-height: calc(100vh - 100px) !important;
        }
      }
    `;

    document.head.appendChild(styleElement);
  }

  private applyContainerStyles() {
    if (!this.container) return;

    // Reset and isolate styles
    this.container.style.cssText = `
      position: fixed;
      z-index: ${this.config.zIndex};
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      pointer-events: none;
    `;

    // Position the container based on config
    switch (this.config.position) {
      case 'bottom-right':
        this.container.style.bottom = '20px';
        this.container.style.right = '20px';
        break;
      case 'bottom-left':
        this.container.style.bottom = '20px';
        this.container.style.left = '20px';
        break;
      case 'top-right':
        this.container.style.top = '20px';
        this.container.style.right = '20px';
        break;
      case 'top-left':
        this.container.style.top = '20px';
        this.container.style.left = '20px';
        break;
    }
  }

  destroy() {
    if (this.root) {
      this.root.unmount();
      this.root = null;
    }
    if (this.container && this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
      this.container = null;
    }
  }
}

// Make it globally available
declare global {
  interface Window {
    ZonofiChatWidget: typeof ChatWidget;
    zonofiWidget?: ChatWidget;
  }
}

// Auto-initialize if config is provided
if (typeof window !== 'undefined') {
  window.ZonofiChatWidget = ChatWidget;

  // Auto-init if there's a global config
  if (
    (window as unknown as { ZONOFI_WIDGET_CONFIG?: WidgetConfig })
      .ZONOFI_WIDGET_CONFIG
  ) {
    const widget = new ChatWidget(
      (
        window as unknown as { ZONOFI_WIDGET_CONFIG: WidgetConfig }
      ).ZONOFI_WIDGET_CONFIG
    );
    widget.init();
    window.zonofiWidget = widget;
  }
}

export default ChatWidget;
