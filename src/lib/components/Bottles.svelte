<script lang="ts">
	import { FLOOR_BOTTLES, computeBottlePose } from '$lib/bottles';
	import { PALETTE, SCENE_H, SCENE_W } from '$lib/sceneLayout';

	interface Props {
		scrollSec: number;
		joltFactor: number;
		reducedMotion: boolean;
	}

	let { scrollSec, joltFactor, reducedMotion }: Props = $props();

	let poses = $derived(
		FLOOR_BOTTLES.map((b) => ({
			bottle: b,
			pose: computeBottlePose(b, scrollSec, joltFactor, reducedMotion)
		}))
	);
</script>

<div class="pointer-events-none absolute inset-0" aria-hidden="true">
	{#each poses as { bottle, pose } (bottle.id)}
		<!-- Fixed anchor at baseX; pure compositor transform (translate3d + rotate) drives rolling motion -->
		<div
			class="absolute will-change-transform"
			style={`left:${(((bottle.baseX - bottle.width / 2) / SCENE_W) * 100).toFixed(4)}%;top:${(((bottle.y - bottle.height) / SCENE_H) * 100).toFixed(4)}%;width:${((bottle.width / SCENE_W) * 100).toFixed(4)}%;height:${((bottle.height / SCENE_H) * 100).toFixed(4)}%;transform-origin:50% 60%;transform:translate3d(${((pose.offsetX / bottle.width) * 100).toFixed(2)}%, 0, 0);`}
		>
			<!-- Subtle pixel contact shadow grounded directly beneath sprite -->
			<div
				class="absolute right-[4%] bottom-[-8%] left-[4%] h-[22%]"
				style={`background:${PALETTE.dark};opacity:0.35;`}
			></div>

			<div
				class="relative h-full w-full will-change-transform"
				style={`transform:rotate(${pose.angleDeg.toFixed(1)}deg);`}
			>
				{#if bottle.brand === 'coca-cola'}
					<!-- Lying Coca-Cola bottle (dark cola, crimson label, white ribbon, red cap) -->
					<svg viewBox="0 0 14 7" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="0" y="2" width="1" height="3" fill={PALETTE.dark} />
						<rect x="1" y="1" width="9" height="5" fill={PALETTE.dark} />
						<rect x="10" y="2" width="3" height="3" fill={PALETTE.dark} />
						<!-- Dark cola glass body -->
						<rect x="2" y="2" width="7" height="3" fill="#4A1C16" />
						<rect x="2" y="2" width="7" height="1" fill="#7C3428" />
						<rect x="10" y="3" width="2" height="1" fill="#63261D" />
						<!-- Iconic red label with white ribbon stripe -->
						<rect x="4" y="2" width="4" height="3" fill="#D62828" />
						<rect x="4" y="3" width="4" height="1" fill="#FFFFFF" />
						<rect x="5" y="2" width="2" height="1" fill="#EF4444" />
						<!-- Red cap -->
						<rect x="12" y="2" width="1" height="3" fill="#D62828" />
						<rect x="12" y="2" width="1" height="1" fill="#FCA5A5" />
						<!-- Crisp glass highlight -->
						<rect x="2" y="2" width="1" height="1" fill="#FFFFFF" />
					</svg>
				{:else if bottle.brand === 'mountain-dew'}
					<!-- Lying Mountain Dew bottle (bright lime-green body, neon label, red accent, green cap) -->
					<svg viewBox="0 0 14 7" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="0" y="2" width="1" height="3" fill={PALETTE.dark} />
						<rect x="1" y="1" width="9" height="5" fill={PALETTE.dark} />
						<rect x="10" y="2" width="3" height="3" fill={PALETTE.dark} />
						<!-- Bright green translucent plastic -->
						<rect x="2" y="2" width="7" height="3" fill="#3F7D20" />
						<rect x="2" y="2" width="7" height="1" fill="#80B918" />
						<rect x="10" y="3" width="2" height="1" fill="#55A630" />
						<!-- Neon lime & red label band -->
						<rect x="4" y="2" width="4" height="3" fill="#9EF01A" />
						<rect x="5" y="3" width="2" height="1" fill="#D62828" />
						<rect x="4" y="4" width="4" height="1" fill="#1F510D" />
						<!-- Bright green cap -->
						<rect x="12" y="2" width="1" height="3" fill="#55A630" />
						<rect x="12" y="2" width="1" height="1" fill="#CCFF33" />
						<rect x="2" y="2" width="1" height="1" fill="#ECFFB8" />
					</svg>
				{:else if bottle.brand === 'pepsi'}
					<!-- Lying Pepsi can (royal blue, red & white stripe, silver rims) -->
					<svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="1" y="0" width="8" height="6" fill={PALETTE.dark} />
						<rect x="0" y="1" width="1" height="4" fill={PALETTE.dark} />
						<rect x="9" y="1" width="1" height="4" fill={PALETTE.dark} />
						<!-- Blue aluminum body -->
						<rect x="2" y="1" width="6" height="4" fill="#0052A5" />
						<rect x="2" y="1" width="6" height="1" fill="#2563EB" />
						<rect x="2" y="4" width="6" height="1" fill="#003066" />
						<!-- Red/white logo band -->
						<rect x="4" y="1" width="2" height="1" fill="#E31837" />
						<rect x="4" y="2" width="2" height="1" fill="#FFFFFF" />
						<rect x="4" y="3" width="2" height="1" fill="#003066" />
						<!-- Silver rims -->
						<rect x="1" y="1" width="1" height="4" fill="#D1D5DB" />
						<rect x="8" y="1" width="1" height="4" fill="#9CA3AF" />
						<rect x="0" y="2" width="1" height="2" fill="#E5E7EB" />
					</svg>
				{:else if bottle.brand === 'redbull'}
					<!-- Lying Red Bull can (silver & blue split panels, red stripe & gold accent) -->
					<svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="1" y="0" width="8" height="6" fill={PALETTE.dark} />
						<rect x="0" y="1" width="1" height="4" fill={PALETTE.dark} />
						<rect x="9" y="1" width="1" height="4" fill={PALETTE.dark} />
						<!-- Classic blue/silver diagonal split -->
						<rect x="2" y="1" width="3" height="2" fill="#1D4ED8" />
						<rect x="5" y="1" width="3" height="2" fill="#E5E7EB" />
						<rect x="2" y="3" width="3" height="2" fill="#CBD5E1" />
						<rect x="5" y="3" width="3" height="2" fill="#1E3A8A" />
						<!-- Tiny red bull + gold sun dot -->
						<rect x="4" y="2" width="2" height="1" fill="#DC2626" />
						<rect x="4" y="3" width="1" height="1" fill="#F59E0B" />
						<!-- Silver rims -->
						<rect x="1" y="1" width="1" height="4" fill="#F3F4F6" />
						<rect x="8" y="1" width="1" height="4" fill="#94A3B8" />
						<rect x="0" y="2" width="1" height="2" fill="#FFFFFF" />
					</svg>
				{:else if bottle.brand === 'fanta'}
					<!-- Crushed Fanta can (vibrant orange body, blue accent stripe, white shine) -->
					<svg viewBox="0 0 9 5" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="1" y="0" width="7" height="5" fill={PALETTE.dark} />
						<rect x="0" y="1" width="1" height="3" fill={PALETTE.dark} />
						<rect x="8" y="1" width="1" height="3" fill={PALETTE.dark} />
						<!-- Vibrant orange body -->
						<rect x="1" y="1" width="7" height="3" fill="#F97316" />
						<rect x="2" y="1" width="5" height="1" fill="#FDBA74" />
						<rect x="1" y="3" width="7" height="1" fill="#C2410C" />
						<!-- Blue brand mark + dent crease -->
						<rect x="3" y="2" width="2" height="1" fill="#0284C7" />
						<rect x="5" y="2" width="1" height="1" fill="#FFFFFF" />
						<rect x="6" y="1" width="1" height="2" fill="#9A3412" />
						<!-- Silver end edge -->
						<rect x="0" y="1" width="1" height="2" fill="#E5E7EB" />
					</svg>
				{:else}
					<!-- Lying Sprite can (fresh emerald/lime green, yellow lemon accent, white stripe) -->
					<svg viewBox="0 0 10 6" class="pixelated h-full w-full" shape-rendering="crispEdges">
						<rect x="1" y="0" width="8" height="6" fill={PALETTE.dark} />
						<rect x="0" y="1" width="1" height="4" fill={PALETTE.dark} />
						<rect x="9" y="1" width="1" height="4" fill={PALETTE.dark} />
						<!-- Crisp green body -->
						<rect x="2" y="1" width="6" height="4" fill="#16A34A" />
						<rect x="2" y="1" width="6" height="1" fill="#4ADE80" />
						<rect x="2" y="4" width="6" height="1" fill="#14532D" />
						<!-- Lemon-yellow + white logo pixels -->
						<rect x="4" y="2" width="3" height="1" fill="#FFFFFF" />
						<rect x="5" y="3" width="2" height="1" fill="#FACC15" />
						<!-- Silver rims -->
						<rect x="1" y="1" width="1" height="4" fill="#D1D5DB" />
						<rect x="8" y="1" width="1" height="4" fill="#9CA3AF" />
						<rect x="0" y="2" width="1" height="2" fill="#E5E7EB" />
					</svg>
				{/if}
			</div>
		</div>
	{/each}
</div>
