export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	app_dir: "_app",
	app_path: "_app",
	assets: new Set(["assets/Pp.webp","assets/screenshots_project/Lecture_Workload_Management_System/1.webp","assets/screenshots_project/Lecture_Workload_Management_System/2.webp","assets/screenshots_project/Lecture_Workload_Management_System/3.webp","assets/screenshots_project/Lecture_Workload_Management_System/4.webp","assets/screenshots_project/Lecture_Workload_Management_System/5.webp","assets/screenshots_project/MSJ-Koperasi/1.webp","assets/screenshots_project/MSJ-Koperasi/10.webp","assets/screenshots_project/MSJ-Koperasi/11.webp","assets/screenshots_project/MSJ-Koperasi/12.webp","assets/screenshots_project/MSJ-Koperasi/13.webp","assets/screenshots_project/MSJ-Koperasi/14.webp","assets/screenshots_project/MSJ-Koperasi/15.webp","assets/screenshots_project/MSJ-Koperasi/16.webp","assets/screenshots_project/MSJ-Koperasi/17.webp","assets/screenshots_project/MSJ-Koperasi/18.webp","assets/screenshots_project/MSJ-Koperasi/19.webp","assets/screenshots_project/MSJ-Koperasi/2.webp","assets/screenshots_project/MSJ-Koperasi/20.webp","assets/screenshots_project/MSJ-Koperasi/21.webp","assets/screenshots_project/MSJ-Koperasi/22.webp","assets/screenshots_project/MSJ-Koperasi/23.webp","assets/screenshots_project/MSJ-Koperasi/24.webp","assets/screenshots_project/MSJ-Koperasi/3.webp","assets/screenshots_project/MSJ-Koperasi/4.webp","assets/screenshots_project/MSJ-Koperasi/5.webp","assets/screenshots_project/MSJ-Koperasi/6.webp","assets/screenshots_project/MSJ-Koperasi/7.webp","assets/screenshots_project/MSJ-Koperasi/8.webp","assets/screenshots_project/MSJ-Koperasi/9.webp","assets/screenshots_project/Sistem_Survey_Kepuasan_Pelanggan_Polinema/1.webp","assets/screenshots_project/Sistem_Survey_Kepuasan_Pelanggan_Polinema/2.webp","assets/screenshots_project/Sistem_Survey_Kepuasan_Pelanggan_Polinema/3.webp","assets/screenshots_project/Sistem_Survey_Kepuasan_Pelanggan_Polinema/4.webp","assets/screenshots_project/Sistem_Survey_Kepuasan_Pelanggan_Polinema/5.webp","assets/screenshots_project/zafasys/1.webp","assets/screenshots_project/zafasys/10.webp","assets/screenshots_project/zafasys/11.webp","assets/screenshots_project/zafasys/12.webp","assets/screenshots_project/zafasys/13.webp","assets/screenshots_project/zafasys/14.webp","assets/screenshots_project/zafasys/15.webp","assets/screenshots_project/zafasys/2.webp","assets/screenshots_project/zafasys/3.webp","assets/screenshots_project/zafasys/4.webp","assets/screenshots_project/zafasys/5.webp","assets/screenshots_project/zafasys/6.webp","assets/screenshots_project/zafasys/7.webp","assets/screenshots_project/zafasys/8.webp","assets/screenshots_project/zafasys/9.webp","CV_Faiq Ramzy Nabighah (English).pdf","CV_Faiq Ramzy Nabighah (Indonesia).pdf","googlea4dd0e6712c2104c.html","icon.ico","robots.txt","sitemap.xml"]),
	mime_types: {".webp":"image/webp",".pdf":"application/pdf",".html":"text/html",".ico":"image/x-icon",".txt":"text/plain",".xml":"text/xml"},
	client: {start:"_app/immutable/entry/start.Cmd3bghJ.js",app:"_app/immutable/entry/app.DIXjNL5-.js",imports:["_app/immutable/entry/start.Cmd3bghJ.js","_app/immutable/entry/payload.DSmR2FwN.js","_app/immutable/chunks/R788qrqa.js","_app/immutable/chunks/D2z_ksjI.js","_app/immutable/chunks/DNKCHwFp.js","_app/immutable/chunks/B5gSvdfF.js","_app/immutable/chunks/BzBkWlvk.js","_app/immutable/entry/app.DIXjNL5-.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
	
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
