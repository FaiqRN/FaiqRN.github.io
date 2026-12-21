export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["assets/Pp.webp","CV_Faiq Ramzy Nabighah (Indonesia).pdf"]),
	mime_types: {".webp":"image/webp",".pdf":"application/pdf"},
	client: {start:"_app/immutable/entry/start._CPVJJfz.js",app:"_app/immutable/entry/app.Q_20BU_p.js",imports:["_app/immutable/entry/start._CPVJJfz.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/ClRITiZR.js","_app/immutable/chunks/tpq18YNz.js","_app/immutable/chunks/B5gSvdfF.js","_app/immutable/chunks/23C8o5_K.js","_app/immutable/entry/app.Q_20BU_p.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
	nodes: [
		__memo(() => import('./nodes/0.js')),
		__memo(() => import('./nodes/1.js')),
		__memo(() => import('./nodes/2.js'))
	],
	remotes: {
		
	},
	routes: [
		{
			id: "/",
			pattern: /^\/$/,
			params: [],
			page: { layouts: [0,], errors: [1,], leaf: 2 },
			endpoint: null
		}
	],
	prerendered_routes: new Set([]),
	matchers: async () => {
		return {};
	},
	server_assets: {}
}
})();
