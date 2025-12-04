// stores/favoritesStore.js
import { defineStore } from "pinia";

export const useFavoritesStore = defineStore("favorites", {
  state: () => {
    return { favorites: [] };
  },
  actions: {
    addFavorite(item) {
      this.favorites.push(item);
    },

    removeFavorite: function (itemId) {
      var updated = [];
      for (var i = 0; i < this.favorites.length; i++) {
        var item = this.favorites[i];
        if (item.id !== itemId) {
          updated.push(item);
        }
      }
      this.favorites = updated;
    },
  },

  getters: {
    isFavorite: function (itemId) {
      for (var i = 0; i < this.favorites.length; i++) {
        var item = this.favorites[i];
        if (item.id === itemId) {
          return true;
        }
      }
      return false;
    },
  },
});
