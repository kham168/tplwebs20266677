<template>
  <div id="News-Activity">
    <section class="news-activity">
      <div class="news-container">
        <div class="title">
          <h3>{{$t('News.title')}}</h3>
        </div>
        <div class="news-content">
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
      </div>
    </section>
    <section class="Activity">
      <div class="activity-title">
          <h3>{{$t('Main.activity.title')}}</h3>
           <router-link to="#">
         <span class="show-all">{{$t('More.more')}} <i class="far fa-angle-right"></i></span>
       </router-link>
      </div>
      <div class="activity-content">
        <v-row>
          <v-col v-for="(item,i) in Activity" :key="i" cols="12" xs="6" sm="6" md="3" xl="3" lg="3">
            <Activity :listItem="item" />
          </v-col>
        </v-row>
      </div>
    </section>
  </div>
</template>

<script>
import NewsCard from '@/components/Cards/NewsCard.vue'
import Activity from '@/components/Cards/Activity.vue'
import Package from '@/components/Cards/Package.vue'
export default {
  name: 'News',
  components: {
    NewsCard,
    Activity,
    Package
  },
  layout: 'public',
  data() {
    return {
      News: [
        {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
         {
          src: 'News3',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
         {
          src: 'News3',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
         {
          src: 'News1',
          title:
            ' ມືນີ້ເຮົາມີນັດກັນ 18:00 ໂມງ 📌ກັບການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBGMOBILE ',
          description: ' ການແຂ່ງຂັນຮອບຄັດເລືອກຂອງເກມກິລາ PUBG MOBILE ເຊີ່ງສາມາດໄປເບີ່ງ Liveໄດ້ທີ TPLUS Fanpage ຢ່າລືມເຂົ້າມາເບິ່ງກັນຫຼາຍໆເພາະການແຂ່ງຂັນດີໆ ແລະ  ກິດຈະກຳດີໆຕອນ Live ລໍຖ້າທ່ານຢູ່ ສຳລັບລາຍການແຂ່ງຂັນທີ່ເຫຼືອແມ່ນຈະປະກາດຕື່ມໃນໄວໆນີ�',
        },
        {src:'News1',title:'⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨'},
        {src:'News1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
      ],
       Activity:[
        {src:'News1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
        {src:'News1',title:'🔥🔥🔥 ພ້ອມກັນແລ້ວຫຼືຍັງ 🔥🔥🔥ໃຜຈະເປັນອັນດັບ1 ຂອງປະເທດແລະກາຍເປນນັກກິລາທີມຊາດ'},
        {src:'News1',title:'⚡ TPLUS Tiktok Challenge ⚡ແຈກບັດຕື່ມເງິນ50,000ກີບ 10ລາງວັນ✨'},
        {src:'News1',title:'🎉🎉 ດ່ວນນນ 10/10 ມື້ດຽວເທົ່ານັ້ນ #ຈັດໂປຣ1ແຖມ1 🎉�'},
        
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.title{
  width: 100%;
  padding: 1rem 0;
  font-size: 16px;
  font-weight: 500;
}
.Activity{
    width: 100%;
    background-color: $gray-light;
    padding: 2rem 3rem;

    .activity-title{
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
      font-size: 18px;
     font-weight: 500;
}

.activity-content{
  width: 100%;
  padding: 1rem 0;
 
}
}

@media (max-width:768px) {
   .Activity{
     width: 100%;
     padding: 1rem;
   }
}


</style>