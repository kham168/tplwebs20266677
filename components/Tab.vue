<template>
    <div id="Tab-menu">
       <v-tabs
           centered
           v-model="activeTab"
           class="elevation-0 tabs"
       >
        <v-tab exact v-for="(tab , i) in tabs" :key="i" @click.prevent="isNextRoute(tab.to)">
               {{tab.text}}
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
            activeTab:'',
        };
    },

    mounted() {
    },

    methods: {
       isNextRoute(to){
         this.$router.push({name:to})
       } 
    },
};
</script>

<style lang="scss" scoped>
.content{
    width: 100%;
    padding: 0;
}

.v-application a {
    cursor: pointer;
    text-decoration: none;
    color: $black;
}

.v-tab {
    background: $gray-light;
    margin: 0 10px;
    border-radius: 5px 5px 0 0;
    color: $black;
}

</style>