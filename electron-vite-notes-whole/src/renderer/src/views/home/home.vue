<template>
    <!-- <div>笔记列表首页<el-button type="primary" @click="openEditNote">打开新建笔记页面</el-button><el-button type="primary" @click="openSetting">打开设置页面</el-button></div> -->
     <div class="home">
        <topMenu @open-edit="openEditNote" @open-setting="openSetting" @close="closeWindow"></topMenu>
     </div>
</template>
<script setup>
    import { useRouter,useRoute } from 'vue-router'
    import topMenu from '@components/top-menu/topMenu.vue'
const route = useRoute()
    const router = useRouter()
  let options = {
    width:400,
    height:600,
    autoHideMenuBar: true,
  }
  const openEditNote = ()=>{
    console.log(options)
    window.noteApi.openEditNote(options,'/editNote')
  }
  const openSetting = ()=>{
    router.push({
        path:route.fullPath+'setting'
    })
  }
  const closeWindow = ()=>{
     window.noteApi.closeMainWindow()
  }
</script>