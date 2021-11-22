<template>
  <div id="Package-card">
    <div class="package-card">
      <div class="image-poster">
        <v-img
          :src="require(`@/assets/images/${listItem.src}.jpg`)"
          alt="package-poster"
        ></v-img>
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
        <div class="card-actions">
          <v-btn @click="usePackage" color="success">
            ລາຍລະອຽດ
          </v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import {mapGetters} from 'vuex'
export default {
  name: 'Package',
  props: ['listItem'],
  data() {
    return {}
  },

  mounted() {},

  methods: {
    ...mapGetters({
      auth: 'user/isAuth'
    }),
    usePackage(){
      if(!this.auth()){
         this.$router.push({name:'LoginForm-login'})
      }else{
         this.$store.commit('SET_PACKAGE_DETAIL')
      }
    }
  },
}
</script>

<style lang="scss" scoped>
.package-card {
  width: 100%;
  height: 500px;
  background-color: $white;
  border-radius: 0.3rem;
  box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
  overflow: hidden;

  .image-poster {
    width: 100%;
    height: 340px;
    overflow: hidden;
    object-fit: contain;
  }
  .title {
    width: 100%;
    height: 90px;
    padding: 0.5rem 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
    h4 {
      font-size: 16px;
      line-height: 28px;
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