<template>
    <div id="package-section">
        <div class="tab-section">
           <Tab :tabs="$t('Packages.Tab')"/>
        </div>
    </div>
</template>

<script>
import Tab from '../Tab.vue'
export default {
    name: 'Packagesection',
    components: { Tab },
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