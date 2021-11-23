<template>
    <div id="Tab-menu">
       <v-tabs
           v-model="model"
           centered
       >
        <v-tab v-for="(tab , i) in tabs" :key="i">
           <NuxtLink :to="({name:tab.to})">
               {{tab.text}}
           </NuxtLink>
        </v-tab>
       </v-tabs> 
        <div class="content">
             <NuxtChild />
        </div>
    </div>
</template>

<script>
export default {
    name: 'Tab',
    props:['tabs'],
    data() {
        return {
           model: this.$route.matched,
        };
    },

    mounted() {
        console.log('model:'+this.model);
    },

    methods: {
        
    },
};
</script>

<style lang="scss" scoped>
.content{
    width: 100%;
    padding: 1rem;
}

.v-application a {
    cursor: pointer;
    text-decoration: none;
    color: $black;
}
</style>