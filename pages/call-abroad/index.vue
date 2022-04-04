<template>
  <div id="Calls-Abroad">
    <div class="banner">
      <RoamingBanner/>
    </div>
    <section class="call-abroad-container">
      <div class="calls-abroad">
        <div class="title">
          <h3>{{ $t('CallAbroad.title') }}</h3>
        </div>
        <div class="content">
          <v-row>
            <v-col cols="12">
              <!-- <v-select
                :items="National"
                item-text="name"
                item-value="id"
                v-model="SelectNat"
                :label="$t('CallAbroad.National')"
                outlined
                required
                @change="getDataCountry($event)"
              ></v-select> -->
              <v-combobox
                :label="$t('CallAbroad.National')"
                outlined
                small-chips
                :items="National"
                item-text="name"
                item-value="id"
                v-model="SelectNat"
                @change="getDataCountry($event)"
              ></v-combobox>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
              <div class="image">
                <v-img
                  :src="require('@/assets/images/Calling.svg')"
                  alt="Call-abroad"
                ></v-img>
              </div>
            </v-col>
            <v-col cols="12" xs="12" sm="12" md="6" xl="6" lg="6">
              <div class="description">
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-flag"></i>
                  </div>
                  <div class="message">
                    <h3 v-if="DataCountry.name">{{ DataCountry.name }}</h3>
                    <h3 v-else>....</h3>
                    <span>{{ $t('CallAbroad.dataNation.country') }}</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fab fa-centercode"></i>
                  </div>
                  <div class="message">
                    <h3 v-if="DataCountry.code">{{ DataCountry.code }}</h3>
                    <h3 v-else>....</h3>
                    <span>{{ $t('CallAbroad.dataNation.countryCode') }}</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-phone-alt"></i>
                  </div>
                  <div class="message">
                    <h3 v-if="DataCountry.price">
                      {{ FormatMoney(DataCountry.price)}} LAK
                    </h3>
                    <h3 v-else>....</h3>
                    <span>{{ $t('CallAbroad.dataNation.Callprice') }}</span>
                  </div>
                </div>
                <div class="listItems">
                  <div class="icon">
                    <i class="fas fa-location"></i>
                  </div>
                  <div class="message">
                    <h3 v-if="DataCountry.zone">{{ DataCountry.zone }}</h3>
                    <h3 v-else>....</h3>
                    <span>{{ $t('CallAbroad.dataNation.zone') }}</span>
                  </div>
                </div>
              </div>
            </v-col>
          </v-row>
        </div>
      </div>
      <div class="how-to-call-abroad">
        <div class="title">
          <h2>{{ $t('CallAbroad.howto') }}</h2>
        </div>
        <div class="image-call-abroad">
          <v-img
            :src="require(`@/assets/images/CallAbroad.svg`)"
            alt="call-abroad"
          ></v-img>
        </div>
        <!-- <div class="container">
              <div class="card-how-to">
                <h4>ກົດເຄື່ອງໝາຍ +</h4>
              </div>
              <div class="card-how-to">
                <h4>ກົດລະຫັດປະເທດ</h4>
              </div>
              <div class="card-how-to">
                <h4>ກົດລະຫັດເມືອງ</h4>
              </div>
              <div class="card-how-to">
                <h4>ໝາຍເລກປາຍທາງ</h4>
              </div>
              <div class="card-how-to">
                <i class="fas fa-phone-alt"></i>
              </div>
            </div>
            <div class="call-example">
                <div class="example-title">
                    <h3>ຕົວຢ່າງ*</h3>
                </div>
                <div class="subtitle">
                    ກໍລະນີໂທໄປທີ່ປະເທດມຽນມາ ທີ່ເບີ 0912345678
                </div>
                <h4>ກົດເຄື່ອງໝາຍ <span>+</span>ຕາມດ້ວຍລະຫັດປະເທດ <span>95</span>ຕາມດ້ວຍເລກໝາຍປາຍທາງ <span>0912345678</span>ແລ້ວກົດໂທອອກ <span><i class="fas fa-phone-alt"></i></span></h4>
            </div> -->
      </div>
    </section>
  </div>
</template>

<script>
import RoamingBanner from "../../components/roaming-banner.vue"
export default {
  name: 'Callabroad',
  layout: 'public',
  components: { RoamingBanner },
  head() {
    return {
      title: 'International Call',
      meta: [
      {
        hid: 'og:title',
        property: 'og:title',
        content: 'International Call',
      },
      {
        hid: 'og:description',
        property: 'og:description',
        content: 'I offer your business digital solutions ...',
      },
      {
        hid: 'og:type',
        property: 'og:type',
        content: 'website',
      },
      {
        hid: 'og:image',
        property: 'og:image',
        content: '/Og_image.jpeg',
      },
      {
        hid: 'og:url',
        property: 'og:url',
        content: 'https://tplus.la/call-abroad'
      },
      {
        property: 'og:locale',
        content: 'en',
      },
      {
          hid: `keywords`,
          name: 'keywords',
          keywords:
            'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
        },
    ],
      link: [
      {
        hid: 'canonical',
        rel: 'canonical',
        href: 'https://tplus.la/',
      },
    ],
    }
  },
  data() {
    return {
      National: [],
      DataCountry: {},
      SelectNat: null,
    }
  },

  mounted() {},

  methods: {
    async fetchDataCall() {
      await this.$axios
        .get('internationCalls')
        .then((res) => {
          if (res.status == 200) {
            const data = res.data.data
            let arr =[]
            if (this.$store.getters.locale == 'en') {
              for (const i in data) {
                arr.push({
                  id: data[i].id,
                  name: data[i].countryName_en,
                  code: data[i].code,
                  zone: data[i].Zones.zoneName_en,
                  price: data[i].price_minute,
                })
              }
            } else {
              for (const i in data) {
                arr.push({
                  id: data[i].id,
                  name: data[i].countryName_la,
                  code: data[i].code,
                  zone: data[i].Zones.zoneName_la,
                  price: data[i].price_minute,
                })
              }
            }
            this.National = arr.sort((a, b) => a.name > b.name ? 1 : -1)
          }
        })
        .catch((error) => {
          console.log(error)
        })
    },
    getDataCountry(e) {
      if (e) {
        const data = this.National.filter((item) => item.id == e.id)
        this.DataCountry = data[0]
      }
    },
    FormatMoney(value) {
      // var formatter = new Intl.NumberFormat('la-LA', {
      //   style: 'currency',
      //   currency: 'LAK',
      // })
      let val = (value/1).toFixed(0).replace(',', '.')
        return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")

      // return formatter.format(amount)
    },
  },
  created() {
    this.fetchDataCall()
  },
}
</script>

<style lang="scss" scoped>
.calls-abroad {
  width: 100%;
  padding: 1rem 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;

  .title {
    width: 100%;
    padding: 1rem 0;
    text-align: center;
  }

  .content {
    width: 70%;
    padding: 2rem 0;

    .image {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .description {
      padding: 2rem 1rem;
      display: flex;
      flex-direction: row;
      align-items: center;
      flex-wrap: wrap;
      gap: 3rem;
      .listItems {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1rem;
        margin-top: 1rem;
        .icon {
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          background-color: $primary-color;
          display: flex;
          justify-content: center;
          align-items: center;
          i {
            color: $white;
            font-size: 18px;
            font-weight: 600;
          }
        }

        .message {
          h3 {
            font-size: 18px;
            font-weight: 600;
          }
          span {
            font-size: 14px;
          }
        }
      }
    }
  }
}

.how-to-call-abroad {
  width: 100%;
  padding: 1rem 0;
  margin: 30px 0;

  .title {
    width: 100%;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 2rem;
  }

  .image-call-abroad {
    width: 100%;
    margin: 2rem 0;
  }
  // .container {
  //   width: 100%;
  //   display: flex;
  //   flex-direction: row;
  //   align-items: center;
  //   justify-content: center;
  //   flex-wrap: wrap;
  //   gap: 2rem;
  //   padding: 2rem 0;
  //   .card-how-to {
  //     padding: 1rem 2rem;
  //     background-color: $primary-color;
  //     border-radius: 30px;
  //   }
  // }
  // .call-example{
  //     width: 100%;
  //     padding: 1rem 0;
  //     text-align: left;

  //     .example-title{
  //         width: 100%;
  //         padding: 1rem 0;
  //     }

  //     .subtitle{
  //         width: 100%;
  //     }

  //     h4{
  //         margin: 1rem 0;
  //         span{
  //             padding: .3rem 1rem;
  //             background-color: $primary-color;
  //             border-radius: 30px;
  //         }
  //     }
  // }
}

@media (max-width: 768px) {
}
</style>
