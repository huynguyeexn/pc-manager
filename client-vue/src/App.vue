<script setup lang="ts">
import { usePCManager } from './composables/usePCManager';
import PageHeader from './components/PageHeader.vue';
import PCForm from './components/PCForm.vue';
import PCCard from './components/PCCard.vue';

const {
  pcs,
  currentPc,
  isEditing,
  handleSave,
  deletePC,
  startEdit,
  resetForm,
  wakePC,
  shutdownPC,
  testNtfy
} = usePCManager();
</script>

<template>
  <div class="container py-5">
    <PageHeader />

    <PCForm 
      v-model="currentPc"
      :is-editing="isEditing"
      @save="handleSave"
      @cancel="resetForm"
    />

    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      <div v-for="pc in pcs" :key="pc.id" class="col">
        <PCCard 
          :pc="pc"
          @wake="wakePC"
          @shutdown="shutdownPC"
          @edit="startEdit"
          @delete="deletePC"
          @test-ntfy="testNtfy"
        />
      </div>
    </div>
  </div>
</template>

<style>
body {
  background-color: #0f172a;
  background-image: radial-gradient(circle at top right, #1e293b, #0f172a);
  min-height: 100vh;
}

#app {
  max-width: 100% !important;
  margin: 0 !important;
  padding: 0 !important;
  text-align: left !important;
}
</style>
