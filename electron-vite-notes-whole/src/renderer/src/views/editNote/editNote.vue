<template>
    <div>
        <topMenu :showEdit="false" :showSetting="false" @close="closeWindow"></topMenu>
        <div>
            <el-input
    v-model="lastestNote"
    style="width: 100%;height:100%"
    type="textarea"
    placeholder="请输入笔记内容"
    @input="handleInput"
  />
        </div>
    </div>
</template>
<script setup>
    import {ref,computed} from 'vue'
    import topMenu from '@components/top-menu/topMenu.vue'
    import { useNoteStore } from '@store/modules/noteStore'
    const noteStore = useNoteStore()
    const lastestNote = ref('')
    const closeWindow = ()=>{
     window.noteApi.closeWindow('editNote')
  }
  const handleInput = ()=>{
    console.log(lastestNote.value)
    noteStore.editNote(lastestNote.value)
  }
</script>