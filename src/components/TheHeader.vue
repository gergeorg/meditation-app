<script setup lang="ts">
	import TheLogo from './icon/TheLogo.vue';
	import TheMenu from './TheMenu.vue';
</script>

<template>
	<div class="header-wrapper">
		<RouterLink to="/main" class="menu-link">
			<TheLogo class="logo" />
		</RouterLink>

		<TheMenu />
	</div>
</template>

<style scoped>
	.header-wrapper {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 40px 0;
	}

	.logo:hover {
		filter: drop-shadow(0 4px 50px #fff);
	}
</style>
