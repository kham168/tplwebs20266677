<template>
  <div id="Roaming">
    <div class="banner">
      <RoamingBanner/>
    </div>
    <section class="section-layout">
      <div class="section-header">
        <div class="search-country">
          <h1>{{ $t('Roaming_inLaos.header') }}</h1>
          <!-- <h1>{{ $t('Roaming.service') }}</h1> -->
          <v-form ref="form" lazy-validation v-model="validate">
            <v-row>
              <v-col cols="12" sm="12" md="10" xl="10" lg="10">
                <label for="Country">{{ $t('Roaming.country') }}</label>
                <v-combobox
                  :items="Country"
                  v-model="CountrySelected"
                  outlined
                  small-chips
                  :rules="[$validator.simpleValid($t('Validator.require'))]"
                ></v-combobox>
              </v-col>
              <!-- <v-col cols="12" sm="12" md="5" xl="5" lg="5">
                <label for="Country">{{$t('Roaming.type')}}</label>
                <v-select
                  :items="$t('Roaming.typeOfsim')"
                  v-model="typeOfsim"
                  outlined
                  required
                  :rules="[$validator.simpleValid($t('Validator.require'))]"
                ></v-select>
              </v-col> -->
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
                      <h1>{{ DataRoaming.local_rate }}</h1>
                       <p v-if="DataRoaming.local_rate == 'AA14'">
                        {{ $t('Roaming.standard_rate') }}
                      </p>
                      <span>{{ DataRoaming.Currency }}/minute</span>
                    </div>
                  </div>
                  <div class="bar"></div>
                  <div class="section-02">
                    <div class="title">
                      <h3>{{ $t('Roaming_inLaos.call_back_home') }}</h3>
                    </div>
                    <div class="detail">
                      <h1>{{ DataRoaming.home_rate }}</h1>
                       <p v-if="DataRoaming.home_rate == 'AA14'">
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
                      <h1>{{ DataRoaming.international_rate }}</h1>
                      <p v-if="DataRoaming.international_rate == 'AA14'">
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
                      <h1>{{ DataRoaming.MTC }}</h1>
                       <p v-if="DataRoaming.MTC == 'AA14'">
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
                      <h1>{{ DataRoaming.sms_rate }}</h1>
                       <p v-if="DataRoaming.sms_rate == 'AA14'">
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
                      <h1>{{ DataRoaming.GPRS }}</h1>
                       <p v-if="DataRoaming.GPRS == 'AA14'">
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
import RoamingBanner from "../../components/roaming-banner.vue"
export default {
  name: 'TplusNuxtProjectIndex',
  layout: 'public',
  components:{RoamingBanner},
  head() {
    return {
      title: 'Roaming In Laos',
      meta: [
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Roaming in Laos',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content: 'ໂທໄປຕ່າງປະເທດ',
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
          content: 'https://tplus.la/roaming/roaming-in-laos',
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
      DataOutBoundRoaming: [
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-AP',
          PLMN: 'IND07',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular - State of ASSAM',
          PLMN: 'INDAM',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Gujarat',
          PLMN: 'INDBI',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA CELLULAR-MAHARASHTRA',
          PLMN: 'INDBO',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Haryana',
          PLMN: 'INDEH',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Kerala',
          PLMN: 'INDEK',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-UP West',
          PLMN: 'INDEU',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Bihar & Jharkhand',
          PLMN: 'INDIB',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA CELLULAR (DELHI)',
          PLMN: 'INDID',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular - Arunachal Pradesh',
          PLMN: 'INDIE',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-HP',
          PLMN: 'INDIH',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular - Jammu & Kashmir',
          PLMN: 'INDIJ',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular Limited - Kolkata',
          PLMN: 'INDIK',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Mumbai',
          PLMN: 'INDIM',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA - Cellular Operator',
          PLMN: 'INDIO',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular - Rajasthan',
          PLMN: 'INDIR',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA CellularTN&C',
          PLMN: 'INDIT',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-UP East',
          PLMN: 'INDIU',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular Limited - West Benga,Sikkim,Andaman',
          PLMN: 'INDIW',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-MP',
          PLMN: 'INDMP',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Karnataka',
          PLMN: 'INDSK',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'INDIA',
          Operator: 'IDEA Cellular-Punjab',
          PLMN: 'INDSP',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.198,
          home_rate: 0.198,
          international_rate: 0.198,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.015,
        },
        {
          Country: 'VIETNAM',
          Operator: 'Viettel',
          PLMN: 'VNMVT',
          Currency: 'USD',
          Start_date: '1-Apr-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0.012,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'AUSTRALIA',
          Operator: 'Yes Optus Australia',
          PLMN: 'AUSOP',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.096,
          home_rate: 0.096,
          international_rate: 0.096,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0118,
        },
        {
          Country: 'CHINA',
          Operator: 'Unicom',
          PLMN: 'CHNCN',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.06,
          home_rate: 0.15,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.06,
          GPRS: 0.02048,
          sms_rate: 0.03,
        },
        {
          Country: 'CHINA',
          Operator: 'China Unicom',
          PLMN: 'CHNCU',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.06,
          home_rate: 0.15,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.06,
          GPRS: 0.02048,
          sms_rate: 0.03,
        },
        {
          Country: 'HONGKONG',
          Operator: 'Hutchison Telephone',
          PLMN: 'HKGH3',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'HONGKONG',
          Operator: 'Hutchison Telephone',
          PLMN: 'HKGHT',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'INDONESIA',
          Operator: 'Link2One - Hutchison 3  Indonesia',
          PLMN: 'IDN89',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'MACAO',
          Operator: 'Macau Hutchison Telephone',
          PLMN: 'MACHT',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'MEXICO',
          Operator: 'Link2One - Iusacell S.A. de C.V.',
          PLMN: 'MEXIU',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.102,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'MEXICO',
          Operator: 'AT&T Mexico',
          PLMN: 'MEXN3',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.102,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'MYANMAR',
          Operator: 'Telenor Myanmar Limited',
          PLMN: 'MMRTN',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'MALAYSIA',
          Operator: 'Digi Malaysia',
          PLMN: 'MYSMT',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'TAIWAN',
          Operator: 'Taiwan Mobile Co., Ltd',
          PLMN: 'TWNPC',
          Currency: 'USD',
          Start_date: '1-Mar-18',
          local_rate: 0.264,
          home_rate: 0.264,
          international_rate: 0.264,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'ALGERIA',
          Operator: 'ORASCOM TELECOM ALGERIA (DJEZZY)',
          PLMN: 'DZAOT',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.402,
          home_rate: 0.402,
          international_rate: 0.402,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'KOREA, REP. OF',
          Operator: 'KTF-Korea',
          PLMN: 'KORKF',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'MALAYSIA',
          Operator: 'Maxis',
          PLMN: 'MYSBC',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.102,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0.006,
          GPRS: 0,
          sms_rate: 0.01,
        },
        {
          Country: 'THAILAND',
          Operator: 'Real Future (True Move)',
          PLMN: 'THACA',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0.006,
          GPRS: 0.04096,
          sms_rate: 0.01,
        },
        {
          Country: 'THAILAND',
          Operator: 'Real Future',
          PLMN: 'THACT',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0.006,
          GPRS: 0.04096,
          sms_rate: 0.01,
        },
        {
          Country: 'THAILAND',
          Operator: 'DTAC',
          PLMN: 'THADT',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.648,
          home_rate: 0.648,
          international_rate: 0.648,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.03,
        },
        {
          Country: 'THAILAND',
          Operator: 'AIS 3G',
          PLMN: 'THAWN',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.15,
          home_rate: 0.18,
          international_rate: 0.18,
          other_rate: 'AA14',
          MTC: 0.03,
          GPRS: 0.003072,
          sms_rate: 0.03,
        },
        {
          Country: 'THAILAND',
          Operator: 'DTAC',
          PLMN: 'THAWP',
          Currency: 'USD',
          Start_date: '1-Feb-18',
          local_rate: 0.648,
          home_rate: 0.648,
          international_rate: 0.648,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.03,
        },
        {
          Country: 'ARUBA',
          Operator: 'Digicel Aruba',
          PLMN: 'ABWDC',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'NETHERLANDS ANTILLES',
          Operator: 'Link2One - Curacao Telecom N.V',
          PLMN: 'ANTCT',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'AUSTRALIA',
          Operator: 'Telstra',
          PLMN: 'AUSTA',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.06,
          home_rate: 0.06,
          international_rate: 0.06,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.02048,
          sms_rate: 0.0118,
        },
        {
          Country: 'FINLAND',
          Operator: 'Link2One - Digicel Fiji',
          PLMN: 'FJIDP',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'GUADELOUPE',
          Operator: 'DIGICEL ANTILLES FRANCAISES GUYANE',
          PLMN: 'FRAF4',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'GUYANA',
          Operator: 'U mobile (Cellular) Inc.',
          PLMN: 'GUYUM',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'HAITI',
          Operator: 'Link2One - Comcel Haiti (HTICL)',
          PLMN: 'HTICL',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'JAMAICA',
          Operator: 'Digicel Jamaica',
          PLMN: 'JAMDC',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'JAPAN',
          Operator: 'KDDI',
          PLMN: 'JPNKD',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.912,
          home_rate: 0.912,
          international_rate: 0.912,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.09,
        },
        {
          Country: 'JAPAN',
          Operator: 'KDDI',
          PLMN: 'JPNKI',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.912,
          home_rate: 0.912,
          international_rate: 0.912,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.09,
        },
        {
          Country: 'MALAYSIA',
          Operator: 'Webe Digital',
          PLMN: 'MYSP1',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.504,
          home_rate: 0.75,
          international_rate: 1.002,
          other_rate: 'AA14',
          MTC: 0.3,
          GPRS: 0.1024,
          sms_rate: 0.15,
        },
        {
          Country: 'PANAMA',
          Operator: 'Link2One - DIGICEL PANDC',
          PLMN: 'PANDC',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'RUSSIA',
          Operator: 'NCC-Russia',
          PLMN: 'RUS03',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.162,
          home_rate: 0.162,
          international_rate: 0.162,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 1.024,
          sms_rate: 0.03,
        },
        {
          Country: 'RUSSIA',
          Operator: 'Rostelecom',
          PLMN: 'RUS17',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.162,
          home_rate: 0.162,
          international_rate: 0.162,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 1.024,
          sms_rate: 0.03,
        },
        {
          Country: 'RUSSIA',
          Operator: 'Tele2',
          PLMN: 'RUST2',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.162,
          home_rate: 0.162,
          international_rate: 0.162,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 1.024,
          sms_rate: 0.03,
        },
        {
          Country: 'RUSSIA',
          Operator: 'Rostelecom',
          PLMN: 'RUSUT',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.162,
          home_rate: 0.162,
          international_rate: 0.162,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 1.024,
          sms_rate: 0.03,
        },
        {
          Country: 'SURINAM',
          Operator: 'Digicel Suriname',
          PLMN: 'SURDC',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'TRINIDAD &TOBAGO',
          Operator: 'Digicel trinidad',
          PLMN: 'TTODL',
          Currency: 'USD',
          Start_date: '1-Jan-18',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.018,
          GPRS: 0.0512,
          sms_rate: 0.02,
        },
        {
          Country: 'EGYPT',
          Operator: 'Etisalat',
          PLMN: 'EGYEM',
          Currency: 'USD',
          Start_date: '1-Nov-17',
          local_rate: 0.258,
          home_rate: 0.258,
          international_rate: 0.258,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.0117,
        },
        {
          Country: 'CHINA',
          Operator: 'China Mobile',
          PLMN: 'CHNCM',
          Currency: 'USD',
          Start_date: '1-Oct-17',
          local_rate: 0.102,
          home_rate: 0.132,
          international_rate: 0.498,
          other_rate: 'AA14',
          MTC: 0.102,
          GPRS: 0.02048,
          sms_rate: 0.05,
        },
        {
          Country: 'CHINA',
          Operator: 'China Mobile',
          PLMN: 'CHNCT',
          Currency: 'USD',
          Start_date: '1-Oct-17',
          local_rate: 0.102,
          home_rate: 0.132,
          international_rate: 0.498,
          other_rate: 'AA14',
          MTC: 0.102,
          GPRS: 0.02048,
          sms_rate: 0.05,
        },
        {
          Country: 'CHINA',
          Operator: 'China Mobile',
          PLMN: 'CHNTD',
          Currency: 'USD',
          Start_date: '1-Oct-17',
          local_rate: 0.102,
          home_rate: 0.132,
          international_rate: 0.498,
          other_rate: 'AA14',
          MTC: 0.102,
          GPRS: 0.02048,
          sms_rate: 0.05,
        },
        {
          Country: 'MALTA',
          Operator: 'Melita',
          PLMN: 'MLTMM',
          Currency: 'USD',
          Start_date: '1-Sep-17',
          local_rate: 0.228,
          home_rate: 0.228,
          international_rate: 0.228,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.0112,
        },
        {
          Country: 'UNITED ARAB EMIRATES',
          Operator: 'UAE - Etisalat',
          PLMN: 'ARETC',
          Currency: 'USD',
          Start_date: '6-Jul-17',
          local_rate: 0.15,
          home_rate: 0.15,
          international_rate: 0.15,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.04096,
          sms_rate: 0.05,
        },
        {
          Country: 'UNITED ARAB EMIRATES',
          Operator: 'UAE - Etisalat',
          PLMN: 'ARETC',
          Currency: 'USD',
          Start_date: '6-Jul-17',
          local_rate: 0.15,
          home_rate: 0.15,
          international_rate: 0.15,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.04096,
          sms_rate: 0.05,
        },
        {
          Country: 'INDONESIA',
          Operator: 'Telkomsel',
          PLMN: 'IDNTS',
          Currency: 'USD',
          Start_date: '1-Jul-17',
          local_rate: 0.252,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'AUSTRALIA',
          Operator: 'Vodafone Australia',
          PLMN: 'AUSVF',
          Currency: 'USD',
          Start_date: '1-Jun-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'NEW ZEALAND',
          Operator: 'Two Degrees Mobile Limited',
          PLMN: 'NZLNH',
          Currency: 'USD',
          Start_date: '1-Jun-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0,
          sms_rate: 0.01,
        },
        {
          Country: 'BAHRAIN',
          Operator: 'Link2One - ViVa Bahrain',
          PLMN: 'BHRST',
          Currency: 'USD',
          Start_date: '1-May-17',
          local_rate: 0.25,
          home_rate: 0.25,
          international_rate: 0.25,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'UNITED KINGDOM',
          Operator: 'JT',
          PLMN: 'GBRJT',
          Currency: 'USD',
          Start_date: '1-May-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.02048,
          sms_rate: 0.07,
        },
        {
          Country: 'ITALY',
          Operator: 'H3G Italy',
          PLMN: 'ITAH3',
          Currency: 'USD',
          Start_date: '1-May-17',
          local_rate: 0.102,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.0027,
        },
        {
          Country: 'ITALY',
          Operator: 'Wind Italy',
          PLMN: 'ITAWI',
          Currency: 'USD',
          Start_date: '1-May-17',
          local_rate: 0.102,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.0027,
        },
        {
          Country: 'SAUDI ARABIA',
          Operator: 'Saudi Arabia Zain KSA',
          PLMN: 'SAUZN',
          Currency: 'USD',
          Start_date: '1-May-17',
          local_rate: 0.132,
          home_rate: 0.24,
          international_rate: 0.24,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'SAUDI ARABIA',
          Operator: 'STC- ALJAWAL',
          PLMN: 'SAUAJ',
          Currency: 'USD',
          Start_date: '1-Apr-17',
          local_rate: 0.054,
          home_rate: 0.102,
          international_rate: 0.102,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'SINGAPORE',
          Operator: 'MobileOne',
          PLMN: 'SGPM1',
          Currency: 'USD',
          Start_date: '1-Apr-17',
          local_rate: 0.204,
          home_rate: 0.204,
          international_rate: 0.204,
          other_rate: 'AA14',
          MTC: 0.012,
          GPRS: 0.1024,
          sms_rate: 0.03,
        },
        {
          Country: 'ALASKA',
          Operator: 'AT&T',
          PLMN: 'USAAT',
          Currency: 'USD',
          Start_date: '1-Apr-17',
          local_rate: 0.08,
          home_rate: 0.08,
          international_rate: 0.08,
          other_rate: 'AA14',
          MTC: 0.01,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'ALASKA',
          Operator: 'Cingular \/ BellSouth Mobility DCS',
          PLMN: 'USABS',
          Currency: 'USD',
          Start_date: '1-Apr-17',
          local_rate: 0.08,
          home_rate: 0.08,
          international_rate: 0.08,
          other_rate: 'AA14',
          MTC: 0.01,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'ALASKA',
          Operator: 'Cingular Wireless',
          PLMN: 'USACG',
          Currency: 'USD',
          Start_date: '1-Apr-17',
          local_rate: 0.08,
          home_rate: 0.08,
          international_rate: 0.08,
          other_rate: 'AA14',
          MTC: 0.01,
          GPRS: 0.1024,
          sms_rate: 0.01,
        },
        {
          Country: 'ARMENIA',
          Operator: 'ArmenTel',
          PLMN: 'ARM01',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'AUSTRIA',
          Operator: 'Hutchison Drei Austria GmbH',
          PLMN: 'AUTCA',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'AUSTRIA',
          Operator: 'Hutchison Drei Austria GmbH',
          PLMN: 'AUTHU',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'BANGLADESH',
          Operator: 'Banglalink Digital Communication Limited',
          PLMN: 'BGDBL',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'DENMARK',
          Operator: 'Hi3G-Denmark',
          PLMN: 'DNKHU',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'UNITED KINGDOM',
          Operator: 'H3G UK',
          PLMN: 'GBRHU',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'IRELAND',
          Operator: 'O2 Communications (Ireland) Limited',
          PLMN: 'IRLDF',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'IRELAND',
          Operator: 'H3G Ireland',
          PLMN: 'IRLH3',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'Kazakhsatan',
          Operator: 'KaR-Tel LLP (Beeline)',
          PLMN: 'KAZKT',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'KYRGYZSTAN',
          Operator: 'Sky Mobile',
          PLMN: 'KGZ01',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'CAMBODIA',
          Operator: 'VIETTEL (CAMBODIA) PTE., LTD.',
          PLMN: 'KHMVC',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.102,
          home_rate: 0.252,
          international_rate: 0.252,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.0512,
          sms_rate: 0.03,
        },
        {
          Country: 'KUWAIT',
          Operator: 'Link2One - Viva Kuwait',
          PLMN: 'KWTKT',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.15,
          home_rate: 0.504,
          international_rate: 0.504,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.1,
        },
        {
          Country: 'PAKISTAN',
          Operator: 'MOBILINK Pakistan',
          PLMN: 'PAKMK',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01,
          sms_rate: 0.05,
        },
        {
          Country: 'RUSSIA',
          Operator: 'KB Impuls(Beeline)',
          PLMN: 'RUSBD',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'SWEDEN',
          Operator: 'Hi3G Access AB-Sweden',
          PLMN: 'SWEHU',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.108,
          home_rate: 0.108,
          international_rate: 0.108,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.0086,
        },
        {
          Country: 'TAJIKISTAN',
          Operator: 'TACOM LLC (Beeline Tajikistan)',
          PLMN: 'TJK91',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'UKRAINE',
          Operator: 'Kyivstar JSC',
          PLMN: 'UKRKS',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'UZBEKISTAN',
          Operator: 'Unitel LLC',
          PLMN: 'UZBDU',
          Currency: 'USD',
          Start_date: '1-Mar-17',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'CZECH',
          Operator: 'T-Mobile Czech',
          PLMN: 'CZERM',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'GERMANY',
          Operator: 'T-Mobile Germany',
          PLMN: 'DEUD1',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'GREECE',
          Operator: 'Greece Cosmote',
          PLMN: 'GRCCO',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'CROATIA',
          Operator: 'Croatian Telecom',
          PLMN: 'HRVCN',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'HUNGARY',
          Operator: 'Westel 900',
          PLMN: 'HUNH2',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'LUXEMBOURG',
          Operator: 'P&T',
          PLMN: 'LUXPT',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'NETHERLANDS',
          Operator: 'Orange-Netherland',
          PLMN: 'NLDDT',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'NETHERLANDS',
          Operator: 'T-Mobile Netherlands B.V',
          PLMN: 'NLDPN',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'POLAND',
          Operator: 'ERA GSM',
          PLMN: 'POL02',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.474,
          home_rate: 0.474,
          international_rate: 0.474,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.01024,
          sms_rate: 0.053,
        },
        {
          Country: 'THAILAND',
          Operator: 'Real Future',
          PLMN: 'THACO',
          Currency: 'USD',
          Start_date: '1-Feb-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0.012,
          GPRS: 0.1024,
          sms_rate: 0.02,
        },
        {
          Country: 'MALTA',
          Operator: 'Vodafone Malta',
          PLMN: 'AAZVF',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'ALBANIA',
          Operator: 'VODAFONE',
          PLMN: 'ALBVF',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'CONGO, DPR OF THE',
          Operator: 'Vodacom',
          PLMN: 'CODVC',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'CZECH',
          Operator: 'Vodafone CZ',
          PLMN: 'CZECM',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'GERMANY',
          Operator: 'VODAFONE D2',
          PLMN: 'DEUD2',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'EGYPT',
          Operator: 'Vodafone',
          PLMN: 'EGYMS',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'SPAIN',
          Operator: 'Vodafone-Spain',
          PLMN: 'ESPAT',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'SPAIN',
          Operator: 'Vodafone-Spain',
          PLMN: 'ESPVV',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'UNITED KINGDOM',
          Operator: 'Vodafone',
          PLMN: 'GBRVF',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'GHANA',
          Operator: 'Vodafone Ghana',
          PLMN: 'GHAGT',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'GREECE',
          Operator: 'PANAFON',
          PLMN: 'GRCPF',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'HUNGARY',
          Operator: 'Vodafone HUngary',
          PLMN: 'HUNVR',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'IRELAND',
          Operator: 'Vodafone-Ireland',
          PLMN: 'IRLEC',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'ITALY',
          Operator: 'Omnitel (Vodafone)Pronto Italia',
          PLMN: 'ITAOM',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'LESOTHO',
          Operator: 'Vodacom',
          PLMN: 'LSOVL',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'MALTA',
          Operator: 'Vodafone  Malta',
          PLMN: 'MLTTL',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'MOZAMBIQUE',
          Operator: 'Vodafone Mozambique',
          PLMN: 'MOZVC',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'NETHERLANDS',
          Operator: 'Vodafone Netherlands',
          PLMN: 'NLDLT',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'NEW ZEALAND',
          Operator: 'Vodafone New Zealand Limited',
          PLMN: 'NZLBS',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'PORTUGAL',
          Operator: 'Vodafone-Portugal',
          PLMN: 'PRTTL',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'QATAR',
          Operator: 'Vodafone RO',
          PLMN: 'ROMMF',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'TURKEY',
          Operator: 'Vodafone Turkey',
          PLMN: 'TURTS',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'TANZANIA',
          Operator: 'Vodacom Tanzania',
          PLMN: 'TZAVC',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'SOUTH AFRICA',
          Operator: 'Vodacom (PTY) Ltd',
          PLMN: 'ZAFVC',
          Currency: 'USD',
          Start_date: '1-Jan-17',
          local_rate: 0.3,
          home_rate: 0.3,
          international_rate: 0.3,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.03072,
          sms_rate: 0.022,
        },
        {
          Country: 'BRUNEI',
          Operator: 'B Mobile Brunei',
          PLMN: 'BRNBR',
          Currency: 'USD',
          Start_date: '1-Nov-16',
          local_rate: 0.6,
          home_rate: 0.6,
          international_rate: 0.6,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.0512,
          sms_rate: 0.05,
        },
        {
          Country: 'IVORY COAST',
          Operator: 'Orange-Ivory',
          PLMN: 'CIV03',
          Currency: 'USD',
          Start_date: '1-Nov-16',
          local_rate: 0.57,
          home_rate: 0.57,
          international_rate: 0.57,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.6144,
          sms_rate: 0.0908,
        },
        {
          Country: 'CAMEROON',
          Operator: 'Orange Cameroon',
          PLMN: 'CMR02',
          Currency: 'USD',
          Start_date: '1-Nov-16',
          local_rate: 0.57,
          home_rate: 0.57,
          international_rate: 0.57,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.6144,
          sms_rate: 0.0908,
        },
        {
          Country: 'IRAQ',
          Operator: 'Link2One - Korek Telecom Ltd',
          PLMN: 'IRQKK',
          Currency: 'USD',
          Start_date: '1-Nov-16',
          local_rate: 0.57,
          home_rate: 0.57,
          international_rate: 0.57,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.6144,
          sms_rate: 0.0908,
        },
        {
          Country: 'CONGO, REP OF THE',
          Operator: 'Link2One - Warid Congo S.A',
          PLMN: 'COGWC',
          Currency: 'USD',
          Start_date: '1-Sep-16',
          local_rate: 0.4,
          home_rate: 0.4,
          international_rate: 0.4,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.05,
        },
        {
          Country: 'NETHERLANDS',
          Operator: 'KPN B.V. The Netherlands',
          PLMN: 'NLDPT',
          Currency: 'USD',
          Start_date: '1-Sep-16',
          local_rate: 0.558,
          home_rate: 0.558,
          international_rate: 0.558,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.2048,
          sms_rate: 0.0561,
        },
        {
          Country: 'NETHERLANDS',
          Operator: 'Telfort B.V. The Netherlands',
          PLMN: 'NLDTM',
          Currency: 'USD',
          Start_date: '1-Sep-16',
          local_rate: 0.558,
          home_rate: 0.558,
          international_rate: 0.558,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.2048,
          sms_rate: 0.0561,
        },
        {
          Country: 'JORDAN',
          Operator: 'Link2One - Zain JO',
          PLMN: 'JORFL',
          Currency: 'USD',
          Start_date: '1-Jun-16',
          local_rate: 0.102,
          home_rate: 0.6,
          international_rate: 1.002,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.2048,
          sms_rate: 0.7,
        },
        {
          Country: 'VIETNAM',
          Operator: 'Mobifone',
          PLMN: 'VNMMO',
          Currency: 'USD',
          Start_date: '1-May-16',
          local_rate: 0.15,
          home_rate: 0.15,
          international_rate: 0.15,
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0,
          sms_rate: 0.1,
        },
        {
          Country: 'KOREA, REP. OF',
          Operator: 'SK Telecom ',
          PLMN: 'KORSK',
          Currency: 'USD',
          Start_date: '14-Dec-12',
          local_rate: 0.00334,
          home_rate: 0.01167,
          international_rate: 'AA14',
          other_rate: 'AA14',
          MTC: 0,
          GPRS: 0.1024,
          sms_rate: 0.06,
        },
      ],
    }
  },
  created() {
    this.getCountry()
  },
  computed: {},
  methods: {
    getCountry() {
      const arr =[]
      for (const value of this.DataOutBoundRoaming) {
        if (arr.indexOf(value.Country) === -1) {
          arr.push(value.Country)
        }
      }
      this.Country = arr.sort();
    },
    onCheckService() {
      this.NetWorks = []
      this.NetWorkCode = []
      this.NetworkSelected = null
      this.NetworkSelectedCode = null
      this.DataRoaming = {}
      if (this.$refs.form.validate()) {
          if (this.CountrySelected) {
            for (const value of this.DataOutBoundRoaming) {
              if (
                String(value.Country).valueOf() ==
                String(this.CountrySelected).valueOf()
              ) {
                this.NetWorks.push(value.Operator)
                this.NetworkSelected = this.NetWorks[0]
                this.OnChangeNework()
              }
            }
          }
        }
    },
    OnChangeNework() {
      this.NetWorkCode = []
      if (this.NetworkSelected) {
          for (const value of this.DataOutBoundRoaming) {
            if (
              String(value.Operator).valueOf() ==
              String(this.NetworkSelected).valueOf()
            ) {
              this.NetWorkCode.push(value.PLMN)
              this.NetworkSelectedCode = this.NetWorkCode[0]
              this.onSubmit()
            }
          }
      }
    },
    onSubmit() {
      this.DataRoaming = {}
      if (this.NetworkSelectedCode) {
        for (const value of this.DataOutBoundRoaming) {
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
.hero {
  display: block;
  box-sizing: border-box;
  height: 350px;
  background-image: url('@/assets/images/roaming-out.jpeg');
  background-position: center;
  background-size: cover;
  .content {
    padding: 100px 0;
    padding-left: 20px;
    text-align: center;
    h1 {
      font-size: 40px;
      color: rgb(68, 65, 65);
    }
  }
}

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
      width: 70%;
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
