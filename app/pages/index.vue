<script setup>
import { ref, onMounted } from "vue";

// Estat per controlar la càrrega i les dades
const carregant = ref(true);
const dadesPortada = ref({
  titol: "",
  subtitol: "",
  descripcio: "",
  funcionalitats: [],
});

// Simulem una crida a una API externa (això és el que fa que el contingut sigui dinàmic)
const obtenirDadesDelServidor = async () => {
  // Simulem un retard de xarxa de 1.5 segons
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Aquestes dades arriben "després" que el navegador carregui l'HTML inicial
  dadesPortada.value = {
    titol: "El Rebost del Col·leccionista",
    subtitol: "Preserva el llegat culinari, recepta a recepta.",
    descripcio:
      "Benvingut al teu santuari gastronòmic digital. Aquesta plataforma està dissenyada per als qui no només cuinen, sinó que atresoren sabors. Aquí podràs catalogar les receptes de l'àvia, els descobriments de viatges i les teves pròpies creacions.",
    funcionalitats: [
      {
        id: 1,
        icona: "📚",
        titol: "Catalogació Avançada",
        text: "Organitza per ingredients, temps o origen.",
      },
      {
        id: 2,
        icona: "🔍",
        titol: "Cercador Intel·ligent",
        text: "Troba aquell plat oblidat en segons.",
      },
      {
        id: 3,
        icona: "🔒",
        titol: "Privadesa Total",
        text: "Les teves receptes secretes estan segures aquí.",
      },
    ],
  };

  carregant.value = false;
};

// Quan el component es munta al navegador (Client Side), demanem les dades
onMounted(() => {
  obtenirDadesDelServidor();
});
</script>

<template>
  <div class="contenidor-portada">
    <div v-if="carregant" class="estat-carrega">
      <div class="spinner"></div>
      <p>Carregant la teva col·lecció...</p>
      <small class="nota-tecnica">(Simulant petició asíncrona...)</small>
    </div>

    <div v-else class="contingut-dinamic fade-in">
      <header class="hero">
        <h1 class="titol-principal">{{ dadesPortada.titol }}</h1>
        <h2 class="subtitol">{{ dadesPortada.subtitol }}</h2>
        <p class="intro">{{ dadesPortada.descripcio }}</p>
      </header>

      <section class="graella-funcionalitats">
        <div
          v-for="item in dadesPortada.funcionalitats"
          :key="item.id"
          class="targeta"
        >
          <span class="icona">{{ item.icona }}</span>
          <h3>{{ item.titol }}</h3>
          <p>{{ item.text }}</p>
        </div>
      </section>

      <div class="crida-accio">
        <button class="boto-primari">Comença a col·leccionar</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.contenidor-portada {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
  font-family: "Segoe UI", sans-serif;
  text-align: center;
  color: #2c3e50;
}

/* Estils de càrrega */
.estat-carrega {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 50vh;
  color: #666;
}

.nota-tecnica {
  font-family: monospace;
  color: #999;
  margin-top: 1rem;
}

.spinner {
  border: 4px solid #f3f3f3;
  border-top: 4px solid #42b983;
  border-radius: 50%;
  width: 40px;
  height: 40px;
  animation: spin 1s linear infinite;
  margin-bottom: 1rem;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* Estils del contingut real */
.hero {
  margin-bottom: 4rem;
}

.titol-principal {
  font-size: 3rem;
  color: #42b983;
  margin-bottom: 0.5rem;
}

.subtitol {
  font-size: 1.5rem;
  font-weight: 300;
  color: #555;
  margin-bottom: 2rem;
}

.intro {
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.6;
  font-size: 1.1rem;
}

.graella-funcionalitats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.targeta {
  padding: 2rem;
  border: 1px solid #eee;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.targeta:hover {
  transform: translateY(-5px);
}

.icona {
  font-size: 3rem;
  display: block;
  margin-bottom: 1rem;
}

.boto-primari {
  background-color: #42b983;
  color: white;
  padding: 1rem 2rem;
  border: none;
  border-radius: 50px;
  font-size: 1.2rem;
  cursor: pointer;
  font-weight: bold;
  transition: background 0.3s;
}

.boto-primari:hover {
  background-color: #3aa876;
}

.fade-in {
  animation: fadeIn 0.8s ease-in;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
