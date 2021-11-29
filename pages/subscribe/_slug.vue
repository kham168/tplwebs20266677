<template>
    <div id="Subscribe-package">
        <packageSubs/>
    </div>
</template>

<script>
import packageSubs from "../../components/subscribe/index.vue"
export default {
    name: 'TplusNuxtProjectSlug',
    components:{
    packageSubs
    },
    middleware:['auth'],
    layout:'public',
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

</style>