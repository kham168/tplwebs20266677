<template>
  <div>
    <div class="banner">
      <div class="content">
        <h1>{{ $t('About-Us.title') }}</h1>
        <h2>{{ $t('About-Us.subtitle') }}</h2>
      </div>
    </div>
    <section class="company-information">
      <div class="title text-center">
        <h3>{{ $t('About-Us.background.title') }}</h3>
        <p>{{ $t('About-Us.background.subtitle') }}</p>
      </div>
      <v-row>
        <v-col cols="12" sm="12" md="4" xl="4" lg="4">
          <div class="image">
            <v-img
              :src="require('@/assets/images/tplus-profile.jpeg')"
              alt="company"
            ></v-img>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="8" xl="8" lg="8">
          <div class="content">
            <p>
              {{ $t('About-Us.background.paragraph1') }}
            </p>
            <p>
              {{ $t('About-Us.background.paragraph2') }}
            </p>
          </div>
        </v-col>
      </v-row>
      <div class="content my-5">
        <p>
          {{ $t('About-Us.background.paragraph3') }}
        </p>
      </div>
    </section>
    <section class="information-two">
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="content">
            <p>
              {{ $t('About-Us.background.paragraph4') }}
            </p>
            <p>
              {{ $t('About-Us.background.paragraph5') }}
            </p>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="image">
            <v-img
              :src="require('@/assets/images/Group.svg')"
              alt="company"
            ></v-img>
          </div>
        </v-col>
      </v-row>
      <div class="content my-5">
        <p>
          {{ $t('About-Us.background.paragraph6') }}
        </p>
      </div>
    </section>

    <section class="sumarize">
      <div class="title text-center">
        <h3>{{ $t('About-Us.sumerize.title') }}</h3>
      </div>
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card">
            <v-row>
              <v-col cols="4">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/building.svg')"
                    alt="company"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="8">
                <div class="content">
                  <h3>{{ $t('About-Us.sumerize.section1.title') }}</h3>
                  <p></p>
                  <p>{{ $t('About-Us.sumerize.section1.name') }}</p>
                  <p></p>
                  <!-- <p>ຊື່ບໍລິສັດເປັນພາສາສາກົນ : TPlus Digital Sole Co.,Ltd</p> -->
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card">
            <v-row>
              <v-col cols="4">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/location.svg')"
                    alt="company"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="8">
                <div class="content">
                  <h3>{{ $t('About-Us.sumerize.section2.title') }}</h3>
                  <p></p>
                  <p>{{ $t('About-Us.sumerize.section2.road') }}</p>
                  <p>{{ $t('About-Us.sumerize.section2.tel') }}</p>
                  <p>{{ $t('About-Us.sumerize.section2.post-box') }}</p>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" sm="12" md="12" xl="12" lg="12">
          <div class="card">
            <v-row>
              <v-col cols="4">
                <div class="image">
                  <v-img
                    :src="require('@/assets/images/business-model.svg')"
                    alt="company"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="8">
                <div class="content">
                  <h3>{{ $t('About-Us.sumerize.section3.title') }}</h3>
                  <p></p>
                  <p>
                    {{ $t('About-Us.sumerize.section3.p1') }}
                  </p>
                  <p>{{ $t('About-Us.sumerize.section3.p2') }}</p>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col>
        <!-- <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="card">
            <v-row>
              <v-col cols="4">
                <div class="image">
                  <v-img
                    width="70%"
                    :src="require('@/assets/images/team.svg')"
                    alt="company"
                  ></v-img>
                </div>
              </v-col>
              <v-col cols="8">
                <div class="content">
                  <h3>{{ $t('About-Us.sumerize.section4.title') }}</h3>
                  <p></p>
                  <p>{{ $t('About-Us.sumerize.section4.lao-employee') }}</p>
                  <p>
                    {{ $t('About-Us.sumerize.section4.contract-employee') }}
                  </p>
                  <p>{{ $t('About-Us.sumerize.section4.all') }}</p>
                </div>
              </v-col>
            </v-row>
          </div>
        </v-col> -->
      </v-row>
    </section>
    <section class="tplus-goal">
      <div class="title text-center">
        <h3>{{ $t('About-Us.goal.title') }}</h3>
      </div>
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="content">
            <p>
              {{ $t('About-Us.goal.point1') }}
            </p>
            <p>
              {{ $t('About-Us.goal.point2') }}
            </p>
            <p>{{ $t('About-Us.goal.point3') }}</p>
            <p>
              {{ $t('About-Us.goal.point4') }}
            </p>
            <p>
              {{ $t('About-Us.goal.point5') }}
            </p>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="image">
            <v-img
              :src="require('@/assets/images/goals.svg')"
              alt="company"
            ></v-img>
          </div>
        </v-col>
      </v-row>
    </section>
    <!-- <section class="business-structure">
      <div class="title text-center">
        <h3>{{$t('About-Us.bussiness-structure.title')}}</h3>
      </div>
      <div class="content">
        <div class="image" v-if="$store.getters.locale == 'en'">
          <v-img
            :src="require('@/assets/images/organizetion-structure-en.png')"
            alt="structure"
          ></v-img>
        </div>
        <div class="image" v-else>
          <v-img
            :src="require('@/assets/images/organizetion-structure-la.png')"
            alt="structure"
          ></v-img>
        </div>
      </div>
    </section> -->
    <section class="Branch-mission">
      <div class="title text-center">
        <h3>{{ $t('About-Us.mission.title') }}</h3>
      </div>
      <v-row>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="image">
            <v-img
              :src="require('@/assets/images/functions.svg')"
              alt="mission"
            ></v-img>
          </div>
        </v-col>
        <v-col cols="12" sm="12" md="6" xl="6" lg="6">
          <div class="content">
            <p>
              {{ $t('About-Us.mission.paragraph') }}
            </p>
          </div>
        </v-col>
      </v-row>
    </section>
  </div>
</template>

<script>
export default {
  name: 'AboutUs',
  layout: 'public',
  head() {
    return {
      title: 'About Us',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Laos,Teen,lao digital,telecommunication,lao telco,data package in laos, internet package, Laos 3G, 4G, luk 7,ຫລັກ7, ໄວລຸ້ນ, ໂທລະຄົມ, ດິຈິຕອນ',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ກ່ຽວກັບພວກເຮົາ',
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
          content: 'https://tplus.la/',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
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
    return {}
  },

  mounted() {},

  methods: {},
}
</script>

<style lang="scss" scoped>
.banner {
  width: 100%;
  height: 300px;
  background-image: url('@/assets/images/About-us.svg');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
  display: flex;
  justify-content: center;
  align-items: center;
  .content {
    width: 80%;
    text-align: center;
    h1 {
      font-size: 36px;
      font-weight: 600;
      color: $white;
      line-height: 2;
    }

    h2 {
      font-size: 24px;
      font-weight: 600;
      color: $white;
    }
  }
}

.company-information {
  .image {
    width: 100%;
    height: 450px;
    overflow: hidden;
    object-fit: contain;
    object-position: center;
  }
}

.company-information,
.information-two {
  .title {
    width: 100%;
    padding: 1rem;
    line-height: 2;

    p {
      font-size: 18px;
      font-weight: 300;
      color: $black;
    }
  }

  .information-two {
    .image {
      width: 80%;
      border: 1px solid $primary-color;
      padding: 1rem;
    }
  }

  .content {
    p {
      font-size: 14px;
      font-weight: 500 !important;
      color: $gray-dark;
      line-height: 2;
    }
  }
}

.sumarize {
  width: 100%;
  background-color: $gray-light;
  .title {
    width: 100%;
    padding: 2rem 0;
  }

  .card {
    width: 100%;
    border-radius: 0.3rem;
    background-color: $white;
    padding: 1rem;
    box-shadow: rgba(0, 0, 0, 0.1) 0px 4px 12px;
    .image {
      width: 100%;
      padding: 1rem;
      border: 1px solid $primary-color;
    }

    .content {
      p {
        font-size: 14px;
        font-weight: normal;
        line-height: 1;
      }
    }
  }
}

.tplus-goal {
  .title {
    padding: 2rem;
  }
  .content {
    p {
      font-weight: 500;
      font-size: 14px;
      color: $gray-dark;
      line-height: 2;
    }
  }

  .image {
    width: 80%;
    border: 1px solid $primary-color;
    padding: 1rem;
  }
}

.business-structure {
  .title {
    width: 100%;
    padding: 2rem 0;
  }

  .content {
    display: flex;
    justify-content: center;
    align-items: center;

    .image {
      width: 80%;
      border: 1px solid $primary-color;
      padding: 1rem;
    }
  }
}

.Branch-mission {
  width: 100%;
  background-color: $gray-light;
  .title {
    width: 100%;
    padding: 2rem 0;
  }
  .image {
    width: 90%;
    border: 1px solid $primary-color;
    padding: 1rem;
  }
  .content {
    p {
      font-size: 14px;
      font-weight: normal;
      color: $gray-dark;
      line-height: 2;
    }
  }
}
</style>
