<template>
    <!-- <li class="nav-item">
        <router-link class="nav-link" :to="to" :class="{ 'active': isActive() }">
            <i class="nav-icon" :class="icon" v-if="icon"></i>
            <p><slot /></p>
        </router-link>
    </li> -->
    <li class="nav-item">
        <a class="nav-link" :to="to" :class="{ 'active': isActive() }">
            <i class="nav-icon" :class="icon" v-if="icon"></i>
            <p><slot /></p>
        </a>
    </li>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router';

const route = useRoute();

import { defineProps } from 'vue';

const props = defineProps({
    icon: {
        type: String,
        default: null,
    },
    to: {
        type: [String, Object],
        default: null,
    },
});

function isActive() {
    if (typeof props.to === "object" && props.to !== null && 'name' in props.to) {
        return route.name === props.to.name;
    } else if (typeof props.to === "string") {
        return route.path === props.to;
    }
    return false;
}

</script>