<template>
    <div class="clicker">
        <div class="score">{{ count }}</div>
        <div class="btn-wrap" @click="handleClick">
            <slot>
                <button>Нажми!</button>
            </slot>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const props = defineProps({
    amount: {
        type: Number,
        default: 1
    }
});

const emit = defineEmits(['button-clicked']);

const count = ref(0);

function handleClick() {
    count.value += props.amount;
    emit('button-clicked');
}
</script>

<style scoped>
.clicker {
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 8px;
    margin: 4px;
    min-width: 80px;
}
.score {
    font-size: 20px;
    font-weight: bold;
    margin-bottom: 4px;
}
.btn-wrap {
    cursor: pointer;
}
</style>
