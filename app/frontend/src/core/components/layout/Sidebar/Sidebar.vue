<template lang="">
    <v-navigation-drawer permanent>
      <v-list-item title="Lit3Tools" subtitle="Engineering"></v-list-item>
      <v-divider></v-divider>
      <v-list-item v-for="item in items" :key="item.path" :to="item.path" link>
        <v-list-item-title>
          {{ item.meta.title }}
        </v-list-item-title>
      </v-list-item>
    </v-navigation-drawer>
</template>
<script setup>
const props = defineProps({
    items: {
        type: Array,
        required: true,
    },
})
</script>