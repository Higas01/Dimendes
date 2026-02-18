<script setup lang="ts"></script>

<template>
  <article class="card-skeleton">
    <div class="card-skeleton__image" />
    <div class="card-skeleton__content">
      <div class="card-skeleton__line card-skeleton__line--title" />
      <div class="card-skeleton__line card-skeleton__line--price" />
      <div class="card-skeleton__line card-skeleton__line--rating" />
    </div>
  </article>
</template>

<style scoped>
.card-skeleton {
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-skeleton__image {
  height: 200px;
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e8e8e8 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.2s ease-in-out infinite;
}

.card-skeleton__content {
  padding: 1rem 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.card-skeleton__line {
  height: 1rem;
  border-radius: 4px;
  background: linear-gradient(
    90deg,
    #f0f0f0 25%,
    #e8e8e8 50%,
    #f0f0f0 75%
  );
  background-size: 200% 100%;
  animation: skeleton-shimmer 1.2s ease-in-out infinite;
}

.card-skeleton__line--title {
  width: 100%;
  height: 1rem;
  animation-delay: 0.1s;
}

.card-skeleton__line--price {
  width: 30%;
  height: 1.25rem;
  animation-delay: 0.2s;
}

.card-skeleton__line--rating {
  width: 50%;
  height: 0.875rem;
  animation-delay: 0.3s;
}

@keyframes skeleton-shimmer {
  0% {
    background-position: 200% 0;
  }
  100% {
    background-position: -200% 0;
  }
}
</style>
