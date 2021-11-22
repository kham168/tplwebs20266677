<template>
    <div id="Data-empty">
        <div class="table-empty">
              <div class="image">
                  <v-img :src="require('@/assets/images/empty.svg')" alt="empty"></v-img>
              </div>
          </div>
    </div>
</template>

<script>
export default {
    name: 'Dataempty',

    data() {
        return {
            
        };
    },

    mounted() {
        
    },

    methods: {
        
    },
};
</script>

<style lang="scss" scoped>
.table-empty{
    width: 100%;
    height: 300px;
    display: flex;
    justify-content: center;
    align-items: center;
    border-radius: .2rem;
    border: 2px solid $primary-color;
    margin: 1rem 0;

    .image{
        width: 200px;
        height: 200px;
        overflow: hidden;
        object-fit: cover;
    }
}
</style>