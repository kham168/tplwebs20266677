<template>
  <div id="Search-page">
    <section class="search-page">
      <div class="search-box">
        <v-autocomplete
          outlined
          label="Search..."
          append-icon=""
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
        <v-btn large color="success">
          <v-icon class="mr-2">fas fa-search</v-icon>
          search
        </v-btn>
      </div>
      <div class="categorie">
        <h3>ໝວດໝູ່:</h3>
        <v-row>
          <v-col cols="12">
            <div class="chip-container">
              <v-chip-group mandatory active-class="text-center" center-active>
                <v-chip
                  :class="{ isActive: item.text == active, Chips }"
                  @click="isActive(item.text)"
                  link
                  v-for="(item, i) in $t('Packages.categories')"
                  :key="i"
                  >{{ item.text }}</v-chip
                >
              </v-chip-group>
            </div>
          </v-col>
        </v-row>
      </div>
      <div class="search-content">
        <div class="title">
            <h3>ກິດຈະກຳທີ່ໜ້າສົນໃຈ</h3>
        </div>
        <div class="contents">
           <v-row>
          <v-col v-for="(item,i) in Activity" :key="i" cols="12" xs="6" sm="6" md="3" xl="3" lg="3">
            <Packages :listItem="item" />
          </v-col>
        </v-row>
        </div>
      </div>
    </section>
    <section class="news-section">
      <div class="title">
          <h3>ຂ່າວສານທີ່ໜ້າສົນໃຈ</h3>
      </div>
      <div class="content">
         <v-row>
            <v-col
              v-for="(item, i) in News"
              :key="i"
              cols="12"
              xs="12"
              sm="12"
              md="6"
              xl="6"
              lg="6"
            >
              <NewsCard :ListItem="item" />
            </v-col>
          </v-row>
      </div>
    </section>
     <section class="package-section">
      <div class="title">
          <h3>ແພັກເກັດທີ່ໜ້າສົນໃຈ</h3>
      </div>
      <div class="content">
        <v-row>
          <v-col v-for="(item,i) in listItem" :key="i" cols="12" xs="6" sm="6" md="3" xl="3" lg="3">
            <Packages :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import Packages from '@/components/Cards/Package.vue'
import NewsCard from '@/components/Cards/NewsCard.vue'
export default {
  name: 'Search',
  components:{
    Packages,
    NewsCard,
  },
  layout: 'public',
  data() {
    return {
      loading: false,
      search: null,
      select: 'ss',
       active: 'ແພັກເກັດແນະນຳ',
      Chips: 'Chips',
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
       Activity:[
        {src:'Activity1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
        {src:'Activity2',title:'🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ'},
        {src:'Activity3',title:'⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨'},
        {src:'Activity1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
      ],
       News: [
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
         {
          src: 'News2',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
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
    }
  },
  watch: {},
  mounted() {},

  methods: {
      isActive(text){
          this.active = text;
          this.select = text;
      }
  },
}
</script>

<style lang="scss" scoped>
.search-page {
  width: 100%;
  background-color: $gray-color-light;

  .search-box {
    width: 80%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    padding: 1rem 0;
  }

  .categorie {
    width: 100%;
    padding: 0.5rem 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap:2rem;

    .Chips {
      color: $primary-color;
      padding: 1rem 1rem;
      border-radius: 50px;
      background-color: $gray-color-light;
      border: 1.5px solid $primary-color;
      margin: 0 .3rem;
    }

    .isActive {
      padding: 1rem 1.3rem;
      border-radius: 50px;
      background-color: $primary-color;
      color: $black-color;
      margin: 0 .3rem;
    }

    .theme--light.v-chip--active:hover::before,
    .theme--light.v-chip--active::before {
      opacity: 0;
    }
  }

  .search-content{
      width: 100%;
      padding: 2rem 0;

      .title{
          width: 100%;
          padding: 1rem 0;
      }
  }
}
.news-section{
    width: 100%;
    background-color: $white-color;

    .title{
        width: 100%;
        padding: 1rem 0;
    }
}

.package-section{
    width: 100%;
    background-color: $gray-color-light;
    .title{
        width: 100%;
        padding: 1rem 0;
    }
    
}
</style>