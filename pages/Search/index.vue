<template>
  <div id="Search-page">
    <section class="search-page">
      <div class="search-box">
        <v-autocomplete
          outlined
          dense
          :label="$t('Search.search')"
          append-icon="fas fa-search"
          single-line
          hide-selected
          hide-details
          hide-no-data
          auto-select-first
          deletable-chips
          :search-input.sync="search"
          :loading="loading"
          v-model="select"
          :items="TodoList"
        >
        </v-autocomplete>
      </div>
    </section>
    <section class="package-section">
      <div class="title">
        <h3>{{$t('Main.package.title')}}</h3>
         <router-link :to="{name:'packages'}">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in listItem"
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
      <div class="sim-card search-content">
       <div class="title">
        <h3>{{$t('Main.simcard.title')}}</h3>
       </div>
       <SIMCard :ImageList="ImageList"/>
      </div>
      <div class="search-content">
        <div class="title">
          <h3>{{$t('Main.activity.title')}}</h3>
           <router-link to="#">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
        </div>
        <div class="contents">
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
      </div>
    </section>
    <section class="news-section">
      <div class="title">
        <h3>{{$t('Search.news')}}</h3>
         <router-link :to="{name:'News'}">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="content">
        <v-row>
          <v-col
            v-for="(item, i) in News"
            :key="i"
            cols="12"
            xs="12"
            sm="12"
            md="4"
            xl="4"
            lg="4"
          >
            <NewsCard :ListItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import Packages from '@/components/Cards/Package.vue'
import Activity from '../../components/Cards/Activity.vue'
import SIMCard from "../../components/Cards/SIMCard.vue"
import NewsCard from '@/components/Cards/NewsCard.vue'
export default {
  name: 'Search',
  components: {
    Packages,
    NewsCard,
    Activity,
    SIMCard
  },
  layout: 'public',
  data() {
    return {
      loading: false,
      search: null,
      select:null,
      TodoList: [
        'Alabama',
        'Alaska',
        'American Samoa',
        'Arizona',
        'Arkansas',
        'California',
        'Colorado',
        'Connecticut',
        'Delaware',
        'District of Columbia',
        'Federated States of Micronesia',
        'Florida',
        'Georgia',
        'Guam',
        'Hawaii',
        'Idaho',
        'Illinois',
        'Indiana',
        'Iowa',
        'Kansas',
        'Kentucky',
        'Louisiana',
        'Maine',
        'Marshall Islands',
        'Maryland',
        'Massachusetts',
        'Michigan',
        'Minnesota',
        'Mississippi',
        'Missouri',
        'Montana',
        'Nebraska',
        'Nevada',
        'New Hampshire',
        'New Jersey',
        'New Mexico',
        'New York',
        'North Carolina',
        'North Dakota',
        'Northern Mariana Islands',
        'Ohio',
        'Oklahoma',
        'Oregon',
        'Palau',
        'Pennsylvania',
        'Puerto Rico',
        'Rhode Island',
        'South Carolina',
        'South Dakota',
        'Tennessee',
        'Texas',
        'Utah',
        'Vermont',
        'Virgin Island',
        'Virginia',
        'Washington',
        'West Virginia',
        'Wisconsin',
        'Wyoming',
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
      News: [
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
        },
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
        },
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
        },
      ],
      listItem: [
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package2',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package3',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
        },
        {
          src: 'package1',
          title: 'ແພັກເກດສຳລັບຊິມ E-Sport ຄວາມໄວເຕັມສະປີດທີ່ສຸດຂອງສາຍເກມມິ້ງ',
          description:
            'ຊິມລຸ້ນພິເສດຮອງຮັບຄວາມໄວໄດ້ຫລາຍກ່ອນຊິມທົ່ວໄປ ເຫມາະສຳ ລັບກຸ່ມຄົນທີຫີຼ້ນເກມຕ້ອງການເນດຄວາມໄວສູງໃຫ້ທ່ານຫີຼ້ນ ເກມແບບ ບໍ່ມີສະດຸດ',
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
  watch: {},
  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.search-page {
  width: 100%;
  background-color: $white;

  .search-box {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 1rem 0;
  }
}
.news-section {
  width: 100%;
  background-color: $gray-light;

  .title {
    width: 100%;
    padding: 1rem 0;
  }
}

.package-section {
  width: 100%;
  background-color: $white;
  .title {
    width: 100%;
    padding: 1rem 0;
  }
  .search-content {
    width: 100%;
    padding: 2rem 0;
  }
}

 .title {
      width: 100%;
      padding: 1rem 0;
      display: flex;
      justify-content: space-between;
      align-items: center;

      h3 {
        font-size: 24px;
        font-weight: 500;
        color: $black;
      }
    }
</style>