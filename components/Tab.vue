<template>
    <div id="Tab-menu">
       <v-tabs
           centered
           v-model="tab"
       >
        <v-tab v-for="(tab , i) in tabs" :key="i" >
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
            tab:this.$route.name,
        };
    },

    mounted() {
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