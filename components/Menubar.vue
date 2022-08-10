<template>
  <div id="menu-bar">
    <div class="dropdown" v-for="(item, i) in Menubar" :key="i">
      <button class="btn-drop">
        <span class="nav-bar-menu">{{ item.header }}</span>
        <v-icon class="fa-chevron-down">far fa-chevron-down</v-icon>
      </button>
      <div class="dropdown-content">
        <v-row>
          <v-col cols="10">
            <div class="content">
              <div class="menu" v-for="(header, i) in item.subheader" :key="i">
                <v-list dense flat>
                  <!-- <v-list-item>
                    <span class="text-title">
                      {{ header.text }}
                    </span>
                  </v-list-item> --> 
                  <div class="" v-for="(item, i) in header.mymenu" :key="i">
                    <a
                      v-if="item.href"
                      link
                      :href="item.href"
                      :target="item.target"
                      class="text-menu"
                    >
                      <v-list-item>
                        <v-list-item-title class="text-menu">
                         <div class="text-menu-item">
                            <v-icon class="text-menu">{{ item.icon }}</v-icon>
                            <span> {{ item.menu }}</span>
                          </div>
                        </v-list-item-title>
                      </v-list-item>
                    </a>
                    <router-link v-else link :to="{ name: item.to }">
                      <v-list-item>
                        <v-list-item-title class="text-menu">
                          <div class="text-menu-item">
                            <v-icon class="text-menu">{{ item.icon }}</v-icon>
                            <span> {{ item.menu }}</span>
                          </div>
                        </v-list-item-title>
                      </v-list-item>
                    </router-link>
                  </div>
                </v-list>
              </div>
            </div>
          </v-col>
          <v-col cols="2">
            <v-list class="d-flex justify-center">
              <v-list-item>
                <v-avatar size="45" color="red" tile class="ma-1">
                  <img :src="$store.getters.Logo" alt="logo-menubar" />
                </v-avatar>
              </v-list-item>
            </v-list>
          </v-col>
        </v-row>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Menubar',
  props: ['Menubar'],
  data() {
    return {

    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.v-list-item__title,
.v-list--dense .v-list-item .v-list-item__subtitle {
  font-size: 14px !important;
  font-weight: normal !important;
  line-height: 1rem;
  transition: all 0.2s ease;

  &:hover {
    color: $primary-color;
  }
}

.fa-chevron-down {
  font-size: 10px !important;
}

.text-title {
  font-size: 16px;
  font-weight: 500 !important;
  color: $primary-color;
}

.text-menu {
  font-size: 14px;
  font-weight: 500 !important;
  color: $black;

  &:hover {
    color: $primary-color;
  }

  .text-menu-item {
    font-size: 14px;
    font-weight: 500 !important;
    color: $black;

    &:hover {
      color: $primary-color;
    }
  }

  .text-menu-icon {
    font-size: 14px;
    font-weight: 500 !important;
    color: $black;
  }
}

.v-list-item--dense .v-list-item__title,
.v-list-item--dense .v-list-item__subtitle,
.v-list--dense .v-list-item .v-list-item__title,
.v-list--dense .v-list-item .v-list-item__subtitle {
  font-size: 16px !important;
  font-weight: 500;
  line-height: 2rem !important;
  padding: 10px 0 !important;
}
</style>
