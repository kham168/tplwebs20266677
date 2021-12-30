<template>
  <div id="Jobs">
    <div class="card">
      <div class="container">
        <div class="title-job">
          <h2>{{Jobs.title}}</h2>
        </div>
        <div class="description">
          <p>
           {{Jobs.description}}
          </p>
        </div>
        <div class="jobs-type">
          <div class="item">
            <i class="fas fa-user-clock"></i>
            <span>Fulltime</span>
          </div>
          <div class="item">
            <i class="fas fa-map-marker-alt"></i>
            <span>Vientiane, Laos</span>
          </div>
        </div>
        <div class="action">
          <v-btn @click="$router.push({name:'FindJobs-apply',params:{apply:Jobs.title}})" color="success">Apply</v-btn>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TplusNuxtProjectJob',
  props:['Jobs'],
  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  border-radius: 0.3rem;
  border: 1.5px solid $primary-color;
  background-color: $white;
  padding:0 1rem;

  .title-job h2 {
    font-size: 24px;
    font-weight: 500;
    color: $primary-color;
    text-align: left;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .description p {
    font-size: 14px;
    font-weight: 500;
    color: $gray-dark;
    text-align: left;
    line-height: 1.5;
    padding: 0.5rem 0;
     display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-overflow: ellipsis;
  }
 
  .item i,span{
      font-size: 14px;
      margin: .5rem .3rem;
      color: $gray-dark;
  }
  .item span{
      font-weight: normal;
  }

  .action{
      width: 100%;
      display: flex;
      justify-content: flex-end;
      align-items: center;
  }

}
</style>