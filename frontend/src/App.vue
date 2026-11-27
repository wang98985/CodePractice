<template>
  <router-view />
</template>

<style>
html, body, #app {
  height: 100%;
  margin: 0;
}
body {
  color: #1d1d1f;
  font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', 'SF Pro Display',
    'Helvetica Neue', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei',
    'Segoe UI', Roboto, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  line-height: 1.6;
  letter-spacing: -0.01em;
  /* 静态多层径向渐变：营造「有呼吸感」的浅底，不重绘不动画 */
  background-color: #f5f5f7;
  background-image:
    radial-gradient(900px 500px at 12% -10%, rgba(0, 113, 227, 0.07), transparent 60%),
    radial-gradient(800px 480px at 95% 0%, rgba(175, 82, 222, 0.05), transparent 55%),
    radial-gradient(700px 500px at 50% 110%, rgba(0, 113, 227, 0.04), transparent 60%);
  background-attachment: fixed;
}
</style>
