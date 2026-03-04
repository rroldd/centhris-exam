<script setup lang="ts">
defineProps<{
  permission: string;
  granted: boolean;
}>();
</script>

<template>
  <span :class="['badge', granted ? 'badge--granted' : 'badge--denied']">
    <span class="badge__icon">{{ granted ? "✓" : "✗" }}</span>
    {{ permission }}
  </span>
</template>

<style scoped>
.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 500;
  font-family: monospace;
}

.badge--granted {
  background: #dcfce7;
  color: #15803d;
  border: 1px solid #86efac;
}

.badge--denied {
  background: #fee2e2;
  color: #b91c1c;
  border: 1px solid #fca5a5;
}

.badge__icon {
  font-weight: 700;
}
</style>
