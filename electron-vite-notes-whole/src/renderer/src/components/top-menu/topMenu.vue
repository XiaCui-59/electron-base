<template>
    <!-- 因为隐藏了边框，窗口默认无法拖动，故增加此配置 -->
<div class="top-menu flex  items-center" :class="showEdit?'flex-between':'flex-end'">
    <div class="icon-box" @click="openEditNote" v-if="showEdit">
        <el-icon :size="iconSize">
            <Plus/>
        </el-icon>
    </div>
    <div class="flex flex-end items-center" >
        <div class="icon-box" @click="openSetting" v-if="showSetting">
            <el-icon :size="iconSize">
                <Setting/>
            </el-icon>
        </div>
        
        <div class="icon-box" style="margin-left: 20px;">
            <el-icon :size="iconSize" @click="closeMainWindow">
                <Close/>
            </el-icon>
        </div>
        
    </div>
</div>
</template>
<script setup>
const emit = defineEmits()
const props = defineProps({
    iconSize:{
        type:Number,
        default:22
    },
    showEdit:{
        type:Boolean,
        default:true
    },
    showSetting:{
        type:Boolean,
        default:true
    },
})
//  打开创建笔记窗口
const openEditNote = ()=>{
    console.log('点击了新增')
    emit('open-edit')
  }
// 打开设置
const openSetting = ()=>{
    emit('open-setting')
}
//   关闭窗口
  const closeMainWindow = ()=>{
    emit('close')
  }
    
</script>
<style>
    .top-menu{
        -webkit-app-region: drag;
        background:#d1defc;
        padding:5px 15px;
    }
    .icon-box{
        padding:5px;
        transition: all .5;
        -webkit-app-region: no-drag;
        border-radius: 4px;
    }
    .icon-box:hover{
        background: #e6ecfc;
        cursor: pointer;
    }
</style>