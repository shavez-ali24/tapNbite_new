# Session recording review

Create a project only after authorisation. Use the public project identifier in VITE_CLARITY_ID. Enable strict masking before recording, exclude internal testers and confirm the applicable disclosure, opt-in and retention rules. Review [masking](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-masking) and [consent v2](https://learn.microsoft.com/en-us/clarity/setup-and-installation/clarity-consent-api-v2).

The loader is off by default, skips initial query and hash URLs, and starts only after opt-in. Forms, article search and chat use masking attributes. Use synthetic values to inspect recordings before enabling broad collection. If any typed values, contact details or identifying URLs appear, disable the project and resolve masking. Keep recording disabled where selective consent is required until separate controls have been approved.
