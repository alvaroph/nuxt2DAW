<template>
  <h1>FAVORITS</h1>

  <div class="column is-one-quarter" v-for="actual in store.favorites">
    <ItemCard :item="actual" />
  </div>
</template>

<script setup>

const store = useFavoritesStore();
</script>
