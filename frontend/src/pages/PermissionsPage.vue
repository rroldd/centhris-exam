<script setup lang="ts">
import PermissionBadge from "../components/PermissionBadge.vue";
import { usePermission } from "../composables/usePermission";

const { userPermissions, setPermissions, can, canAny, canAll } =
  usePermission();

// All permissions available in this demo
const allPermissions = [
  "employee.view",
  "employee.update",
  "employee.delete",
  "payroll.view",
  "payroll.update",
];

// Seed a default set on load
setPermissions(["employee.view", "employee.update", "payroll.view"]);

// Toggle a permission on/off
function togglePermission(permission: string): void {
  const current = [...userPermissions.value];
  const index = current.indexOf(permission);

  if (index === -1) {
    current.push(permission);
  } else {
    current.splice(index, 1);
  }

  setPermissions(current);
}

// canAny() demo groups
const anyGroups = [
  {
    label: "canAny(['employee.delete', 'payroll.update'])",
    list: ["employee.delete", "payroll.update"],
  },
  {
    label: "canAny(['employee.view', 'employee.delete'])",
    list: ["employee.view", "employee.delete"],
  },
];

// canAll() demo groups
const allGroups = [
  {
    label: "canAll(['employee.view', 'employee.update'])",
    list: ["employee.view", "employee.update"],
  },
  {
    label: "canAll(['employee.view', 'employee.update', 'payroll.view'])",
    list: ["employee.view", "employee.update", "payroll.view"],
  },
  {
    label: "canAll(['employee.delete', 'payroll.update'])",
    list: ["employee.delete", "payroll.update"],
  },
];
</script>
<template>
  <div class="permissions-page">
    <h1>Permissions Demo</h1>
    <p class="subtitle">
      Toggle permissions below to see how <code>can()</code>,
      <code>canAny()</code>, and <code>canAll()</code> react in real time.
    </p>

    <section class="card">
      <h2>Active Permissions</h2>
      <p class="hint">Click to toggle each permission on or off.</p>
      <div class="toggle-grid">
        <button
          v-for="p in allPermissions"
          :key="p"
          :class="['toggle-btn', can(p) ? 'toggle-btn--on' : 'toggle-btn--off']"
          @click="togglePermission(p)"
        >
          {{ can(p) ? "✓" : "✗" }} {{ p }}
        </button>
      </div>
    </section>

    <section class="card">
      <h2><code>can(permission)</code></h2>
      <p class="hint">Returns true if the user has this exact permission.</p>
      <div class="badge-row">
        <div v-for="p in allPermissions" :key="p" class="badge-check">
          <span class="check-label">can('{{ p }}')</span>
          <PermissionBadge :permission="p" :granted="can(p)" />
        </div>
      </div>
    </section>

    <section class="card">
      <h2><code>canAny(list)</code></h2>
      <p class="hint">
        Returns true if the user has <strong>at least one</strong> of the listed
        permissions.
      </p>
      <div class="badge-row">
        <div v-for="group in anyGroups" :key="group.label" class="badge-check">
          <span class="check-label">{{ group.label }}</span>
          <PermissionBadge
            :permission="canAny(group.list) ? 'PASS' : 'FAIL'"
            :granted="canAny(group.list)"
          />
        </div>
      </div>
    </section>

    <section class="card">
      <h2><code>canAll(list)</code></h2>
      <p class="hint">
        Returns true only if the user has <strong>all</strong> listed
        permissions.
      </p>
      <div class="badge-row">
        <div v-for="group in allGroups" :key="group.label" class="badge-check">
          <span class="check-label">{{ group.label }}</span>
          <PermissionBadge
            :permission="canAll(group.list) ? 'PASS' : 'FAIL'"
            :granted="canAll(group.list)"
          />
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Conditional UI Example</h2>
      <p class="hint">
        This simulates how real UI blocks would be shown or hidden.
      </p>

      <div class="ui-example">
        <div v-if="can('employee.view')" class="ui-block ui-block--visible">
          <strong>Employee List</strong> is visible — you have
          <code>employee.view</code>
        </div>
        <div v-else class="ui-block ui-block--hidden">
          <strong>Employee List</strong> is hidden — missing
          <code>employee.view</code>
        </div>

        <div v-if="can('employee.update')" class="ui-block ui-block--visible">
          <strong>Update Button</strong> is visible — you have
          <code>employee.update</code>
        </div>
        <div v-else class="ui-block ui-block--hidden">
          <strong>Update Button</strong> is hidden — missing
          <code>employee.update</code>
        </div>

        <div v-if="can('payroll.view')" class="ui-block ui-block--visible">
          <strong>Payroll Tab</strong> is visible — you have
          <code>payroll.view</code>
        </div>
        <div v-else class="ui-block ui-block--hidden">
          <strong>Payroll Tab</strong> is hidden — missing
          <code>payroll.view</code>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.permissions-page {
  max-width: 860px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: sans-serif;
}

h1 {
  font-size: 1.75rem;
  color: #111827;
  margin-bottom: 0.25rem;
}

.subtitle {
  color: #6b7280;
  margin-bottom: 2rem;
}

.card {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 10px;
  padding: 1.25rem 1.5rem;
  margin-bottom: 1.5rem;
}

.card h2 {
  font-size: 1rem;
  margin: 0 0 0.25rem;
  color: #111827;
}

.hint {
  font-size: 0.85rem;
  color: #6b7280;
  margin: 0 0 1rem;
}

/* Toggle buttons */
.toggle-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.toggle-btn {
  padding: 0.4rem 0.9rem;
  border-radius: 6px;
  border: none;
  cursor: pointer;
  font-size: 0.85rem;
  font-family: monospace;
  transition: background 0.15s;
}

.toggle-btn--on {
  background: #dcfce7;
  color: #15803d;
  border: 1px solid #86efac;
}

.toggle-btn--off {
  background: #f3f4f6;
  color: #6b7280;
  border: 1px solid #d1d5db;
}

/* Badge row */
.badge-row {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.badge-check {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.check-label {
  font-family: monospace;
  font-size: 0.8rem;
  color: #374151;
  min-width: 320px;
}

/* Conditional UI blocks */
.ui-example {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}

.ui-block {
  padding: 0.65rem 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
}

.ui-block--visible {
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  color: #166534;
}

.ui-block--hidden {
  background: #fafafa;
  border: 1px dashed #d1d5db;
  color: #9ca3af;
}
</style>
