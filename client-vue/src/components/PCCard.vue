<script setup lang="ts">
import type { PC } from '../types/pc';

defineProps<{
  pc: PC;
}>();

defineEmits<{
  (e: 'wake', id: string): void;
  (e: 'shutdown', id: string): void;
  (e: 'edit', pc: PC): void;
  (e: 'delete', id: string): void;
  (e: 'testNtfy', id: string): void;
}>();
</script>

<template>
  <div class="card h-100 bg-dark text-white border-secondary pc-card">
    <div class="card-body p-4 position-relative">
      <div class="d-flex justify-content-between align-items-start mb-3">
        <h5 class="pc-name mb-0 text-truncate" style="max-width: 180px;">{{ pc.name }}</h5>
        <div class="status-badge" :class="pc.status">
          <span class="spinner-border spinner-border-sm me-1" v-if="pc.status === 'checking'"></span>
          {{ pc.status }}
        </div>
      </div>
      
      <div class="pc-info mb-4">
        <div class="d-flex justify-content-between small mb-1">
          <span class="text-secondary">IP:</span>
          <code>{{ pc.ip }}</code>
        </div>
        <div class="d-flex justify-content-between small mb-1">
          <span class="text-secondary">MAC:</span>
          <code>{{ pc.mac }}</code>
        </div>
        <div v-if="pc.username" class="d-flex justify-content-between small mb-1">
          <span class="text-secondary">User:</span>
          <span>{{ pc.username }}</span>
        </div>
        <div v-if="pc.ntfyUrl" class="d-flex justify-content-between small">
          <span class="text-secondary">ntfy:</span>
          <a href="#" @click.prevent="$emit('testNtfy', pc.id)" class="text-primary text-decoration-none small">Test Ping</a>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button 
          @click="$emit('wake', pc.id)" 
          class="btn btn-outline-primary btn-sm flex-grow-1"
          :disabled="pc.status === 'online' || pc.status === 'checking'"
        >
          <i class="bi bi-lightning-fill"></i> Wake
        </button>
        <button 
          @click="$emit('shutdown', pc.id)" 
          class="btn btn-outline-danger btn-sm flex-grow-1"
          :disabled="pc.status === 'offline' || pc.status === 'checking'"
        >
          <i class="bi bi-power"></i> Off
        </button>
      </div>

      <div class="card-actions position-absolute top-0 end-0 p-2 opacity-0 hover-opacity-100 transition-all">
        <button @click="$emit('edit', pc)" class="btn btn-link text-secondary p-1"><i class="bi bi-pencil-square"></i></button>
        <button @click="$emit('delete', pc.id)" class="btn btn-link text-danger p-1"><i class="bi bi-trash"></i></button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.pc-card {
  transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
  backdrop-filter: blur(12px);
  background-color: rgba(30, 41, 59, 0.7) !important;
}

.pc-card:hover {
  transform: translateY(-5px);
  border-color: #38bdf8 !important;
  box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
}

.status-badge {
  font-size: 0.7rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 0.25rem 0.6rem;
  border-radius: 20px;
}

.status-badge.online { background: rgba(34, 197, 94, 0.2); color: #4ade80; }
.status-badge.offline { background: rgba(239, 68, 68, 0.2); color: #f87171; }
.status-badge.checking { background: rgba(245, 158, 11, 0.2); color: #fbbf24; }
.status-badge.error { background: rgba(100, 116, 139, 0.2); color: #94a3b8; }

.hover-opacity-100 {
  opacity: 0;
}

.pc-card:hover .card-actions {
  opacity: 1 !important;
}

.transition-all {
  transition: all 0.2s ease;
}

code {
  color: #38bdf8;
}
</style>
