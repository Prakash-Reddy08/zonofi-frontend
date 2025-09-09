# Hosting Guide for Zonofi Chat Widget

## 🚀 Hosting Options

### Option 1: CDN Hosting (Recommended)

#### Popular CDN Services:

- **AWS CloudFront + S3**
- **Cloudflare**
- **jsDelivr** (for public repos)
- **Netlify**
- **Vercel**

#### Steps:

1. Upload files to your CDN:

   - `zonofi-chat-widget.umd.js`
   - `zonofi-chat-widget.css`

2. Get the CDN URLs:

   ```
   https://your-cdn.com/zonofi-chat-widget.umd.js
   https://your-cdn.com/zonofi-chat-widget.css
   ```

3. Embed code for customers:
   ```html
   <script>
     window.ZONOFI_WIDGET_CONFIG = {
       authToken: 'customer-specific-token',
       workspaceData: {
         /* customer data */
       },
     };
   </script>
   <script src="https://your-cdn.com/zonofi-chat-widget.umd.js"></script>
   ```

### Option 2: Self-Hosted Server

#### Requirements:

- Web server (Apache, Nginx, etc.)
- HTTPS certificate (required for modern browsers)
- CORS headers configured

#### Server Configuration:

**Nginx Example:**

```nginx
server {
    listen 443 ssl;
    server_name widget.yourcompany.com;

    # SSL configuration
    ssl_certificate /path/to/certificate.crt;
    ssl_certificate_key /path/to/private.key;

    # CORS headers
    add_header Access-Control-Allow-Origin *;
    add_header Access-Control-Allow-Methods "GET, OPTIONS";
    add_header Access-Control-Allow-Headers "Content-Type";

    # Serve widget files
    location /zonofi-chat-widget.umd.js {
        root /var/www/widget;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location /zonofi-chat-widget.css {
        root /var/www/widget;
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**Apache Example:**

```apache
<VirtualHost *:443>
    ServerName widget.yourcompany.com
    DocumentRoot /var/www/widget

    # SSL configuration
    SSLEngine on
    SSLCertificateFile /path/to/certificate.crt
    SSLCertificateKeyFile /path/to/private.key

    # CORS headers
    Header always set Access-Control-Allow-Origin "*"
    Header always set Access-Control-Allow-Methods "GET, OPTIONS"
    Header always set Access-Control-Allow-Headers "Content-Type"

    # Cache headers
    <FilesMatch "\.(js|css)$">
        ExpiresActive On
        ExpiresDefault "access plus 1 year"
        Header set Cache-Control "public, immutable"
    </FilesMatch>
</VirtualHost>
```

### Option 3: GitHub Pages (Free)

1. Create a new repository or use existing one
2. Upload widget files to a `widget/` folder
3. Enable GitHub Pages
4. Access at: `https://username.github.io/repo/widget/zonofi-chat-widget.umd.js`

### Option 4: Netlify (Free Tier Available)

1. Drag and drop your `dist/apps/cs-app/` folder to Netlify
2. Get your deployment URL
3. Access widget at: `https://your-site.netlify.app/zonofi-chat-widget.umd.js`

## 🔧 Deployment Script

Create an automated deployment script:

```bash
#!/bin/bash
# deploy-widget.sh

echo "Building widget..."
yarn nx build cs-app

echo "Uploading to CDN..."
# Example for AWS S3
aws s3 cp dist/apps/cs-app/zonofi-chat-widget.umd.js s3://your-bucket/
aws s3 cp dist/apps/cs-app/zonofi-chat-widget.css s3://your-bucket/

# Invalidate CDN cache
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"

echo "Widget deployed successfully!"
echo "Embed code:"
echo '<script src="https://your-cdn.com/zonofi-chat-widget.umd.js"></script>'
```

## 📋 Customer Integration

### Simple Integration:

```html
<!-- Minimal setup -->
<script>
  window.ZONOFI_WIDGET_CONFIG = {
    authToken: 'customer-auth-token',
    workspaceData: {
      id: 'workspace-id',
      spaceName: 'Customer Company',
      userId: 'user-id',
    },
  };
</script>
<script src="https://your-cdn.com/zonofi-chat-widget.umd.js"></script>
```

### Advanced Integration:

```html
<!-- Full configuration -->
<script>
  window.ZONOFI_WIDGET_CONFIG = {
    position: 'bottom-right',
    buttonText: '💬 Need Help?',
    buttonStyle: {
      backgroundColor: '#007bff',
      borderRadius: '25px',
    },
    authToken: 'customer-auth-token',
    refreshToken: 'customer-refresh-token',
    workspaceData: {
      id: 'workspace-id',
      spaceName: 'Customer Company',
      userId: 'user-id',
    },
    pubnubConfig: {
      publishKey: 'pub-key',
      subscribeKey: 'sub-key',
    },
  };
</script>
<script src="https://your-cdn.com/zonofi-chat-widget.umd.js"></script>
```

## 🔒 Security Considerations

1. **HTTPS Only**: Always serve over HTTPS
2. **Token Management**: Use short-lived tokens
3. **CORS**: Configure proper CORS headers
4. **CSP**: Ensure Content Security Policy allows your widget
5. **Versioning**: Use versioned URLs for updates

## 📊 Monitoring & Analytics

### Track Widget Usage:

```javascript
// Add to your widget config
window.ZONOFI_WIDGET_CONFIG = {
  // ... other config
  onLoad: function () {
    // Track widget loaded
    gtag('event', 'widget_loaded');
  },
  onChatOpen: function () {
    // Track chat opened
    gtag('event', 'chat_opened');
  },
};
```

### Performance Monitoring:

- Monitor bundle size and load times
- Use CDN analytics
- Track error rates

## 🚀 Production Checklist

- [ ] Widget files uploaded to CDN/server
- [ ] HTTPS enabled
- [ ] CORS headers configured
- [ ] Cache headers set (1 year for static assets)
- [ ] Gzip compression enabled
- [ ] Error monitoring setup
- [ ] Documentation provided to customers
- [ ] Test integration on sample customer site
