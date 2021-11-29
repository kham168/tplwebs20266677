<template>
  <div id="Home-page">

    <!-- Banner -->
    <div class="sectionItem home-container">
      <Banner :Banner="Listitem" />
    </div>
   <!-- end -->

   <!-- Main Menu -->
    <section class="sectionItem menu-card">
      <div class="menu-content">
        <CardMenu :items="item" v-for="(item, i) in $t('MainMenu')" :key="i" />
      </div>
    </section>
    <!-- end -->
    
    <!-- Package -->
    <section class="sectionItem package-section">
      <div class="title">
        <h3 class="text-title">{{$t('Main.package.title')}}</h3>
       <router-link :to="{name:'packages'}">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="package-content">
        <v-row>
          <v-col
            v-for="(item, i) in Packages"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Packages :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!-- end -->
  <section class="sectionItem Sim-Card">
      <div class="title">
        <h3 class="text-title">{{$t('Main.simcard.title')}}</h3>
      </div>
      <div class="package-content">
       <SIMCard :ImageList="ImageList"/>
      </div>
    </section>
    <!-- Activity -->
    <section class="sectionItem activity-section">
      <div class="title">
        <h3 class="text-title">{{$t('Main.activity.title')}}</h3>
        <router-link :to="{name:'Activity'}">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col
            v-for="(item, i) in Activity"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!--end-->
     <!-- Promotions -->
    <section class="sectionItem promotion">
      <div class="title">
        <h3 class="text-title">{{$t('Main.promotion')}}</h3>
        <router-link :to="{name:'Activity'}">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col
            v-for="(item, i) in Activity"
            :key="i"
            cols="12"
            xs="6"
            sm="6"
            md="3"
            xl="3"
            lg="3"
          >
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
    <!--end-->

    <section class="chat-button">
     <Chatbutton/>
    </section>
  </div>
</template>

<script>
import Banner from '../../components/mainCarousel.vue'
import CardMenu from '@/components/Cards/CardMenu.vue'
import Packages from '@/components/Cards/Package.vue'
import SIMCard from '@/components/Cards/SIMCard.vue'
import Activity from '@/components/Cards/Activity.vue'
import Chatbutton from "../../components/Chat/buttonChat.vue"
export default {
  name: 'Home',
  components: {
    Banner,
    CardMenu,
    Packages,
    SIMCard,
    Activity,
    Chatbutton
  },
  layout: 'public',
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
      Packages: [
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          to:'subscribe-slug'
        },
        {
          src: 'package2',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
            to:'subscribe-slug'
        },
        {
          src: 'package3',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
            to:'subscribe-slug'
        },
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
            to:'subscribe-slug'
        },
      ],
      Activity: [
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News1',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News1',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
      ImageList: [
        {
          src: 'News1',
        },
        {
          src: 'News2',
        },
        {
          src: 'News3',
        },
        {
          src: 'News2',
        },
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>


// ************* topping ************

#Home-page {
  width: 100%;

  -ms-box-orient: horizontal;
  display: -webkit-box;
  display: -moz-box;
  display: -ms-flexbox;
  display: -moz-flex;
  display: -webkit-flex;
  display: flex;
  flex-direction: column;
}

// ************** end ****************

.menu-card {
  width: 100%;
  height: 100%;
  background-image: url('~/assets/images/bg-menu-title.svg');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  overflow: hidden;
  background-color: $primary-color;
  padding: 3rem 0;

  .menu-content {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 2rem;
  }
}

.package-section {
  width: 100%;
  background-color: $white;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
    font-size: 18px;
    font-weight: 500;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.activity-section {
  width: 100%;
  background-color: $white;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding:0;
  }
  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.promotion {
  width: 100%;
  background-color: $gray-light;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding:0;
  }
  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.Sim-Card{
  width: 100%;
  background-color: $gray-light;
  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}

.text-title{
  font-size: 20px;
  font-weight: 500;
  color: $black;
}

</style>
