# Zonofi Chat Widget

A embeddable chat widget for integration into any HTML page.

## Quick Start

1. Build: `nx build cs-app`
2. Add to your HTML:

```html
<script>
  window.ZONOFI_WIDGET_CONFIG = {
    position: 'bottom-right',
    buttonText: '💬 Chat',
    authToken: 'your-token',
    workspaceData: {
      id: 'workspace-id',
      spaceName: 'Company',
      userId: 'user-id',
    },
  };
</script>
<script src="zonofi-chat-widget.umd.js"></script>
```

## Configuration Options

- `position`: 'bottom-right', 'bottom-left', 'top-right', 'top-left'
- `buttonText`: Custom button text
- `buttonStyle`: Custom CSS styles object
- `authToken`: Authentication token
- `workspaceData`: Workspace configuration
- `pubnubConfig`: PubNub settings for real-time chat

## Development

- Start dev server: `nx serve cs-app`
- View example: `http://localhost:4209/example.html`
