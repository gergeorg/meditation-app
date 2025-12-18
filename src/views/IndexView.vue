<script setup lang="ts">
	import BaseButton from '@/components/BaseButton.vue';
	import BigLogo from '@/components/icon/BigLogo.vue';
	import { useRouter } from 'vue-router';
	const router = useRouter();

	const redirectToAuth = () => {
		router.push('/auth');
	};
</script>

<template>
	<div class="auth">
		<div class="auth-wrapper">
			<BigLogo class="logo" />
			<h2 class="title">Добро пожаловать!</h2>
			<p class="subtitle">Медитируй и оставайся в фокусе, чтобы быть счастливым.</p>

			<BaseButton class="button" @click="redirectToAuth">Войти в приложение</BaseButton>
		</div>
	</div>
</template>

<style scoped>
	.auth {
		height: 100vh;
		background-image: url('@/assets/bg.jpg');
		display: grid;
		place-items: center;
	}

	.auth-wrapper {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.logo {
		margin-bottom: 39px;
	}

	.title {
		font-family: var(--second-family);
		font-weight: 700;
		font-size: 34px;
	}

	.subtitle {
		margin-bottom: 64px;
		max-width: 317px;
		text-align: center;
		font-weight: 500;
		font-size: 20px;
	}

	.button {
		padding: 16px 54px;
		background-color: #7c9a92;
		gap: 0;
		font-weight: 500;
		font-size: 25px;
	}
</style>
