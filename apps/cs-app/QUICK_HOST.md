# Quick Hosting Guide

## 🚀 Fastest Hosting Options

### Option 1: Netlify (Drag & Drop - 2 minutes)

1. Go to [netlify.com](https://netlify.com)
2. Drag your `dist/apps/cs-app/` folder to Netlify
3. Get your URL: `https://your-site-name.netlify.app`
4. Your widget is now available at:
   ```
   https://your-site-name.netlify.app/zonofi-chat-widget.umd.js
   ```

### Option 2: GitHub Pages (Free)

1. Create a new GitHub repository
2. Upload `zonofi-chat-widget.umd.js` to the repo
3. Enable GitHub Pages in repository settings
4. Your widget URL:
   ```
   https://username.github.io/repo-name/zonofi-chat-widget.umd.js
   ```

### Option 3: Vercel (Free)

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel dist/apps/cs-app/`
3. Get your deployment URL
4. Widget available at: `https://your-deployment.vercel.app/zonofi-chat-widget.umd.js`

## 📋 Embed Code for Customers

Once hosted, customers use this code:

```html
<!-- Minimal Setup -->
<script>
  window.ZONOFI_WIDGET_CONFIG = {
    position: 'bottom-right',
    buttonText: '💬 Chat',
    // Add your auth tokens here
  };
</script>
<script src="https://YOUR-DOMAIN.com/zonofi-chat-widget.umd.js"></script>
```

## ✅ What's Included

- ✅ **CSS automatically injected** - No separate CSS file needed
- ✅ **Self-contained bundle** - One file includes everything
- ✅ **Cross-domain compatible** - Works on any website
- ✅ **Mobile responsive** - Adapts to screen size

## 🧪 Test Your Hosted Widget

Replace `YOUR-DOMAIN.com` with your actual domain and test:

```html
<!DOCTYPE html>
<html>
  <head>
    <title>Widget Test</title>
  </head>
  <body>
    <h1>Test Page</h1>
    <script>
      window.ZONOFI_WIDGET_CONFIG = {
        buttonText: '💬 Test Chat',
        buttonStyle: { backgroundColor: '#28a745' },
      };
    </script>
    <script src="https://YOUR-DOMAIN.com/zonofi-chat-widget.umd.js"></script>
  </body>
</html>
```
