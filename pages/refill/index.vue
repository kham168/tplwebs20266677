<template>
  <div id="Pay-with-card">
    <div class="container">
      <div class="refill-content">
        <v-row>
          <v-col cols="12" xs="12" md="2" xl="2" lg="2">
            <v-select
              :items="items"
              v-model="Selectitem"
              outlined
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-select>
          </v-col>
          <v-col cols="12" xs="12" md="10" xl="10" lg="10">
            <v-text-field
              :label="$t('Login.phone')"
              outlined
              placeholder="7xxxxxxx"
              type="number"
              dense
              required
              :rules="[$validator.simpleValid($t('Validator.require'))]"
            ></v-text-field>
          </v-col>
        </v-row>
        <h4>{{$t('Refill.content.title')}}</h4>
        <div class="refill-amount">
          <v-row>
            <v-col
              v-for="(item, i) in amounts"
              :key="i"
              cols="6"
              xs="6"
              md="4"
              xl="4"
              lg="4"
            >
              <button
                :class="{ isActive: item.text == active }"
                @click="isActive(item.text)"
              >
                {{ item.text }}
              </button>
            </v-col>
            <v-col cols="12">
              <button
                :class="{ isActive: text == active }"
                @click="isActive(text)"
                type="button"
              >
                {{ text }}
              </button>
            </v-col>
            <v-col cols="12">
              <v-text-field
                :label="$t('Refill.content.amount')"
                required
                outlined
                dense
                type="number"
                placeholder="0.0"
                :rules="[$validator.simpleValid($t('Validator.require'))]"
                v-if="text == active"
              ></v-text-field>
            </v-col>
            <v-checkbox
              :label="$t('Refill.content.policy')"
              v-model="value"
            ></v-checkbox>
             <v-btn>{{$t('Refill.content.button')}}</v-btn>
          </v-row>
        </div>
      </div>
    </div>
    <div class="refill-history">
        <h3>{{$t('Refill.content.history')}}</h3>
      <div class="table-content"></div>
      <Empty />
    </div>
  </div>
</template>

<script>
import Empty from '@/components/DataEmpty.vue'
export default {
  name: 'Paywithcard',
  components: {
    Empty,
  },
  data() {
    return {
      value:null,
      Selectitem: '020',
      items: ['020', '030'],
      amounts: [
        { text: '5000' },
        { text: '10,000' },
        { text: '20,000' },
        { text: '25,000' },
        { text: '50,000' },
        { text: '100,000' },
      ],
      active: '5000',
      text: this.$t('Refill.content.enterAmount'),
    }
  },

  mounted() {},

  methods: {
    isActive(item) {
      this.active = item
    },
  },
}
</script>

<style lang="scss" scoped>
.container {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;

  .refill-content {
    width: 60%;

    .refill-amount {
      width: 100%;
      padding: 2rem 0;
      button {
        width: 100%;
        padding: 1rem 2rem;
        background-color: $white;
        border: 1px solid $primary-color;
        border-radius: 0.3rem;
        transition: 0.1s ease;
        &:hover {
          background-color: $primary-color;
        }
      }
      .isActive {
        width: 100%;
        padding: 1rem 2rem;
        background-color: $primary-color;
        border-radius: 0.3rem;
        box-shadow: rgba(128, 128, 128, 0.15) 0px 2px 8px;
        transition: 0.1s ease;
        color: $white;
      }
    }
  }
}


</style>