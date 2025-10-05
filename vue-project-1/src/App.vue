<template>
    <div>{{ message }}, 👋</div>
    <contactUs></contactUs>
    <ButtonCounter></ButtonCounter>
</template>

<script setup>
import ButtonCounter from './components/ButtonCounter.vue';
import contactUs from './components/contactUs.vue';
const message = 'kire chudna'
</script>

<style></style>