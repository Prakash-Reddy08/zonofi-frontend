# Zonofi Chat Widget - Deployment Guide

## 🎉 Build Success!

Your chat widget has been successfully built and is ready for deployment.

## 📦 Generated Files

The build created these files in `dist/apps/cs-app/`:

- **`zonofi-chat-widget.umd.js`** (38MB) - Main widget bundle (UMD format)
- **`zonofi-chat-widget.es.js`** (192B) - ES module entry point
- **`zonofi-chat-widget.css`** (16MB) - Widget styles
- **`example.html`** - Demo page

## 🚀 Deployment Steps

### 1. Upload to CDN/Server

Upload these files to your web server or CDN:

- `zonofi-chat-widget.umd.js`
- `zonofi-chat-widget.css`

### 2. Integration Code

Add this to any HTML page where you want the chat widget:

```html
<!-- Zonofi Chat Widget Configuration -->
<script>
  window.ZONOFI_WIDGET_CONFIG = {
    position: 'bottom-right',
    buttonText: '💬 Need Help?',
    authToken: 'YOUR_AUTH_TOKEN',
    refreshToken: 'YOUR_REFRESH_TOKEN',
    workspaceData: {
      id: 'your-workspace-id',
      spaceName: 'Your Company',
      userId: 'your-user-id',
    },
    pubnubConfig: {
      publishKey: 'your-pubnub-publish-key',
      subscribeKey: 'your-pubnub-subscribe-key',
    },
  };
</script>

<!-- Zonofi Chat Widget Script -->
<script src="https://your-domain.com/zonofi-chat-widget.umd.js"></script>
```

### 3. Customization Options

```javascript
window.ZONOFI_WIDGET_CONFIG = {
  // Position
  position: 'bottom-right', // 'bottom-left', 'top-right', 'top-left'

  // Styling
  buttonText: '💬 Chat',
  buttonStyle: {
    backgroundColor: '#007bff',
    borderRadius: '25px',
    padding: '12px 20px',
  },

  // Layout
  zIndex: 9999,
  popupPlacement: 'top-end',

  // Required: Authentication
  authToken: 'your-jwt-token',
  refreshToken: 'your-refresh-token',

  // Required: Workspace
  workspaceData: {
    id: 'workspace-id',
    spaceName: 'Company Name',
    userId: 'user-id',
  },

  // Required: PubNub
  pubnubConfig: {
    publishKey: 'pub-key',
    subscribeKey: 'sub-key',
  },
};
```

## 🧪 Testing

1. **Local Testing**: Open `http://localhost:4209/example.html`
2. **Production Testing**: Upload files and test on your domain

## 📊 Bundle Size Notes

The bundle is large (38MB) because it includes:

- React and all dependencies
- Your entire simulator component
- All styling and assets

For production, consider:

- Enabling gzip compression on your server
- Using a CDN for faster delivery
- Lazy loading if the widget isn't immediately needed

## 🎯 Next Steps

Your chat widget is now ready to be embedded on any website!

Simply replace the demo configuration with your actual:

- Authentication tokens
- Workspace data
- PubNub configuration

The widget will automatically initialize when the page loads.
