<template>
    <div id="Refill-page">
       <section class="refill-container">
           <div class="carousel">
               <Carousel :Listitem="items"/>
           </div>
           <div class="tab-menu">
              <Tabs :tabs="$t('Refill.tab')"/>
           </div>
       </section> 
    </div>
</template>

<script>

import Carousel from "@/components/Carousel.vue"
import Tabs from "@/components/Tab.vue"

export default {
    name: 'Index',
    components:{
    Carousel,
    Tabs,
    },
    layout:'public',
    data() {
        return {
            items: [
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
.carousel{
    width: 100%;
    height: 360px;
    overflow: hidden;
    object-fit: cover;
    border-radius: .3rem;

}

  .tab-menu{
        width: 100%;
        margin: 1rem 0;
    }
</style>