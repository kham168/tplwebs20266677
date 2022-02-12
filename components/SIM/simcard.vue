<template>
  <div id="SIM">
    <router-link :to="{name:'new-number-buy-sim', query:{number:TodoList.MSISDN,type:type}}">
      <div class="card">
        <v-row>
          <v-col cols="8">
            <div class="header">
              <div class="bar"></div>
              <span>{{$t('SimCard.simCard')}}</span>
            </div>
            <div class="card-body">
              <h3>{{ TodoList.MSISDN }}</h3>
            </div>
            <div class="footer">
              <span>{{ FormatMoney(TodoList.Price) }}</span>
            </div>
          </v-col>
          <v-col cols="4">
            <div class="sim-icon">
              <v-img
                :src="require('@/assets/images/SIM-Icon.svg')"
                alt="SIM-icon"
              ></v-img>
            </div>
          </v-col>
        </v-row>
      </div>
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'TplusNuxtProjectSimcard',
  props: ['TodoList','type'],
  data() {
    return {
    }
  },

  mounted() {
   
  },

  methods: {
    FormatMoney(amount) {
      var formatter = new Intl.NumberFormat('la-LA', {
      style: 'currency',
      currency: 'LAK',
    })

    return formatter.format(amount)
    },
  },
}
</script>

<style lang="scss" scoped>
.card {
  width: 100%;
  height: fit-content;
  border: 2px solid $primary-color;
  border-radius: 1rem;
  position: relative;

  .header {
    width: 100%;
    padding: 0.5rem 0.2rem 0 1rem;
    display: flex;
    align-items: center;

    .bar {
      width: 4px;
      height: 20px;
      background-color: $black;
    }

    span {
      font-size: 16px;
      font-weight: 500;
      color: $black;
      margin: 0 0.5rem;
    }
    .text {
      color: $primary-color;
    }

    .excusive {
      background-color: $primary-color;
    }
  }
  .card-body {
    width: 100%;
    height: 100px;
    text-align: center;
    padding: 10px 0 0 0;
    font-size: 18px;
    font-weight: 500;
  }

  .footer {
    width: 70%;
    padding: 3px 0;
    background-color: $primary-color;
    text-align: center;
    font-size: 18px;
    font-weight: 500;
    color: $white;
    border-radius: 0 1rem 0 0.8rem;
    margin-top: 0.2rem;
    position: absolute;
    bottom: 0;
  }

  .sim-icon {
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 1rem 0;
    padding: 0.5rem;
  }
}

@media (max-width: 768px) {
  .card .sim-icon {
    width: 80%;
    padding: 0;
    margin: 0;
    margin-top: 0.5rem;
  }
}
</style>