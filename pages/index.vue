<template>
    <div id="index">
       <Carousel :Banner="Listitem" />
    </div>
</template>

<script>
import Carousel from '../components/Carousel.vue'
export default {
    name: 'Index',
    components:{
    Carousel,
    },
    layout:'home',
    data() {
        return {
            Listitem: [
        {
          src: 'banner',
        },
        {
          src: 'banner2',
        },
      ],
        };
    },

    mounted() {
        
    },

    methods: {
        
    },
};
</script>

<style lang="scss" scoped>

</style>