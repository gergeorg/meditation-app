<script setup lang="ts">
	import IconAlarming from './icon/IconAlarming.vue';
	import IconCalmly from './icon/IconCalmly.vue';
	import IconFocused from './icon/IconFocused.vue';
	import IconRelaxed from './icon/IconRelaxed.vue';
</script>

<template>
	<ul class="feelings-list">
		<li>
			<button class="button">
				<div class="icon">
					<IconCalmly />
				</div>
				<span class="text">Спокойно</span>
			</button>
		</li>

		<li>
			<button class="button">
				<div class="icon">
					<IconRelaxed />
				</div>
				<span class="text">Расслабленно</span>
			</button>
		</li>

		<li>
			<button class="button">
				<div class="icon">
					<IconFocused />
				</div>
				<span class="text">Фокусировано</span>
			</button>
		</li>

		<li>
			<button class="button">
				<div class="icon">
					<IconAlarming />
				</div>
				<span class="text">Тревожно</span>
			</button>
		</li>
	</ul>
</template>

<style scoped>
	.feelings-list {
		display: flex;
		gap: 26px;
	}

	.button {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		background: transparent;
		border: none;
		cursor: pointer;
	}

	.button:hover .icon {
		background-color: var(--color-button-sense-hover);
	}

	.icon {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 5px;
		border-radius: 20px;
		width: 62px;
		height: 65px;
		background-color: var(--color-white-09);
		transition: background-color 0.3s ease-in-out;
	}

	.icon svg {
		border-radius: 20px;
	}

	.text {
		font-weight: 400;
		font-size: 12px;
		color: var(--color-white);
	}
</style>
