// DVK and Co. — API endpoint configuration
// TODO: Set VITE_APPS_SCRIPT_URL in your .env file to the deployed Google Apps Script URL.
//       Without it, form submissions will be silently swallowed in development mode.
const ENDPOINT = import.meta.env.VITE_APPS_SCRIPT_URL || '';

if (!ENDPOINT) {
  // eslint-disable-next-line no-console
  console.warn(
    '[DVK] VITE_APPS_SCRIPT_URL is not set. ' +
    'Form submissions will not be sent. ' +
    'Copy .env.example to .env and set the URL.'
  );
}

export { ENDPOINT };
