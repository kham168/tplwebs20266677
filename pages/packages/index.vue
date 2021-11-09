<template>
  <div id="Prepaid-number">
    <div class="prepaid-container">
      <div class="categories">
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
      <div class="card-header">
        <h2>ໝວດໝູ່{{ active }}ທັງໝົດ</h2>
      </div>
      <div class="packages-container">
        <v-row>
          <v-col v-for="(item,i) in listItem" :key="i" cols="12" xs="6" sm="6" md="3" xl="3" lg="3">
            <Packages :listItem="item" />
          </v-col>
        </v-row>
      </div>
      <div class="Activities">
        <div class="header">
           <div class="title">
             <h3>ກິດຈະກຳທີ່ໜ້າສົນໃຈ</h3>
           </div>
          <div class="show-all">
            <v-btn color="success">ສະແດງທັງໝົດ</v-btn>
          </div>
        </div>
        <div class="content">
         <v-row>
          <v-col v-for="(item,i) in Activity" :key="i" cols="12" xs="6" sm="6" md="3" xl="3" lg="3">
            <Packages :listItem="item" />
          </v-col>
        </v-row>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Packages from '@/components/Cards/Package.vue'
export default {
  name: 'Index',
  components: {
    Packages,
  },
  data() {
    return {
      active: 'ແພັກເກັດແນະນຳ',
      Chips: 'Chips',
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
      Activity:[
        {src:'Activity1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
        {src:'Activity2',title:'🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ'},
        {src:'Activity3',title:'⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨'},
        {src:'Activity1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
      ]
    }
  },

  mounted() {},

  methods: {
    isActive(text) {
      this.active = text
    },
  },
}
</script>

<style lang="scss" scoped>
.categories {
  width: 100%;
  padding: 1rem 0;

  .chip-container {
    width: 100%;

    .Chips {
      color: $primary-color;
      padding: 1.3rem 2rem;
      border-radius: 50px;
      background-color: $white-color;
      border: 1.5px solid $primary-color;
      margin: 0 1rem;
    }

    .isActive {
      padding: 1.3rem 2rem;
      border-radius: 50px;
      background-color: $primary-color;
      color: $black-color;
      margin: 0 1rem;
    }

    .theme--light.v-chip--active:hover::before,
    .theme--light.v-chip--active::before {
      opacity: 0;
    }
  }
}

.card-header {
  width: 100%;
  padding: 1rem 0;
}
.packages-container {
  width: 100%;
  padding: 1rem 0;
}

.Activities{
  width: 100%;
  padding: 2rem 0;

  .header{
    width: 100%;
    text-align: center;
    display: flex;
    justify-content: space-between;
    padding: 2rem 0;
     
  }
}
</style>