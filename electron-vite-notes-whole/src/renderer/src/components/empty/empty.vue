<template>
    <div class="empty">
        <img src="../../assets/empty.png" alt="">
    </div>
</template>
<script>
</script>
<style>
    .empty{
        position: fixed;
        width: 100%;
        top:50%;
        left:0;
        z-index:1;
        transform: translateY(-50%);
        text-align: center;
    }
    .empty img{
            width:50%;
        }
</style>