<template>
  <div class="card h-100">
    <div class="card-image">
      <figure class="image is-4by3">
        <img width="300px" :src="item.strMealThumb" :alt="item.strMeal" />
      </figure>
    </div>
    <div class="card-content">
      <div class="media">
        <div class="media-content">
          <p class="title is-4">{{ item.strMeal }}</p>
          <slot></slot>
          <p class="subtitle is-6">
            <span class="tag is-primary mr-2">{{ item.strCategory }}</span>
            <span class="tag is-info">{{ item.strArea }}</span>
          </p>
        </div>
      </div>

      <div v-if="mode === 'detail'">
        <iaRecomendation :info="item.strMeal" />

        <div class="content">
          <div class="tags are-medium" v-if="item.strTags">
            <span
              v-for="tag in item.strTags.split(',')"
              :key="tag"
              class="tag"
              >{{ tag }}</span
            >
          </div>

          <p class="instructions">
            {{ item.strInstructions }}
          </p>

          <div class="ingredients mt-4">
            <p class="has-text-weight-bold">Ingredients:</p>
            <ul>
              <li v-for="(ingredient, index) in ingredients" :key="index">
                {{ ingredient.measure }} {{ ingredient.name }}
              </li>
            </ul>
          </div>

          <div class="mt-4">
            <a
              v-if="item.strYoutube"
              :href="item.strYoutube"
              target="_blank"
              class="button is-small is-danger mr-2"
            >
              YouTube
            </a>
            <a
              v-if="item.strSource"
              :href="item.strSource"
              target="_blank"
              class="button is-small is-link"
            >
              Source
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>


const props = defineProps({
  item: {
    type: Object,
    required: true,
  },
  mode: {
    type: String,
    default: "summary", // 'summary' or 'detail'
  },
});

const ingredients = computed(() => {
  const result = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = props.item[`strIngredient${i}`];
    const measure = props.item[`strMeasure${i}`];

    if (ingredient && ingredient.trim() !== "") {
      result.push({
        name: ingredient,
        measure: measure ? measure : "",
      });
    }
  }
  return result;
});
</script>

<style scoped>
.instructions {
  max-height: 150px;
  overflow-y: auto;
  margin-bottom: 1rem;
  white-space: pre-line;
}
.h-100 {
  height: 100%;
}
</style>
