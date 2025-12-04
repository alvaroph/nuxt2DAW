<template>
  <nav class="navbar is-primary" role="navigation" aria-label="main navigation">
    <div class="navbar-brand">
      <RouterLink class="navbar-item" to="/">
        <strong>Coleccionista</strong>
      </RouterLink>

      <a
        role="button"
        class="navbar-burger"
        aria-label="menu"
        aria-expanded="false"
        data-target="navbarBasicExample"
      >
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
        <span aria-hidden="true"></span>
      </a>
    </div>

    <div id="navbarBasicExample" class="navbar-menu">
      <div class="navbar-start">
        <RouterLink class="navbar-item" to="/">Home</RouterLink>
        <RouterLink class="navbar-item" to="/cerca">Search</RouterLink>
        <RouterLink class="navbar-item" to="/favorits">Favorites</RouterLink>
        <RouterLink class="navbar-item" to="/item/:id">Item (Debug)</RouterLink>
      </div>
    </div>
  </nav>
</template>

<style scoped>
/* No custom styles needed with Bulma */
</style>
