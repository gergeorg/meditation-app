<script setup lang="ts">
	import FeelingsList from './FeelingsList.vue';
</script>

<template>
	<div>
		<img class="avatar" src="@/assets/avatar.png" alt="аватар пользователя" />
		<h2 class="title">Добро пожаловать, Наталья!</h2>
		<p class="subtitle">Как вы сегодня себя чувствуете?</p>

		<FeelingsList />
	</div>
</template>

<style scoped>
	.avatar {
		margin-bottom: 30px;
		width: 129px;
		height: 129px;
		border-radius: 50%;
		border: 1px solid #000;
	}

	.title {
		font-family: var(--second-family);
		font-weight: 500;
		font-size: 30px;
	}

	.subtitle {
		margin-bottom: 40px;
		font-weight: 400;
		font-size: 22px;
		color: rgba(255, 255, 255, 0.7);
	}
</style>
