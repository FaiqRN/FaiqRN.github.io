
import error from './shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_trusted_origins: [],
	service_worker_options: undefined,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"en\">\n\t<head>\n\t\t<meta charset=\"utf-8\" />\n\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n\t\t<title>FaiqRN — Software Developer Portfolio</title>\n\t\t<meta\n\t\t\tname=\"description\"\n\t\t\tcontent=\"Single-page pixel art subway carriage portfolio of FaiqRN, software developer.\"\n\t\t/>\n\t\t<meta property=\"og:title\" content=\"FaiqRN — Software Developer Portfolio\" />\n\t\t<meta\n\t\t\tproperty=\"og:description\"\n\t\t\tcontent=\"Single-page pixel art subway carriage portfolio of FaiqRN, software developer.\"\n\t\t/>\n\t\t<meta property=\"og:type\" content=\"website\" />\n\t\t<meta name=\"twitter:card\" content=\"summary_large_image\" />\n\t\t" + head + "\n\t</head>\n\t<body data-sveltekit-preload-data=\"hover\">\n\t\t<div style=\"display: contents\">" + body + "</div>\n\t</body>\n</html>\n",
		error
	}
};

export async function get_hooks() {
	let handle;
	let handleFetch;
	let handleError;
	let init;
	

	let reroute;
	let transport;
	

	return {
		handle,
		handleFetch,
		handleError,
		init,
		reroute,
		transport
	};
}
