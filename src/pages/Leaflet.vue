<script setup>
import { ref } from 'vue';
import LeafletMap from '../components/LeafletMap.vue';
import { HOME, homeView, homePolygon } from '../lib/mapHome.js';

const coords = ref([59.42691, 24.74344]);
const zoom = ref(19);
const home = { center: [...HOME], polygon: homePolygon(), label: 'Home sweet home (demo location)' };

function goHome() {
    const view = homeView();
    coords.value = view.center;
    zoom.value = view.zoom;
}
</script>
<template>
    <div class="buttons mt-3">
        <button class="button is-primary" @click="coords=[58.378003935892494, 26.727245723399832]">Go to Tartu</button>
        <button class="button is-link" @click="goHome">Go to home</button>
    </div>
    <p class="mb-2">Home is a fictional example location in central Tallinn.</p>
    <label for="map-zoom">Zoom: {{ zoom }}</label>
    <input id="map-zoom" type="range" min="1" max="19" step="1" v-model.number="zoom">
    <LeafletMap :center="coords" :zoom="zoom" :home="home"></LeafletMap>
    <LeafletMap :center="[59.4332429007378, 24.75129553356808]" :zoom="10"></LeafletMap>
</template>
