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
	client: {start:"_app/immutable/entry/start.Cmd3bghJ.js",app:"_app/immutable/entry/app.IBkqbdgo.js",imports:["_app/immutable/entry/start.Cmd3bghJ.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/D2z_ksjI.js","_app/immutable/chunks/DNKCHwFp.js","_app/immutable/chunks/B5gSvdfF.js","_app/immutable/chunks/BzBkWlvk.js","_app/immutable/entry/app.IBkqbdgo.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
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
