<script setup lang="ts">
	import BaseButton from '@/components/BaseButton.vue';
	import BigLogo from '@/components/icon/BigLogo.vue';
	import { useRouter } from 'vue-router';
	const router = useRouter();

	const redirectToApp = () => {
		router.push('/main');
	};
</script>

<template>
	<div class="auth">
		<div class="auth-wrapper">
			<BigLogo class="logo" />

			<form class="auth-form">
				<input class="input" type="text" placeholder="Имя пользователя" />
				<input class="input" type="password" placeholder="Пароль" />
			</form>

			<BaseButton class="button" @click="redirectToApp">Войти в приложение</BaseButton>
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

	.auth-form {
		display: flex;
		flex-direction: column;
		gap: 30px;
		margin-bottom: 55px;
	}

	.input {
		padding: 10px;
		width: 306px;
		border: none;
		font-weight: 400;
		font-size: 18px;
		border-bottom: 1px solid #fff;
		color: var(--color-primary);
		background-color: transparent;
	}

	.input::placeholder {
		color: var(--color-placeholder);
	}

	.button {
		padding: 16px 54px;
		background-color: var(--color-button-first);
		gap: 0;
		font-weight: 500;
		font-size: 25px;
	}
</style>
