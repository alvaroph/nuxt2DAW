import { defineStore } from "pinia";
import { ref } from "vue";

export const useMealsStore = defineStore("meals", () => {
  const items = ref({});

  function setItems(meals) {
    if (Array.isArray(meals)) {
      meals.forEach((meal) => {
        items.value[meal.idMeal] = meal;
      });
    }
  }

  function getItem(id) {
    return items.value[id];
  }

  return { items, setItems, getItem };
});
