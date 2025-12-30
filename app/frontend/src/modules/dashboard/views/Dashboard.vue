<template>
    <v-container fluid class="pa-6 dashboard-root">

        <!-- Bienvenida + Dashboard + rectángulo derecho pequeño -->
        <v-row no-gutters class="mb-4" align="center">
            <v-col cols="12" md="9">
                <div>TITULO</div>
            </v-col>

            <v-col cols="12" md="3" class="d-flex justify-end align-center mt-4 mt-md-0">
                <div class="rect-small">SP INFO</div>
            </v-col>
        </v-row>

        <!-- FILA 2: 4 cuadrados + 2 rectángulos XL -->
        <v-row class="mt-10" dense>
            <!-- Cuadrantes (2x2) -->
            <v-col cols="12" md="3">
                <v-row dense>

                    <!-- CUADRADO 1 -->
                    <v-col cols="6">
                        <v-card class="square-card d-flex flex-column align-center justify-center text-center"
                            elevation="2" rounded="lg">
                            <div class="stat-value">5</div>
                            <div class="stat-label">Tickets Deployados</div>
                            <v-btn variant="tonal" color="primary" size="x-small" rounded="lg" class="mt-2">
                                Ver tickets
                            </v-btn>
                        </v-card>
                    </v-col>

                    <!-- CUADRADO 2 -->
                    <v-col cols="6">
                        <v-card class="square-card d-flex flex-column align-center justify-center text-center"
                            elevation="2" rounded="lg">
                            <div class="stat-value">18</div>
                            <div class="stat-label">Tickets In Progress</div>
                            <v-btn variant="tonal" color="primary" size="x-small" rounded="lg" class="mt-2">
                                Ver tickets
                            </v-btn>
                        </v-card>
                    </v-col>

                    <!-- CUADRADO 3 -->
                    <v-col cols="6">
                        <v-card class="square-card d-flex flex-column align-center justify-center text-center"
                            elevation="2" rounded="lg">
                            <div class="stat-value">5</div>
                            <div class="stat-label">Tickets New</div>
                            <v-btn variant="tonal" color="primary" size="x-small" rounded="lg" class="mt-2">
                                Ver tickets
                            </v-btn>
                        </v-card>
                    </v-col>

                    <!-- CUADRADO 4 -->
                    <v-col cols="6">
                        <v-card class="square-card d-flex flex-column align-center justify-center text-center"
                            elevation="2" rounded="lg">
                            <div class="stat-value">2</div>
                            <div class="stat-label">Tickets Bloqueados</div>
                            <v-btn variant="tonal" color="primary" size="x-small" rounded="lg" class="mt-2">
                                Ver tickets
                            </v-btn>
                        </v-card>
                    </v-col>

                </v-row>
            </v-col>

            <!-- Rectángulo grande central -->
            <v-col cols="12" md="4">
                <v-card elevation="6" rounded="xl">
                    <v-card-title class="d-flex align-center">
                        <div class="text-truncate">Status Sprint</div>
                    </v-card-title>

                    <v-pie :key="selectedGroup" :items="currentItems" :tooltip="{ subtitleFormat: '[value]%' }"
                        class="pa-3 mt-3 justify-center" gap="2" inner-cut="70" item-key="id" rounded="2" animation
                        hide-slice reveal>
                        <template v-slot:center>
                            <div class="text-center">
                                <div class="text-h3">54%</div>
                            </div>
                        </template>
                    </v-pie>
                </v-card>
            </v-col>

            <!-- Rectángulo grande derecho -->
            <v-col cols="12" md="5">
                <div class="rect-xl"></div>
            </v-col>
        </v-row>

    </v-container>
</template>
<script setup>
import { shallowRef, toRef } from 'vue'

const selectedGroup = shallowRef('Transactions')
const currentItems = toRef(() => selectedGroup.value === 'Transactions'
    ? [
        { id: 1, title: 'House & Bills', value: 40, color: 'rgba(var(--v-theme-on-surface), .2)', pattern: 'url(#pattern-0)' },
        { id: 2, title: 'Transportation', value: 25, color: 'rgba(255, 151, 215, .4)' },
        { id: 3, title: 'Entertainment', value: 20, color: 'rgba(255, 151, 215, .6)' },
        { id: 4, title: 'Food', value: 10, color: 'rgba(255, 151, 215, .8)' },
        { id: 5, title: 'Other', value: 5, color: 'rgba(255, 151, 215, 1)' },
    ]
    : [
        { id: 1, title: 'OSS Donations', value: 37, color: '#767119' },
        { id: 2, title: 'Travel', value: 22, color: '#9e850d' },
        { id: 3, title: 'Investment', value: 20, color: '#cb9700' },
        { id: 4, title: 'Books', value: 11, color: '#ffa600' },
    ])
</script>
<style scoped>
.dashboard-root {
    background: transparent;
}

/* Texto */
.welcome {
    font-size: 1.3rem;
    font-weight: 600;
}


/* RECTÁNGULOS NEGROS (solo marco visual) */
.rect-small {
    width: 180px;
    height: 38px;
    border: 2px solid black;
    border-radius: 4px;
}

.rect-lg {
    width: 100%;
    min-height: 160px;
    border: 2px solid black;
    border-radius: 4px;
    margin-bottom: 12px;
}

.rect-xl {
    width: 100%;
    height: 100%;
    min-height: 200px;
    border: 2px solid black;
    border-radius: 4px;
}

.rect-square {
    width: 100%;
    aspect-ratio: 1 / 1.4;
    border: 2px solid black;
    border-radius: 4px;
}

.square-card {
    aspect-ratio: 1 / 1.6;
    border: 2px solid black;
    border-radius: 8px;
    padding: 6px;
    overflow: hidden;
}

.stat-value {
    font-size: 1.4rem;
    font-weight: 700;
}

.stat-label {
    font-size: 0.8rem;
    opacity: 0.7;
}
</style>