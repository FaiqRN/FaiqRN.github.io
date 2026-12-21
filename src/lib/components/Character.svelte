<script lang="ts">
	import {
		CHARACTER_ANCHOR_X,
		CHARACTER_FOOT_Y,
		computeCharacterPose,
		type CharacterPose
	} from '$lib/character';
	import { SCENE_H, SCENE_W } from '$lib/sceneLayout';
	import type { TunnelLightingState } from '$lib/types';

	interface Props {
		mode: 'body' | 'glow';
		scrollSec: number;
		joltFactor: number;
		reducedMotion: boolean;
		tunnel: TunnelLightingState;
	}

	let { mode, scrollSec, joltFactor, reducedMotion, tunnel }: Props = $props();
	let canvasEl = $state<HTMLCanvasElement | null>(null);
	let lastRenderKey = '';

	const CHAR = {
		outline: '#14161A',
		hairBase: '#191C22',
		hairMid: '#2D323B',
		hairHi: '#474E5A',
		skinBase: '#F2C6A5',
		skinHi: '#FFE2CC',
		skinShade: '#C98E6C',
		shirtBase: '#F2F4F7',
		shirtHi: '#FFFFFF',
		shirtFold: '#CDD4DF',
		shirtShade: '#94A0B0',
		packDark: '#183B2A',
		packMid: '#24543A',
		packHi: '#3D7652',
		belt: '#16181E',
		buckle: '#9BA4B2',
		pantsDark: '#1A1D24',
		pantsMid: '#2C313C',
		pantsHi: '#3C4352',
		pantsDeep: '#101216',
		shoeDark: '#16181E',
		shoeHi: '#363C4A',
		phoneBody: '#1D4ED8',
		phoneEdge: '#0F255E',
		phoneScreen: '#DBEAFE',
		phoneCore: '#FFFFFF'
	} as const;

	function drawPixelLine(
		ctx: CanvasRenderingContext2D,
		x0: number,
		y0: number,
		x1: number,
		y1: number,
		thickness: number,
		color: string
	) {
		const dx = x1 - x0;
		const dy = y1 - y0;
		const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
		const half = Math.floor(thickness / 2);
		ctx.fillStyle = color;
		for (let i = 0; i <= steps; i++) {
			const px = Math.round(x0 + (dx * i) / steps);
			const py = Math.round(y0 + (dy * i) / steps);
			ctx.fillRect(px - half, py - half, thickness, thickness);
		}
	}

	function drawCharacterBody(ctx: CanvasRenderingContext2D, pose: CharacterPose) {
		const cx = CHARACTER_ANCHOR_X;
		const footY = CHARACTER_FOOT_Y;
		const torsoX = cx + pose.bodySwayX;
		const hipX = cx + pose.hipSwayX;
		const by = pose.bobY;

		// Soft contact shadow directly under both shoes on carriage floor
		ctx.fillStyle = 'rgba(20, 22, 26, 0.28)';
		ctx.fillRect(cx - 10, footY - 1, 20, 3);
		ctx.fillRect(cx - 8, footY + 2, 16, 1);

		// --- 1. Backpack behind torso (peeking cleanly on viewer's right edge) ---
		const packX = torsoX + 5;
		const packY = 75 + by;
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(packX + 1, packY, 8, 27);
		ctx.fillRect(packX + 2, packY + 2, 8, 23);
		ctx.fillStyle = CHAR.packDark;
		ctx.fillRect(packX + 1, packY + 1, 7, 24);
		ctx.fillRect(packX + 2, packY + 3, 7, 20);
		ctx.fillStyle = CHAR.packMid;
		ctx.fillRect(packX + 2, packY + 4, 5, 16);
		ctx.fillStyle = CHAR.packHi;
		ctx.fillRect(packX + 6, packY + 5, 1, 12);

		// --- 2. Right arm (viewer's left) raised up gripping the swaying yellow handle ---
		const shX = torsoX - 7;
		const shY = 78 + by;
		const elX = pose.elbowX;
		const elY = pose.elbowY;
		const gx = pose.gripX;
		const gy = pose.gripY;

		// Upper sleeve (shoulder -> elbow) with rolled cuff
		drawPixelLine(ctx, shX, shY, elX, elY, 8, CHAR.outline);
		drawPixelLine(ctx, shX, shY, elX, elY, 6, CHAR.shirtBase);
		drawPixelLine(ctx, shX, shY - 1, elX, elY - 1, 2, CHAR.shirtHi);
		// Rolled white sleeve cuff at elbow
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(elX - 3, elY - 3, 6, 4);
		ctx.fillStyle = CHAR.shirtFold;
		ctx.fillRect(elX - 2, elY - 2, 4, 2);
		ctx.fillStyle = CHAR.shirtHi;
		ctx.fillRect(elX - 2, elY - 2, 3, 1);

		// Bare forearm (elbow -> yellow handle grip bar)
		drawPixelLine(ctx, elX, elY - 2, gx, gy + 3, 6, CHAR.outline);
		drawPixelLine(ctx, elX, elY - 2, gx, gy + 3, 4, CHAR.skinBase);
		drawPixelLine(ctx, elX - 1, elY - 2, gx - 1, gy + 3, 1, CHAR.skinHi);
		drawPixelLine(ctx, elX + 1, elY - 2, gx + 1, gy + 3, 1, CHAR.skinShade);

		// --- 3. Black slacks (anchored at feet, gently swaying at hips) ---
		const legTop = 101 + by;
		const legBot = footY - 5; // 155
		const legSpan = legBot - legTop;
		for (let y = legTop; y <= legBot; y++) {
			const frac = (y - legTop) / Math.max(1, legSpan);
			const legWidth = y > legBot - 7 ? 5 : 6;
			const legSpread = y < legTop + 10 ? 5 : y < legBot - 6 ? 6 : 5;
			const leftCenter = Math.round((hipX - 3) * (1 - frac) + (cx - legSpread) * frac);
			const rightCenter = Math.round((hipX + 4) * (1 - frac) + (cx + legSpread) * frac);

			for (const center of [leftCenter, rightCenter]) {
				const leftEdge = center - Math.floor(legWidth / 2);

				ctx.fillStyle = CHAR.outline;
				ctx.fillRect(leftEdge - 1, y, legWidth + 2, 1);
				ctx.fillStyle = CHAR.pantsDark;
				ctx.fillRect(leftEdge, y, legWidth, 1);
				ctx.fillStyle = CHAR.pantsMid;
				ctx.fillRect(leftEdge + 1, y, 2, 1);
				ctx.fillStyle = CHAR.pantsHi;
				if (y > legTop + 6 && y < legBot - 8) {
					ctx.fillRect(leftEdge + 2, y, 1, 1);
				}
			}
		}

		// Slight trouser cuff hem over shoes
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(cx - 6, legBot, 5, 2);
		ctx.fillRect(cx + 1, legBot, 5, 2);
		ctx.fillStyle = CHAR.pantsDark;
		ctx.fillRect(cx - 5, legBot, 3, 1);
		ctx.fillRect(cx + 2, legBot, 3, 1);

		// --- 4. Black shoes planted firmly on floor ---
		// Viewer-left shoe (slightly angled left like reference image)
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(cx - 10, footY - 3, 9, 3);
		ctx.fillRect(cx - 8, footY - 6, 7, 4);
		ctx.fillStyle = CHAR.shoeDark;
		ctx.fillRect(cx - 9, footY - 2, 7, 1);
		ctx.fillRect(cx - 7, footY - 5, 5, 3);
		ctx.fillStyle = CHAR.shoeHi;
		ctx.fillRect(cx - 8, footY - 3, 4, 1);
		ctx.fillStyle = CHAR.pantsDeep;
		ctx.fillRect(cx - 9, footY - 1, 7, 1);

		// Viewer-right shoe (facing forward)
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(cx + 1, footY - 6, 7, 6);
		ctx.fillRect(cx, footY - 3, 9, 3);
		ctx.fillStyle = CHAR.shoeDark;
		ctx.fillRect(cx + 2, footY - 5, 5, 4);
		ctx.fillRect(cx + 1, footY - 2, 7, 1);
		ctx.fillStyle = CHAR.shoeHi;
		ctx.fillRect(cx + 2, footY - 4, 4, 1);
		ctx.fillStyle = CHAR.pantsDeep;
		ctx.fillRect(cx + 1, footY - 1, 7, 1);

		// --- 5. Belt with silver buckle ---
		const beltY = 98 + by;
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(hipX - 8, beltY, 16, 3);
		ctx.fillStyle = CHAR.belt;
		ctx.fillRect(hipX - 7, beltY + 1, 14, 1);
		ctx.fillStyle = CHAR.buckle;
		ctx.fillRect(hipX - 1, beltY, 3, 3);
		ctx.fillStyle = CHAR.belt;
		ctx.fillRect(hipX, beltY + 1, 1, 1);

		// --- 6. White collared shirt torso ---
		const shirtTop = 76 + by;
		const shirtBot = beltY - 1;
		for (let y = shirtTop; y <= shirtBot; y++) {
			const frac = (y - shirtTop) / Math.max(1, shirtBot - shirtTop);
			const rx = Math.round(torsoX * (1 - frac) + hipX * frac);
			const w = y < shirtTop + 4 ? 15 : 17;
			const left = rx - Math.floor(w / 2);

			ctx.fillStyle = CHAR.outline;
			ctx.fillRect(left - 1, y, w + 2, 1);
			ctx.fillStyle = CHAR.shirtBase;
			ctx.fillRect(left, y, w, 1);

			// Side fold shading & front highlight
			ctx.fillStyle = CHAR.shirtShade;
			ctx.fillRect(left, y, 2, 1);
			ctx.fillRect(left + w - 2, y, 2, 1);
			ctx.fillStyle = CHAR.shirtFold;
			ctx.fillRect(left + 2, y, 1, 1);
			ctx.fillRect(left + w - 4, y, 1, 1);
			ctx.fillStyle = CHAR.shirtHi;
			ctx.fillRect(rx - 3, y, 3, 1);
			ctx.fillRect(rx + 1, y, 2, 1);
		}
		// Crisp shirt creases at waist tuck
		ctx.fillStyle = CHAR.shirtFold;
		ctx.fillRect(hipX - 3, shirtBot - 2, 1, 2);
		ctx.fillRect(hipX + 2, shirtBot - 2, 1, 2);
		ctx.fillStyle = CHAR.shirtShade;
		ctx.fillRect(hipX, shirtTop + 5, 1, shirtBot - shirtTop - 4); // button placket

		// Backpack front shoulder straps over white shirt
		for (let y = shirtTop; y <= shirtTop + 13; y++) {
			const frac = (y - shirtTop) / 14;
			const rx = Math.round(torsoX * (1 - frac) + hipX * frac);
			ctx.fillStyle = CHAR.packDark;
			ctx.fillRect(rx - 5, y, 2, 1);
			ctx.fillRect(rx + 3, y, 2, 1);
			ctx.fillStyle = CHAR.packHi;
			ctx.fillRect(rx - 4, y, 1, 1);
			ctx.fillRect(rx + 4, y, 1, 1);
		}

		// Neck & shirt collar V-neck
		const neckX = torsoX;
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(neckX - 3, shirtTop - 2, 6, 4);
		ctx.fillStyle = CHAR.skinShade;
		ctx.fillRect(neckX - 2, shirtTop - 1, 4, 2);
		ctx.fillStyle = CHAR.skinBase;
		ctx.fillRect(neckX - 1, shirtTop + 1, 2, 2);
		// Collar flaps
		ctx.fillStyle = CHAR.shirtHi;
		ctx.fillRect(neckX - 4, shirtTop, 3, 3);
		ctx.fillRect(neckX + 1, shirtTop, 3, 3);
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(neckX - 4, shirtTop + 3, 2, 1);
		ctx.fillRect(neckX + 2, shirtTop + 3, 2, 1);

		// --- 7. Left arm (viewer's right) holding smartphone across chest ---
		const lShX = torsoX + 7;
		const lShY = 79 + by;
		const lElX = torsoX + 8;
		const lElY = 92 + by;
		const phoneX = torsoX - 1;
		const phoneY = 85 + by;

		// Left sleeve down to elbow
		drawPixelLine(ctx, lShX, lShY, lElX, lElY, 6, CHAR.outline);
		drawPixelLine(ctx, lShX, lShY, lElX, lElY, 4, CHAR.shirtBase);
		drawPixelLine(ctx, lShX + 1, lShY, lElX + 1, lElY, 1, CHAR.shirtHi);
		drawPixelLine(ctx, lShX - 1, lShY + 2, lElX - 1, lElY, 1, CHAR.shirtFold);

		// Left bare forearm bent inward up to phone
		drawPixelLine(ctx, lElX - 1, lElY - 1, phoneX + 2, phoneY + 2, 5, CHAR.outline);
		drawPixelLine(ctx, lElX - 1, lElY - 1, phoneX + 2, phoneY + 2, 3, CHAR.skinBase);
		drawPixelLine(ctx, lElX - 1, lElY - 2, phoneX + 2, phoneY + 1, 1, CHAR.skinHi);

		// Smartphone angled upward toward face
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(phoneX - 4, phoneY - 1, 7, 4);
		ctx.fillStyle = CHAR.phoneEdge;
		ctx.fillRect(phoneX - 3, phoneY, 5, 2);
		ctx.fillStyle = CHAR.phoneBody;
		ctx.fillRect(phoneX - 3, phoneY, 4, 1);
		// Glowing screen edge peeking along top of tilted phone
		ctx.fillStyle = pose.phoneGlowOn ? CHAR.phoneCore : '#93C5FD';
		ctx.fillRect(phoneX - 3, phoneY - 1, 4, 1);

		// Left hand fingers cradling phone
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(phoneX, phoneY, 4, 4);
		ctx.fillStyle = CHAR.skinBase;
		ctx.fillRect(phoneX + 1, phoneY + 1, 2, 2);
		ctx.fillStyle = CHAR.skinHi;
		ctx.fillRect(phoneX, phoneY + 1, 1, 1);

		// --- 8. Head tilted down looking at phone, with subtle left/right head turn ---
		const ht = pose.headTurn; // -1 left, 0 center, 1 right
		const hx = torsoX + ht;
		const hy = 60 + by;

		// Jaw / lower face (tilted down, slightly tucked under messy bangs)
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(hx - 4, hy + 10, 8, 5);
		ctx.fillRect(hx - 3, hy + 14, 6, 2);
		ctx.fillStyle = CHAR.skinShade;
		ctx.fillRect(hx - 3, hy + 10, 6, 2); // shadow cast by bangs
		ctx.fillStyle = CHAR.skinBase;
		ctx.fillRect(hx - 3, hy + 12, 6, 2);
		ctx.fillRect(hx - 2, hy + 14, 4, 1);
		ctx.fillStyle = CHAR.skinHi;
		// Subtle nose/cheek lit side shifting with head turn
		ctx.fillRect(hx - 1 + ht, hy + 12, 2, 2);

		// Messy dark hair crown & jagged anime silhouette (matching reference image)
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(hx - 6, hy + 1, 12, 10);
		ctx.fillRect(hx - 8, hy + 4, 16, 6);
		ctx.fillRect(hx - 5, hy, 10, 3);
		// Natural messy cowlick & choppy side spikes shifting with head turn
		ctx.fillRect(hx - 3 + ht, hy - 2, 2, 2);
		ctx.fillRect(hx + 2 + ht, hy - 1, 2, 2);
		ctx.fillRect(hx - 9, hy + 6, 2, 2);
		ctx.fillRect(hx - 8, hy + 9, 2, 2);
		ctx.fillRect(hx + 7, hy + 6, 2, 2);
		ctx.fillRect(hx + 6, hy + 9, 2, 2);

		// Hair base fill
		ctx.fillStyle = CHAR.hairBase;
		ctx.fillRect(hx - 5, hy + 2, 10, 8);
		ctx.fillRect(hx - 7, hy + 5, 14, 4);
		ctx.fillRect(hx - 4, hy + 1, 8, 2);
		ctx.fillRect(hx - 2 + ht, hy - 1, 1, 2);

		// Choppy messy bangs draped down across eyes (tapered inward so cheeks peek gently)
		ctx.fillStyle = CHAR.hairBase;
		ctx.fillRect(hx - 5, hy + 9, 2, 3);
		ctx.fillRect(hx - 3, hy + 10, 2, 3);
		ctx.fillRect(hx, hy + 10, 2, 3);
		ctx.fillRect(hx + 3, hy + 9, 2, 3);
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(hx - 4, hy + 12, 1, 1);
		ctx.fillRect(hx - 2, hy + 13, 1, 1);
		ctx.fillRect(hx + 1, hy + 13, 1, 1);
		ctx.fillRect(hx + 4, hy + 12, 1, 1);

		// Soft hair crown texture & highlight band (tracks head turn)
		ctx.fillStyle = CHAR.hairMid;
		ctx.fillRect(hx - 4 + ht, hy + 3, 7, 2);
		ctx.fillRect(hx - 5 + ht, hy + 5, 3, 2);
		ctx.fillRect(hx + 2 + ht, hy + 5, 3, 2);
		ctx.fillStyle = CHAR.hairHi;
		ctx.fillRect(hx - 3 + ht, hy + 3, 2, 1);
		ctx.fillRect(hx + 1 + ht, hy + 3, 2, 1);

		// --- 9. Right hand knuckles gripping OVER the yellow handle bar (drawn last so fingers wrap in front) ---
		ctx.fillStyle = CHAR.outline;
		ctx.fillRect(gx - 3, gy - 1, 6, 4);
		ctx.fillStyle = CHAR.skinBase;
		ctx.fillRect(gx - 2, gy, 4, 2);
		ctx.fillStyle = CHAR.skinHi;
		ctx.fillRect(gx - 2, gy, 4, 1);
		// Tiny finger dividers for realistic grip detail
		ctx.fillStyle = CHAR.skinShade;
		ctx.fillRect(gx - 1, gy + 1, 1, 1);
		ctx.fillRect(gx + 1, gy + 1, 1, 1);
	}

	function drawPhoneFaceGlow(ctx: CanvasRenderingContext2D, pose: CharacterPose) {
		if (!pose.phoneGlowOn) return;

		const torsoX = CHARACTER_ANCHOR_X + pose.bodySwayX;
		const by = pose.bobY;
		const ht = pose.headTurn;
		const hx = torsoX + ht;
		const hy = 60 + by;
		const phoneX = torsoX - 1;
		const phoneY = 85 + by;

		// 1. Crisp expanding pixel-art light cone upward from phone screen to face
		// Outer cool-blue ambient cone
		ctx.fillStyle = 'rgba(130, 195, 255, 0.13)';
		const coneTop = hy + 10;
		const coneBot = phoneY - 1;
		const coneH = coneBot - coneTop;
		for (let i = 0; i <= coneH; i++) {
			const y = coneBot - i;
			const frac = i / Math.max(1, coneH);
			const halfW = Math.round(2 + frac * 5.5);
			const cx = Math.round(phoneX - 1 + frac * (ht + 1));
			ctx.fillRect(cx - halfW, y, halfW * 2 + 1, 1);
		}

		// Inner brighter blue-white cone core
		ctx.fillStyle = 'rgba(219, 238, 255, 0.20)';
		for (let i = 0; i <= coneH; i++) {
			const y = coneBot - i;
			const frac = i / Math.max(1, coneH);
			const halfW = Math.round(1 + frac * 3);
			const cx = Math.round(phoneX - 1 + frac * (ht + 1));
			ctx.fillRect(cx - halfW, y, halfW * 2 + 1, 1);
		}

		// 2. Subtle cool-white screen bounce illuminating chin, jaw, bangs edge, neck & collar
		//    while keeping the warm peach skin tone clearly readable inside the dark cave
		ctx.fillStyle = 'rgba(255, 232, 212, 0.52)';
		ctx.fillRect(hx - 2, hy + 12, 4, 2); // warmly lit lower cheeks
		ctx.fillStyle = 'rgba(224, 242, 254, 0.65)';
		ctx.fillRect(hx - 2, hy + 14, 4, 1); // bright chin facing phone screen
		ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
		ctx.fillRect(hx - 1 + ht, hy + 14, 2, 1); // crispest chin/nose highlight
		// Cool blue rim light along underside of dark messy bangs
		ctx.fillStyle = 'rgba(147, 197, 253, 0.48)';
		ctx.fillRect(hx - 4, hy + 11, 2, 1);
		ctx.fillRect(hx - 1, hy + 12, 2, 1);
		ctx.fillRect(hx + 2, hy + 11, 2, 1);

		// Neck & shirt collar catching gentle upward bounce
		ctx.fillStyle = 'rgba(191, 219, 254, 0.36)';
		ctx.fillRect(torsoX - 2, 75 + by, 4, 2);
		ctx.fillRect(torsoX - 3, 77 + by, 6, 1);
		ctx.fillStyle = 'rgba(147, 197, 253, 0.22)';
		ctx.fillRect(torsoX - 3, 78 + by, 6, 2);

		// Phone-holding fingers lit by screen
		ctx.fillStyle = 'rgba(219, 234, 254, 0.60)';
		ctx.fillRect(phoneX, phoneY, 2, 2);

		// 3. Glowing phone screen source pixels (brightest focal point)
		ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
		ctx.fillRect(phoneX - 4, phoneY - 2, 6, 3);
		ctx.fillStyle = CHAR.phoneScreen;
		ctx.fillRect(phoneX - 3, phoneY - 1, 4, 2);
		ctx.fillStyle = CHAR.phoneCore;
		ctx.fillRect(phoneX - 3, phoneY - 1, 3, 1);
	}

	$effect(() => {
		if (!canvasEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;

		// Match CarriageCanvas's exact 12Hz quantization so hand grip and yellow strap stay pixel-locked
		const quantizedT = reducedMotion ? 0 : Math.round(scrollSec * 12) / 12;
		const pose = computeCharacterPose(quantizedT, joltFactor, reducedMotion, tunnel);
		const renderKey = `${mode}:${pose.gripX}:${pose.bodySwayX}:${pose.hipSwayX}:${pose.bobY}:${pose.headTurn}:${pose.phoneGlowOn ? 1 : 0}`;
		if (renderKey === lastRenderKey) return;
		lastRenderKey = renderKey;

		ctx.imageSmoothingEnabled = false;
		ctx.clearRect(0, 0, SCENE_W, SCENE_H);

		if (mode === 'body') {
			drawCharacterBody(ctx, pose);
		} else {
			drawPhoneFaceGlow(ctx, pose);
		}
	});
</script>

<canvas
	bind:this={canvasEl}
	width={SCENE_W}
	height={SCENE_H}
	class="pixelated pointer-events-none absolute inset-0 h-full w-full"
	data-testid={mode === 'body' ? 'character-body' : 'phone-face-glow'}
	aria-hidden="true"
></canvas>
