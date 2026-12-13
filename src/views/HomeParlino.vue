<template>

  <header id="Parlino">
    <nav>
      <div class="grid grid-cols-2">
        <div id="Nome">Parlino SI</div>
        <div class="text-right mobile:hidden ml-[-16px]">
          <RouterLink :to="{ name: 'prodotto' }">Il&nbsp;prodotto</RouterLink>
          <RouterLink :to="{ name: 'ideatore' }">L'ideatore</RouterLink>
          <RouterLink :to="{ name: 'sondaggio' }">Il&nbsp;sondaggio</RouterLink>
          <RouterLink :to="{ name: 'funzioniavanzate' }">Funzioni&nbsp;avanzate</RouterLink>
        </div>
        <div class="desktop:hidden flex justify-end z-10">
          <button @click="isMenuOpen = !isMenuOpen" value="hamburger"
            class="flex flex-col justify-around h-8 w-8 p-1 rounded hover:bg-gray-400">

            <span class="h-0.5 rounded bg-gray-600 w-full"></span>
            <span class="h-0.5 rounded bg-gray-600 w-full"></span>
            <span class="h-0.5 rounded bg-gray-600 w-full"></span>
          </button>

          <template v-if="isMenuOpen">
            <div class="text-[3.5vw] grid grid-rows-3 pl-3">
              <RouterLink class="item-animation self-center" :to="{ name: 'prodotto' }">Il prodotto</RouterLink>
              <RouterLink class="item-animation self-center" :to="{ name: 'ideatore' }">L'ideatore</RouterLink>
              <RouterLink class="item-animation self-center" :to="{ name: 'sondaggio' }">Il sondaggio</RouterLink>
              <RouterLink class="item-animation self-center" :to="{ name: 'funzioniavanzate' }">Funzioni&nbsp;avanzate
              </RouterLink>
            </div>
          </template>
        </div>
      </div>
    </nav>
  </header>
  <main class="bg-white">
    <RouterView />
  </main>
</template>
<script setup lang="ts">
  import { RouterLink, RouterView } from 'vue-router'
  import { isMenuOpen, Iniziaizza } from '@/Parlino/assets/config/HomeParlino'
  Iniziaizza()
</script>

<style scoped lang="scss">

</style>
