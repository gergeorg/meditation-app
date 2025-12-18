<script setup lang="ts">
	import MeditationsList from '@/components/MeditationsList.vue';
	import TheHeader from '@/components/TheHeader.vue';
	import TheProfile from '@/components/TheProfile.vue';
</script>

<template>
	<div class="container">
		<TheHeader />

		<main class="main">
			<!-- <TheProfile />
			<MeditationsList /> -->
			<RouterView />
		</main>
	</div>
</template>

<style scoped>
	.main {
		display: flex;
		gap: 100px;
	}
</style>
