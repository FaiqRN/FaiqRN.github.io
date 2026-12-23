<script lang="ts">
	import { asset } from '$app/paths';
	import { PALETTE } from '$lib/sceneLayout';

	interface Props {
		src?: string;
		alt?: string;
	}

	let { src = asset('assets/Pp.webp'), alt = 'Profile photo' }: Props = $props();
</script>

<div class="photo-slot float-left mr-4 mb-3 w-[112px] sm:w-[148px]">
	<div
		class="relative flex aspect-[15/16] w-full items-center justify-center overflow-hidden border-2"
		style={`background:${PALETTE.dark};border-color:${PALETTE.mid};`}
	>
		{#if src}
			<img
				{src}
				{alt}
				draggable="false"
				oncontextmenu={(event) => event.preventDefault()}
				ondragstart={(event) => event.preventDefault()}
				class="block h-full w-full object-cover"
			/>
		{:else}
			<div
				class="flex h-full w-full flex-col items-center justify-center gap-2 p-2 select-none"
				aria-label="Photo placeholder"
			>
				<svg
					viewBox="0 0 24 24"
					class="pixelated h-11 w-11 shrink-0 sm:h-14 sm:w-14"
					shape-rendering="crispEdges"
					aria-hidden="true"
				>
					<rect x="2" y="2" width="20" height="20" fill={PALETTE.dark} />
					<rect x="9" y="5" width="6" height="6" fill={PALETTE.mid} />
					<rect x="10" y="6" width="4" height="4" fill={PALETTE.light} />
					<rect x="6" y="13" width="12" height="7" fill={PALETTE.mid} />
					<rect x="7" y="14" width="10" height="5" fill={PALETTE.light} />
				</svg>
				<span
					class="text-[10px] font-bold leading-none tracking-[0.08em] uppercase"
					style={`color:${PALETTE.mid};`}
				>
					Photo
				</span>
			</div>
		{/if}
	</div>
</div>
