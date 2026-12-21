<script lang="ts">
	import {
		AD_POSTERS,
		ALL_OPENINGS,
		BENCH,
		CABIN_LAMPS,
		FLOOR,
		HANDRAIL_Y,
		OPENINGS,
		getStrapSway,
		PALETTE,
		POSTERS,
		SCENE_H,
		SCENE_W,
		SEAT_RECTS,
		STRAP_GRIP_PALETTE,
		STRAP_XS
	} from '$lib/sceneLayout';

	interface Props {
		scrollSec: number;
		cabinWarmGlow: number;
		joltFactor: number;
		reducedMotion: boolean;
	}

	let { scrollSec, cabinWarmGlow, joltFactor, reducedMotion }: Props = $props();
	let canvasEl = $state<HTMLCanvasElement | null>(null);

	function rectStroke(
		ctx: CanvasRenderingContext2D,
		x: number,
		y: number,
		w: number,
		h: number,
		color: string
	) {
		ctx.fillStyle = color;
		ctx.fillRect(x, y, w, 1);
		ctx.fillRect(x, y + h - 1, w, 1);
		ctx.fillRect(x, y, 1, h);
		ctx.fillRect(x + w - 1, y, 1, h);
	}

	function drawCarriageBase(ctx: CanvasRenderingContext2D) {
		ctx.clearRect(0, 0, SCENE_W, SCENE_H);

		// 1. Ceiling & upper wall background
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(0, 0, SCENE_W, 3);
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(0, 3, SCENE_W, 7);
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(0, 10, SCENE_W, 1);
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(0, 11, SCENE_W, 27);
		// Subtle horizontal molding line above doors/windows
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(0, 38, SCENE_W, 1);

		// 2. Main cabin back wall (#E8EAED bright white pillars matching reference)
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(0, 39, SCENE_W, 113);

		// Subtle horizontal wainscot/dado band on outer white wall pillars
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(38, 100, 22, 4);
		ctx.fillRect(260, 100, 22, 4);
		ctx.fillRect(38, 144, 22, 8);
		ctx.fillRect(260, 144, 22, 8);

		// 3. Left & Right Sliding Doors (NO text, NO icons, NO posters!)
		drawDoorSide(ctx, 0, OPENINGS.leftDoorSlit.x, OPENINGS.leftDoorGlass.x, 12);
		drawDoorSide(ctx, 282, OPENINGS.rightDoorSlit.x, OPENINGS.rightDoorGlass.x, 308);

		// Door inner frame shadows & crisp vertical grab bars (extended above top guard bar)
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(42, 61, 3, 69);
		rectStroke(ctx, 41, 60, 5, 71, PALETTE.dark);
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(42, 61, 1, 67);

		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(275, 61, 3, 69);
		rectStroke(ctx, 274, 60, 5, 71, PALETTE.dark);
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(275, 61, 1, 67);

		// 4. Window frames & center pillar (clear openings afterward)
		for (const win of [OPENINGS.leftWindow, OPENINGS.rightWindow]) {
			// Thick dark outer frame
			rectStroke(ctx, win.x - 2, win.y - 2, win.w + 4, win.h + 4, PALETTE.dark);
			// Inner bevel trim
			rectStroke(ctx, win.x - 1, win.y - 1, win.w + 2, win.h + 2, PALETTE.mid);
			// Bottom sill ledge
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(win.x - 3, win.y + win.h + 2, win.w + 6, 2);
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(win.x - 3, win.y + win.h + 4, win.w + 6, 1);
		}

		// Crisp bright center pillar between windows
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(158, 39, 4, 65);
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(161, 39, 1, 65);

		// 5. Cut out all 6 window/door glass openings so parallax & tunnel show cleanly
		for (const op of ALL_OPENINGS) {
			ctx.clearRect(op.x, op.y, op.w, op.h);
		}

		// Crisp 1px top inner glass shadow inside openings
		ctx.fillStyle = 'rgba(36, 39, 43, 0.25)';
		for (const op of ALL_OPENINGS) {
			ctx.fillRect(op.x, op.y, op.w, 2);
		}

		// 6. Top Ad Poster Frames (compact ABOUT ME & CV + 5 lively pixel-art subway ads!)
		for (const p of [POSTERS.about, POSTERS.cv]) {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(p.x - 1, p.y - 1, p.w + 2, p.h + 2);
			ctx.fillStyle = PALETTE.bright;
			ctx.fillRect(p.x, p.y, p.w, p.h);
		}
		drawSubwayAdPosters(ctx);

		// 7. Curved vertical side stanchion poles & horizontal guard bars (like reference)
		drawBenchStanchions(ctx, 'left');
		drawBenchStanchions(ctx, 'right');

		// 8. Long Bench with 4 empty seat cushions (NO character, NO bag!)
		drawBench(ctx);

		// 9. Expanded ventilated Floor Strip (y = 152..176, 13.6% height)
		drawFloor(ctx);

		// 10. Overhead handrail support brackets (aligned cleanly between all ad posters)
		const bracketXs = [35, 129, 189, 283];
		for (const bx of bracketXs) {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(bx - 1, 0, 4, HANDRAIL_Y + 3);
			ctx.fillStyle = PALETTE.bright;
			ctx.fillRect(bx, 0, 1, HANDRAIL_Y + 2);
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(bx + 1, 0, 1, HANDRAIL_Y + 2);
		}

		// Main horizontal handrail bar across full width
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(0, HANDRAIL_Y - 1, SCENE_W, 4);
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(0, HANDRAIL_Y, SCENE_W, 1);
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(0, HANDRAIL_Y + 1, SCENE_W, 1);
	}

	function drawSubwayAdPosters(ctx: CanvasRenderingContext2D) {
		const frame = (r: { x: number; y: number; w: number; h: number }) => {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2);
		};

		// 1. Far-left Ad: Hot Ramen Bowl Poster (w: 28)
		const rm = AD_POSTERS.ramen;
		frame(rm);
		ctx.fillStyle = '#D94B4B';
		ctx.fillRect(rm.x, rm.y, rm.w, rm.h);
		ctx.fillStyle = '#F78A68';
		ctx.fillRect(rm.x, rm.y, rm.w, 4);
		ctx.fillStyle = '#FFD54A';
		ctx.fillRect(rm.x, rm.y + rm.h - 3, rm.w, 3);
		// Steam wisps
		ctx.fillStyle = '#FFF7E0';
		ctx.fillRect(rm.x + 10, rm.y + 2, 1, 3);
		ctx.fillRect(rm.x + 14, rm.y + 1, 1, 4);
		ctx.fillRect(rm.x + 18, rm.y + 2, 1, 3);
		// Bowl & noodles
		ctx.fillStyle = '#24272B';
		ctx.fillRect(rm.x + 6, rm.y + 7, 16, 8);
		ctx.fillStyle = '#F4F6F8';
		ctx.fillRect(rm.x + 7, rm.y + 9, 14, 5);
		ctx.fillStyle = '#C0C6CC';
		ctx.fillRect(rm.x + 8, rm.y + 13, 12, 1);
		ctx.fillStyle = '#FFE45E';
		ctx.fillRect(rm.x + 7, rm.y + 7, 14, 2);
		ctx.fillStyle = '#E67E22';
		ctx.fillRect(rm.x + 9, rm.y + 8, 10, 1);
		// Green scallion & naruto dots
		ctx.fillStyle = '#3E8E41';
		ctx.fillRect(rm.x + 8, rm.y + 7, 2, 1);
		ctx.fillRect(rm.x + 16, rm.y + 7, 2, 1);
		ctx.fillStyle = '#F27999';
		ctx.fillRect(rm.x + 12, rm.y + 7, 2, 1);
		// Diagonal chopsticks
		ctx.fillStyle = '#5C3A21';
		ctx.fillRect(rm.x + 20, rm.y + 5, 5, 1);
		ctx.fillRect(rm.x + 18, rm.y + 6, 3, 1);

		// 2. Next to ABOUT ME: Mint Iced Matcha / Drink Ad (w: 32)
		const dr = AD_POSTERS.drink;
		frame(dr);
		ctx.fillStyle = '#8AD9C4';
		ctx.fillRect(dr.x, dr.y, dr.w, dr.h);
		ctx.fillStyle = '#2E8B75';
		ctx.fillRect(dr.x, dr.y + 12, dr.w, 5);
		// Cream bubble circle accent
		ctx.fillStyle = '#E8FBF5';
		ctx.fillRect(dr.x + 3, dr.y + 2, 10, 11);
		ctx.fillRect(dr.x + 2, dr.y + 4, 12, 7);
		// Iced cup with pink straw
		ctx.fillStyle = '#24272B';
		ctx.fillRect(dr.x + 5, dr.y + 5, 6, 8);
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(dr.x + 6, dr.y + 6, 4, 6);
		ctx.fillStyle = '#48B36F';
		ctx.fillRect(dr.x + 6, dr.y + 8, 4, 4);
		ctx.fillStyle = '#1E5B39';
		ctx.fillRect(dr.x + 6, dr.y + 11, 1, 1);
		ctx.fillRect(dr.x + 8, dr.y + 11, 1, 1);
		ctx.fillStyle = '#E85A8F';
		ctx.fillRect(dr.x + 8, dr.y + 2, 1, 4);
		// Graphic ad copy bars on right side
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(dr.x + 16, dr.y + 3, 13, 3);
		ctx.fillStyle = '#FFD54A';
		ctx.fillRect(dr.x + 16, dr.y + 8, 10, 2);
		ctx.fillStyle = '#E8FBF5';
		ctx.fillRect(dr.x + 16, dr.y + 13, 13, 2);
		// Sparkle pixel
		ctx.fillStyle = '#FFF9C4';
		ctx.fillRect(dr.x + 29, dr.y + 6, 2, 2);

		// 3. Center Panel: Pixel Metro Transit Map Poster (w: 48)
		const mm = AD_POSTERS.metroMap;
		frame(mm);
		ctx.fillStyle = '#F2F4F7';
		ctx.fillRect(mm.x, mm.y, mm.w, mm.h);
		// Soft top & bottom border accent stripes
		ctx.fillStyle = '#E06C75';
		ctx.fillRect(mm.x, mm.y + mm.h - 2, mm.w, 2);
		ctx.fillStyle = '#7AA2F7';
		ctx.fillRect(mm.x, mm.y, mm.w, 2);
		// Mini legend box on left
		ctx.fillStyle = '#E06C75';
		ctx.fillRect(mm.x + 2, mm.y + 4, 8, 9);
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(mm.x + 3, mm.y + 5, 6, 7);
		ctx.fillStyle = '#24272B';
		ctx.fillRect(mm.x + 4, mm.y + 6, 4, 1);
		ctx.fillRect(mm.x + 4, mm.y + 8, 3, 1);
		ctx.fillRect(mm.x + 4, mm.y + 10, 4, 1);
		// Main horizontal route line
		ctx.fillStyle = '#E06C75';
		ctx.fillRect(mm.x + 12, mm.y + 9, 34, 2);
		// Secondary green branch
		ctx.fillStyle = '#3EB489';
		ctx.fillRect(mm.x + 26, mm.y + 4, 2, 5);
		ctx.fillRect(mm.x + 26, mm.y + 4, 9, 1);
		// Station nodes & diagonal name ticks
		const nodes = [13, 19, 25, 31, 37, 43];
		for (let i = 0; i < nodes.length; i++) {
			const nx = mm.x + nodes[i];
			ctx.fillStyle = i === 3 ? '#F4B41A' : i === 4 ? '#3EB489' : '#FFFFFF';
			ctx.fillRect(nx, mm.y + 8, 3, 4);
			ctx.fillStyle = '#E06C75';
			ctx.fillRect(nx, mm.y + 8, 3, 1);
			ctx.fillRect(nx, mm.y + 11, 3, 1);
			// Slanted tiny label ticks
			ctx.fillStyle = '#24272B';
			ctx.fillRect(nx + 1, mm.y + 6, 1, 1);
			ctx.fillRect(nx + 2, mm.y + 5, 1, 1);
			ctx.fillRect(nx + 1, mm.y + 13, 1, 1);
		}

		// 4. Left of CV: Vibrant Berry Sweets / Donut & Choco Ad (w: 42)
		const sw = AD_POSTERS.sweets;
		frame(sw);
		ctx.fillStyle = '#F27999';
		ctx.fillRect(sw.x, sw.y, sw.w, sw.h);
		ctx.fillStyle = '#D94B72';
		ctx.fillRect(sw.x, sw.y + 11, sw.w, 6);
		ctx.fillStyle = '#FFE17D';
		ctx.fillRect(sw.x, sw.y, 16, sw.h);
		// Cute chocolate bar on left yellow panel
		ctx.fillStyle = '#24272B';
		ctx.fillRect(sw.x + 2, sw.y + 3, 11, 11);
		ctx.fillStyle = '#6B3E26';
		ctx.fillRect(sw.x + 3, sw.y + 4, 9, 9);
		ctx.fillStyle = '#8C583A';
		ctx.fillRect(sw.x + 4, sw.y + 5, 3, 3);
		ctx.fillRect(sw.x + 8, sw.y + 5, 3, 3);
		// Red wrapper band
		ctx.fillStyle = '#E85A8F';
		ctx.fillRect(sw.x + 3, sw.y + 9, 9, 4);
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(sw.x + 5, sw.y + 10, 5, 1);
		// Pink glazed donut / macaron on right panel
		ctx.fillStyle = '#24272B';
		ctx.fillRect(sw.x + 19, sw.y + 4, 12, 10);
		ctx.fillStyle = '#FF99B8';
		ctx.fillRect(sw.x + 20, sw.y + 5, 10, 4);
		ctx.fillStyle = '#FFF0F5';
		ctx.fillRect(sw.x + 20, sw.y + 9, 10, 1);
		ctx.fillStyle = '#D94B72';
		ctx.fillRect(sw.x + 20, sw.y + 10, 10, 3);
		// Donut sparkles & promo stripes
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(sw.x + 22, sw.y + 6, 1, 1);
		ctx.fillRect(sw.x + 27, sw.y + 7, 1, 1);
		ctx.fillRect(sw.x + 33, sw.y + 4, 7, 3);
		ctx.fillStyle = '#FFE17D';
		ctx.fillRect(sw.x + 33, sw.y + 9, 5, 2);
		ctx.fillRect(sw.x + 38, sw.y + 2, 2, 2);
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(sw.x + 33, sw.y + 13, 7, 1);

		// 5. Far-right Ad: Mt. Fuji Sky Travel Poster (w: 28)
		const tr = AD_POSTERS.travel;
		frame(tr);
		ctx.fillStyle = '#6EC1F0';
		ctx.fillRect(tr.x, tr.y, tr.w, tr.h);
		ctx.fillStyle = '#A9DCF7';
		ctx.fillRect(tr.x, tr.y + 9, tr.w, 8);
		// Golden sun
		ctx.fillStyle = '#FFD54A';
		ctx.fillRect(tr.x + 20, tr.y + 3, 5, 5);
		// Mini fluffy cloud
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(tr.x + 3, tr.y + 3, 8, 2);
		ctx.fillRect(tr.x + 5, tr.y + 2, 4, 1);
		// Snow-capped Mt. Fuji silhouette
		ctx.fillStyle = '#4A6380';
		ctx.fillRect(tr.x + 2, tr.y + 13, 22, 4);
		ctx.fillRect(tr.x + 4, tr.y + 11, 18, 2);
		ctx.fillRect(tr.x + 7, tr.y + 9, 12, 2);
		ctx.fillRect(tr.x + 10, tr.y + 7, 6, 2);
		// Crisp white snow cap
		ctx.fillStyle = '#FFFFFF';
		ctx.fillRect(tr.x + 10, tr.y + 7, 6, 2);
		ctx.fillRect(tr.x + 9, tr.y + 9, 8, 2);
		ctx.fillStyle = '#A9DCF7';
		ctx.fillRect(tr.x + 11, tr.y + 10, 1, 1);
		ctx.fillRect(tr.x + 14, tr.y + 10, 1, 1);
		// Green foothills band
		ctx.fillStyle = '#3E8E41';
		ctx.fillRect(tr.x, tr.y + 15, tr.w, 2);
	}

	function drawDoorSide(
		ctx: CanvasRenderingContext2D,
		doorX: number,
		slitX: number,
		glassX: number,
		seamX: number
	) {
		// Door recess background
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(doorX, 39, 38, 113);

		// Door leaf bevel highlights
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(doorX + 1, 40, 1, 110);
		ctx.fillRect(doorX + 36, 40, 1, 110);

		// Vertical outer/inner frame strokes
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(doorX, 39, 1, 113);
		ctx.fillRect(doorX + 37, 39, 1, 113);
		// Sliding door center seam
		ctx.fillRect(seamX, 39, 2, 113);

		// Door sill plate at bottom
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(doorX, 148, 38, 4);
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(doorX + 2, 149, 34, 2);

		// Tall glass cutouts framed cleanly
		rectStroke(ctx, glassX - 2, 48, 20, 78, PALETTE.dark);
		rectStroke(ctx, glassX - 1, 49, 18, 76, PALETTE.light);

		const slitW = OPENINGS.leftDoorSlit.w;
		rectStroke(ctx, slitX - 1, 48, slitW + 2, 78, PALETTE.dark);
	}

	function drawBenchStanchions(ctx: CanvasRenderingContext2D, side: 'left' | 'right') {
		const isLeft = side === 'left';
		// Horizontal guard bars between wall and vertical stanchion (matching reference)
		const barX = isLeft ? 45 : 265;
		const barW = 11;
		for (const by of [66, 78, 90]) {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(barX, by - 1, barW, 4);
			ctx.fillStyle = PALETTE.bright;
			ctx.fillRect(barX, by, barW, 1);
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(barX, by + 1, barW, 1);
		}

		// Curved elbow pole dropping from top rail zone down to bench armrest
		const poleX = isLeft ? 54 : 263;
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(poleX - 1, 39, 5, 76);
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(poleX, 39, 2, 76);
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(poleX + 2, 39, 1, 76);

		// Diagonal curve cap connecting toward upper wall
		const elbowX = isLeft ? 51 : 266;
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(elbowX, 41, 4, 4);
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(elbowX + 1, 42, 2, 2);
	}

	function drawBench(ctx: CanvasRenderingContext2D) {
		// Left & right stepped armrests matching reference shape
		const drawArm = (x: number, isLeft: boolean) => {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(x, 108, 10, 44);
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(x + 1, 109, 8, 42);
			// Inner bevel & rounded top lip highlight
			ctx.fillStyle = PALETTE.bright;
			ctx.fillRect(isLeft ? x + 1 : x + 7, 109, 2, 22);
			ctx.fillRect(x + 1, 109, 8, 2);
			// Side recess panel
			ctx.fillStyle = PALETTE.mid;
			ctx.fillRect(x + 2, 126, 6, 20);
			rectStroke(ctx, x + 2, 126, 6, 20, PALETTE.dark);
		};
		drawArm(BENCH.x - 10, true);
		drawArm(BENCH.x + BENCH.w, false);

		// Outer bench frame border
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(BENCH.x - 1, BENCH.y - 1, BENCH.w + 2, 48);

		// 4 Backrest cushions (#89939D mid tone, separated cleanly by #24272B seams)
		for (const seat of SEAT_RECTS) {
			ctx.fillStyle = PALETTE.mid;
			ctx.fillRect(seat.x, seat.y, seat.w, seat.h);
			// Top edge soft highlight bevel
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(seat.x + 1, seat.y + 1, seat.w - 2, 2);
			// Crisp vertical cushion seam
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(seat.x, seat.y, 1, seat.h);
			ctx.fillRect(seat.x + seat.w - 1, seat.y, 1, seat.h);
			// Horizontal seam separating backrest from seat pan
			ctx.fillRect(seat.x, seat.y + seat.h - 1, seat.w, 1);
		}

		// 4 Horizontal seat pan cushions underneath
		for (let i = 0; i < 4; i++) {
			const sx = BENCH.x + i * BENCH.cushionW;
			ctx.fillStyle = PALETTE.mid;
			ctx.fillRect(sx, BENCH.seatPanY, BENCH.cushionW, BENCH.seatPanH);
			// Front lip highlight
			ctx.fillStyle = PALETTE.light;
			ctx.fillRect(sx + 1, BENCH.seatPanY + 1, BENCH.cushionW - 2, 2);
			// Front overhang shadow
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(sx, BENCH.seatPanY + BENCH.seatPanH - 2, BENCH.cushionW, 2);
			// Divider seams aligned with backrests
			ctx.fillRect(sx, BENCH.seatPanY, 1, BENCH.seatPanH);
			ctx.fillRect(sx + BENCH.cushionW - 1, BENCH.seatPanY, 1, BENCH.seatPanH);
		}

		// Under-bench ventilation grill strip (dotted pixel slots like reference)
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(BENCH.x, BENCH.ventY, BENCH.w, BENCH.ventH);
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(BENCH.x, BENCH.ventY, BENCH.w, 1);
		ctx.fillRect(BENCH.x, BENCH.ventY + BENCH.ventH - 1, BENCH.w, 1);
		for (let vx = BENCH.x + 4; vx < BENCH.x + BENCH.w - 4; vx += 8) {
			ctx.fillRect(vx, BENCH.ventY + 2, 5, 2);
			ctx.fillRect(vx, BENCH.ventY + 6, 5, 2);
		}
	}

	function drawFloor(ctx: CanvasRenderingContext2D) {
		// Baseboard edge shadow line under doors and bench
		ctx.fillStyle = PALETTE.dark;
		ctx.fillRect(0, FLOOR.y - 1, SCENE_W, 1);

		// Main floor slab
		ctx.fillStyle = PALETTE.light;
		ctx.fillRect(0, FLOOR.y, SCENE_W, FLOOR.h);

		// Cast contact shadow band along base of bench/doors
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(0, FLOOR.y, SCENE_W, 4);

		// Bright top floor sheen band separating base shadow from walking strip
		ctx.fillStyle = PALETTE.bright;
		ctx.fillRect(0, FLOOR.y + 4, SCENE_W, 2);

		// Subtle pixel-art floor tile seams for depth and scale
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(0, FLOOR.y + 13, SCENE_W, 1);
		for (let fx = 20; fx < SCENE_W; fx += 40) {
			ctx.fillRect(fx, FLOOR.y + 6, 1, FLOOR.h - 6);
		}

		// Small floor vent grates near left & right door thresholds
		for (const gx of [10, 290]) {
			ctx.fillStyle = PALETTE.mid;
			ctx.fillRect(gx, FLOOR.y + 6, 20, 6);
			ctx.fillStyle = PALETTE.dark;
			for (let sx = gx + 2; sx < gx + 18; sx += 4) {
				ctx.fillRect(sx, FLOOR.y + 7, 2, 4);
			}
		}

		// Subtle darker bottom trim at very bottom edge
		ctx.fillStyle = PALETTE.mid;
		ctx.fillRect(0, SCENE_H - 2, SCENE_W, 2);
	}

	function drawCabinLamps(ctx: CanvasRenderingContext2D, warmGlow: number) {
		// Steady ceiling strip lamps: normal bright outside, soft warm white #FFE9A8 inside cave (zero flicker)
		for (const lamp of CABIN_LAMPS) {
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(lamp.x - 1, lamp.y - 1, lamp.w + 2, lamp.h + 2);
			ctx.fillStyle = PALETTE.bright;
			ctx.fillRect(lamp.x, lamp.y, lamp.w, lamp.h);
			if (warmGlow > 0.01) {
				ctx.save();
				ctx.globalAlpha = warmGlow;
				ctx.fillStyle = '#FFE9A8';
				ctx.fillRect(lamp.x, lamp.y, lamp.w, lamp.h);
				ctx.restore();
			}
		}
	}

	function drawHandStraps(
		ctx: CanvasRenderingContext2D,
		t: number,
		jolt: number,
		frozen: boolean
	) {
		for (let i = 0; i < STRAP_XS.length; i++) {
			const pivotX = STRAP_XS[i];
			const pivotY = HANDRAIL_Y + 2;

			// Crisp integer pixel pendulum sway synced with Character gripping hand
			const sway = getStrapSway(i, t, jolt, frozen);
			const ox = (dy: number) => Math.round((sway * dy) / 16);

			// Clip collar gripping rail (fixed to rail)
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(pivotX - 2, pivotY - 3, 4, 4);
			ctx.fillStyle = PALETTE.mid;
			ctx.fillRect(pivotX - 1, pivotY - 2, 2, 2);

			// Vertical strap belt swaying cleanly row-by-row
			for (let dy = 1; dy <= 7; dy++) {
				const sx = pivotX + ox(dy);
				ctx.fillStyle = PALETTE.dark;
				ctx.fillRect(sx - 2, pivotY + dy, 4, 1);
				ctx.fillStyle = PALETTE.bright;
				ctx.fillRect(sx - 1, pivotY + dy, 1, 1);
				ctx.fillStyle = PALETTE.light;
				ctx.fillRect(sx, pivotY + dy, 1, 1);
			}

			// Triangular handle loop shifted by crisp integer pixels at base of belt
			const hx = pivotX + ox(11);
			const hy = pivotY + 8;

			// Top neck of yellow handle grip
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(hx - 3, hy, 6, 2);
			ctx.fillStyle = STRAP_GRIP_PALETTE.highlight;
			ctx.fillRect(hx - 2, hy, 4, 1);
			ctx.fillStyle = STRAP_GRIP_PALETTE.main;
			ctx.fillRect(hx - 2, hy + 1, 4, 1);

			// Triangle sides widening down (hollow center, yellow grip ring)
			for (let row = 0; row < 5; row++) {
				const half = 2 + row;
				const rx = pivotX + ox(10 + row);
				ctx.fillStyle = PALETTE.dark;
				ctx.fillRect(rx - half - 1, hy + 2 + row, 3, 1);
				ctx.fillRect(rx + half - 1, hy + 2 + row, 3, 1);
				ctx.fillStyle = STRAP_GRIP_PALETTE.highlight;
				ctx.fillRect(rx - half, hy + 2 + row, 1, 1);
				ctx.fillStyle = STRAP_GRIP_PALETTE.main;
				ctx.fillRect(rx + half, hy + 2 + row, 1, 1);
			}

			// Flat bottom grip bar (brighter yellow where fingers wrap)
			const bx = pivotX + ox(16);
			ctx.fillStyle = PALETTE.dark;
			ctx.fillRect(bx - 7, hy + 7, 14, 3);
			ctx.fillStyle = STRAP_GRIP_PALETTE.highlight;
			ctx.fillRect(bx - 6, hy + 7, 12, 1);
			ctx.fillStyle = STRAP_GRIP_PALETTE.main;
			ctx.fillRect(bx - 6, hy + 8, 12, 1);
			ctx.fillStyle = STRAP_GRIP_PALETTE.shadow;
			ctx.fillRect(bx - 6, hy + 8, 1, 1);
			ctx.fillRect(bx + 5, hy + 8, 1, 1);
		}
	}

	let baseCache = $state<HTMLCanvasElement | null>(null);
	let lastStrapKey = '';

	function ensureBaseCache(): HTMLCanvasElement | null {
		if (baseCache) return baseCache;
		const off = document.createElement('canvas');
		off.width = SCENE_W;
		off.height = SCENE_H;
		const octx = off.getContext('2d');
		if (!octx) return null;
		octx.imageSmoothingEnabled = false;
		drawCarriageBase(octx);
		baseCache = off;
		return off;
	}

	$effect(() => {
		if (!canvasEl) return;
		const ctx = canvasEl.getContext('2d');
		if (!ctx) return;
		const cache = ensureBaseCache();
		if (!cache) return;

		const strapKey = reducedMotion
			? `frozen:${cabinWarmGlow.toFixed(2)}`
			: `${Math.round(scrollSec * 12)}:${cabinWarmGlow.toFixed(2)}:${joltFactor.toFixed(1)}`;
		if (strapKey === lastStrapKey) return;
		lastStrapKey = strapKey;

		ctx.imageSmoothingEnabled = false;
		ctx.clearRect(0, 0, SCENE_W, SCENE_H);
		ctx.drawImage(cache, 0, 0);
		const quantizedT = reducedMotion ? 0 : Math.round(scrollSec * 12) / 12;
		drawCabinLamps(ctx, cabinWarmGlow);
		drawHandStraps(ctx, quantizedT, joltFactor, reducedMotion);
	});
</script>

<canvas
	bind:this={canvasEl}
	width={SCENE_W}
	height={SCENE_H}
	class="pixelated pointer-events-none absolute inset-0 h-full w-full"
	aria-hidden="true"
></canvas>
