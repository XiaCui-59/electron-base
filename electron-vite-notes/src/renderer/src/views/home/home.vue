<template>
    <div>笔记列表首页<el-button type="primary" @click="openNewWindow">打开新建笔记页面</el-button><el-button type="primary" @click="openSetting">打开设置页面</el-button></div>
</template>
<script setup>
    import { useRouter,useRoute } from 'vue-router'
    import { loginByJson } from '@api/login'
const route = useRoute()
    const router = useRouter()
  let options = {
    width:400,
    height:600,
    autoHideMenuBar: true,
  }
  const openNewWindow = ()=>{
    console.log(options)
    window.noteApi.openNewWindow(options,'/editNote')
  }
  const openSetting = ()=>{
    loginByJson({account:'123',password:'ljdsdg'})
    // router.push({
    //     path:route.fullPath+'setting'
    // })
  }
</script>