<template>
  <div class="field has-addons mb-5">
    <div class="control is-expanded">
      <input
        class="input"
        v-model="searchQuery"
        type="text"
        placeholder="Search for meals..."
      />
    </div>
    
    <div class="control">
      <button class="button is-primary" @click="doSearch">Search</button>
    </div>
  </div>
</template>
<script setup>

    const searchQuery = ref("");

    const emit = defineEmits(["search"]);

    function doSearch() {
      emit("search", searchQuery.value);
    }
</script>
