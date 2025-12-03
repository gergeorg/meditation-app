<script setup lang="ts">
	import { useMeditationsStore } from '@/stores/meditations.store';
	import { onMounted } from 'vue';
	import BaseButton from './BaseButton.vue';
	import IconStart from './icon/IconStart.vue';

	const store = useMeditationsStore();

	onMounted(() => {
		store.fetchMeditations();
	});
</script>

<template>
	<ul class="list">
		<li v-for="meditation in store.meditations" :key="meditation.id" class="item">
			<h2 class="title">{{ meditation.title }}</h2>
			<p class="description">{{ meditation.description }}</p>

			<div class="bottom">
				<BaseButton
					>Начать <template #icon> <IconStart /> </template
				></BaseButton>
				<p class="duration">{{ meditation.duration_min }} мин</p>
			</div>
		</li>
	</ul>
</template>

<style scoped>
	.list {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(339px, 1fr));
		gap: 24px 22px;
	}

	.item {
		padding: 22px 30px;
		border-radius: 20px;
		background-color: var(--color-bg-card);
	}

	.title {
		font-family: var(--second-family);
		font-weight: 500;
		font-size: 25px;
		color: var(--color-black);
	}

	.description {
		margin-bottom: 16px;
		font-weight: 500;
		font-size: 15px;
		color: var(--color-black);
	}

	.bottom {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.duration {
		font-weight: 500;
		font-size: 15px;
		color: var(--color-button-second);
		opacity: 0.75;
	}
</style>
