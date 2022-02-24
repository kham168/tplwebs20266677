<template>
  <div id="Data-empty">
    <div class="table-empty">
      <div class="image">
        <v-img :src="require('@/assets/images/No.svg')" alt="empty"></v-img>
      </div>
      <div class="message">
        <h3>{{$t('Empty.message')}}</h3>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Dataempty',

  data() {
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.table-empty {
  width: 100%;
  height: 300px;
  display: flex;
  flex-direction:column;
  justify-content: center;
  align-items: center;
  margin: 1rem 0;

  .image {
    width: 200px;
    height: 200px;
    overflow: hidden;
    object-fit: cover;
  }
  .message{
    padding: 20px 0;
    font-size:16px;
    font-weight: 300;
  }
}
</style>