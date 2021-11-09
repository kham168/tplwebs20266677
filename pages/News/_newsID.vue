<template>
  <div>
    <section class="news-container">
      <div class="banner">
        <v-img
          :src="require('@/assets/images/News1.jpg')"
          :alt="$route.params"
        ></v-img>
      </div>
      <div class="date">
        <span>{{ Date.now() }}</span>
      </div>
      <div class="title">
        <h3>
          ພ້ອມກັນແລ້ວ ຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ 1
          ຂອງປະເທດແລະກາຍເປັນນັກກິລາທີມຊາດ LNC2021�
        </h3>
      </div>
      <div class="description">
        <p>
          ມາແລ້ວ ການແຂ່ງຂັນທີ ທຸກຄົນລໍຄອຍLNC2021 ສະຫະພັນກ ິ ລາອ ີ
          ສະປອດແຫ່ງຊາດລາວ ຮ່ວມກັບ ບໍລິ ສັດ TPLUS, ພ້ອມດ້ວຍຄູ່ຮ່ວມງານ
          ຈັດການແຂ່ງຂັນອ ີ ສະປອດຊ ິ ງແຊ້ມປະເທດລາວ 2021 , Lao E-Sports National
          Championship 2021 ໃນຮູບແບບ Online. ເພື ອຄ ົ ນຫາ ສຸດຍອດນັກກ ິ ລາ ອັນດັບ
          1 ຂອງແຕ່ ລະ ປະເພດ ໃນການຄັດເລ ື ອກນັກກ ິ ລາດ ີ ເດນ ເພື ອການກະກຽມ
          ເປນຕົວແທນປະເທດລາວ ແລະ ທ ີ ມຊາດລາວ ເຂາຮ່ວມການແຂ່ງຂັນ, Pre SEA game
          2020, ການແຂ່ງຂັນ ອ ີ ສະປອະພາກພື ນຊ ິ ງແຊ້ມອາຊ ີ ຕາເວນອອກສຽງ ໃຕ້ຫ ືຼE
          Sports SEA Cup 2020, ການແຂ່ງຂັນ ອື ນໆໃນມໆ ນ, ີ ພ້ອມທັງ ຊ ິ
          ງຂອງລາງວັນລວມມູນຄ່າຫຼາຍກວ່າ 60.000.000 ກ ີ ບ, ເຊິ
          ງປະກອບດ້ວຍປະເພດການແຂ່ງຂັນ 9 ປະເພດໄດ້ແກ່, Mobile Legends, AOV, PUGB
          mobile, League of legends, League of legends Wild Rift, VARLORANT , E
          Football, Free Fire ແລະ Tekken7. ຫຼາຍກວ່າ 400 ທ ີ ມ ຈາກທ ົ
          ວປະເທດຫຼາຍກວ່າ 1700 ຄົນໃນເຂາຮ່ວມ
        </p>
        <p>
          ເຊິ ງການຈັດການແຂ່ງຂັນ ທັງໝົດຈະເປນໃນຮູບແບບ online ຄ ື ແຂ່ງຢູເຮ ື
          ອນໂດຍບໄດ້ພົບກັນ ຕ ັ ງແຕ່ເລີ ມຕ ົ ນ ຈົນ ຈົບລາຍການແຂ່ງຂັນ, ລວມທັງທ ີ
          ມງານ ແລະ ກຳມະການ ກປ ະຕ ິ ບັດມາດຕະການ ຕາມຄຳແນະນຳຂອງ ຄະນະ ສະເພາະ ກ ິ ດ ຄ
          ື ກະກຽມ ແລະ ຢູແຄ້ມຍາວຕ ັ ງແຕ່ກ່ອນ Lockdown ແລະ ສື ສານກັນທາງ Video
          conference...
        </p>
        <p>
          ເຊິ ງຈະໄດ້ເລີ ມຂຶ ນຕ ັ ງແຕ່ວັນທ ີ10 ຕຸລາ - 15 ທັນວາ 2021 ເປນຕ ົ ນໄປ
          ທ່ານສາມາດ ຮັບຊົມການຖ່າຍທອດສົດ ໄດ້ຜ່ານທາງ Facebook fan page, Lao
          eSports Federation, Lao Esport TV, Page Tplus ແລະ
          ຄູ່ຮ່ວມຈັດການແຂ່ງຂັນ, ສາມາດຕ ິ ດຕາມ ຂມ ູນຂ່າວສານຕ່າງໆໄດ້ແລະ ມາຮ່ວມລຸ້ນ
          ຮ່ວມສົງກຳລັງໃຈ ແລະ ລຸ້ນກັນ ວ່າ ໃຜ, ທ ີ ມໃດ ຈະຄວ້າແຊ້ມ, ຂັນລາງວັນ ແລະ
          ຕຳແໜ່ງ ທ ີ ມຊາດລາວ ມາຄອງ!!
        </p>
      </div>
    </section>
    <section class="Activity">
        <div class="title">
            <h3>ກິດຈະກຳທີ່ໜ້າສົນໃຈ</h3>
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
    <section class="Package">
        <div class="title">
           <h3>ແພັກເກັດທີ່ໜ້າສົນໃຈ</h3> 
           <v-btn>ສະແດງທັງໝົດ</v-btn>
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
  </div>
</template>

<script>
import Activity from '@/components/Cards/Activity.vue'
import Packages from '@/components/Cards/Package.vue'
export default {
  name: 'Newsid',
  components:{
      Activity,
      Packages
  },
  layout: 'public',
  data() {
    return {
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
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.banner{
    width: 100%;
    height: 400px;
    overflow: hidden;
    object-fit: cover;
    border-radius: .3rem;
}
.date{
    width: 100%;
    padding: .5rem 1rem;
}
.title{
    width: 100%;
   padding: 1rem;
   h3{
       font-size: 24px;
       font-weight: 500;
   }
}
.description{
    width: 100%;
    padding: 0 1rem;
    p{
        font-size: 16px;
        font-weight: 500;
        line-height: 2;
    }
}

.Activity,
.Package{
    width: 100%;
    background-color: $gray-color-light;
}

.Activity .title{
    width: 100%;
    text-align: center;
    padding: 1rem 0;
}
.Package .title{
    width: 100%;
    padding: 1rem 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
}
</style>