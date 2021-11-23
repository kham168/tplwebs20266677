<template>
  <div id="Home-Nav">
    <v-app-bar fixed app flat class="hidden-sm-and-down">
      <!-- logo section -->
      <router-link to="">
        <v-avatar size="40" color="yellow" tile>
          <img src="../assets/images/logo.png" alt="logo" />
        </v-avatar>
      </router-link>
      <!-- end -->
      
      <!-- home -->
       <router-link :to="({name:'Home'})">
         {{$t('Home.home')}}
       </router-link>
      <!-- end -->
      <!-- contact us -->
       <router-link :to="({name:'Home'})">
         {{$t('Home.contact')}}
       </router-link>
      <!-- end -->

       <!-- about us -->
       <router-link :to="({name:'Home'})">
         {{$t('Home.about')}}
       </router-link>
      <!-- end -->

      <v-spacer />


      <!-- Translate -->
      <div class="text-center">
        <v-menu offset-y bottom transition="slide-y-transition">
          <template v-slot:activator="{ on, attrs }">
            <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
            <v-btn small text v-bind="attrs" v-on="on">
              {{ $store.state.locale }}
              <v-icon class="mx-1 fa-chevron-down">far fa-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list flat>
            <v-subheader>{{ $t('Menubar.nav-menu.translate') }}</v-subheader>
            <v-list-item-group v-model="selectedItem">
              <v-list-item
                v-for="(locale, i) in locales"
                :key="i"
                link
                @click="switchLocales(locale.value)"
              >
                <v-list-item-title>{{ locale.name }}</v-list-item-title>
              </v-list-item>
            </v-list-item-group>
          </v-list>
        </v-menu>
      </div>
      <!-- end -->
    </v-app-bar>

    <!-- ****** responsive ******* -->

    <v-app-bar fixed app flat class="hidden-md-and-up">
      <v-btn icon @click="model = !model">
        <v-icon>far fa-bars</v-icon>
      </v-btn>
      <router-link to="/">
        <v-avatar size="40" color="yellow" tile>
          <img src="../assets/images/logo.png" alt="logo" />
        </v-avatar>
      </router-link>
      <v-spacer />
      <div class="text-center">
        <v-menu offset-y bottom transition="slide-y-transition">
          <template v-slot:activator="{ on, attrs }">
            <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
            <v-btn small text v-bind="attrs" v-on="on">
              {{ $store.state.locale }}
              <v-icon class="mx-1 fa-chevron-down">far fa-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list flat>
            <v-subheader>{{ $t('Menubar.nav-menu.translate') }}</v-subheader>
            <v-list-item
              v-for="(locale, i) in locales"
              :key="i"
              link
              @click="switchLocales(locale.value)"
            >
              <v-list-item-title>{{ locale.name }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
    </v-app-bar>


    <!-- Drawer -->
    <v-navigation-drawer
      v-model="model"
      app
      width="50%"
      class="hidden-md-and-up"
    >
      <v-list dense flat>
          <!-- home -->
        <v-list-item link @click="$router.push({name:'Home'})">
            <v-list-item-icon>
                <v-icon>fas fa-home</v-icon>
            </v-list-item-icon>
            <v-list-item-title>
                {{$t('Home.home')}}
            </v-list-item-title>
        </v-list-item>
        <!-- contact -->
         <v-list-item>
            <v-list-item-icon>
                <v-icon>far fa-id-card</v-icon>
            </v-list-item-icon>
            <v-list-item-title>
                {{$t('Home.contact')}}
            </v-list-item-title>
        </v-list-item>
        <!-- about -->
         <v-list-item>
            <v-list-item-icon>
                <v-icon>fas fa-building</v-icon>
            </v-list-item-icon>
            <v-list-item-title>
                {{$t('Home.about')}}
            </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
import Menubar from '../components/Menubar.vue'

export default {
  name: 'Navbar',
  components: {
    Menubar,
  },
  data() {
    return {
      selectedItem: 'LA',
      model: false,
      select: 1,
    }
  },
  computed: {
    ...mapGetters(['locales', 'locale']),
  },

  mounted() {},

  methods: {
    ...mapMutations(['SET_LANG']),
    switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },
  },
}
</script>

<style lang="scss" scoped>
element.style {
  height: 60px;
}

.theme--light.v-app-bar.v-toolbar.v-sheet {
  background-color: $primary-color;
}

.fa-globe-africa {
  color: $black;
}

.fa-chevron-down {
  font-size: 10px !important;
}

.nav-menu-bar {
  font-size: 14px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 400;
  text-decoration: none;
}
.v-application a {
  color: $black;
  text-decoration: none;
  margin: 0 1.5rem;
  font-size: 14px;
  font-weight: 500;
  transition: all .3s;
}

a.btn-login {
  font-size: 0.9rem;
  color: $black;
}

.v-list-item--dense .v-list-item__title, .v-list-item--dense .v-list-item__subtitle, .v-list--dense .v-list-item .v-list-item__title, .v-list--dense .v-list-item .v-list-item__subtitle {
    font-size: 0.8125rem;
    font-weight: 500;
    line-height: 2rem !important;
}
</style>