<template>
  <div id="card-menu">
    <div class="card">
      <a :href="items.href" v-if="items.href" target="_blank">
         <div class="card-icon">
          <i :class="items.icon"></i>
        </div>
        <div class="card-text">
          <h3>{{ items.text }}</h3>
        </div>
      </a>
      <router-link :to="{name:items.to}" v-else>
        <div class="card-icon">
          <i :class="items.icon"></i>
        </div>
        <div class="card-text">
          <h3>{{ items.text }}</h3>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Cardmenu',
  props: ['items'],
  data() {
    return {}
  },

  mounted() {},

  methods: {
    NextTo(router){
      console.log(router);
    }
  },
}
</script>

<style lang="scss" scoped>
.card {
  width: 140px;
  height: 140px;
  background-color: $white;
  border-radius: 0.7rem;
  box-shadow: rgba(201, 202, 204, 0.2) 0px 8px 24px;
  text-align: center;
  transition: all 0.2s ease;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;

  &:hover {
    transform: translateY(-5px);
  }

  .card-icon {
    width: 100%;
    height: 50%;
    padding: 1.5rem 0;

    i {
      width: 4rem;
      height: 4rem;
      padding: 1rem;
      background-color: transparent;
      background-image: url('@/assets/images/polygon.svg');
      background-position: center;
      background-repeat: no-repeat;
      background-size: cover;
      color: $white;
      font-size: 18px;
      font-weight: 600;
    }
  }

  .card-text {
    width: 100%;
    height: 50%;
    padding: 1.5rem 0;

    h3 {
      font-size: 14px;
      font-weight: 500;
      color: $black;
    }
  }
}

@media (max-width:768px) {
  .card{
    width: 100px;
    height: 100px;

    .card-icon{
      padding: 15px 0;
      i{
        width: 45px;
        height: 50px;
        background-size: contain;
        padding: 15px;
        font-size: 14px;
        font-weight: 600;
      }
    }

    .card-text{
     padding: 15px 0;
      h3{
        font-size: 12px;
        font-weight: 500;
        text-transform: uppercase;
      }
    }
  }
}
</style>