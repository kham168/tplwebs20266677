<template>
    <div id="card-menu">
        <div class="card">
            <router-link :to="items.to">
              <div class="card-icon">
                 <i :class="items.icon"></i>
              </div>
              <div class="card-text">
                  <h3>{{items.text}}</h3>
              </div>
            </router-link>
        </div>
    </div>
</template>

<script>
export default {
    name: 'Cardmenu',
    props:['items'],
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
    width:160px;
    height: 160px;
    background-color: $white-color;
    border-radius: .2rem;
    box-shadow: rgba(201, 202, 204, 0.2) 0px 8px 24px;
    text-align: center;
    transition: all .2s ease;
    background-repeat: no-repeat;
    background-size: cover;
    background-position: center;

    &:hover{
        transform: translateY(-5px);
    }

    .card-icon{
        width: 100%;
        height: 50%;
        padding: 2rem 0;

        i{  
            width: 3rem;
            height: 3rem;
            padding: 1rem;
            background-color: $primary-color;
            border-radius: 50%;
            color: $primary-light;
        }
    }

    .card-text{
        width: 100%;
        height: 50%;
        padding: 1rem 0;

        h3{
            font-size: 14px;
            color: $black-color;
        }
    }

    
}
</style>