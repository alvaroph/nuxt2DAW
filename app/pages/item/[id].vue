<template>
  <div class="container mt-5">
    <div class="mb-4">
      <button @click="$router.back()" class="button is-light">← Tornar</button>
    </div>

    <div v-if="item">
      <ItemCard :item="item" mode="detail">
        <button
          @click="afegirFavorit(item)"
          class="button is-success favorite-button"
        >
          <span class="icon">
            <span class="heart-icon">❤️</span>
          </span>
          <span>Afegir a favorits</span>
        </button>
      </ItemCard>
    </div>
    <div v-else class="notification is-warning">
      <p>No s'ha trobat l'element. Si us plau, torna a la cerca.</p>
      <NuxtLink to="/cerca" class="button is-primary mt-2"
        >Anar a Cerca</NuxtLink
      >
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useMealsStore } from "@/stores/mealsStore";
import { useFavoritesStore } from "@/stores/favoritesStore";
import ItemCard from "@/components/ItemCard.vue";

const route = useRoute();
const router = useRouter();
const mealsStore = useMealsStore();
const favoritesStore = useFavoritesStore();

const item = computed(() => mealsStore.getItem(route.params.id));

function afegirFavorit(info) {
  favoritesStore.addFavorite(info);
}
</script>

<style scoped>
.favorite-button {
  width: 100%;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  margin-bottom: 1rem;
}

.favorite-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(72, 199, 142, 0.4);
}

.favorite-button:active {
  animation: likeEffect 0.4s ease;
}

.heart-icon {
  display: inline-block;
  transition: transform 0.3s ease;
}

.favorite-button:hover .heart-icon {
  transform: scale(1.2);
  animation: heartBeat 0.6s ease;
}

@keyframes likeEffect {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(0.95);
  }
  100% {
    transform: scale(1);
  }
}

@keyframes heartBeat {
  0%,
  100% {
    transform: scale(1);
  }
  25% {
    transform: scale(1.3);
  }
  50% {
    transform: scale(1.1);
  }
  75% {
    transform: scale(1.25);
  }
}
</style>
