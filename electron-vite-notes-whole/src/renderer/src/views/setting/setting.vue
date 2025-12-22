<template>
    <div>
        <topMenu :showEdit="false" :showSetting="false" @close="closeWindow"></topMenu>
        <div>设置页面</div>
    </div>
</template>
<script setup>
    import topMenu from '@components/top-menu/topMenu.vue'
      const closeWindow = ()=>{
     window.noteApi.closeMainWindow()
  }
</script>