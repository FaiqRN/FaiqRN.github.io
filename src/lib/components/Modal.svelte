<script lang="ts">
	import type { Snippet } from 'svelte';
	import { fade, scale } from 'svelte/transition';
	import { PALETTE } from '$lib/sceneLayout';

	interface Props {
		open: boolean;
		title: string;
		kicker?: string;
		onClose: () => void;
		children: Snippet;
		maxWidthClass?: string;
	}

	let {
		open,
		title,
		kicker,
		onClose,
		children,
		maxWidthClass = 'max-w-xl'
	}: Props = $props();

	let dialogEl = $state<HTMLDivElement | null>(null);
	let closeBtnEl = $state<HTMLButtonElement | null>(null);
	const titleId = `modal-title-${Math.random().toString(36).slice(2, 8)}`;

	function getFocusable(): HTMLElement[] {
		if (!dialogEl) return [];
		return Array.from(
			dialogEl.querySelectorAll<HTMLElement>(
				'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
			)
		);
	}

	function handleKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') {
			e.preventDefault();
			e.stopPropagation();
			onClose();
			return;
		}
		if (e.key === 'Tab') {
			const focusables = getFocusable();
			if (focusables.length === 0) return;
			const first = focusables[0];
			const last = focusables[focusables.length - 1];
			if (e.shiftKey && document.activeElement === first) {
				e.preventDefault();
				last.focus();
			} else if (!e.shiftKey && document.activeElement === last) {
				e.preventDefault();
				first.focus();
			}
		}
	}

	$effect(() => {
		if (open) {
			// Move focus into the dialog once rendered
			queueMicrotask(() => {
				closeBtnEl?.focus();
			});
		}
	});
</script>

<svelte:window onkeydown={handleKeydown} />

{#if open}
	<div
		transition:fade={{ duration: 140 }}
		class="fixed inset-0 z-50 flex items-center justify-center p-4"
		style="background:rgba(36, 39, 43, 0.78);"
		role="presentation"
		onclick={(e) => {
			if (e.target === e.currentTarget) onClose();
		}}
	>
		<div
			bind:this={dialogEl}
			transition:scale={{ start: 0.94, duration: 150 }}
			role="dialog"
			aria-modal="true"
			aria-labelledby={titleId}
			class={`pixel-scroll relative flex max-h-[88dvh] w-full flex-col overflow-y-auto border-4 ${maxWidthClass}`}
			style={`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.bright};box-shadow:0 0 0 4px ${PALETTE.dark};`}
		>
			<!-- Modal Header -->
			<div
				class="flex items-start justify-between gap-4 border-b-4 px-5 py-4"
				style={`background:${PALETTE.mid};color:${PALETTE.dark};border-color:${PALETTE.dark};`}
			>
				<div class="min-w-0">
					{#if kicker}
						<p class="m-0 text-xs font-semibold tracking-[0.08em] uppercase">{kicker}</p>
					{/if}
					<h2 id={titleId} class="m-0 text-2xl font-bold leading-tight">{title}</h2>
				</div>
				<button
					bind:this={closeBtnEl}
					type="button"
					class="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center border-2 text-lg font-bold transition-colors duration-100"
					style={`background:${PALETTE.dark};color:${PALETTE.bright};border-color:${PALETTE.dark};`}
					aria-label="Close modal"
					onclick={onClose}
				>
					X
				</button>
			</div>

			<!-- Modal Body -->
			<div class="px-5 py-5 text-base leading-relaxed">
				{@render children()}
			</div>
		</div>
	</div>
{/if}
