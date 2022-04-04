<template>
  <div id="Roaming">
    <div class="banner">
      <RoamingBanner/>
    </div>
    <section class="section-layout">
      <div class="section-header">
        <div class="search-country">
          <h1>{{ $t('Roaming.header') }}</h1>
          <!-- <h2>{{ $t('Roaming.service') }}</h2> -->
          <v-form ref="form" lazy-validation v-model="validate">
            <v-row>
              <v-col cols="12" sm="12" md="5" xl="5" lg="5">
                <label for="Country">{{ $t('Roaming.country') }}</label>
                <v-combobox
                  :items="Country"
                  v-model="CountrySelected"
                  outlined
                  small-chips
                  :rules="[$validator.simpleValid($t('Validator.require'))]"
                ></v-combobox>
              </v-col>
              <v-col cols="12" sm="12" md="5" xl="5" lg="5">
                <label for="Country">{{ $t('Roaming.type') }}</label>
                <v-select
                  :items="$t('Roaming.typeOfsim')"
                  v-model="typeOfsim"
                  outlined
                  required
                  :rules="[$validator.simpleValid($t('Validator.require'))]"
                ></v-select>
              </v-col>
              <v-col
                cols="12"
                sm="12"
                md="2"
                xl="2"
                lg="2"
                class="d-flex align-center"
              >
                <v-btn
                  @click="onCheckService"
                  :disabled="!validate"
                  class="search"
                  large
                  color="success"
                  >Search</v-btn
                >
              </v-col>
            </v-row>
          </v-form>
        </div>
      </div>
      <div class="default" v-if="Object.keys(DataRoaming).length === 0">
        <div class="image">
          <v-img
            :src="require('@/assets/images/travel.png')"
            alt="travel"
          ></v-img>
        </div>
        <h3>{{ $t('Roaming.service') }}</h3>
      </div>
      <div class="section-body" v-else>
        <div class="section-header">
          <div class="header">
            <h2>{{ $t('Roaming.title') }}</h2>
            <div class="network d-flex">
              <div class="mx-3">
                <label for="Country">{{ $t('Roaming.select_network') }}</label>
                <v-combobox
                  :items="NetWorks"
                  v-model="NetworkSelected"
                  outlined
                  small-chips
                  @change="OnChangeNework"
                ></v-combobox>
              </div>
              <div class="">
                <label for="Country">{{ $t('Roaming.select_net_code') }}</label>
                <v-combobox
                  :items="NetWorkCode"
                  v-model="NetworkSelectedCode"
                  outlined
                  small-chips
                  @change="onSubmit"
                ></v-combobox>
              </div>
            </div>
          </div>
        </div>
        <div class="content">
          <v-row>
            <v-col cols="12" sm="12" md="8" xl="8" lg="8">
              <div class="display-card">
                <div class="header">
                  <h2>{{ $t('Roaming.call') }}</h2>
                </div>
                <div class="content-card">
                  <div class="section-01">
                    <div class="title">
                      <h3>{{ $t('Roaming.domestic_call') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.Domestic }}</h1>
                      <p v-if="DataRoaming.Domestic == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/minute</span>
                    </div>
                  </div>
                  <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>{{ $t('Roaming.call_back_laos') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.Call_Back_Laos }}</h1>
                      <p v-if="DataRoaming.Call_Back_Laos == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/minute</span>
                    </div>
                  </div>
                  <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>{{ $t('Roaming.international_call') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.International_Call }}</h1>
                      <p v-if="DataRoaming.International_Call == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/minute</span>
                    </div>
                  </div>
                  <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>{{ $t('Roaming.receive_call') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.Receive_Call }}</h1>
                       <p v-if="DataRoaming.Receive_Call == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/minute</span>
                    </div>
                  </div>
                </div>
              </div>
            </v-col>
            <v-col cols="12" sm="12" md="4" xl="4" lg="4">
              <div class="display-card">
                <div class="header">
                  <h2>{{ $t('Roaming.more') }}</h2>
                </div>
                <div class="content-card">
                  <div class="section-01">
                    <div class="title">
                      <h3>{{ $t('Roaming.sms') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.Send_SMS }}</h1>
                      <p v-if="DataRoaming.Send_SMS == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/SMS</span>
                    </div>
                  </div>
                  <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>{{ $t('Roaming.internet') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.GPRSperMB }}</h1>
                      <p v-if="DataRoaming.GPRSperMB == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/MB</span>
                    </div>
                  </div>
                </div>
              </div>
            </v-col>
            <!-- <v-col cols="12" sm="12" md="4" xl="4" lg="4">
              <div class="display-card">
                <div class="header">
                  <h2>ອິນເຕີເນັດ</h2>
                </div>
                <div class="content-card">
                  <div class="section-01">
                    <div class="title">
                      <h3>ຄ່າເນັດ</h3>
                    </div>
                    <div class="detail">
                      <h1>{{DataRoaming.GPRSperMB}}</h1>
                      <span>{{DataRoaming.Currency}}/MB</span>
                    </div>
                  </div>
                   <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>ຄື້ນຄວາມຖີ່</h3>
                    </div>
                    <div class="detail">
                      <v-row no-gutters>
                        <v-col cols="12">
                          <span>4G 2800</span>
                        </v-col>
                        <v-col cols="12">
                          <span>3G 4800</span>
                        </v-col>
                        <v-col cols="12">
                          <span>2G 1800</span>
                        </v-col>
                      </v-row>
                    </div>
                  </div> 
                </div>
              </div>
            </v-col> -->
          </v-row>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import RoamingBanner from "@/components/roaming-banner.vue"
export default {
  name: 'TplusNuxtProjectIndex',
  layout: 'public',
  components: { RoamingBanner },
  head() {
    return {
      title: 'Roaming Abroad',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Roaming Abroad',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ໂທຈາກຕ່າງປະເທດ',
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
          content: 'https://tplus.la/roaming',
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
      validate: false,
      Country: [],
      NetWorks: [],
      NetWorkCode: [],
      NetworkSelectedCode: null,
      NetworkSelected: null,
      CountrySelected: null,
      typeOfsim: null,
      DataRoaming: {},
      DataOutBoundRoaming: {
        Postpaid: [
          {
            Country: 'USA',
            Operators: 'Cingular',
            PLMN: 'USACG',
            Domestic: 1300,
            Call_Back_Laos: 1300,
            International_Call: 1300,
            Receive_Call: 1300,
            Send_SMS: 4000,
            GPRSperMB: 1300,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRALIA',
            Operators: 'Telstra',
            PLMN: 'AUSTA',
            Domestic: 21500,
            Call_Back_Laos: 64000,
            International_Call: 'AA14',
            Receive_Call: 21500,
            Send_SMS: 98000,
            GPRSperMB: 261000,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRALIA',
            Operators: 'Optus',
            PLMN: 'AUSOP',
            Domestic: 19500,
            Call_Back_Laos: 62500,
            International_Call: 'AA14',
            Receive_Call: 13000,
            Send_SMS: 95000,
            GPRSperMB: 204000,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRALIA',
            Operators: 'Vodafone',
            PLMN: 'AUSVF',
            Domestic: 18500,
            Call_Back_Laos: 59100,
            International_Call: 'AA14',
            Receive_Call: 18500,
            Send_SMS: 95000,
            GPRSperMB: 199000,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRIA',
            Operators: 'H3G',
            PLMN: 'AUTHU',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'BELGIUM',
            Operators: 'Base',
            PLMN: 'BELKO',
            Domestic: 8500,
            Call_Back_Laos: 41500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 50000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'BELGIUM',
            Operators: 'Mobistar',
            PLMN: 'BELMO',
            Domestic: 15000,
            Call_Back_Laos: 47500,
            International_Call: 'AA14',
            Receive_Call: 10000,
            Send_SMS: 85000,
            GPRSperMB: 42500,
            Currency: 'LAK',
          },
          {
            Country: 'BELGIUM',
            Operators: 'Proximus',
            PLMN: 'BELTB',
            Domestic: 16500,
            Call_Back_Laos: 66500,
            International_Call: 'AA14',
            Receive_Call: 16500,
            Send_SMS: 178000,
            GPRSperMB: 229000,
            Currency: 'LAK',
          },
          {
            Country: 'BRUNEI',
            Operators: 'BMobile',
            PLMN: 'BRNBR',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'BULGARIA',
            Operators: 'Mobitel',
            PLMN: 'BGR01',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'BULGARIA',
            Operators: 'GloBul',
            PLMN: 'BGRCM',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'CamGSM Mobitel',
            PLMN: 'KHMGM',
            Domestic: 6400,
            Call_Back_Laos: 20000,
            International_Call: 'AA14',
            Receive_Call: 6500,
            Send_SMS: 91000,
            GPRSperMB: 152500,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'CamShin',
            PLMN: 'KHMSH',
            Domestic: 15500,
            Call_Back_Laos: 6700,
            International_Call: 'AA14',
            Receive_Call: 3500,
            Send_SMS: 73000,
            GPRSperMB: 234000,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'Smart',
            PLMN: 'KHMSM',
            Domestic: 92000,
            Call_Back_Laos: 366000,
            International_Call: 366000,
            Receive_Call: 0,
            Send_SMS: 37000,
            GPRSperMB: 1600,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'Rogers',
            PLMN: 'CANRW',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'CHINA',
            Operators: 'China Mobile',
            PLMN: 'CHNCT',
            Domestic: 1500,
            Call_Back_Laos: 1900,
            International_Call: 7199.81606448,
            Receive_Call: 1500,
            Send_SMS: 17500,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'CHINA',
            Operators: 'China Mobile',
            PLMN: 'CHNCM',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'China',
            Operators: 'China Mobile',
            PLMN: 'CHNTD',
            Domestic: 1500,
            Call_Back_Laos: 1900,
            International_Call: 7199.81606448,
            Receive_Call: 1500,
            Send_SMS: 17500,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'CHINA',
            Operators: 'China Unicom',
            PLMN: 'CHNCU',
            Domestic: 51000,
            Call_Back_Laos: 126000,
            International_Call: 252000,
            Receive_Call: 51000,
            Send_SMS: 11000,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'CZECH',
            Operators: 'Eurotel',
            PLMN: 'CZEET',
            Domestic: 900,
            Call_Back_Laos: 71000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 8500,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'CZECH',
            Operators: 'T-Mobile',
            PLMN: 'CZERM',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'DENMARK',
            Operators: 'TeliaSonera',
            PLMN: 'DNKIA',
            Domestic: 9600,
            Call_Back_Laos: 37000,
            International_Call: 'AA14',
            Receive_Call: 8400,
            Send_SMS: 106000,
            GPRSperMB: 77800,
            Currency: 'LAK',
          },
          {
            Country: 'FINLAND',
            Operators: 'DNA',
            PLMN: 'FIN2G',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'FINLAND',
            Operators: 'DNA',
            PLMN: 'FINTA',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'FINLAND',
            Operators: 'Elisa',
            PLMN: 'FINRL',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'FINLAND',
            Operators: 'TeliaSonera',
            PLMN: 'FINTF',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'FRANCE',
            Operators: 'Orange',
            PLMN: 'FRAF1',
            Domestic: 14500,
            Call_Back_Laos: 74500,
            International_Call: 'AA14',
            Receive_Call: 8300,
            Send_SMS: 99000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'FRANCE',
            Operators: 'SFR',
            PLMN: 'FRAF2',
            Domestic: 12000,
            Call_Back_Laos: 36500,
            International_Call: 'AA14',
            Receive_Call: 7300,
            Send_SMS: 95000,
            GPRSperMB: 172000,
            Currency: 'LAK',
          },
          {
            Country: 'FRANCE',
            Operators: 'Bouygues Telecom',
            PLMN: 'FRAF3',
            Domestic: 4200,
            Call_Back_Laos: 4200,
            International_Call: 11000,
            Receive_Call: 0,
            Send_SMS: 800,
            GPRSperMB: 800,
            Currency: 'LAK',
          },
          {
            Country: 'GERMANY',
            Operators: 'T-Mobile',
            PLMN: 'DEUD1',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'GERMANY',
            Operators: 'E-plus',
            PLMN: 'DEUE1',
            Domestic: 16500,
            Call_Back_Laos: 33000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 71000,
            GPRSperMB: 170000,
            Currency: 'LAK',
          },
          {
            Country: 'GREECE',
            Operators: 'Cosmote',
            PLMN: 'GRCCO',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'HONGKONG',
            Operators: 'CSL',
            PLMN: 'HKGTC',
            Domestic: 1500,
            Call_Back_Laos: 2500,
            International_Call: 7500,
            Receive_Call: 650,
            Send_SMS: 1200,
            GPRSperMB: 650,
            Currency: 'LAK',
          },
          {
            Country: 'HONGKONG',
            Operators: 'CSL',
            PLMN: 'HKGNW',
            Domestic: 1500,
            Call_Back_Laos: 2500,
            International_Call: 7500,
            Receive_Call: 650,
            Send_SMS: 1200,
            GPRSperMB: 650,
            Currency: 'LAK',
          },
          {
            Country: 'HONGKONG',
            Operators: 'Hutchison',
            PLMN: 'HKGH3',
            Domestic: 1600,
            Call_Back_Laos: 3100,
            International_Call: 9100,
            Receive_Call: 800,
            Send_SMS: 37000,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'HONGKONG',
            Operators: 'Hutchison',
            PLMN: 'HKGHT',
            Domestic: 4500,
            Call_Back_Laos: 18500,
            International_Call: 'AA14',
            Receive_Call: 4500,
            Send_SMS: 139000,
            GPRSperMB: 199000,
            Currency: 'LAK',
          },
          {
            Country: 'HONGKONG',
            Operators: 'Smartone vodafone',
            PLMN: 'HKGSM',
            Domestic: 1000,
            Call_Back_Laos: 8000,
            International_Call: 10000,
            Receive_Call: 1000,
            Send_SMS: 1000,
            GPRSperMB: 1000,
            Currency: 'LAK',
          },
          {
            Country: 'HUNGARY',
            Operators: 'Westel',
            PLMN: 'HUNH2',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEH',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDBI',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDBO',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'IND07',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEU',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIB',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDID',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIH',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIR',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIU',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDJH',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDSK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDSP',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA2',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA3',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA4',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA5',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA6',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA7',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA8',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDA9',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDAT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'BPL',
            PLMN: 'INDB1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDBL',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Essar',
            PLMN: 'INDE1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDJB',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDMP',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDMT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDSC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIM',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIT',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDONESIA',
            Operators: 'XL',
            PLMN: 'IDNEX',
            Domestic: 7200,
            Call_Back_Laos: 29000,
            International_Call: 'AA14',
            Receive_Call: 3400,
            Send_SMS: 33000,
            GPRSperMB: 86000,
            Currency: 'LAK',
          },
          {
            Country: 'INDONESIA',
            Operators: 'TelKomsel',
            PLMN: 'IDNTS',
            Domestic: 411000,
            Call_Back_Laos: 411000,
            International_Call: 411000,
            Receive_Call: 82500,
            Send_SMS: 16500,
            GPRSperMB: 800,
            Currency: 'LAK',
          },
          {
            Country: 'IRELAND',
            Operators: 'Meteor',
            PLMN: 'IRLME',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'ISRAEL',
            Operators: 'Pelephone',
            PLMN: 'ISRPL',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'ISRAEL',
            Operators: 'Cellcom',
            PLMN: 'ISRCL',
            Domestic: 16500,
            Call_Back_Laos: 55500,
            International_Call: 'AA14',
            Receive_Call: 16500,
            Send_SMS: 277000,
            GPRSperMB: 2200,
            Currency: 'LAK',
          },
          {
            Country: 'ITALY',
            Operators: 'Telecom',
            PLMN: 'ITASI',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'ITALY',
            Operators: 'H3G',
            PLMN: 'ITAH3',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 1500,
            Receive_Call: 0,
            Send_SMS: 1000,
            GPRSperMB: 200,
            Currency: 'LAK',
          },
          {
            Country: 'ITALY',
            Operators: 'Wind',
            PLMN: 'ITAWI',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 1500,
            Receive_Call: 0,
            Send_SMS: 1000,
            GPRSperMB: 200,
            Currency: 'LAK',
          },
          {
            Country: 'IVORY COAST',
            Operators: 'Orange',
            PLMN: 'CIV03',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'JAPAN',
            Operators: 'Softbank',
            PLMN: 'JPNJP',
            Domestic: 16600,
            Call_Back_Laos: 33000,
            International_Call: 'AA14',
            Receive_Call: 17000,
            Send_SMS: 100500,
            GPRSperMB: 216000,
            Currency: 'LAK',
          },
          {
            Country: 'LIECHTENSTEIN',
            Operators: 'Tango',
            PLMN: 'LIETG',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'LUXEMBOURG',
            Operators: 'Tango',
            PLMN: 'LUXTG',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'MACAU',
            Operators: 'CTM',
            PLMN: 'MACCT',
            Domestic: 5400,
            Call_Back_Laos: 30000,
            International_Call: 'AA14',
            Receive_Call: 5400,
            Send_SMS: 52000,
            GPRSperMB: 213000,
            Currency: 'LAK',
          },
          {
            Country: 'MACAU',
            Operators: 'Hutchison',
            PLMN: 'MACHT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'MALAYSIA',
            Operators: 'Celcom',
            PLMN: 'MYSCC',
            Domestic: 3700,
            Call_Back_Laos: 44000,
            International_Call: 'AA14',
            Receive_Call: 3700,
            Send_SMS: 100000,
            GPRSperMB: 150000,
            Currency: 'LAK',
          },
          {
            Country: 'MALAYSIA',
            Operators: 'U Mobile',
            PLMN: 'MYSMI',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'MALAYSIA',
            Operators: 'Maxis',
            PLMN: 'MYSBC',
            Domestic: 3700,
            Call_Back_Laos: 33000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 100000,
            GPRSperMB: 11500,
            Currency: 'LAK',
          },
          {
            Country: 'MALAYSIA',
            Operators: 'DiGi',
            PLMN: 'MYSMT',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'MALTA',
            Operators: 'GoMobile',
            PLMN: 'MLTGO',
            Domestic: 600000,
            Call_Back_Laos: 597000,
            International_Call: 597000,
            Receive_Call: 0,
            Send_SMS: 40000,
            GPRSperMB: 16600,
            Currency: 'LAK',
          },
          {
            Country: 'MONGOLIA',
            Operators: 'Mobicom',
            PLMN: 'MNGMC',
            Domestic: 9500,
            Call_Back_Laos: 50000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 91000,
            GPRSperMB: 312000,
            Currency: 'LAK',
          },
          {
            Country: 'NETHERLANDS',
            Operators: 'Vodafone',
            PLMN: 'NLDLT',
            Domestic: 10000,
            Call_Back_Laos: 46500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 16000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'NORWAY',
            Operators: 'Netcom',
            PLMN: 'NORNC',
            Domestic: 1300,
            Call_Back_Laos: 23500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 66000,
            GPRSperMB: 100500,
            Currency: 'LAK',
          },
          {
            Country: 'PHILIPPINES',
            Operators: 'Smart',
            PLMN: 'PHLSR',
            Domestic: 3900,
            Call_Back_Laos: 30500,
            International_Call: 'AA14',
            Receive_Call: 3900,
            Send_SMS: 91000,
            GPRSperMB: 160000,
            Currency: 'LAK',
          },
          {
            Country: 'PHILIPPINES',
            Operators: 'Digitel',
            PLMN: 'PHLDG',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'PHILIPPINES',
            Operators: 'GlobeTelecom',
            PLMN: 'PHLGT',
            Domestic: 4300,
            Call_Back_Laos: 30000,
            International_Call: 'AA14',
            Receive_Call: 4300,
            Send_SMS: 84000,
            GPRSperMB: 187000,
            Currency: 'LAK',
          },
          {
            Country: 'ROMANIA',
            Operators: 'Orange',
            PLMN: 'ROMMR',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'RUSSIA',
            Operators: 'VimpelCom (Beeline)',
            PLMN: 'RUSBD',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'RUSSIA',
            Operators: 'Tele2',
            PLMN: 'RUST2',
            Domestic: 147000,
            Call_Back_Laos: 147000,
            International_Call: 147000,
            Receive_Call: 0,
            Send_SMS: 11000,
            GPRSperMB: 200,
            Currency: 'LAK',
          },
          {
            Country: 'SAUDI ARABIA',
            Operators: 'Etihad',
            PLMN: 'SAUET',
            Domestic: 14500,
            Call_Back_Laos: 56500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 155000,
            GPRSperMB: 25000,
            Currency: 'LAK',
          },
          {
            Country: 'SINGAPORE',
            Operators: 'M1',
            PLMN: 'SGPM1',
            Domestic: 7100,
            Call_Back_Laos: 21000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 99000,
            GPRSperMB: 140000,
            Currency: 'LAK',
          },
          {
            Country: 'SINGAPORE',
            Operators: 'Singtel',
            PLMN: 'SGPML',
            Domestic: 7100,
            Call_Back_Laos: 30000,
            International_Call: 'AA14',
            Receive_Call: 7100,
            Send_SMS: 100000,
            GPRSperMB: 113000,
            Currency: 'LAK',
          },
          {
            Country: 'SINGAPORE',
            Operators: 'StarHub',
            PLMN: 'SGPSH',
            Domestic: 6700,
            Call_Back_Laos: 21000,
            International_Call: 'AA14',
            Receive_Call: 6600,
            Send_SMS: 92000,
            GPRSperMB: 113000,
            Currency: 'LAK',
          },
          {
            Country: 'SINGAPORE',
            Operators: 'Singtel',
            PLMN: 'SGPST',
            Domestic: 8700,
            Call_Back_Laos: 8700,
            International_Call: 8700,
            Receive_Call: 800,
            Send_SMS: 17500,
            GPRSperMB: 1100,
            Currency: 'LAK',
          },
          {
            Country: 'SLOVAKIA',
            Operators: 'Orange',
            PLMN: 'SVKGT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'SPAIN',
            Operators: 'Orange',
            PLMN: 'ESPRT',
            Domestic: 14000,
            Call_Back_Laos: 61000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 8000,
            GPRSperMB: 3500,
            Currency: 'LAK',
          },
          {
            Country: 'SPAIN',
            Operators: 'TME',
            PLMN: 'ESPTE',
            Domestic: 8300,
            Call_Back_Laos: 41500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 119000,
            GPRSperMB: 109000,
            Currency: 'LAK',
          },
          {
            Country: 'SPAIN',
            Operators: 'Vodafone',
            PLMN: 'ESPAT',
            Domestic: 3400,
            Call_Back_Laos: 68500,
            International_Call: 'AA14',
            Receive_Call: 2300,
            Send_SMS: 8000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'SRI LANKA',
            Operators: 'Tigo',
            PLMN: 'LKACT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'SRI LANKA',
            Operators: 'MTN',
            PLMN: 'LKADG',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'SWEDEN',
            Operators: 'Telenor',
            PLMN: 'SWEEP',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'SWEDEN',
            Operators: 'Tele2',
            PLMN: 'SWEIQ',
            Domestic: 210000,
            Call_Back_Laos: 209000,
            International_Call: 209000,
            Receive_Call: 0,
            Send_SMS: 16000,
            GPRSperMB: 500,
            Currency: 'LAK',
          },
          {
            Country: 'SWEDEN',
            Operators: 'TeliaSonera',
            PLMN: 'SWETR',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'SWITZERLAND',
            Operators: 'Orange',
            PLMN: 'CHEOR',
            Domestic: 19500,
            Call_Back_Laos: 66000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 113000,
            GPRSperMB: 13500,
            Currency: 'LAK',
          },
          {
            Country: 'SWITZERLAND',
            Operators: 'swisscom',
            PLMN: 'CHEC1',
            Domestic: 15000,
            Call_Back_Laos: 61000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 127000,
            GPRSperMB: 229000,
            Currency: 'LAK',
          },
          {
            Country: 'TAIWAN',
            Operators: 'Chungwa',
            PLMN: 'TWNLD',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'TAIWAN',
            Operators: 'TCC',
            PLMN: 'TWNPC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'TANZANIA',
            Operators: 'Tigo',
            PLMN: 'TZAMB',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'THAILAND',
            Operators: 'AWN',
            PLMN: 'THAWN',
            Domestic: 1800,
            Call_Back_Laos: 1800,
            International_Call: 10000,
            Receive_Call: 500,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'THAILAND',
            Operators: 'DTAC',
            PLMN: 'THADT',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'TURKEY',
            Operators: 'Turkcell',
            PLMN: 'TURTC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'TURKEY',
            Operators: 'Vodafone',
            PLMN: 'TURTS',
            Domestic: 11000,
            Call_Back_Laos: 58500,
            International_Call: 'AA14',
            Receive_Call: 8300,
            Send_SMS: 99000,
            GPRSperMB: 15000,
            Currency: 'LAK',
          },
          {
            Country: 'UK',
            Operators: 'H3G',
            PLMN: 'GBRHU',
            Domestic: 2300,
            Call_Back_Laos: 2300,
            International_Call: 2300,
            Receive_Call: 0,
            Send_SMS: 18000,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'UNITED ARAB EMIRATES',
            Operators: 'Etisalat',
            PLMN: 'ARETC',
            Domestic: 1400,
            Call_Back_Laos: 1400,
            International_Call: 134000,
            Receive_Call: 0,
            Send_SMS: 500,
            GPRSperMB: 500,
            Currency: 'LAK',
          },
          {
            Country: 'UK',
            Operators: 'Vodafone',
            PLMN: 'GBRVF',
            Domestic: 4100,
            Call_Back_Laos: 4200,
            International_Call: 4200,
            Receive_Call: 0,
            Send_SMS: 8000,
            GPRSperMB: 400,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW0',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USA27',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USA31',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'Cinbell',
            PLMN: 'USACB',
            Domestic: 11000,
            Call_Back_Laos: 53500,
            International_Call: 'AA14',
            Receive_Call: 11000,
            Send_SMS: 109000,
            GPRSperMB: 156000,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USA16',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW2',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW3',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW4',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW5',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USAW6',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'UZBEKISTAN',
            Operators: 'TM Ucell',
            PLMN: 'UZB05',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'VIETNAM',
            Operators: 'Vinaphone',
            PLMN: 'VNMVI',
            Domestic: 5400,
            Call_Back_Laos: 23000,
            International_Call: 'AA14',
            Receive_Call: 5400,
            Send_SMS: 73000,
            GPRSperMB: 141000,
            Currency: 'LAK',
          },
          {
            Country: 'VIETNAM',
            Operators: 'VMS Mobifone',
            PLMN: 'VNMMO',
            Domestic: 5400,
            Call_Back_Laos: 23000,
            International_Call: 'AA14',
            Receive_Call: 5400,
            Send_SMS: 73000,
            GPRSperMB: 141000,
            Currency: 'LAK',
          },
          {
            Country: 'VIETNAM',
            Operators: 'Viettel',
            PLMN: 'VNMVT',
            Domestic: 3900,
            Call_Back_Laos: 15500,
            International_Call: 15500,
            Receive_Call: 2300,
            Send_SMS: 55000,
            GPRSperMB: 15500,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'Viettel ( Metfone)',
            PLMN: 'KHMVC',
            Domestic: 92000,
            Call_Back_Laos: 91500,
            International_Call: 456500,
            Receive_Call: 0,
            Send_SMS: 18500,
            GPRSperMB: 3100,
            Currency: 'LAK',
          },
          {
            Country: 'VIETNAM',
            Operators: 'Gtel',
            PLMN: 'VNMBL',
            Domestic: 83500,
            Call_Back_Laos: 415500,
            International_Call: 415500,
            Receive_Call: 91500,
            Send_SMS: 34000,
            GPRSperMB: 2800,
            Currency: 'LAK',
          },
          {
            Country: 'NETHERLANDS',
            Operators: 'KPN',
            PLMN: 'NLDPT',
            Domestic: 10000,
            Call_Back_Laos: 41500,
            International_Call: 'AA14',
            Receive_Call: 10000,
            Send_SMS: 8000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIW',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIO',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'SAUDI ARABIA',
            Operators: 'ZIAN',
            PLMN: 'SAUZN',
            Domestic: 2000,
            Call_Back_Laos: 2000,
            International_Call: 7700,
            Receive_Call: 0,
            Send_SMS: 18500,
            GPRSperMB: 1100,
            Currency: 'LAK',
          },
          {
            Country: 'GREECE',
            Operators: 'WIND Hellas',
            PLMN: 'GRCSH',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'GREECE',
            Operators: 'WIND Hellas',
            PLMN: 'GRCQT',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'EGYPT',
            Operators: 'Mobinil',
            PLMN: 'EGYAR',
            Domestic: 300000,
            Call_Back_Laos: 300000,
            International_Call: 300000,
            Receive_Call: 0,
            Send_SMS: 8000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'NORWAY',
            Operators: 'Mobile Norway',
            PLMN: 'NORNN',
            Domestic: 195000,
            Call_Back_Laos: 191000,
            International_Call: 191000,
            Receive_Call: 0,
            Send_SMS: 15000,
            GPRSperMB: 500,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRIA',
            Operators: 'A1 Telekom AG',
            PLMN: 'AUTPT',
            Domestic: 9800,
            Call_Back_Laos: 43000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 115000,
            GPRSperMB: 116500,
            Currency: 'LAK',
          },
          {
            Country: 'AUSTRIA',
            Operators: 'Orange ',
            PLMN: 'AUTCA',
            Domestic: 150000,
            Call_Back_Laos: 150000,
            International_Call: 150000,
            Receive_Call: 0,
            Send_SMS: 20000,
            GPRSperMB: 700,
            Currency: 'LAK',
          },
          {
            Country: 'Croatia',
            Operators: 'Vipnet',
            PLMN: 'HRVVI',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Belarus',
            Operators: 'MTS, Belarus',
            PLMN: 'BLR02',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Uzbekistan',
            Operators: 'Unitel',
            PLMN: 'UZBDU',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'Bangladesh',
            Operators: 'Orascom',
            PLMN: 'BGDBL',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'Liechtenstein',
            Operators: 'MobiKom ',
            PLMN: 'LIEMK',
            Domestic: 14000,
            Call_Back_Laos: 38500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 9100,
            GPRSperMB: 157000,
            Currency: 'LAK',
          },
          {
            Country: 'Estonia',
            Operators: 'EMT',
            PLMN: 'ESTEM',
            Domestic: 1700,
            Call_Back_Laos: 30000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 8000,
            GPRSperMB: 66300.39,
            Currency: 'LAK',
          },
          {
            Country: 'Poland',
            Operators: 'PTK ',
            PLMN: 'POL03',
            Domestic: 4100,
            Call_Back_Laos: 28000,
            International_Call: 'AA14',
            Receive_Call: 4100,
            Send_SMS: 44000,
            GPRSperMB: 16500,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Airtel',
            PLMN: 'INDH1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'South africa',
            Operators: 'Vodacom',
            PLMN: 'ZAFVC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'SOUTH KOREA',
            Operators: 'KT',
            PLMN: 'KORKF',
            Domestic: 1200,
            Call_Back_Laos: 1200,
            International_Call: 1200,
            Receive_Call: 0,
            Send_SMS: 150,
            GPRSperMB: 70,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'Telus',
            PLMN: 'CANTS',
            Domestic: 183000,
            Call_Back_Laos: 183000,
            International_Call: 183000,
            Receive_Call: 0,
            Send_SMS: 11000,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'South africa',
            Operators: 'MTN',
            PLMN: 'ZAFMN',
            Domestic: 6000,
            Call_Back_Laos: 19600,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 72000,
            GPRSperMB: 42000,
            Currency: 'LAK',
          },
          {
            Country: 'Qatar',
            Operators: 'Vodafone',
            PLMN: 'QATB1',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'Bell',
            PLMN: 'CANBM',
            Domestic: 183000,
            Call_Back_Laos: 183000,
            International_Call: 183000,
            Receive_Call: 0,
            Send_SMS: 11000,
            GPRSperMB: 800,
            Currency: 'LAK',
          },
          {
            Country: 'Ghana',
            Operators: 'Vodafone',
            PLMN: 'GHAGT',
            Domestic: 6000,
            Call_Back_Laos: 12000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 40000,
            GPRSperMB: 124600.31999999999,
            Currency: 'LAK',
          },
          {
            Country: 'New Zealand',
            Operators: 'Vodafone',
            PLMN: 'NZLBS',
            Domestic: 3700,
            Call_Back_Laos: 3700,
            International_Call: 3700,
            Receive_Call: 0,
            Send_SMS: 7000,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'GREECE',
            Operators: 'Vodafone',
            PLMN: 'GRCPF',
            Domestic: 6700,
            Call_Back_Laos: 27500,
            International_Call: 'AA14',
            Receive_Call: 16000,
            Send_SMS: 99000,
            GPRSperMB: 166000,
            Currency: 'LAK',
          },
          {
            Country: 'MALTA',
            Operators: 'Vodafone',
            PLMN: 'MLTTL',
            Domestic: 1700,
            Call_Back_Laos: 50000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 83500,
            GPRSperMB: 141000,
            Currency: 'LAK',
          },
          {
            Country: 'ROMANIA',
            Operators: 'Vodafone',
            PLMN: 'ROMMF',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Essar',
            PLMN: 'INDBM',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Czech',
            Operators: 'Vodafone',
            PLMN: 'CZECM',
            Domestic: 900,
            Call_Back_Laos: 71000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 8500,
            GPRSperMB: 135500,
            Currency: 'LAK',
          },
          {
            Country: 'PAKISTAN',
            Operators: 'Mobilink',
            PLMN: 'PAKMK',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'New Zealand',
            Operators: '2degrees',
            PLMN: 'NZLNH',
            Domestic: 1000,
            Call_Back_Laos: 1000,
            International_Call: 4000,
            Receive_Call: 0,
            Send_SMS: 100,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'EGYPT',
            Operators: 'Etisalat',
            PLMN: 'EGYEM',
            Domestic: 259000,
            Call_Back_Laos: 259000,
            International_Call: 259000,
            Receive_Call: 0,
            Send_SMS: 12000,
            GPRSperMB: 700,
            Currency: 'LAK',
          },
          {
            Country: 'SOUTH KOREA',
            Operators: 'SK Telecom',
            PLMN: 'KORSK',
            Domestic: 1500,
            Call_Back_Laos: 2500,
            International_Call: 4000,
            Receive_Call: 0,
            Send_SMS: 150,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'Macedonia',
            Operators: 'Vip Operator',
            PLMN: 'MKDNO',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'AT&T Mobility LLC',
            PLMN: 'BMU01',
            Domestic: 1300,
            Call_Back_Laos: 1300,
            International_Call: 1300,
            Receive_Call: 1300,
            Send_SMS: 4000,
            GPRSperMB: 1300,
            Currency: 'LAK',
          },
          {
            Country: 'ALGERIA',
            Operators: 'Djezzy',
            PLMN: 'DZAOT',
            Domestic: 5000,
            Call_Back_Laos: 33500,
            International_Call: 'AA14',
            Receive_Call: 12000,
            Send_SMS: 119000,
            GPRSperMB: 132500,
            Currency: 'LAK',
          },
          {
            Country: 'KAZAKHSTAN',
            Operators: 'KaR-Tel',
            PLMN: 'KAZKT',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'THAILAND',
            Operators: 'True Move H',
            PLMN: 'THACA',
            Domestic: 1200,
            Call_Back_Laos: 1800,
            International_Call: 4860,
            Receive_Call: 70,
            Send_SMS: 150,
            GPRSperMB: 70,
            Currency: 'LAK',
          },
          {
            Country: 'Tunisie',
            Operators: 'Orange',
            PLMN: 'TUNOR',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'TUNISIA',
            Operators: 'Orange',
            PLMN: 'TUNOR',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'UKRAINE',
            Operators: 'Ukrainian Radio Systems',
            PLMN: 'UKRKS',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'Jersey',
            Operators: 'JT',
            PLMN: 'GBRJT',
            Domestic: 3900,
            Call_Back_Laos: 3900,
            International_Call: 3900,
            Receive_Call: 0,
            Send_SMS: 21000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'USA',
            Operators: 'T-Mobile',
            PLMN: 'USASC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Kyrgyzstan',
            Operators: 'Sky Mobile',
            PLMN: 'KGZ01',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'Luxembourg',
            Operators: 'Post Telecom',
            PLMN: 'LUXPT',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'VIDEOTRON G.P',
            PLMN: 'CANVT',
            Domestic: 7700,
            Call_Back_Laos: 7700,
            International_Call: 7700,
            Receive_Call: 7700,
            Send_SMS: 37000,
            GPRSperMB: 7700,
            Currency: 'LAK',
          },
          {
            Country: 'Myanmar',
            Operators: 'Ooredoo',
            PLMN: 'MMROM',
            Domestic: 550000,
            Call_Back_Laos: 548000,
            International_Call: 912600,
            Receive_Call: 0,
            Send_SMS: 37000,
            GPRSperMB: 2200,
            Currency: 'LAK',
          },
          {
            Country: 'Croatia',
            Operators: 'Croatian telecom ',
            PLMN: 'HRVCN',
            Domestic: 2800,
            Call_Back_Laos: 2800,
            International_Call: 2800,
            Receive_Call: 0,
            Send_SMS: 350,
            GPRSperMB: 300,
            Currency: 'LAK',
          },
          {
            Country: 'Myanmar',
            Operators: 'Telenor',
            PLMN: 'MMRTN',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'Armenia',
            Operators: 'Armentel',
            PLMN: 'ARM01',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'SaskTel ',
            PLMN: 'CANST',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Tajikistan',
            Operators: 'Tacom',
            PLMN: 'TJK91',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Germany',
            Operators: 'Vodafone',
            PLMN: 'DEUD2',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
          {
            Country: 'Mozambique',
            Operators: 'Vodacom',
            PLMN: 'MOZVC',
            Domestic: 'AA14',
            Call_Back_Laos: 'AA14',
            International_Call: 'AA14',
            Receive_Call: 'AA14',
            Send_SMS: 'AA14',
            GPRSperMB: 'AA14',
            Currency: 'LAK',
          },
        ],
        Prepaid: [
          {
            Country: 'USA',
            Operators: 'Cingular',
            PLMN: 'USACG',
            Domestic: 1300,
            Call_Back_Laos: 1300,
            International_Call: 1300,
            Receive_Call: 1300,
            Send_SMS: 4000,
            GPRSperMB: 1300,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'CamGSM Mobitel',
            PLMN: 'KHMGM',
            Domestic: 6400,
            Call_Back_Laos: 20000,
            International_Call: 'AA14',
            Receive_Call: 6500,
            Send_SMS: 91000,
            GPRSperMB: 152500,
            Currency: 'LAK',
          },
          {
            Country: 'CAMBODIA',
            Operators: 'KHMSM - TMIC, Kingdom of Cambodia',
            PLMN: 'KHMSM',
            Domestic: 92000,
            Call_Back_Laos: 366000,
            International_Call: 366000,
            Receive_Call: 0,
            Send_SMS: 37000,
            GPRSperMB: 1600,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEH',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'IND07',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDEU',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIB',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDID',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIU',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDSK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDSP',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'IDEA',
            PLMN: 'INDIT',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'MALAYSIA',
            Operators: 'Maxis',
            PLMN: 'MYSBC',
            Domestic: 3700,
            Call_Back_Laos: 33000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 100000,
            GPRSperMB: 11500,
            Currency: 'LAK',
          },
          {
            Country: 'MALTA',
            Operators: 'GoMobile',
            PLMN: 'MLTGO',
            Domestic: 600000,
            Call_Back_Laos: 597000,
            International_Call: 597000,
            Receive_Call: 0,
            Send_SMS: 40000,
            GPRSperMB: 16600,
            Currency: 'LAK',
          },
          {
            Country: 'RUSSIA',
            Operators: 'VimpelCom (Beeline)',
            PLMN: 'RUSBD',
            Domestic: 7500,
            Call_Back_Laos: 7500,
            International_Call: 7500,
            Receive_Call: 0,
            Send_SMS: 650,
            GPRSperMB: 150,
            Currency: 'LAK',
          },
          {
            Country: 'SAUDI ARABIA',
            Operators: 'Etihad',
            PLMN: 'SAUET',
            Domestic: 14500,
            Call_Back_Laos: 56500,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 155000,
            GPRSperMB: 25000,
            Currency: 'LAK',
          },
          {
            Country: 'SWITZERLAND',
            Operators: 'swisscom',
            PLMN: 'CHEC1',
            Domestic: 15000,
            Call_Back_Laos: 61000,
            International_Call: 'AA14',
            Receive_Call: 0,
            Send_SMS: 127000,
            GPRSperMB: 229000,
            Currency: 'LAK',
          },
          {
            Country: 'THAILAND',
            Operators: 'DTAC',
            PLMN: 'THADT',
            Domestic: 1500,
            Call_Back_Laos: 1500,
            International_Call: 3500,
            Receive_Call: 0,
            Send_SMS: 400,
            GPRSperMB: 50,
            Currency: 'LAK',
          },
          {
            Country: 'VIETNAM',
            Operators: 'Gtel',
            PLMN: 'VNMBL',
            Domestic: 83500,
            Call_Back_Laos: 415500,
            International_Call: 415500,
            Receive_Call: 91500,
            Send_SMS: 34000,
            GPRSperMB: 2800,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIK',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIW',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'INDIA',
            Operators: 'Idea',
            PLMN: 'INDIO',
            Domestic: 4400,
            Call_Back_Laos: 4400,
            International_Call: 4400,
            Receive_Call: 300,
            Send_SMS: 7000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'EGYPT',
            Operators: 'Mobinil',
            PLMN: 'EGYAR',
            Domestic: 300000,
            Call_Back_Laos: 300000,
            International_Call: 300000,
            Receive_Call: 0,
            Send_SMS: 8000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'Telus',
            PLMN: 'CANTS',
            Domestic: 183000,
            Call_Back_Laos: 183000,
            International_Call: 183000,
            Receive_Call: 0,
            Send_SMS: 11000,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'CANADA',
            Operators: 'Bell',
            PLMN: 'CANBM',
            Domestic: 183000,
            Call_Back_Laos: 183000,
            International_Call: 183000,
            Receive_Call: 0,
            Send_SMS: 11000,
            GPRSperMB: 800,
            Currency: 'LAK',
          },
          {
            Country: 'EGYPT',
            Operators: 'Etisalat',
            PLMN: 'EGYEM',
            Domestic: 259000,
            Call_Back_Laos: 259000,
            International_Call: 259000,
            Receive_Call: 0,
            Send_SMS: 12000,
            GPRSperMB: 700,
            Currency: 'LAK',
          },
          {
            Country: 'SOUTH KOREA',
            Operators: 'SK Telecom',
            PLMN: 'KORSK',
            Domestic: 1500,
            Call_Back_Laos: 2500,
            International_Call: 4000,
            Receive_Call: 0,
            Send_SMS: 150,
            GPRSperMB: 100,
            Currency: 'LAK',
          },
          {
            Country: 'Jersey',
            Operators: 'JT',
            PLMN: 'GBRJT',
            Domestic: 3900,
            Call_Back_Laos: 3900,
            International_Call: 3900,
            Receive_Call: 0,
            Send_SMS: 21000,
            GPRSperMB: 900,
            Currency: 'LAK',
          },
        ],
      },
    }
  },
  created() {
    this.getCountry()
  },
  computed: {},
  methods: {
    getCountry() {
      const arr = []
      for (const value of this.DataOutBoundRoaming.Postpaid) {
        if (arr.indexOf(value.Country) === -1) {
          arr.push(value.Country)
        }
      }
      this.Country = arr.sort()
    },
    onCheckService() {
      this.NetWorks = []
      this.NetWorkCode = []
      this.NetworkSelected = null
      this.NetworkSelectedCode = null
      this.DataRoaming = {}
      if (this.$refs.form.validate()) {
        if (
          String(this.typeOfsim).valueOf() == 'ເບີລາຍເດືອນ' ||
          String(this.typeOfsim).valueOf() == 'Postpaid SIM'
        ) {
          if (this.CountrySelected) {
            for (const value of this.DataOutBoundRoaming.Postpaid) {
              if (
                String(value.Country).valueOf() ==
                String(this.CountrySelected).valueOf()
              ) {
                this.NetWorks.push(value.Operators)
                this.NetworkSelected = this.NetWorks[0]
                this.OnChangeNework()
              }
            }
          }
        } else if (
          String(this.typeOfsim).valueOf() == 'ເບີຕື່ມເງິນ' ||
          String(this.typeOfsim).valueOf() == 'Prepaid SIM'
        ) {
          if (this.CountrySelected) {
            for (const value of this.DataOutBoundRoaming.Prepaid) {
              if (
                String(value.Country).valueOf() ==
                String(this.CountrySelected).valueOf()
              ) {
                this.NetWorks.push(value.Operators)
                this.NetworkSelected = this.NetWorks[0]
                this.OnChangeNework()
              }
            }
          }
        }
      }
    },
    OnChangeNework() {
      this.NetWorkCode = []
      if (this.NetworkSelected) {
        if (
          String(this.typeOfsim).valueOf() == 'ເບີລາຍເດືອນ' ||
          String(this.typeOfsim).valueOf() == 'Postpaid SIM'
        ) {
          for (const value of this.DataOutBoundRoaming.Postpaid) {
            if (
              String(value.Operators).valueOf() ==
              String(this.NetworkSelected).valueOf()
            ) {
              this.NetWorkCode.push(value.PLMN)
              this.NetworkSelectedCode = this.NetWorkCode[0]
              this.onSubmit()
            }
          }
        } else if (
          String(this.typeOfsim).valueOf() == 'ເບີຕື່ມເງິນ' ||
          String(this.typeOfsim).valueOf() == 'Prepaid SIM'
        ) {
          for (const value of this.DataOutBoundRoaming.Prepaid) {
            if (
              String(value.Operators).valueOf() ==
              String(this.NetworkSelected).valueOf()
            ) {
              this.NetWorkCode.push(value.PLMN)
              this.NetworkSelectedCode = this.NetWorkCode[0]
              this.onSubmit()
            }
          }
        }
      }
    },
    onSubmit() {
      this.DataRoaming = {}
      if (
        String(this.typeOfsim).valueOf() == 'ເບີລາຍເດືອນ' ||
        String(this.typeOfsim).valueOf() == 'Postpaid SIM'
      ) {
        for (const value of this.DataOutBoundRoaming.Postpaid) {
          if (
            String(value.PLMN).valueOf() ==
            String(this.NetworkSelectedCode).valueOf()
          ) {
            this.DataRoaming = value
          }
        }
      } else if (
        String(this.typeOfsim).valueOf() == 'ເບີຕື່ມເງິນ' ||
        String(this.typeOfsim).valueOf() == 'Prepaid SIM'
      ) {
        for (const value of this.DataOutBoundRoaming.Prepaid) {
          if (
            String(value.PLMN).valueOf() ==
            String(this.NetworkSelectedCode).valueOf()
          ) {
            this.DataRoaming = value
          }
        }
      }
    },

    FormatMoney(amount) {
      var formatter = new Intl.NumberFormat('la-LA', {
        style: 'currency',
        currency: 'LAK',
      })
      if (typeof amount == 'number') {
        return formatter.format(amount)
      } else {
        return amount
      }
    },
  },
}
</script>

<style lang="scss" scoped>
.section-layout {
  width: 100%;
  .section-header {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: $gray-light;
    border-radius: 5px;

    .search-country {
      width: 80%;
      h1 {
        text-align: center;
        padding: 20px 0;
        font-size: 30px;
        font-weight: 500;
        text-transform: uppercase;
      }
    }
  }
  .section-body {
    width: 100%;
    margin: 20px 0;
    .section-header {
      .header {
        width: 100%;
        padding: 10px 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
    }
    .content {
      padding: 20px 0;
      width: 100%;
      .display-card {
        width: 100%;
        background-color: $gray-light;
        border-radius: 3px 3px 0 0;
        overflow: hidden;
        box-shadow: rgba(228, 229, 231, 0.2) 0px 8px 24px;
        .header {
          text-align: center;
          background-color: $primary-color;
          padding: 10px;
          h2 {
            font-size: 24px;
            color: $black;
            font-weight: 500;
          }
        }
        .content-card {
          background-color: $gray-light;
          width: 100%;
          display: flex;
          flex-direction: row;
          justify-content: center;

          .section-01,
          .section-02 {
            width: 100%;
            .title {
              text-align: center;
              background-color: $gray-dark;
              padding: 10px;
              h3 {
                font-size: 18px;
                font-weight: 500;
                color: $white;
              }
            }
            .detail {
              width: 100%;
              text-align: center;
              padding: 20px 0;
              h1 {
                font-size: 30px;
                font-weight: 500;
                color: $primary-color;
              }
              p {
                font-size: 12px;
                color: $gray-dark;
                font-weight: 300;
              }
              span {
                font-size: 12px;
                color: $gray-dark;
              }
            }
          }
          .bar {
            display: inline-block;
            background-color: $primary-color;
            border: 1px solid $primary-color;
            height: 160px;
          }
        }
      }
    }
  }

  .default {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    .image {
      width: 350px;
      overflow: hidden;
      object-fit: contain;
    }
    h3 {
      font-weight: 300;
    }
  }
}

@media (max-width: 912px) {
  .hero {
    .content {
      h1 {
        font-size: 30px;
        font-weight: 500;
      }
    }
  }
  .section-layout {
    .section-header {
      .search-country {
        width: 100%;
        h1 {
          font-size: 25px;
          text-align: left;
        }
      }
    }
    .section-body {
      .section-header {
        .header {
          padding: 10px 0;
          flex-direction: column;
          gap: 20px;
        }
      }
      .content {
        .display-card {
          .content-card {
            flex-direction: column;
            .bar {
              display: none;
            }
          }
        }
      }
    }
  }
}
</style>
