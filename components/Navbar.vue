<template>
  <div id="Nav-bar">
    <v-app-bar fixed app flat class="hidden-sm-and-down">
       <router-link to="/">
         <v-avatar size="40" color="yellow" tile>
        <img src="../assets/images/logo.png" alt="logo" />
      </v-avatar>
       </router-link>
       <Menubar :Menubar="$t('Menubar.Packages')"/>
       <router-link to="/News">
         <span class="nav-menu-bar">{{$t('Menubar.nav-menu.new-activity')}}</span>
       </router-link>
       <router-link to="#">
         <span class="nav-menu-bar">{{$t('Menubar.nav-menu.bussiness')}}</span>
       </router-link>
      <v-spacer />
      <v-btn @click="$router.push({name:'Search'})" icon>
        <v-icon size="20">far fa-search</v-icon>
      </v-btn>
       <nuxt-link to="/LoginForm/login" class="btn-login">{{$t('Menubar.nav-menu.sign in')}}</nuxt-link>
       <div class="text-center">
        <v-menu offset-y bottom transition="slide-y-transition">
         <template v-slot:activator="{on,attrs}">
           <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
           <v-btn small text v-bind="attrs" v-on="on">
             {{$store.state.locale}}
              <v-icon class="mx-1 fa-chevron-down">far fa-chevron-down</v-icon>
           </v-btn>
         </template>
          <v-list flat>
            <v-subheader>{{$t('Menubar.nav-menu.translate')}}</v-subheader>
                <v-list-item v-for="(locale , i) in locales" :key="i" link @click="switchLocales(locale.value)">
                <v-list-item-title>{{locale.name}}</v-list-item-title>
              </v-list-item>
          </v-list>
        </v-menu>
       </div>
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
      <v-btn icon>
        <v-icon size="20">far fa-search</v-icon>
      </v-btn>
       <nuxt-link to="/LoginForm/login" class="btn-login">{{$t('Menubar.nav-menu.sign in')}}</nuxt-link>
       <div class="text-center">
        <v-menu offset-y bottom transition="slide-y-transition">
         <template v-slot:activator="{on,attrs}">
           <v-icon class="fa-globe-africa">fas fa-globe-africa</v-icon>
           <v-btn small text v-bind="attrs" v-on="on">
             {{$store.state.locale}}
              <v-icon class="mx-1 fa-chevron-down">far fa-chevron-down</v-icon>
           </v-btn>
         </template>
          <v-list flat>
            <v-subheader>{{$t('Menubar.nav-menu.translate')}}</v-subheader>
                <v-list-item v-for="(locale , i) in locales" :key="i" link @click="switchLocales(locale.value)">
                <v-list-item-title>{{locale.name}}</v-list-item-title>
              </v-list-item>
          </v-list>
        </v-menu>
       </div>
    </v-app-bar>
     <v-navigation-drawer v-model="model" app width="50%" class="hidden-md-and-up">
      <v-list dense flat>
       <v-list-group  :value="false" no-action sub-group  v-for="(item,i) in $t('Menubar.Packages')" :key="i">
          <template v-slot:activator>
            <v-list-item-content>
              <v-list-item-title>{{item.header}}</v-list-item-title>
            </v-list-item-content>
          </template>
             <div class="list-item" v-for="(header,i) in item.subheader " :key="i">
               <v-subheader class="mx-5">{{header.text}}</v-subheader>
             <v-list-item v-for="(item,i) in header.mymenu" :key="i" link>
               <v-list-item-title>
                 {{item.menu}}
               </v-list-item-title>
             </v-list-item>
             </div>
       </v-list-group>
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
      selectedItem:'LA',
      model:false,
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
      window.location.reload();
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

.fa-globe-africa{
  color: $black-color;
}

.fa-chevron-down{
  font-size: 10px !important;
}

.nav-menu-bar{
  font-size: 14px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 400;
  text-decoration: none;
}
.v-application a {
    color: $black-color;
    text-decoration: none;
    margin: 0 1rem;
}

a.btn-login{
  font-size: .9rem;
  color: $black-color;
  
}
</style>