<script setup lang="ts">
type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'icon' | 'iconCircle' | 'danger'
type ButtonSize = 'sm' | 'md' | 'lg'

withDefaults(
  defineProps<{
    variant?: ButtonVariant
    size?: ButtonSize
    block?: boolean
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    block: false,
    type: 'button',
    disabled: false
  }
)

defineOptions({
  inheritAttrs: false
})
</script>

<template>
  <button
    :type="type"
    class="btn"
    :class="[
      `btn--${variant}`,
      `btn--${size}`,
      { 'btn--block': block }
    ]"
    :disabled="disabled"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<style scoped>
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 600;
  border-radius: 8px;
  border: none;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, transform 0.2s, box-shadow 0.2s;
  white-space: nowrap;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn--block {
  width: 100%;
}

/* Sizes */
.btn--sm {
  padding: 0.25rem 0.5rem;
  font-size: 0.75rem;
}

.btn--md {
  padding: 0.5rem 1rem;
  font-size: 0.875rem;
}

.btn--lg {
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
}

/* Icon sizes */
.btn--icon.btn--sm {
  width: 1.75rem;
  height: 1.75rem;
  padding: 0;
}

.btn--icon.btn--md {
  width: 2.5rem;
  height: 2.5rem;
  padding: 0;
}

.btn--iconCircle.btn--md {
  width: 2.75rem;
  height: 2.75rem;
  padding: 0;
  border-radius: 50%;
}

/* Primary */
.btn--primary {
  background: #2563eb;
  color: #fff;
}

.btn--primary:hover:not(:disabled) {
  background: #1d4ed8;
}

/* Secondary */
.btn--secondary {
  background: #f3f4f6;
  color: #374151;
}

.btn--secondary:hover:not(:disabled) {
  background: #e5e7eb;
}

/* Ghost (link-like, e.g. Voltar) */
.btn--ghost {
  background: none;
  color: #2563eb;
}

.btn--ghost:hover:not(:disabled) {
  background: #eff6ff;
  color: #1d4ed8;
}

/* Outline (e.g. cart trigger) */
.btn--outline {
  background: #eff6ff;
  color: #2563eb;
  border: 1px solid #bfdbfe;
}

.btn--outline:hover:not(:disabled) {
  background: #dbeafe;
  color: #1d4ed8;
}

/* Icon (square) */
.btn--icon {
  background: none;
  color: #6b7280;
}

.btn--icon:hover:not(:disabled) {
  background: #f3f4f6;
  color: #1a1a1a;
}

/* Icon circle (e.g. scroll to top) */
.btn--iconCircle {
  color: #fff;
  background: #2563eb;
  box-shadow: 0 2px 12px rgba(37, 99, 235, 0.4);
}

.btn--iconCircle:hover:not(:disabled) {
  background: #1d4ed8;
  transform: scale(1.05);
}

/* Danger (text link) */
.btn--danger {
  background: none;
  color: #dc2626;
  font-size: 0.75rem;
  padding: 0.25rem 0;
}

.btn--danger:hover:not(:disabled) {
  text-decoration: underline;
}

.btn--danger.btn--md {
  padding: 0.25rem 0;
}
</style>
