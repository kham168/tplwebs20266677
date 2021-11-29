<template>
  <div>
    <section class="news-container">
      <v-row>
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <div class="banner">
            <v-img
              :src="require('@/assets/images/News3.jpg')"
              :alt="$route.params"
            ></v-img>
          </div>
          <div class="title">
            <h3>
              ພ້ອມກັນແລ້ວ ຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ 1
              ຂອງປະເທດແລະກາຍເປັນນັກກິລາທີມຊາດ LNC2021�
            </h3>
          </div>
          <div class="date-post">
            <span>ໂພສດເມື່ອ: 12/12/2021</span>
            <v-btn small rounded color="success">
              share
              <v-icon x-small class="ml-2">fas fa-share</v-icon>
            </v-btn>
          </div>
          <div class="description">
            <p>
              ມາແລ້ວ ການແຂ່ງຂັນທີ ທຸກຄົນລໍຄອຍLNC2021 ສະຫະພັນກ ິ ລາອ ີ
              ສະປອດແຫ່ງຊາດລາວ ຮ່ວມກັບ ບໍລິ ສັດ TPLUS, ພ້ອມດ້ວຍຄູ່ຮ່ວມງານ
              ຈັດການແຂ່ງຂັນອ ີ ສະປອດຊ ິ ງແຊ້ມປະເທດລາວ 2021 , Lao E-Sports
              National Championship 2021 ໃນຮູບແບບ Online. ເພື ອຄ ົ ນຫາ
              ສຸດຍອດນັກກ ິ ລາ ອັນດັບ 1 ຂອງແຕ່ ລະ ປະເພດ ໃນການຄັດເລ ື ອກນັກກ ິ ລາດ
              ີ ເດນ ເພື ອການກະກຽມ ເປນຕົວແທນປະເທດລາວ ແລະ ທ ີ ມຊາດລາວ
              ເຂາຮ່ວມການແຂ່ງຂັນ, Pre SEA game 2020, ການແຂ່ງຂັນ ອ ີ ສະປອະພາກພື ນຊ
              ິ ງແຊ້ມອາຊ ີ ຕາເວນອອກສຽງ ໃຕ້ຫ ືຼE Sports SEA Cup 2020, ການແຂ່ງຂັນ
              ອື ນໆໃນມໆ ນ, ີ ພ້ອມທັງ ຊ ິ ງຂອງລາງວັນລວມມູນຄ່າຫຼາຍກວ່າ 60.000.000
              ກ ີ ບ, ເຊິ ງປະກອບດ້ວຍປະເພດການແຂ່ງຂັນ 9 ປະເພດໄດ້ແກ່, Mobile
              Legends, AOV, PUGB mobile, League of legends, League of legends
              Wild Rift, VARLORANT , E Football, Free Fire ແລະ Tekken7. ຫຼາຍກວ່າ
              400 ທ ີ ມ ຈາກທ ົ ວປະເທດຫຼາຍກວ່າ 1700 ຄົນໃນເຂາຮ່ວມ
            </p>
            <p>
              ເຊິ ງການຈັດການແຂ່ງຂັນ ທັງໝົດຈະເປນໃນຮູບແບບ online ຄ ື ແຂ່ງຢູເຮ ື
              ອນໂດຍບໄດ້ພົບກັນ ຕ ັ ງແຕ່ເລີ ມຕ ົ ນ ຈົນ ຈົບລາຍການແຂ່ງຂັນ, ລວມທັງທ ີ
              ມງານ ແລະ ກຳມະການ ກປ ະຕ ິ ບັດມາດຕະການ ຕາມຄຳແນະນຳຂອງ ຄະນະ ສະເພາະ ກ ິ
              ດ ຄ ື ກະກຽມ ແລະ ຢູແຄ້ມຍາວຕ ັ ງແຕ່ກ່ອນ Lockdown ແລະ ສື ສານກັນທາງ
              Video conference...
            </p>
          </div>
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
          <div class="content">
            <div class="card-News">
               <NewsCard v-for="(item ,i) in News" :key="i" :ListItem="item"/>
            </div>
          </div>
         </v-col>
      </v-row>
    </section>
    <section class="Activity">
      <div class="title">
        <h3 class="text-title">{{ $t('Main.activity.title') }}</h3>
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
  </div>
</template>

<script>
import Activity from '@/components/Cards/Activity.vue'
import NewsCard from '@/components/Cards/NewsCard.vue'
export default {
  name: 'Newsid',
  components: {
    Activity,
    NewsCard,
  },
  layout: 'public',
  data() {
    return {
      Activity: [
        {
          src: 'News3',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
        },
        {
          src: 'News3',
          title:
            '🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ',
        },
        {
          src: 'News3',
          title:
            '⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨',
        },
        {
          src: 'News3',
          title: '🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�',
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
      News: [
        {
          src: 'News1',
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
          src: 'News3',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description:
            ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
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
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.news-container{
.banner {
  width: 100%;
  overflow: hidden;
  object-fit: cover;
  border-radius: 0.3rem;
}

.title {
  width: 100%;
  padding: 0.5rem;
  h3 {
    font-size: 16px;
    font-weight: 500;
    color: $black;
  }
}

.date-post {
  width: 100%;
  padding: 0 0.5rem;

  span {
    font-size: 12px;
    font-weight: 500;
    margin-right: 1rem;
    color: $gray-dark;
  }
}
.description {
  width: 100%;
  padding: 2rem 0.5rem;
  p {
    font-size: 14px;
    font-weight: 500;
    line-height: 2;
    color: $gray-dark;
  }
}

.content{
  width: 100%;
  background-color: $gray-light;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding:1rem;
  gap: 2rem;

  .card-News{
    width: 100%;
  }
}
}

.Activity,
.Package {
  width: 100%;
  background-color: $gray-light;
}

.Activity .title .text-title {
  width: 100%;
  padding: 1rem 0;
  font-size: 24px;
  font-weight: 500;
  color: $black;
}
.Package .title {
  width: 100%;
  padding: 1rem 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>