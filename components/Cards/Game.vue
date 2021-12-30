<template>
    <div id="Game">
        <div class="card">
            <nuxt-link to="#">
            <div class="image">
             <v-img src="" :lazy-src="require('@/assets/images/gaming.jpg')" alt="game"></v-img>
            </div>
            <div class="name-game">
               <h4>Game Name</h4>
            </div>
            </nuxt-link>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Game',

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
.card{
    width: 100%;
    background-color: $white;
    border-radius: .3rem;
    overflow: hidden; 
    box-shadow: rgba(0, 0, 0, 0.04) 0px 3px 5px;
    transition: all .3s;
    .image{
       width: 100%;
       height: 150px;
       overflow: hidden;
       object-fit: cover;
    }

    .name-game{
     width: 100%;
     text-align: center;
     padding: 1rem 0;
     
     h4{
         font-weight: 500;
         font-size: 16px;
         color: $black;
     }
    }

    &:hover{
     transform: translateY(-3px);
    }
}
</style>