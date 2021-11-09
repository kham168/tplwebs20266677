<template>
  <div id="Home-page">
    <div class="sectionItem home-container">
      <Carousel :Listitem="Listitem" />
    </div>
    <section class="sectionItem menu-card">
      <div class="menu-content">
        <CardMenu :items="item" v-for="(item, i) in $t('MainMenu')" :key="i" />
      </div>
    </section>
    <section class="sectionItem package-section">
      <div class="title">
        <h3>ແພັກເກັດທີ່ໜ້າສົນໃຈ</h3>
        <v-btn color="success">ສະແດງທັງໝົດ</v-btn>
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
    <section class="sectionItem activity-section">
      <div class="title">
        <h3>ກິດຈະກຳທີ່ໜ້າສົນໃຈ</h3>
        <v-btn color="success">ສະແດງທັງໝົດ</v-btn>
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
    <section class="sectionItem news-section">
      <div class="title">
        <h3>ຂ່າວສານທີ່ໜ້າສົນໃຈ</h3>
        <v-btn color="success">ສະແດງທັງໝົດ</v-btn>
      </div>
      <div class="package-content">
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
    <PackageDetail />
  </div>
</template>

<script>
import Carousel from '../components/Carousel.vue'
import CardMenu from '@/components/Cards/CardMenu.vue'
import PackageDetail from '@/components/Popup/PackageDetail.vue'
import Packages from '@/components/Cards/Package.vue'
import NewsCard from '@/components/Cards/NewsCard.vue'
import Activity from '@/components/Cards/Activity.vue'
export default {
  name: 'Home',
  components: {
    Carousel,
    CardMenu,
    PackageDetail,
    Packages,
    NewsCard,
    Activity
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
      Activity: [
        {
          src: 'Activity1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'Activity2',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'Activity3',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'Activity1',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
      ],
      News: [
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
        {
          src: 'News2',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
        {
          src: 'News3',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
        {
          src: 'News2',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
:root {
  $carousel: 1;
  $mainMenu: 2;
  $package: 3;
  $activity: 4;
  $news: 5;
}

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

  .home-container {
    order: 1;
  }
  .menu-card {
    order: 2;
  }

  .package-section {
    order: 3;
  }
  .activity-section {
    order: 4;
  }
  .news-section {
    order: 5;
  }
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
  background-color: $primary-light;
  padding: 2rem 0;

  .menu-content {
    width: 100%;
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 2rem 0;
  }
}

.package-section {
  width: 100%;
  background-image: url('@/assets/images/bg-package.svg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-color: $white-color;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.activity-section {
  width: 100%;
  background-image: url('@/assets/images/bg-activity.svg');
  background-size: cover;
  background-position: top;
  background-repeat: no-repeat;
  background-color: $white-color;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
  }
  .activity-content {
    width: 100%;
    padding: 1rem 0;
  }
}
.news-section {
  width: 100%;

  .title {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1rem 0;
  }
  .package-content {
    width: 100%;
    padding: 1rem 0;
  }
}
</style>
