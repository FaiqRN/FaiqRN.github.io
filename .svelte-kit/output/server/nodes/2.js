

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/pages/_page.svelte.js')).default;
export const imports = ["_app/immutable/nodes/2.vai_td-r.js","_app/immutable/chunks/DNKCHwFp.js","_app/immutable/chunks/B5gSvdfF.js","_app/immutable/entry/payload.DSmR2FwN.js"];
export const stylesheets = ["_app/immutable/assets/2.DzoLIKyX.css"];
export const fonts = [];
