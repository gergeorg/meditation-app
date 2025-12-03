<script setup lang="ts"></script>

<template>
	<button class="button">
		<slot />

		<span>
			<slot name="icon" />
		</span>
	</button>
</template>

<style scoped>
	.button {
		display: flex;
		align-items: center;
		gap: 11px;
		padding: 13px 17px;
		border-radius: 10px;
		border: none;
		cursor: pointer;
		font-weight: 500;
		font-size: 15px;
		line-height: 120%;
		color: var(--color-white);
		background-color: var(--color-button-second);
		transition: background-color 0.3s ease-in-out;
	}

	.button:hover {
		background-color: var(--color-button-second-hover);
	}
</style>
