<template>
	<view class="home">
		<!-- 自定义导航栏 -->
		<u-navbar title="天山畅行" :background="{ backgroundColor: 'transparent' }" title-color="#fff" :title-size="36"
			:title-bold="true" :is-back="false" :border-bottom="false">
		</u-navbar>

		<!-- 顶部蓝色区域 -->
		<view class="banner-area">
			<view class="banner-content">
				<view class="banner-text-box">
					<view class="banner-title">畅行新疆</view>
					<view class="banner-subtitle">
						<text>无卡便捷通行</text>
						<u-icon name="arrow-right" color="#fff" size="14" style="margin-left: 5px;"></u-icon>
					</view>
				</view>
				<view class="banner-img-box">
					<!-- 模拟右侧的无限循环图标 -->
					<u-icon name="map-fill" color="rgba(255,255,255,0.2)" size="100"></u-icon>
				</view>
			</view>
		</view>

		<!-- 内容区域 -->
		<view class="content-area">
			<!-- 登录按钮 -->
			<view class="card login-card" @click="handleLogin">
				<text class="login-text">立即登录</text>
				<u-icon name="arrow-right" color="#3c9cff" size="16"></u-icon>
			</view>

			<!-- 主功能区 -->
			<view class="main-menu-list">
				<view class="card menu-item" v-for="(item, index) in mainMenus" :key="index"
					@click="handleMenuClick(item)">
					<view class="menu-icon-wrapper" :class="'bg-color-' + index">
						<u-icon :name="item.icon" :color="item.iconColor" size="32" v-if="item.icon"></u-icon>
						<image :src="item.img" mode="widthFix" v-else></image>
					</view>
					<view class="menu-info">
						<view class="menu-title">{{ item.title }}</view>
						<view class="menu-desc">{{ item.desc }}</view>
					</view>
					<view class="menu-tag" v-if="item.tag">{{ item.tag }}</view>
				</view>
			</view>

			<!-- 次要功能区 (Grid Layout) -->
			<view class="sub-menu-grid">
				<view class="card sub-menu-item" v-for="(item, index) in subMenus" :key="index"
					@click="handleMenuClick(item)">
					<view class="sub-icon-wrapper">
						<u-icon :name="item.icon" color="#3c9cff" size="28"></u-icon>
					</view>
					<view class="sub-menu-info">
						<view class="sub-menu-title">{{ item.title }}</view>
						<view class="sub-menu-desc">{{ item.desc }}</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script setup lang="ts">
	import { ref } from 'vue';

	interface MenuItem {
		title : string;
		desc : string;
		icon? : string;
	    img?: string;
		iconColor : string;
		tag ?: string;
		path ?: string;
	}

	// 主要功能菜单
	const mainMenus = ref<MenuItem[]>([
		{
			title: '“手机+” 无卡通行',
			desc: '入出口无卡通行服务开通',
			icon: 'fingerprint',
			iconColor: '#ff9900', // 橙色
			tag: '服务须知'
		},
		{
			title: '车辆管理',
			desc: '添加非ETC车辆，目前仅支持一型客车(九座及以下小型客车) 预约开通',
			// icon: 'car-fill',
			img:'/static/images/index/etc-man.svg',
			iconColor: '#19be6b', // 绿色
		}
	]);

	// 次要功能菜单
	const subMenus = ref<MenuItem[]>([
		{
			title: '开通记录',
			desc: '记录查询',
			icon: 'file-text',
			iconColor: '#3c9cff'
		},
		{
			title: '通行记录',
			desc: '无卡通行记录查询',
			icon: 'list-dot',
			iconColor: '#3c9cff'
		},
		{
			title: '通行费开票',
			desc: '无卡通行记录开票',
			icon: 'coupon',
			iconColor: '#3c9cff'
		},
		{
			title: '常见问题',
			desc: '客服热线96200',
			icon: 'question-circle',
			iconColor: '#3c9cff'
		}
	]);

	const handleLogin = () => {
		uni.showToast({
			title: '点击了登录',
			icon: 'none'
		});
	};

	const handleMenuClick = (item : MenuItem) => {
		uni.showToast({
			title: `点击了: ${item.title}`,
			icon: 'none'
		});
	};
</script>

<style lang="scss" scoped>
	.home {
		min-height: 100vh;
		// background-color: #f1f2f6;
		background: linear-gradient(to bottom, #8b5cf6 0%, #a78bfa 100%);
		// background: linear-gradient(183deg, #1554ef 0%, #f0f1f5 100%);
		position: relative;
	}

	/* 顶部 Banner 区域 */
	.banner-area {
		// background-color: #3c9cff;
		height: 360rpx;
		/* 给底部内容留出重叠空间 */
		padding: 40rpx 40rpx 100rpx 40rpx;
		border-bottom-left-radius: 40rpx;
		border-bottom-right-radius: 40rpx;
		position: relative;
		z-index: 1;

		.banner-content {
			display: flex;
			justify-content: space-between;
			align-items: center;

			.banner-text-box {
				color: #fff;

				.banner-title {
					font-size: 48rpx;
					font-weight: bold;
					margin-bottom: 20rpx;
				}

				.banner-subtitle {
					font-size: 32rpx;
					font-weight: 500;
					display: flex;
					align-items: center;
					opacity: 0.9;
				}
			}

			.banner-img-box {
				opacity: 0.8;
				transform: rotate(-10deg);
			}
		}
	}

	/* 内容区域，向上浮动覆盖 Banner */
	.content-area {
		padding: 0 30rpx;
		margin-top: -120rpx;
		position: relative;
		z-index: 2;
		padding-bottom: 40rpx;
	}

	/* 通用卡片样式 */
	.card {
		background-color: #fff;
		border-radius: 16rpx;
		box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
		margin-bottom: 24rpx;
	}

	/* 登录卡片 */
	.login-card {
		height: 100rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		margin-bottom: 30rpx;

		.login-text {
			color: #3c9cff;
			font-size: 32rpx;
			font-weight: bold;
			margin-right: 10rpx;
		}
	}

	/* 主菜单列表 */
	.menu-item {
		padding: 30rpx;
		display: flex;
		align-items: center;
		position: relative;
		overflow: hidden;

		.menu-icon-wrapper {
			width: 100rpx;
			height: 100rpx;
			border-radius: 16rpx;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-right: 24rpx;
			flex-shrink: 0;

			&.bg-color-0 {
				background-color: rgba(255, 153, 0, 0.1);
			}

			&.bg-color-1 {
				// background-color: rgba(25, 190, 107, 0.1);
			}
		}

		.menu-info {
			flex: 1;

			.menu-title {
				font-size: 32rpx;
				font-weight: bold;
				color: #333;
				margin-bottom: 10rpx;
			}

			.menu-desc {
				font-size: 24rpx;
				color: #909399;
				line-height: 1.4;
			}
		}

		.menu-tag {
			position: absolute;
			top: 0;
			right: 0;
			background-color: #ff9900;
			color: #fff;
			font-size: 20rpx;
			padding: 4rpx 12rpx;
			border-bottom-left-radius: 16rpx;
		}
	}

	/* 次要功能网格 */
	.sub-menu-grid {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;

		.sub-menu-item {
			width: 48%;
			padding: 24rpx;
			box-sizing: border-box;
			display: flex;
			align-items: flex-start;
			margin-bottom: 24rpx;

			.sub-icon-wrapper {
				width: 60rpx;
				height: 60rpx;
				background-color: rgba(60, 156, 255, 0.1);
				border-radius: 12rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				margin-right: 16rpx;
				flex-shrink: 0;
			}

			.sub-menu-info {
				flex: 1;

				.sub-menu-title {
					font-size: 28rpx;
					font-weight: bold;
					color: #333;
					margin-bottom: 6rpx;
				}

				.sub-menu-desc {
					font-size: 22rpx;
					color: #909399;
				}
			}
		}
	}

	/* 导航栏右侧模拟 */
	.nav-right {
		display: flex;
		align-items: center;
		background-color: rgba(0, 0, 0, 0.15);
		border-radius: 30rpx;
		padding: 4rpx 12rpx;
		border: 1px solid rgba(255, 255, 255, 0.3);

		.nav-divider {
			width: 1px;
			height: 24rpx;
			background-color: rgba(255, 255, 255, 0.3);
			margin: 0 10rpx;
		}
	}
</style>