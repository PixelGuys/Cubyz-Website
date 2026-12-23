<script setup lang="ts">
import { ref } from 'vue';

const props = defineProps(['title'])

var isExpanded = ref(false);
</script>
<template>
    <div style="font-size: x-large;">
        {{ title }} 
        <button>
            <div v-if="!isExpanded" v-on:click="isExpanded = true">
                show more
            </div>
            <div v-if="isExpanded" v-on:click="isExpanded = false">
                show less
            </div>
        </button> <br>
    </div>
    <div v-if="isExpanded" style="padding: 1em;">
        <slot/>
    </div>
</template>