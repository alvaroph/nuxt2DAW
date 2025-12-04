<template>
  <h1 class="title">CERCA</h1>

  <searchBar @search="(valor) => ejecutaBusqueda(valor)" />

  <div class="columns is-multiline">
    <div
      class="column is-one-quarter"
      v-for="actual in results"
      :key="actual.idMeal"
    >
      <item-card :item="actual">
        <div class="buttons">
          <NuxtLink
            :to="`/item/${actual.idMeal}`"
            class="button is-info is-light"
          >
            Veure detalls
          </NuxtLink>
          <button
            @click="afegirFavorit(actual)"
            class="button is-success favorite-button"
          >
            <span class="icon">
              <span class="heart-icon">❤️</span>
            </span>
            <span>Afegir a favorits</span>
          </button>
        </div>
      </item-card>
    </div>
  </div>
</template>

<script setup>
/*import searchBar from "@/components/searchBar.vue";
import ItemCard from "@/components/ItemCard.vue";
import { useFavoritesStore } from "@/stores/favoritesStore";
import { useSearch } from "@/composables/useSearch";*/

const { query, results, loading, error, search } = useSearch();

async function ejecutaBusqueda(valor) {
  query.value = valor;
  await search();
}

function afegirFavorit(info) {
  const store = useFavoritesStore();
  store.addFavorite(info);
  console.log("estoy añadiendo al store de pinia " + info);
}
</script>

<style scoped>
.favorite-button {
  width: 100%;
  font-weight: 600;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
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
