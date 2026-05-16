<template>
    <div>
        <h1>Vue Clicker — задания 4-9</h1>

        <h2>Задание 4: один кликер (Composition API + SFC)</h2>
        <Clicker />

        <h2>Задание 5-9: 100 кликеров (v-for, props, slot, emit)</h2>
        <div class="grid">
            <Clicker
                v-for="n in 100"
                :key="n"
                :amount="n % 5 === 0 ? 5 : 1"
                @button-clicked="onClicked(n)"
            >
                <button>Кликер {{ n }}</button>
            </Clicker>
        </div>
    </div>
</template>

<script setup>
import Clicker from './components/Clicker.vue';

function onClicked(n) {
    alert(`Clicker ${n} clicked!`);
}
</script>

<style>
body { font-family: sans-serif; padding: 20px; }
.grid { display: flex; flex-wrap: wrap; gap: 4px; }
h2 { margin-top: 32px; }
</style>
