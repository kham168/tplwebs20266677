<template>
  <div id="Nav-bar">
    <v-app-bar fixed app flat class="hidden-sm-and-down">
      <!-- logo section -->
      <router-link to="/">
        <v-avatar size="40" color="transparent" tile>
          <img :src="$store.getters.Logo" alt="logo" />
        </v-avatar>
      </router-link>
      <!-- end -->

      <!-- navbar menu -->
      <Menubar :Menubar="$t('Menubar.Packages')" />
      <!-- end -->

      <!-- News-Activity -->
      <router-link :to="{ name: 'news' }">
        <span class="nav-menu-bar">{{
          $t('Menubar.nav-menu.new-activity')
        }}</span>
      </router-link>
      <!-- end -->

      <!-- Bussiness -->
      <router-link :to="{ name: 'tplus-about-us' }">
        <span class="nav-menu-bar">{{ $t('Menubar.nav-menu.bussiness') }}</span>
      </router-link>
      <!-- end -->
      <!-- help -->
      <router-link :to="{ name: 'help' }">
        <span class="nav-menu-bar">{{ $t('Home.contact') }}</span>
      </router-link>
      <!-- end -->

      <v-spacer />

      <!-- Search -->
      <v-btn @click="$router.push({ name: 'search' })" icon>
        <v-icon size="20">far fa-search</v-icon>
      </v-btn>
      <!-- end -->

      <!-- Login -->
      <nuxt-link
        v-if="$store.getters['user/LoggedIn'] == false"
        :to="{ name: 'login-form-login' }"
        class="btn-login"
        >{{ $t('Menubar.nav-menu.sign in') }}</nuxt-link
      >
      <!-- end -->

      <!-- Translate -->
      <div class="text-center mx-3">
        <v-menu offset-y bottom transition="slide-y-transition">
          <template v-slot:activator="{ on, attrs }">
            <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
            <v-btn small text v-bind="attrs" v-on="on">
              {{ $store.getters.locale }}
              <v-icon class="mx-1 fa-chevron-down">far fa-chevron-down</v-icon>
            </v-btn>
          </template>
          <v-list flat>
            <v-subheader>{{ $t('Menubar.nav-menu.translate') }}</v-subheader>
            <v-list-item-group>
              <v-list-item
                v-for="(locale, i) in locales"
                :key="i"
                link
                @click="switchLocales(locale.value)"
              >
                <v-list-item-title>
                  <div class="language-items">
                  <div class="image-flag">
                    <v-img :src="locale.flag"></v-img>
                  </div>
                  <span>{{ locale.name }}</span>
                </div>
                </v-list-item-title>
              </v-list-item>
            </v-list-item-group>
          </v-list>
        </v-menu>
      </div>
      <!-- end -->

      <!-- profile -->
      <v-menu offset-y bottom v-if="$store.getters['user/LoggedIn']">
        <template v-slot:activator="{ on, attrs }">
          <v-avatar
            size="35"
            color="white"
            v-on="on"
            v-bind="attrs"
            class="pa-1"
          >
            <i style="font-size: 30px" class="fas fa-user-circle"></i>
          </v-avatar>
        </template>
        <v-list shaped>
          <v-subheader class="About-me">{{ $t('AboutMe.title') }}</v-subheader>
          <v-list-item-group v-model="select">
            <v-list-item
              v-for="(item, i) in $t('AboutMe.mymenu')"
              :key="i"
              @click="$router.push({ name: item.to })"
            >
              <v-list-item-icon>
                <v-icon>{{ item.icon }}</v-icon>
              </v-list-item-icon>
              <v-list-item-title>
                {{ item.text }}
              </v-list-item-title>
            </v-list-item>
            <v-list-item @click="Loggout">
              <v-list-item-icon>
                <v-icon>fal fa-sign-out-alt</v-icon>
              </v-list-item-icon>
              <v-list-item-title>
                {{ $t('AboutMe.logout') }}
              </v-list-item-title>
            </v-list-item>
          </v-list-item-group>
        </v-list>
      </v-menu>
      <!-- end -->
    </v-app-bar>

    <!-- ****** responsive ******* -->
    <v-app-bar fixed app flat class="hidden-md-and-up">
      <v-btn icon @click="model = !model">
        <v-icon>far fa-bars</v-icon>
      </v-btn>
      <v-spacer />
      <v-btn icon>
        <v-icon size="20">far fa-search</v-icon>
      </v-btn>

      <!-- Loggin -->
      <!-- <nuxt-link to="/LoginForm/login" class="btn-login">{{
        $t('Menubar.nav-menu.sign in')
      }}</nuxt-link> -->
      <!-- end -->

      <!-- translate -->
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
              class="translate-language"
            >
              <v-list-item-title>
                <div class="language-items">
                  <div class="image-flag">
                    <v-img :src="locale.flag"></v-img>
                  </div>
                  <span>{{ locale.name }}</span>
                </div>
              </v-list-item-title>
            </v-list-item>
          </v-list>
        </v-menu>
      </div>
      <!-- end -->
    </v-app-bar>
    <v-navigation-drawer
      v-model="model"
      app
      width="70%"
      class="hidden-md-and-up"
    >
      <v-list flat>
        <nuxt-link to="/" class="mx-7">
          <v-icon class="mr-3">fas fa-home</v-icon>
          <span>Home</span>
        </nuxt-link>
      </v-list>
      <v-divider></v-divider>
      <v-list dense flat>
        <v-list-group
          :value="false"
          no-action
          sub-group
          v-for="(item, i) in $t('Menubar.Packages')"
          :key="i"
        >
          <template v-slot:activator>
            <v-list-item-content>
              <v-list-item-title>{{ item.header }}</v-list-item-title>
            </v-list-item-content>
          </template>
          <div
            class="list-items"
            v-for="(header, i) in item.subheader"
            :key="i"
          >
            <!-- <v-subheader class="mx-5">{{ header.text }}</v-subheader> -->
            <div
              class="list--item--link"
              v-for="(item, i) in header.mymenu"
              :key="i"
            >
              <a
                class="link--to--external"
                v-if="item.href"
                :href="item.href"
                :target="item.target"
              >
                <v-list-item>
                  <v-list-item-title class="text-menu">
                    {{ item.menu }}
                  </v-list-item-title>
                </v-list-item>
              </a>
              <router-link v-else link :to="{ name: item.to }">
                <v-list-item>
                  <v-list-item-title class="text-menu">
                    {{ item.menu }}
                  </v-list-item-title>
                </v-list-item>
              </router-link>
            </div>
          </div>
        </v-list-group>
      </v-list>
      <v-divider></v-divider>
      <v-list flat class="text-left" style="padding-left:38px">
        <v-list-item>
          <v-list-item-title>
            <!-- News-Activity -->
            <router-link :to="{ name: 'news' }">
              <span class="nav-menu-bar">{{
                $t('Menubar.nav-menu.new-activity')
              }}</span>
            </router-link>
            <!-- end -->
          </v-list-item-title>
        </v-list-item>
        <v-list-item>
          <v-list-item-title>
            <!-- Bussiness -->
            <router-link :to="{ name: 'tplus-about-us' }">
              <span class="nav-menu-bar">{{
                $t('Menubar.nav-menu.bussiness')
              }}</span>
            </router-link>
            <!-- end -->
          </v-list-item-title>
        </v-list-item>
        <v-list-item>
          <v-list-item-title>
            <!-- help -->
            <router-link :to="{ name: 'help' }">
              <span class="nav-menu-bar">{{ $t('Home.contact') }}</span>
            </router-link>
            <!-- end -->
          </v-list-item-title>
        </v-list-item>
      </v-list>
      <v-divider></v-divider>
      <v-list flat style="padding-left:38px">
        <v-list-item>
          <!-- Login -->
          <nuxt-link
            v-if="$store.getters['user/LoggedIn'] == false"
            to="/login-form/login"
            class="btn-login"
            >{{ $t('Menubar.nav-menu.sign in') }}</nuxt-link
          >
          <!-- end -->
          <v-btn color="success" @click="Loggout" text v-else>
            <v-icon class="mr-3">fal fa-sign-out</v-icon>
            {{ $t('AboutMe.logout') }}
          </v-btn>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
import { mapGetters, mapMutations, mapActions } from 'vuex'
import Menubar from '../components/Menubar.vue'

export default {
  name: 'Navbar',
  components: {
    Menubar,
  },
  data() {
    return {
      selectedItem: 'la',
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
    ...mapActions({
      CustomerLoggout: 'user/destroyToken',
      success: 'modal/setSuccess',
    }),
    switchLocales(value) {
      this.SET_LANG(value)
      this.$i18n.locale = value
      window.location.reload()
    },
    Loggout() {
      this.CustomerLoggout()
      this.success(this.$t('Notific.logout'))
    },
  },
}
</script>

<style lang="scss" scoped>
element.style {
  height: 60px;
}

.theme--light.v-app-bar.v-toolbar.v-sheet {
  background-color: $white;
}

.fa-globe-africa {
  color: $black;
}

.fa-chevron-down {
  font-size: 10px !important;
}


.nav-menu-bar {
  font-size: 16px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 500;
  text-decoration: none;
  padding: 0 10px;
}

.v-application--is-ltr .v-list-group--sub-group .v-list-group__items .v-list-item {
    padding-left: 64px;
}
.v-application a {
  color: $black;
  text-decoration: none;
}

a.btn-login {
  font-size: 16px;
  font-weight: 500;
  color: $black;
  padding: 0 10px;
}

.list-item {
  height: fit-content;
  
}
.list--item--link {
  height: fit-content;
  font-size: 16px;
  color: $black;

  .link--to--external {
    margin: 0 !important;
  }
}

.v-list-item--dense .v-list-item__content, .v-list--dense .v-list-item .v-list-item__content {
    padding: 8px 0;
    height: 50px;
}

.v-list-item--dense .v-list-item__title, .v-list-item--dense .v-list-item__subtitle, .v-list--dense .v-list-item .v-list-item__title, .v-list--dense .v-list-item .v-list-item__subtitle {
    font-size: 16px !important;
    font-weight: 500;
    line-height: 1rem;
}


@media (max-width:912px) {
 
}
</style>
