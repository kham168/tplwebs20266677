<template>
    <div id="Bussiness-page">
       <div class="carousel">
        <Carousel :Listitem="Listitem" />
       </div>
       
    </div>
</template>

<script>
import Carousel from "@/components/Carousel.vue"
export default {
    name: 'Index',
    components:{
     Carousel,
    },
    layout:'public',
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