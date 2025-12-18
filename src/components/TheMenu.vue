<script setup lang="ts">
	import IconExit from './icon/IconExit.vue';
	import IconPlay from './icon/IconPlay.vue';
	import IconStat from './icon/IconStat.vue';
</script>

<template>
	<ul class="menu-list">
		<li class="menu-item">
			<RouterLink to="/main" class="menu-link">
				<IconPlay />
				Медитация
			</RouterLink>
		</li>

		<li class="menu-item">
			<RouterLink to="/stat" class="menu-link">
				<IconStat />
				Статистика
			</RouterLink>
		</li>

		<li class="menu-item">
			<RouterLink to="/exit" class="menu-link">
				<IconExit />
				Выход
			</RouterLink>
		</li>
	</ul>
</template>

<style scoped>
	.menu-list {
		display: flex;
		gap: 110px;
	}

	.menu-item {
		position: relative;
	}

	.menu-item:not(:last-child)::after {
		content: '';
		position: absolute;
		top: 0;
		bottom: 0;
		right: -50%;
		transform: translateX(50%);
		width: 3px;
		height: 100%;
		display: block;
		background-color: #3a5051;
		opacity: 0.5;
	}

	.menu-link {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		font-weight: 400;
		font-size: 22px;
		color: rgba(255, 255, 255, 0.5);
		transition: color 0.3s ease-in-out;
		text-decoration: none;
	}

	.menu-link:hover {
		color: #fff;
	}
</style>
