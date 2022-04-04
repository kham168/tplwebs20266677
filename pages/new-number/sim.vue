<template>
  <div id="new-number">
    <div class="carousel">
      <Carousel />
    </div>
    <section class="Search">
      <div class="container">
        <div class="search-card">
          <div class="header">
            <div class="bar"></div>
            <h2>
              <i class="fad fa-print-search"></i>{{ $t('SimCard.title') }}
            </h2>
          </div>
          <div class="content">
            <v-row>
              <v-col cols="12">
                <div class="input">
                  <v-row>
                    <v-col cols="12" sm="12" md="8" lg="8" xl="8">
                      <span class="my-3">{{ $t('SimCard.enterNumber') }}</span>
                      <div class="input-otp">
                        <v-otp-input
                          ref="otpInput"
                          input-classes="otp-input"
                          separator=""
                          :num-inputs="8"
                          :should-auto-focus="true"
                          :is-input-num="true"
                          required
                          type="number"
                          @on-change="handleOnChange"
                          @on-complete="handleOnComplete"
                        />
                      </div>
                    </v-col>
                    <v-col cols="12" sm="12" md="4" xl="4" lg="4">
                      <span class="my-3">{{ $t('SimCard.type') }}</span>
                      <div class="select">
                        <v-select
                          :items="$t('SimCard.typeNumber')"
                          :label="$t('SimCard.type')"
                          v-model="selectItem"
                          outlined
                          dense
                        ></v-select>
                      </div>
                    </v-col>
                  </v-row>
                </div>
                <div class="actions">
                  <div class="buttons">
                    <v-btn @click="reset" class="mx-2" text color="success">
                      {{ $t('SimCard.reset') }}
                    </v-btn>
                    <v-btn @click="SearchNumber" color="success">
                      <v-icon>fas fa-search</v-icon>
                    </v-btn>
                  </div>
                </div>
              </v-col>
            </v-row>
          </div>
        </div>
      </div>
    </section>
    <section class="Sim-Card">
      <div class="container">
        <div class="header">
          <div class="bar"></div>
          <div class="title">
            <h2>{{ $t('SimCard.simAll') }}</h2>
            <Tab :tabs="$t('SimCard.typeNumber')" v-show="hidden == false" />
          </div>
        </div>
        <div class="content">
          <v-row>
            <v-col
              v-for="(item, i) in historyList"
              :key="i"
              cols="12"
              sm="6"
              md="4"
              xl="4"
              lg="4"
            >
              <SIM :TodoList="item" :type="selectItem" />
            </v-col>
          </v-row>
          <Empty v-show="empty == true" />
          <div class="progress" v-show="progress == true">
            <v-progress-circular
              :size="50"
              :value="20"
              color="yellow"
              indeterminate
            ></v-progress-circular>
          </div>
          <div class="pagination" v-show="listCount > 6">
            <v-pagination
              v-model="page"
              :length="pages"
              circle
              @input="Updatepage"
            >
            </v-pagination>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import Carousel from '../../components/mainCarousel.vue'
import Tab from '../../components/Tab.vue'
import Empty from '../../components/DataEmpty.vue'
import SIM from '../../components/SIM/simcard.vue'
export default {
  name: 'Newnumber',
  components: {
    Carousel,
    Tab,
    Empty,
    SIM,
  },
  layout: 'public',
  head() {
    return {
      title: 'SIM',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'TPLUS SIM',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ເປີດນຳໃຊ້ເບີໃໝ່',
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
          content: 'https://tplus.la/new-number/sim/',
        },
        {
          property: 'og:locale',
          content: 'en_EN',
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
      hidden: false,
      numbers: null,
      selectItem: null,
      DataNumbers: [],
      page: 1,
      empty: false,
      listCount: 0,
      pageSize: 1000,
      progress: false,
      historyList: [],
    }
  },

  mounted() {},
  computed: {
    pages() {
      if (this.pageSize == null || this.listCount == null) return 0
      return Math.ceil(this.listCount / this.pageSize)
    },
  },
  methods: {
    handleOnComplete(value) {
      this.numbers = value
    },
    handleOnChange(value) {
      this.numbers = value
    },
    async SearchNumber() {
      if (this.numbers && this.selectItem) {
        this.hidden = true
        this.progress = true
        if (
          this.selectItem == 'ເບີທຳມະດາ' ||
          this.selectItem == 'General SIM'
        ) {
          await this.$axios
            .post('search-phone_number', {
              searchPhoneNumber: this.numbers,
            })
            .then((res) => {
              if (res.status == 200) {
                if (res.data.data == '') {
                  this.empty = true
                } else {
                  this.DataNumbers = res.data.data
                  this.initPage()
                  this.Updatepage(this.page)
                  this.empty = false
                }
              }
              this.progress = false
            })
            .catch((error) => {
              this.hidden = false
              this.progress = false
            })
        } else if (
          this.selectItem == 'ເບີງາມ' ||
          this.selectItem == 'Nice SIM'
        ) {
          await this.$axios
            .post('search-nice-phone_number', {
              searchPhoneNumber: this.numbers,
            })
            .then((res) => {
              if (res.status == 200) {
                if (res.data.data == '') {
                  this.empty = true
                } else {
                  this.DataNumbers = res.data.data
                  this.initPage()
                  this.Updatepage(this.page)
                  this.empty = false
                }
              }
              this.progress = false
            })
            .catch((error) => {
              this.hidden = false
              this.progress = false
            })
        }
      } 
    },
    reset() {
      window.location.reload()
    },
    initPage() {
      this.listCount = this.DataNumbers.length
      if (this.listCount < this.pageSize) {
        this.historyList = this.DataNumbers
      } else {
        this.historyList = this.DataNumbers.slice(0, this.pageSize)
      }
    },
    Updatepage(pageIndex) {
      let start = (pageIndex - 1) * this.pageSize
      let end = pageIndex * this.pageSize
      this.historyList = this.DataNumbers.slice(start, end)
      this.page = pageIndex
    },
  },
}
</script>

<style lang="scss" scoped>
.Search {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: $gray-light;
  .container {
    width: 80%;
    background-color: $white;
    border-radius: 0.3rem;
    box-shadow: 10px 10px 20px -9px rgba(0, 0, 0, 0.06);
    padding: 0;

    .header {
      width: 100%;
      .bar {
        background-color: $primary-color;
        height: 10px;
        border-radius: 0.3rem 0.3rem 0 0;
      }
      h2 {
        font-size: 20px;
        font-weight: 500;
        color: $black;
        padding: 1rem;

        i {
          color: $primary-color;
          margin: 0 0.5rem;
        }
      }
    }
    .content {
      width: 100%;
      padding: 0 1rem;
      .input {
        margin: 1rem 0;
        display: flex;
        flex-direction: column;

        .input-otp,
        .select {
          padding: 0.5rem 0;
        }
      }

      .actions {
        width: 100%;
        display: flex;
        justify-content: flex-end;
        align-items: center;
        padding: 1rem;
      }
    }
  }
}

.Sim-Card {
  width: 100%;
  background-color: $gray-light;
  display: flex;
  justify-content: center;
  align-items: center;

  .container {
    width: 80%;
    background-color: $white;
    border-radius: 0.3rem;
    padding: 0;

    .header {
      width: 100%;
      .bar {
        width: 100%;
        height: 10px;
        border-radius: 0.3rem 0.3rem 0 0;
        background-color: $primary-color;
      }
      .title {
        width: 100%;
        padding: 1rem;

        h2 {
          font-size: 20px;
          font-weight: 500;
          color: $black;
        }
      }
    }

    .content {
      width: 100%;
      padding: 0 20px;
      text-align: center;

      .pagination {
        padding: 1rem 0;
      }
    }
  }
}

@media (max-width: 768px) {
  .Search {
    width: 100%;
    .container {
      width: 100%;
      margin: 1rem 0;
    }
  }

  .Sim-Card {
    width: 100%;
    .container {
      width: 100%;
      margin: 1rem 0;
    }
  }
}
</style>
