<script setup lang="ts">
	import ButtonText from '@/components/BaseButton.vue';
	import { useRouter } from 'vue-router';

	const router = useRouter();

	const redirectToMain = () => {
		router.push('/');
	};
</script>

<template>
	<div class="wrapper">
		<div class="wrapper-container">
			<h1 class="title">404</h1>

			<ButtonText @click="redirectToMain">На главную</ButtonText>
		</div>
	</div>
</template>

<style scoped></style>
