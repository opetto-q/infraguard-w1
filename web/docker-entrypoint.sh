#!/bin/sh

# check if required environment variable is set
: "${QUOTES_URL:?QUOTES_URL environment variable is required}"

# extract api hostname and port from the URL
API_HOST=$(echo "$QUOTES_URL" | sed -E 's|^https?://([^/:]+).*|\1|')
API_PORT=$(echo "$QUOTES_URL" | sed -E 's|^https?://[^/:]+:([0-9]+).*|\1|')

# generate nginx configuration
cat > /etc/nginx/conf.d/default.conf <<EOF
server {
    # listen on port 3000
    listen 3000;

    # set frontend build directory
    root /usr/share/nginx/html;

    # set default page
    index index.html;

    # forward api requests to the quotes-api container
    location /api/ {
        # remove /api prefix from the request path
        rewrite ^/api/(.*)$ /\$1 break;

        # forward the request to the api service
        proxy_pass http://${API_HOST}:${API_PORT};
    }

    # handle frontend requests
    location / {
        # serve requested files or fall back to index.html
        try_files \$uri \$uri/ /index.html;
    }
}
EOF

# start nginx in the foreground
exec nginx -g "daemon off;"