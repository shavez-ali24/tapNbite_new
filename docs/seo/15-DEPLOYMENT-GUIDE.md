# Release checklist for a future authorised deployment

No deployment or submission has been made. Static builds use WhatsApp for demos.

- [ ] Obtain explicit release permission. Record current live release, copy hosting rules and define rollback owner. Confirm the real host, TLS termination, apex redirects and Apache or Netlify routing support.
- [ ] Verify public number and chat contact, commercial terms, customer name permissions, screenshots, typical onboarding time and country coverage. Review every comparison against current vendor sources. Remove or revise unsupported claims.
- [ ] Configure the intended Sheets endpoint and server chat function in a protected environment. A static upload alone cannot run the function. Validate success and failure with a separate test Sheet and approved mock provider. Review access, spam limits and the model’s data handling.
- [ ] Use VITE_SITE_URL=https://tapnbite.com. For the Node callback option follow HOSTINGER.md. VITE_DEMO_PREVIEW does not enable the callback endpoint. Keep analytics false until consent, privacy and tag review are complete. Never deploy .env files, .seo, server source as static files, repository archives or docs.
- [ ] Run npm ci, npm run audit:seo, npm run test:browser and npm run lighthouse. Check dist/routes.json has staging false, no drafts and exact verification content. Use the build command without staging or review arguments.
- [ ] Protect staging with authentication. Use staging mode for isolated previews. Never expose private pages using robots rules alone.
- [ ] Publish only the approved dist output with hidden hosting files. Deploy the function separately where supported. Verify Apache AllowOverride, mod_rewrite, DirectorySlash behaviour and ErrorDocument, or Netlify clean URLs and redirects. Retain the prior version for rollback.
- [ ] At the edge force HTTPS once, avoid redirect loops behind TLS proxies, redirect www to apex and keep queries. Test /pricing.php, /digital-menu, /tools/, /compare and nested tool paths. Require one canonical destination and genuine 404 for random paths.
- [ ] Confirm verification file, canonical response headers, social cards, sitemap, robots and rendered text in a fresh browser. Run a schema validator. Inspect contact and analytics consent with test traffic isolated. If any release gate fails, restore the previous files and rules, clear the affected cache and recheck before submission.
- [ ] Only after deployment and validation follow 09. Recheck search and lead health after one day and one week.

## Compression template

Use the hosting provider’s native Brotli negotiation for HTML, JS, CSS, JSON and XML with gzip fallback. Preserve Vary: Accept-Encoding. The Apache build includes an optional deflate block. Where mod_brotli is enabled, replace the deflate block for supported clients and verify actual encoding. Do not compress already encoded images again.

```apache
<IfModule mod_brotli.c>
  AddOutputFilterByType BROTLI_COMPRESS text/html text/css application/javascript application/json application/xml
</IfModule>
```

Use year-long immutable caching only for fingerprinted files. Revalidate HTML, stable image names and sitemap after every release.
