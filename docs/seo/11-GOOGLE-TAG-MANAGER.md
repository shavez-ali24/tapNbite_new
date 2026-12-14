# GTM path

Use one web container owned by the business. A configured VITE_GTM_ID takes precedence over direct GA4. Set a Google tag for the intended stream with send_page_view false. Use a custom event trigger matching only events in 21, a GA4 event tag using the event name and data layer variables for page_location, page_referrer, percent_scrolled and approved campaign fields. Disable URL, full referrer, automatic history and form listeners. Never forward DOM text or click destinations.

Review consent initialization, deny advertising storage and require consent for analytics tags. The application delays the container until opt-in. Use Preview on an authorised test environment with no real conversions. Confirm a single network hit per action, then require owner review before publishing a version. Keep rollback version and change notes. Never load Clarity a second time through the container.
