<template>
  <div id="help-conter">
    <div class="carousel">
      <v-img
        src=""
        :lazy-src="require('@/assets/images/Lazy-image.svg')"
        alt="help"
      ></v-img>
    </div>
    <div class="header">
      <h2>ຊ່ອງທາງການຕິດຕໍ່ ແລະ ສອບຖາມບັນຫາ</h2>
    </div>
    <section class="help-conter">
      <v-row>
        <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <h3>TPLUS Call Center</h3>
                <p>ຕິດຕໍ່ໂທ <span>*123#</span> ແລ້ວໂທອອກ</p>
                <p>ສາມາດຕິດຕໍ່ສອບຖາມ Call Center ໄດ້ຕະຫຼອດ 24 ຊົ່ວໂມງ</p>

                <v-btn>ໂທເລີຍ</v-btn>
              </v-col>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/Customer.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <h3>Social Media</h3>
                <p>
                  ສາມາດຕິດຕໍ່ສອບຖາມ ການໃຫ້ບໍລິການຂອງ TPLUS ຜ່ານທາງ Social Media
                </p>
                <v-btn fab small class="mx-1">
                  <v-icon>fab fa-facebook-f</v-icon>
                </v-btn>
                <v-btn fab small class="mx-1">
                  <v-icon>fab fa-youtube</v-icon>
                </v-btn>
                <v-btn fab small class="mx-1">
                  <v-icon>fab fa-instagram</v-icon>
                </v-btn>
              </v-col>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/social.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
      </v-row>
    </section>
    <div class="header">
      <h2>ຊ່ອງທາງການຄົ້ນຫາຄຳຕອບດ້ວຍຕົນເອງ</h2>
    </div>
    <section class="FAQ">
      <v-row>
        <v-col cols="12" xs="12" sm="12" md="4" xl="4" lg="4">
          <v-img :src="require('@/assets/images/faq.svg')" alt="faq"></v-img>
        </v-col>
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <v-list flat>
            <v-list-group v-for="(item , i) in FAQ" :key="i" no-action>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title v-text="item.title"></v-list-item-title>
                </v-list-item-content>
              </template>

              <v-list-item>
                <div class="faq-content">
                    <p>{{item.content}}</p>
                </div>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-col>
      </v-row>
    </section>
    <section class="location">
        <v-row justify="center">
            <v-col cols="12">
              <v-row>
                  <v-col cols="6">
                   <h2>ທີ່ຢູ່ TPLUS (ສຳນັກງານໃຫຍ່)</h2>
                   <p class="my-2">ຖະໜົນໄຊເສດຖາ ບ້ານໜອງບອນ ເມືອງໄຊເສດຖາ ນະຄອນຫຼວງວຽງຈັນ</p>
                   <p class="my-2">ເບີໂທ 2074443222</p>
                  </v-col>
                  <v-col cols="6">
                    <div class="image">
                         <v-img :src="require('@/assets/images/map.svg')" alt="location"></v-img>
                    </div>
                  </v-col>
              </v-row>
            </v-col>
        </v-row>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Index',
  layout: 'public',
  data() {
    return {
      active: false,
      FAQ: [
        {
          title: 'ຄຳຖາມ',
          content:
            'ອັດຕາ​ການ​ເຕີບ​ໂຕທາງ​ເສດຖະກິດ​ຂອງ​ນະຄອນຫຼວງ​ວຽງ​ຈັນ​ໃນ​ປີ 2021 ຈະ​ຕ່ຳ​ກວ່າ​ຄາດ​ໝາຍ ຍ້ອນຜົນກະທົບຈາກການລະບາດຂອງໄວ​ຣັ​ສໂຄວິດ-19 ແລະການຂາດດຸນການຄ້າ ຕ່າງປະເທດເພີ່ມຂຶ້ນ. ຊົງລິດ​ໂພນ​ເງິນ ມີ​ລາຍ​ງານ​ເລື້ອງນີ້​ມາ​ສະ​ເໜີ​ທ່ານ​ຈາກ​ບາງກອກ',
        },
        {
          title: 'ຄຳຖາມ',
          content:
            'ອັດຕາ​ການ​ເຕີບ​ໂຕທາງ​ເສດຖະກິດ​ຂອງ​ນະຄອນຫຼວງ​ວຽງ​ຈັນ​ໃນ​ປີ 2021 ຈະ​ຕ່ຳ​ກວ່າ​ຄາດ​ໝາຍ ຍ້ອນຜົນກະທົບຈາກການລະບາດຂອງໄວ​ຣັ​ສໂຄວິດ-19 ແລະການຂາດດຸນການຄ້າ ຕ່າງປະເທດເພີ່ມຂຶ້ນ. ຊົງລິດ​ໂພນ​ເງິນ ມີ​ລາຍ​ງານ​ເລື້ອງນີ້​ມາ​ສະ​ເໜີ​ທ່ານ​ຈາກ​ບາງກອກ',
        },
         {
          title: 'ຄຳຖາມ',
          content:
            'ອັດຕາ​ການ​ເຕີບ​ໂຕທາງ​ເສດຖະກິດ​ຂອງ​ນະຄອນຫຼວງ​ວຽງ​ຈັນ​ໃນ​ປີ 2021 ຈະ​ຕ່ຳ​ກວ່າ​ຄາດ​ໝາຍ ຍ້ອນຜົນກະທົບຈາກການລະບາດຂອງໄວ​ຣັ​ສໂຄວິດ-19 ແລະການຂາດດຸນການຄ້າ ຕ່າງປະເທດເພີ່ມຂຶ້ນ. ຊົງລິດ​ໂພນ​ເງິນ ມີ​ລາຍ​ງານ​ເລື້ອງນີ້​ມາ​ສະ​ເໜີ​ທ່ານ​ຈາກ​ບາງກອກ',
        },
         {
          title: 'ຄຳຖາມ',
          content:
            'ອັດຕາ​ການ​ເຕີບ​ໂຕທາງ​ເສດຖະກິດ​ຂອງ​ນະຄອນຫຼວງ​ວຽງ​ຈັນ​ໃນ​ປີ 2021 ຈະ​ຕ່ຳ​ກວ່າ​ຄາດ​ໝາຍ ຍ້ອນຜົນກະທົບຈາກການລະບາດຂອງໄວ​ຣັ​ສໂຄວິດ-19 ແລະການຂາດດຸນການຄ້າ ຕ່າງປະເທດເພີ່ມຂຶ້ນ. ຊົງລິດ​ໂພນ​ເງິນ ມີ​ລາຍ​ງານ​ເລື້ອງນີ້​ມາ​ສະ​ເໜີ​ທ່ານ​ຈາກ​ບາງກອກ',
        },
       
      ],
    }
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.carousel {
  width: 100%; // w:1920 h: 300
  height: 100%;
  overflow: hidden;
  object-fit: cover;
  margin: 1rem 0;
  object-position: center;
}
.header {
  width: 100%;
  text-align: center;
  padding: 1rem 0;
}

.contact-form {
  width: 100%;
  padding: 1rem;
  background-color: $white;
  box-shadow: rgba(226, 226, 226, 0.2) 0px 2px 8px 0px;

  h3 {
    font-size: 18px;
    font-weight: 500;
    color: $black;
    line-height: 3rem;
  }
  h4 {
    font-size: 16px;
    font-weight: 500;
    color: $black;
    margin: 0.5rem 0;
  }
  p {
    font-size: 14px;
    font-weight: 500;
    color: $gray-dark;
  }
  .image {
    width: 80%;
    object-position: center;
    object-fit: cover;
    overflow: hidden;
    text-align: center;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}

.faq-content{
    width: 100%;
    font-size: 14px;
    font-weight: 500;
    line-height: 1.5rem;

}
.location{
    width: 100%;
    margin: 2rem 0;
    .image{
        width: 50%;
        margin: auto;
    }
}
</style>