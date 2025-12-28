<script setup lang="ts">
import type { PC } from '../types/pc';

defineProps<{
  modelValue: Partial<PC>;
  isEditing: boolean;
}>();

defineEmits<{
  (e: 'update:modelValue', value: Partial<PC>): void;
  (e: 'save'): void;
  (e: 'cancel'): void;
}>();
</script>

<template>
  <div class="card bg-dark text-white border-secondary mb-5 shadow-lg">
    <div class="card-body p-4">
      <h5 class="card-title mb-4">{{ isEditing ? 'Edit Computer' : 'Add New Computer' }}</h5>
      <form @submit.prevent="$emit('save')" class="row g-3">
        <div class="col-md-4">
          <label class="form-label text-secondary small">Computer Name</label>
          <input 
            :value="modelValue.name" 
            @input="$emit('update:modelValue', { ...modelValue, name: ($event.target as HTMLInputElement).value })"
            type="text" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="Gaming PC" 
            required 
          />
        </div>
        <div class="col-md-4">
          <label class="form-label text-secondary small">IP Address</label>
          <input 
            :value="modelValue.ip" 
            @input="$emit('update:modelValue', { ...modelValue, ip: ($event.target as HTMLInputElement).value })"
            type="text" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="192.168.1.10" 
            required 
          />
        </div>
        <div class="col-md-4">
          <label class="form-label text-secondary small">MAC Address</label>
          <input 
            :value="modelValue.mac" 
            @input="$emit('update:modelValue', { ...modelValue, mac: ($event.target as HTMLInputElement).value })"
            type="text" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="00:11:22:33:44:55" 
            required 
          />
        </div>
        <div class="col-md-3">
          <label class="form-label text-secondary small">User (Shutdown)</label>
          <input 
            :value="modelValue.username" 
            @input="$emit('update:modelValue', { ...modelValue, username: ($event.target as HTMLInputElement).value })"
            type="text" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="Optional" 
          />
        </div>
        <div class="col-md-3">
          <label class="form-label text-secondary small">Pass (Shutdown)</label>
          <input 
            :value="modelValue.password" 
            @input="$emit('update:modelValue', { ...modelValue, password: ($event.target as HTMLInputElement).value })"
            type="password" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="Optional" 
          />
        </div>
        <div class="col-md-6">
          <label class="form-label text-secondary small">ntfy.sh URL</label>
          <input 
            :value="modelValue.ntfyUrl" 
            @input="$emit('update:modelValue', { ...modelValue, ntfyUrl: ($event.target as HTMLInputElement).value })"
            type="text" 
            class="form-control bg-dark text-white border-secondary" 
            placeholder="https://ntfy.sh/topic" 
          />
        </div>
        <div class="col-12 d-flex gap-2">
          <button type="submit" class="btn btn-primary px-4">
            <i class="bi" :class="isEditing ? 'bi-check-lg' : 'bi-plus-lg'"></i>
            {{ isEditing ? 'Save Changes' : 'Add PC' }}
          </button>
          <button v-if="isEditing" type="button" @click="$emit('cancel')" class="btn btn-outline-secondary px-4">Cancel</button>
        </div>
      </form>
    </div>
  </div>
</template>
