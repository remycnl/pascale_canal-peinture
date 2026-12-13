<script setup>
import { reactive, ref, watch } from "vue";

const model = defineModel({ type: String, default: "" });

// width : taille de la toile à l'échelle (50 cm = 100 %)
const formats = [
	{ label: "30 × 30 cm", price: "150 €", width: "60%" },
	{ label: "40 × 40 cm", price: "200 €", width: "80%" },
	{ label: "50 × 50 cm", price: "250 €", width: "100%" },
];

const CUSTOM = "Autre format";
const selected = ref("");
const size = reactive({ width: "", height: "" });

// Chiffres uniquement
const onSizeInput = (event, side) => {
	event.target.value = event.target.value.replace(/\D/g, "");
	size[side] = event.target.value;
};

// Un second clic désélectionne
const toggle = (value) => {
	selected.value = selected.value === value ? "" : value;
};

watch([selected, size], () => {
	const { width, height } = size;
	model.value =
		selected.value === CUSTOM && (width || height)
			? `${CUSTOM} (${width || "?"} × ${height || "?"} cm)`
			: selected.value;
});
</script>

<template>
	<section
		class="bg-white/5 backdrop-blur-sm p-6 md:p-10 xl:p-16 rounded-xl border border-white/10 lg:mx-6">
		<fieldset>
			<legend class="text-xl md:text-2xl font-apercuBold mb-6 md:mb-10">
				Formats et tarifs
			</legend>

			<!-- Liste sur mobile, toiles côte à côte à partir de sm -->
			<div
				class="flex flex-col gap-3 sm:grid sm:grid-cols-3 sm:gap-4 lg:gap-6 max-w-3xl mx-auto">
				<button
					v-for="format in formats"
					:key="format.label"
					type="button"
					:aria-pressed="selected === format.label"
					@click="toggle(format.label)"
					class="group flex items-center gap-4 p-3 sm:flex-col sm:gap-0 sm:p-4 rounded-xl border cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
					:class="
						selected === format.label
							? 'border-white/70 bg-white/10'
							: 'border-white/10 hover:border-white/40'
					">
					<span
						class="flex h-16 w-16 shrink-0 items-center justify-center sm:items-end sm:h-auto sm:w-full sm:aspect-square"
						aria-hidden="true">
						<span
							class="block aspect-square rounded-sm border shadow-[5px_5px_0_rgba(255,255,255,0.12)] transition-colors duration-300"
							:class="
								selected === format.label
									? 'bg-white/90 border-white'
									: 'bg-white/5 border-white/40 group-hover:bg-white/15'
							"
							:style="{ width: format.width }"></span>
					</span>

					<span
						class="flex flex-1 items-center justify-between gap-3 sm:w-full sm:flex-col sm:gap-1 sm:mt-5">
						<span class="whitespace-nowrap text-base md:text-lg text-white/70">
							{{ format.label }}
						</span>
						<span
							class="whitespace-nowrap text-2xl lg:text-3xl xl:text-4xl font-apercuBold">
							{{ format.price }}
						</span>
					</span>
				</button>
			</div>

			<div class="max-w-3xl mx-auto">
				<button
					type="button"
					:aria-pressed="selected === CUSTOM"
					@click="toggle(CUSTOM)"
					class="w-full mt-3 sm:mt-6 border-2 border-dashed rounded-xl p-4 md:p-5 text-base md:text-xl cursor-pointer transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
					:class="
						selected === CUSTOM
							? 'border-white bg-white/10'
							: 'border-white/30 hover:border-white/60'
					">
					Un autre format ? Sur demande
				</button>

				<Transition name="reveal">
					<div
						v-if="selected === CUSTOM"
						role="group"
						aria-labelledby="custom-size-label"
						class="mt-5 text-center">
						<p id="custom-size-label" class="text-base md:text-lg text-white/60">
							Dimensions souhaitées (facultatif)
						</p>
						<div
							class="flex items-center justify-center gap-3 md:gap-5 text-lg md:text-2xl">
							<template
								v-for="(label, side) in { width: 'Largeur', height: 'Hauteur' }"
								:key="side">
								<span v-if="side === 'height'" aria-hidden="true">×</span>
								<input
									:value="size[side]"
									@input="onSizeInput($event, side)"
									@keydown.enter.prevent
									type="text"
									inputmode="numeric"
									maxlength="3"
									:placeholder="label"
									:aria-label="`${label} en cm`"
									class="w-full min-w-0 max-w-32 bg-transparent border-b border-white/30 py-3 md:py-4 text-center text-white focus:outline-none focus:border-white" />
							</template>
							<span>cm</span>
						</div>
					</div>
				</Transition>
			</div>
		</fieldset>
	</section>
</template>

<style scoped>
.reveal-enter-active,
.reveal-leave-active {
	transition:
		opacity 0.25s ease,
		transform 0.25s ease;
}

.reveal-enter-from,
.reveal-leave-to {
	opacity: 0;
	transform: translateY(-8px);
}
</style>