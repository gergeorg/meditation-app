<script setup lang="ts">
	import IconCloud from '@/components/icon/IconCloud.vue';

	const stats = [
		{
			num: 500,
			text: 'Минут медитации',
			color: 'green',
		},
		{
			num: 10,
			text: 'Спокойных дней',
			color: 'green2',
		},
		{
			num: 32,
			text: 'Расслабленных дней',
			color: 'blue',
		},
		{
			num: 40,
			text: 'Фокусированных дней',
			color: 'brown',
		},
		{
			num: 5,
			text: 'Тревожных дней',
			color: 'red',
		},
	];
</script>

<template>
	<ul class="stat-list">
		<li
			v-for="(item, index) in stats"
			:key="index"
			class="stat-item"
			:class="`stat-item--${item.color}`"
		>
			<span class="stat-num">{{ item.num }}</span>
			<span class="stat-text">{{ item.text }}</span>

			<IconCloud class="cloud" :class="`cloud--${item.color}`" />
		</li>
	</ul>
</template>

<style scoped>
	.stat-list {
		display: grid;
		grid-template-columns: repeat(3, minmax(300px, 1fr));
		gap: 50px;
	}

	.stat-item {
		padding: 8px 23px 27px 20px;
		position: relative;
		border-radius: 20px;
		width: 300px;
		height: 200px;
	}

	.stat-num {
		font-weight: 700;
		font-size: 80px;
		text-align: right;
		display: block;
	}

	.cloud {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 0;
	}

	.stat-text {
		position: absolute;
		bottom: 27px;
		left: 20px;
		display: block;
		font-weight: 500;
		font-size: 18px;
		z-index: 10;
	}

	.stat-item--green {
		background: #69b09c;
	}

	.stat-item--green2 {
		background: #69b069;
	}

	.stat-item--blue {
		background: #69a1b0;
	}

	.stat-item--brown {
		background: #9cb069;
	}

	.stat-item--red {
		background: #b0696a;
	}

	/* Цвета облака */
	.cloud--green {
		color: #2b5b54;
	}

	.cloud--green2 {
		color: #2b5b33;
	}

	.cloud--blue {
		color: #2b505b;
	}

	.cloud--brown {
		color: #595b2b;
	}

	.cloud--red {
		color: #5b2b2c;
	}
</style>
