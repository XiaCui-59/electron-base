<script setup>
  let options = {
    width:400,
    height:600,
  }
  const openNewWindow = ()=>{
    console.log(options)
    window.noteApi.openNewWindow(options)
  }
</script>

<template>
   <router-view></router-view>
  <!-- <div class="creator">Powered by electron-vite <el-button type="primary" @click="openNewWindow">打开新窗口</el-button></div> -->
</template>
<style>
  @import './assets/base.css'
</style>
