
import error from './shared/error-template.js';

export const options = {
	app_template_contains_nonce: false,
	csp: {"mode":"auto","directives":{"upgrade-insecure-requests":false,"block-all-mixed-content":false},"reportOnly":{"upgrade-insecure-requests":false,"block-all-mixed-content":false}},
	csrf_trusted_origins: [],
	service_worker_options: undefined,
	templates: {
		app: ({ head, body, assets, nonce, env }) => "<!doctype html>\n<html lang=\"en\">\n\t<head>\n\t\t<meta charset=\"utf-8\" />\n\t\t<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n\t\t<title>Faiq Ramzy Nabighah | Full-Stack Developer Portfolio</title>\n\t\t<meta\n\t\t\tname=\"description\"\n\t\t\tcontent=\"Portfolio of Faiq Ramzy Nabighah, a full-stack developer focused on Laravel, web applications, information systems, testing, and implementation.\"\n\t\t/>\n\t\t<meta name=\"author\" content=\"Faiq Ramzy Nabighah\" />\n\t\t<meta name=\"robots\" content=\"index, follow\" />\n\t\t<meta name=\"theme-color\" content=\"#1f2937\" />\n\t\t<link rel=\"canonical\" href=\"https://faiqrn.github.io/\" />\n\t\t<link rel=\"icon\" href=\"/icon.ico\" sizes=\"any\" />\n\n\t\t<meta property=\"og:type\" content=\"website\" />\n\t\t<meta property=\"og:locale\" content=\"en_US\" />\n\t\t<meta property=\"og:site_name\" content=\"FaiqRN Portfolio\" />\n\t\t<meta property=\"og:url\" content=\"https://faiqrn.github.io/\" />\n\t\t<meta property=\"og:title\" content=\"Faiq Ramzy Nabighah | Full-Stack Developer Portfolio\" />\n\t\t<meta\n\t\t\tproperty=\"og:description\"\n\t\t\tcontent=\"Full-stack developer portfolio featuring web applications, systems implementation, and professional experience.\"\n\t\t/>\n\t\t<meta property=\"og:image\" content=\"https://faiqrn.github.io/assets/Pp.webp\" />\n\t\t<meta property=\"og:image:alt\" content=\"Portrait of Faiq Ramzy Nabighah\" />\n\n\t\t<meta name=\"twitter:card\" content=\"summary_large_image\" />\n\t\t<meta name=\"twitter:title\" content=\"Faiq Ramzy Nabighah | Full-Stack Developer Portfolio\" />\n\t\t<meta\n\t\t\tname=\"twitter:description\"\n\t\t\tcontent=\"Full-stack developer portfolio featuring web applications, systems implementation, and professional experience.\"\n\t\t/>\n\t\t<meta name=\"twitter:image\" content=\"https://faiqrn.github.io/assets/Pp.webp\" />\n\n\t\t<script type=\"application/ld+json\">\n\t\t\t{\n\t\t\t\t\"@context\": \"https://schema.org\",\n\t\t\t\t\"@type\": \"Person\",\n\t\t\t\t\"name\": \"Faiq Ramzy Nabighah\",\n\t\t\t\t\"url\": \"https://faiqrn.github.io/\",\n\t\t\t\t\"image\": \"https://faiqrn.github.io/assets/Pp.webp\",\n\t\t\t\t\"jobTitle\": \"Full-Stack Developer\",\n\t\t\t\t\"description\": \"Full-stack developer focused on Laravel, web applications, information systems, testing, and implementation.\",\n\t\t\t\t\"address\": {\n\t\t\t\t\t\"@type\": \"PostalAddress\",\n\t\t\t\t\t\"addressLocality\": \"Malang\",\n\t\t\t\t\t\"addressRegion\": \"East Java\",\n\t\t\t\t\t\"addressCountry\": \"ID\"\n\t\t\t\t},\n\t\t\t\t\"sameAs\": [\n\t\t\t\t\t\"https://github.com/FaiqRN\",\n\t\t\t\t\t\"https://linkedin.com/in/faiqramzynabighah\"\n\t\t\t\t]\n\t\t\t}\n\t\t</script>\n\t\t" + head + "\n\t</head>\n\t<body data-sveltekit-preload-data=\"hover\">\n\t\t<div style=\"display: contents\">" + body + "</div>\n\t</body>\n</html>\n",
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
