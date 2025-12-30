<template>
  <v-app>
    <sidebar :items="routes"></sidebar>

    <v-app-bar flat elevation="1">
      <v-toolbar-title class="font-weight-medium">
        Lorem ipsum dolor sit amet.
      </v-toolbar-title>
    </v-app-bar>
    <v-main>
      <v-container fluid class="pa-4">
        <router-view />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
import Sidebar from '@core/components/layout/Sidebar/Sidebar.vue';
import routes from '@core/router/routes';
</script>
