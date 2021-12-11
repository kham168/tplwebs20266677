<template>
  <div id="Package-card">
    <router-link
      :to="{ name: 'Activity-activity', params: { activity: listItem.slug } }"
    >
      <div class="package-card transition">
        <div class="image-poster">
          <!-- w 1440px h 960 px -->
          <v-img
            v-for="(img, i) in listItem.image"
            :key="i"
            :src="img"
            alt="package-poster"
          ></v-img>
        </div>
        <div class="card-content">
          <div class="title">
            <h4 class="text-title">{{ listItem.title }}</h4>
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
export default {
  name: 'Activity',
  props: ['listItem'],
  data() {
    return {}
  },

  mounted() {
  },

  methods: {},
}
</script>

<style lang="scss" scoped>
.package-card {
  width: 100%;
  height: 100%;
  background-color: $white;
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
    height: 70px;
    padding: 0.5rem 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    h4 {
      font-size: 14px;
      font-weight: 500;
      line-height: 28px;
      color: $black;
    }
  }

  .description {
    width: 100%;
    height: 85px;
    padding: 1rem 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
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