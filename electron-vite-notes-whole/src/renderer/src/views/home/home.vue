<template>
    <!-- <div>笔记列表首页<el-button type="primary" @click="openEditNote">打开新建笔记页面</el-button><el-button type="primary" @click="openSetting">打开设置页面</el-button></div> -->
     <div class="home">
        <topMenu @open-edit="addNote" @open-setting="openSetting" @close="closeWindow"></topMenu>
        <div class="main-content">
          <div class="text-lg text-bd">记事本</div>
          <div class="notes" v-if="notes.length">
            <div class="note-item text-sm" v-for="(note,index) in notes">
                <div class="note-text" v-html="note"></div>
                <div class="handle-area flex flex-end items-center">
                   <el-icon size="16" color="#f00" @click="removeItem(index)"><Delete/></el-icon>
                   <el-icon size="16" color="#5081f3" style="margin-left: 10px;"><Edit/></el-icon>
                </div>
            </div>
          </div>
          <empty v-else></empty>
        </div>
        
     </div>
</template>
<script setup>
  import { computed,watch, } from 'vue'
    import { useRouter,useRoute } from 'vue-router'
    import topMenu from '@components/top-menu/topMenu.vue'
    import empty from '@components/empty/empty.vue'
    import { useNoteStore } from '@store/modules/noteStore'
    import { storeToRefs } from 'pinia'
    const noteStore =useNoteStore() 
    const {notes} =storeToRefs(noteStore) 
const route = useRoute()
    const router = useRouter()
  let options = {
    width:400,
    height:600,
    autoHideMenuBar: true,
    name:'editNote'
  }
  const addNote = ()=>{
    noteStore.setChangeType('add')
    noteStore.setCurrentNoteIndex(0)
    noteStore.setNote('')
    openEditNote()
  }
  const openEditNote = ()=>{
    console.log(options)
    window.noteApi.openNewWindow(options,'/editNote')
  }
  const openSetting = ()=>{
    router.push({
        path:route.fullPath+'setting'
    })
  }
  const closeWindow = ()=>{
     window.noteApi.closeWindow('mainWindow')
  }
  const removeItem = (index)=>{
    noteStore.removeNote(index)
  }
  watch(()=>notes.value,(newVal)=>{
    console.log('newVale',newVal)
  },{deep:true})
</script>
<style>
  .note-item{
    padding:10px;
    border-radius: 6px;
    background: #faedda;
    margin:10px 0;
    

  }
  .note-item .note-text{
display:-webkit-box;				/*弹性伸缩盒子*/
-webkit-box-orient:vertical;		/*子元素垂直排列*/
line-clamp:5;
-webkit-line-clamp:5;				/*显示的行数*/
overflow:hidden;					/*溢出部分隐藏*/
text-overflow:ellipsis ;		    /*溢出部分用省略号显示*/
  }
.note-item .handle-area{
  margin-top: 10px;
}
.el-icon{
  cursor: pointer;
}
</style>