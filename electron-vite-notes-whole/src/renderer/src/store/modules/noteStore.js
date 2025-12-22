import { defineStore } from 'pinia'
// useStore 可以是 useUser、useCart 之类的任何东西
// 第一个参数是应用程序中 store 的唯一 id
import {reactive}from 'vue'
export const useNoteStore = defineStore('noteStore', reactive({
  // 推荐使用 完整类型推断的箭头函数
  state: () => {
    return {
        changeType:'add',
        currentNoteIndex:0,
      notes:[
        '这是第一条笔记<br/>1111111111是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记是第一条笔记记',
        '这是第二条笔记222222222222'
      ]
    }
  },
  actions: {
    setChangeType(type){
        this.changeType = type
    },
    setCurrentNoteIndex(index){
        this.currentNoteIndex = index
    },
    editNote(value){
        console.log(value)
        this.$patch(() => { // 使用$patch来确保响应性更新
          this.notes[this.currentNoteIndex] = value // 直接修改索引对应的值
        });
        
    },
    setNote(param){
        this.notes.unshift(param)
    },
    removeNote(index){
        this.notes.splice(index,1)
    },
    getNotes(){
        return this.notes
    }
  },
  getters: {
    
  },
  persist: {
    storage: localStorage,
    pick: ['notes'], // 仅持久化 token 字段
  },
}))

