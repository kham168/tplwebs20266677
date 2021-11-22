<template>
    <div id="Find-job">
        <div class="carousel">
            <v-img alt="jobs" src="" :lazy-src="require('@/assets/images/Lazy-image.svg')"></v-img>
        </div>
        <section class="search-jobs">
             <h1>ຮ່ວມງານກັບ TPLUS</h1>
             <p>Lorem ipsum dolor sit amet consectetur</p>
            <div class="container">
                <v-text-field
                    label="ຄົ້ນຫາ"
                    outlined
                    single-line
                    hide-details
                    append-icon="fas fa-search"
                ></v-text-field>
            </div>
        </section>
        <section class="jobs">
        <v-row>
          <v-col
            v-for="(item, i) in Jobs"
            :key="i"
            cols="12"
            xs="12"
            sm="12"
            md="6"
            xl="6"
            lg="6"
          >
            <Job :ListItem="item" />
          </v-col>
        </v-row>
        </section>
    </div>
</template>

<script>
import Job from '@/components/Cards/NewsCard.vue'
export default {
    name: 'Index',
    components:{
     Job,
    },
    layout:'public',
    data() {
        return {
            Jobs: [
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
        };
    },

    mounted() {
        
    },

    methods: {
        
    },
};
</script>

<style lang="scss" scoped>
.search-jobs{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    margin: 1rem 0;

    h1{
        font-size: 24px;
        font-weight: 500;
        color: $black;
    }
    p{
        font-size: 16px;
        font-weight: 500;
        color: $gray-dark;
    }

    .container{
      width: 60%;
    }
}
</style>