# Hostinger handoff

Use **one** archive. Neither has been uploaded. The ordinary dist folder remains in local test mode. Run `npm run build:hostinger` to rebuild both archives and `npm run test:hostinger` to check the form with intercepted requests and the standalone Node server locally.

## Existing File Manager hosting

1. Back up the current public_html and hosting rules, including unrelated applications and verification files. Confirm the site is using the correct document root.
2. Use release/tapnbite-hostinger.zip. Extract in a private staging folder first. The ZIP contains the files at its root. After approval place its contents directly inside public_html, with index.html and .htaccess side by side. Keep unrelated files and reconcile custom rules before replacement. Never upload the repository, .env files, .seo or the Node archive to public_html. Remove any upload ZIP from the web root.
3. Confirm the domain has working HTTPS. Check /tools, /compare, /features, a nested calculator and /pricing.php after a refresh. Test an absent path for HTTP 404, and verify /google375971aa549f584b.html, /sitemap.xml and /robots.txt. Revert to the backup if the host rejects directives or redirects repeatedly.
4. With separate permission, test a clearly marked demo request and check receipt in the intended Sheet. Confirm the mobile WhatsApp recipient. Only submit the sitemap after release validation.

[Hostinger File Manager instructions](https://www.hostinger.com/support/1869114-how-to-upload-backups-with-file-manager-in-hostinger/)

## Managed Node.js web app only

Use release/tapnbite-hostinger-node.zip in the Node.js Web App importer. It contains the prebuilt site, a dependency-free HTTP server and package.json. Choose Node 22 or later, startup file server.mjs and start command npm start. Use the host-provided PORT and enable HTTPS in hPanel. The package build command checks syntax. No source build or server secrets are required. Repeat the same route, form and verification checks.

[Hostinger Node.js instructions](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/)

## Behaviour and limits

Phone, email and WhatsApp links work on all origins. Both archives enable live demo submissions only on https://tapnbite.com. Other origins simulate form submissions. The contact form preserves the existing direct public Apps Script endpoint. The endpoint can be read by visitors on the live site. Ensure it accepts writes only, validates input and has appropriate abuse controls. The packaging command requires VITE_SHEET_WEBHOOK_URL in the local build environment. Keep private credentials out of every VITE setting.

The local browser test simulates Sheet failure and success, intercepts WhatsApp, and never contacts a customer or Google. Live Sheet permissions and Hostinger-specific behaviour remain unverified. Analytics stays disabled until real IDs and consent settings are configured and the archives are rebuilt. Chatbot hosting was excluded from this task. The existing widget remains and needs its existing /api/chat backend for live replies. Draft articles and regional research remain excluded.
