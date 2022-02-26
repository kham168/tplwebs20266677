<template>
  <div id="Package-card">
    <router-link
      :to="{ name: 'packages-slug', params: { slug: listItem.slug } }"
    >
      <div class="package-card transition">
        <div class="image-poster">
          <v-img :src="listItem.image" alt="package-poster"></v-img>
        </div>
        <div class="card-content">
          <div class="title">
            <h4>{{ listItem.title }}</h4>
          </div>
          <!-- <div class="description">
          <p>
            {{listItem.description}}
          </p>
        </div> -->
        </div>
      </div>
    </router-link>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
export default {
  name: 'Package',
  props: ['listItem'],
  data() {
    return {}
  },

  mounted() {},

  methods: {
    ...mapGetters({
      auth: 'user/isAuth',
    }),
    usePackage() {
      if (!this.auth()) {
        this.$router.push({ name: 'LoginForm-login' })
      } else {
        this.$store.commit('SET_PACKAGE_DETAIL')
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.package-card {
  width: 100%;
  height: 100%;
  border-radius: 0.3rem;
  box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
  overflow: hidden;

  .image-poster {
    width: 100%;
    height: 100%;
    overflow: hidden;
    object-fit: contain;
  }
  .title {
    width: 100%;
    height: 40px;
    padding: 0.5rem 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    background-color: $white;
    h4 {
      width: 90%;
      font-size: 14px;
      font-weight: 500;
      line-height: 28px;
      color: $black;
      display: -webkit-box;
      -webkit-line-clamp: 1;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }

  .description {
    width: 100%;
    height: 85px;
    padding: 1rem 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;

    p {
      font-size: 14px;
    }
  }

  .card-actions {
    width: 100%;
    padding: 1rem 1rem;
    display: inline-flex;
    justify-content: flex-end;
    align-items: center;
  }
}
</style>
