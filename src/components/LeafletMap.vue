<script setup>
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import { onMounted, onUnmounted, useId, watch } from 'vue';

const props = defineProps({
    center: { type: Array, required: true },
    zoom: { type: Number, required: true },
    home: { type: Object, default: null }
});
const id = 'map-' + useId();
let map;

onMounted(() => {
    map = L.map(id).setView(props.center, props.zoom);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(map);
    if (props.home) {
        const icon = L.icon({
            iconUrl: markerIcon, iconRetinaUrl: markerIconRetina, shadowUrl: markerShadow,
            iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41]
        });
        L.marker(props.home.center, { icon, title: props.home.label })
            .addTo(map).bindPopup(props.home.label);
        L.polygon(props.home.polygon, { color: '#2563eb', fillOpacity: 0.2 })
            .addTo(map);
    }
});

watch(() => props.center, center => map?.setView(center, props.zoom));
watch(() => props.zoom, zoom => map?.setZoom(zoom));
onUnmounted(() => map?.remove());
</script>
<template>
    <div :id="id"></div>
</template>

<style scoped>
div {
    height: 40vh;
}
</style>
