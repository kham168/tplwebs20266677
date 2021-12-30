<template>
  <div id="help-conter">
    <div class="hero">
      <div class="content">
        <h1>{{ $t('Help.title') }}</h1>
        <p>{{ $t('Help.subtitle') }}</p>
      </div>
    </div>
    <section class="help-conter">
      <v-row justify="center">
        <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <h3>TPLUS Call Center</h3>
                <p>
                  {{ $t('Help.contact.callcenter') }}
                </p>

                <v-btn href="tel://+123" color="success">{{ $t('Help.contact.button') }}</v-btn>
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
                  {{ $t('Help.contact.social') }}
                </p>
                <v-btn
                  fab
                  small
                  class="mx-1"
                  href="https://www.facebook.com/TPLUSLAO"
                  target="_blank"
                >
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
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <h2 class="text-center my-5">{{ $t('Help.contact.chatTitle') }}</h2>
          <div class="contact-form">
            <v-row>
              <v-col cols="6">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/chat.svg')"
                    alt="help"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="6">
                <h3>Chat Online</h3>
                <p>
                  {{ $t('Help.contact.onlineChat') }}
                </p>
                <v-btn @click="OpenChat" color="success">
                  {{ $t('Help.contact.chatbutton') }}
                </v-btn>
              </v-col>
            </v-row>
          </div>
        </v-col>
      </v-row>
    </section>
    <!-- <div class="header">
      <h3>{{ $t('Help.contact.faq') }}</h3>
    </div>
    <section class="FAQ">
      <v-row justify="center">
        <v-col cols="12" xs="12" sm="12" md="8" xl="8" lg="8">
          <v-list flat>
            <v-list-group v-for="(item, i) in FAQ" :key="i" no-action>
              <template v-slot:activator>
                <v-list-item-content>
                  <v-list-item-title v-text="item.title"></v-list-item-title>
                </v-list-item-content>
              </template>

              <v-list-item>
                <div class="faq-content">
                  <p>{{ item.content }}</p>
                </div>
              </v-list-item>
            </v-list-group>
          </v-list>
        </v-col>
      </v-row>
    </section> -->
    <div class="header">
      <h3>{{ $t('Help.contactForm.title') }}</h3>
    </div>
    <section class="form">
      <div class="container">
        <v-form ref="form" lazy-validation v-model="valid">
          <v-text-field
            :label="$t('Help.contactForm.name')"
            outlined
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.name"
          ></v-text-field>
          <v-text-field
            :label="$t('Help.contactForm.email')"
            outlined
            required
            :rules="[
              $validator.simpleValid($t('Validator.require')),
              $validator.emailValid($t('Validator.email')),
            ]"
            v-model="DataContact.email"
          ></v-text-field>
          <v-text-field
            :label="$t('Help.contactForm.topping')"
            outlined
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.title"
          ></v-text-field>
          <v-textarea
            outlined
            :label="$t('Help.contactForm.description')"
            required
            :rules="[$validator.simpleValid($t('Validator.require'))]"
            v-model="DataContact.description"
          ></v-textarea>
        </v-form>
        <div class="action">
          <v-btn
            @click.prevent="SendQuestion"
            :disabled="!valid"
            :loading="btnSending"
            color="success"
            >{{ $t('Help.contactForm.button') }}</v-btn
          >
        </div>
      </div>
    </section>
    <!-- <section class="location">
      <v-row justify="center">
        <v-col cols="12">
          <v-row>
            <v-col cols="12" sm="12" md="6" xl="6" lg="6">
              <h3>{{ $t('Help.contact.locationTitle') }}</h3>
              <p class="my-2">
                {{ $t('Help.contact.location') }}
              </p>
              <p class="my-2">ເບີໂທ 2074443222</p>
            </v-col>
            <v-col cols="12" sm="12" md="6" xl="6" lg="6">
              <div class="image">
                <v-img
                  :src="require('@/assets/images/map.svg')"
                  alt="location"
                ></v-img>
              </div>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </section> -->
  </div>
</template>

<script>
import { mapActions } from 'vuex'
export default {
  name: 'Index',
  layout: 'public',
  data() {
    return {
      active: false,
      valid: true,
      btnSending: false,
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
      DataContact: {
        name: '',
        email: '',
        title: '',
        description: '',
      },
    }
  },

  mounted() {},

  methods: {
    ...mapActions({
      success: 'modal/setSuccess',
      warning: 'modal/setWarning',
      error: 'modal/setError',
    }),
    async SendQuestion() {
      this.$refs.form.validate()
      this.btnSending = true
      if (this.DataContact) {
        await this.$axios
          .post('contact', {
            name: this.DataContact.name,
            email: this.DataContact.email,
            title: this.DataContact.title,
            description: this.DataContact.description,
          })
          .then((res) => {
            if (res.status == 200) {
              this.success(this.$t('Notific.success'))
              this.$refs.form.reset()
            }
            this.btnSending = false
          })
          .catch((error) => {
            this.btnSending = false
            if (error.response.status == 422) {
              this.warning(this.$t('Notific.warning'))
            } else {
              this.error(this.$t('Notific.error'))
            }
          })
      }
    },
     OpenChat(){
      if(this.$store.getters['user/isAuth']){
         this.$store.commit('SET_CHATAPP');
      }else{
        this.$router.push({name:'LoginForm-login'})
      }
    }
  },
}
</script>

<style lang="scss" scoped>
.hero {
  display: block;
  box-sizing: border-box;
  height: 300px;
  background-color: $primary-color;
  clip-path: ellipse(75% 100% at 50% 0%);

  .content {
    padding: 100px 0;
    text-align: center;

    h1 {
      font-size: 36px;
      font-weight: 800;
      color: $white;
    }
    p {
      font-size: 24px;
      font-weight: 500;
      color: $white;
    }
  }
}

.help-conter {
  width: 100%;
  position: relative;
  background-color: $gray-light;
  .contact-form {
    width: 100%;
    padding: 1rem;
    background-color: $white;
    box-shadow: rgba(226, 226, 226, 0.2) 0px 2px 8px 0px;
    border-radius: 0.3rem;
    h3 {
      font-size: 24px;
      font-weight: 300;
      color: $black;
      line-height: 3rem;
    }
    p {
      font-size: 14px;
      font-weight: 500;
      color: $gray-dark;
      margin: 1rem 0;
      line-height: 2;
    }
    .image {
      width: 70%;
      object-position: center;
      object-fit: cover;
      overflow: hidden;
      text-align: center;
      display: flex;
      justify-content: center;
      align-items: center;
    }
  }
}

.header {
  text-align: center;
  padding: 1rem 0;
  font-size: 18px;
  font-weight: 500;
}

.FAQ {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
.faq-content {
  width: 100%;
  font-size: 14px;
  font-weight: 500;
  line-height: 1.5rem;
}

.form {
  .container {
    width: 60%;

    .action {
      text-align: right;
    }
  }
}
.location {
  width: 100%;
  margin: 2rem 0;
  background-color: $gray-light;
  h2 {
    font-size: 24px;
    font-weight: 500;
    margin: 1rem 0;
    color: $black;
  }
  p {
    font-size: 14px;
    font-weight: 500;
    color: $gray-dark;
  }
  .image {
    width: 30%;
    margin: auto;
  }
}

@media (max-width: 768px) {
  .form {
    .container {
      width: 100%;
    }
  }

  .v-application .text-center {
    text-align: center !important;
    font-size: 18px;
  }

  .header {
    h3 {
      font-size: 18px;
    }
  }
}
</style>