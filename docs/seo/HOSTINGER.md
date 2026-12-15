# Hostinger handoff

Use **one** archive. Neither has been uploaded. Both archives default to WhatsApp for demos. Run `npm run build:hostinger` to rebuild both archives and `npm run test:hostinger` to check the form with intercepted requests and the standalone Node server locally.

## Existing File Manager hosting

1. Back up the current public_html and hosting rules, including unrelated applications and verification files. Confirm the site is using the correct document root.
2. Use release/tapnbite-hostinger.zip. Extract in a private staging folder first. The ZIP contains the files at its root. After approval place its contents directly inside public_html, with index.html and .htaccess side by side. Keep unrelated files and reconcile custom rules before replacement. Never upload the repository, .env files, .seo or the Node archive to public_html. Remove any upload ZIP from the web root.
3. Confirm the domain has working HTTPS. Check /tools, /compare, /features, a nested calculator and /pricing.php after a refresh. Test an absent path for HTTP 404, and verify /google375971aa549f584b.html, /sitemap.xml and /robots.txt. Revert to the backup if the host rejects directives or redirects repeatedly.
4. The static package contains no form server. Check the WhatsApp link without sending a message. Confirm the mobile WhatsApp recipient. Only submit the sitemap after release validation.

[Hostinger File Manager instructions](https://www.hostinger.com/support/1869114-how-to-upload-backups-with-file-manager-in-hostinger/)

## Managed Node.js web app only

Use release/tapnbite-hostinger-node.zip in the Node.js Web App importer. It contains the prebuilt site, a dependency-free HTTP server and package.json. Choose Node 22 or later, startup file server.mjs and start command npm start. Use the host-provided PORT and enable HTTPS in hPanel. The package build command checks syntax. No server settings are needed for WhatsApp. Repeat the same route, form and verification checks.

[Hostinger Node.js instructions](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)

## Routing and lead delivery

The static build includes canonical rewrite rules and per-route directory indexes for hosts without those rules. Verify that the active web root receives the hidden .htaccess too. A directory-only server may redirect to a slash before serving the page. Require a direct 200 at each canonical path on the chosen production host. Never route unknown URLs to index.html. Purge stale HTML, old assets and cached 404s after an approved release.

The static package serves /demo-config.json with enabled false. Only the Node package implements POST /api/demo. It reads SHEET_WEBHOOK_URL and DEMO_DELIVERY_VERIFIED on the server. Keep the flag false until the intended write-only receiver, permissions and actual row delivery have been confirmed separately. The public client never needs the endpoint. See [the protocol](../google-sheet-webhook.md). Setting the flag false disables callbacks and leaves WhatsApp available.

The automated tests use fake addresses and intercepted responses. The local Node and Apache checks do not verify production delivery, CDN behaviour, analytics or search indexing. Neither archive includes the optional chat backend.
