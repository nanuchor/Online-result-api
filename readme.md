## Installation

> We recommend you use yarn

1. Install all packages

   ```bash
   yarn

   # npm install [for npm]
   ```

2. Run development server

   ```bash
   yarn serve

   # npm run start [for npm]
   ```
 

 <!-- Nginix reserve proxy config are below for multiple ports-->
 
 index index.html index.htm index.nginx-debian.html;

        server_name _;

        location ^~ /api/ {
                proxy_pass http://localhost:3000/api/;
                proxy_set_header Host $host;
                proxy_set_header X-Real-IP $remote_addr;
                proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
                proxy_set_header X-Forwarded-Proto $scheme;
        }

        location ^~ /online/ {
                proxy_pass http://localhost:2000/api/;
                proxy_set_header Host $host;
                proxy_set_header X-Real-IP $remote_addr;
                proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
                proxy_set_header X-Forwarded-Proto $scheme;
         }

         location / {
                try_files $uri $uri/ =404;
         }