
export const useSearch = () => {
  const api = useApi();
 
  const store = useMealsStore();

  const query = ref("");
  const results = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const search = async () => {
    loading.value = true;
    error.value = null;

    try {
      const response = await api.get("/search.php", {
        params: { f: query.value },
      });
      results.value = response.data.meals;
      store.setItems(results.value);
    } catch (e) {
      error.value = "Error carregant dades.";
    }

    loading.value = false;
  };

  return { query, results, loading, error, search };
};
