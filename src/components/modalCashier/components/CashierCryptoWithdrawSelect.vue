<template>
    <div class="withdraw-select " v-bind:class="{ 'select-open': withdrawDropdown === true }">
        <button v-on:click="withdrawToggleDropdown" class="button-toggle">
            <div class="button-value">
                <img v-bind:src="require('@/assets/img/cashier/' + withdrawSelect + '.png')" alt="Crypto Icon" />
                <span>Withdraw to {{ selectedCoin }}</span>
            </div>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M9.5176 1.66411e-06L0.482354 8.43375e-08C0.0547936 9.58042e-09 -0.16302 0.516304 0.143533 0.822859L4.66115 5.34052C4.8467 5.52607 5.15325 5.52607 5.33888 5.34052L9.8565 0.822861C10.163 0.516306 9.94516 1.73887e-06 9.5176 1.66411e-06Z" />
            </svg>
        </button>
        <div class="select-menu">
            <div class="menu-inner">
                <!-- <button v-on:click="withdrawSetButton('sol')">
                    <img src="@/assets/img/cashier/sol.png" alt="Crypto Icon" />
                    Purchase with Solana</button> -->
                <button v-on:click="withdrawSetButton('btc')">
                    <img src="@/assets/img/cashier/btc.png" alt="Crypto Icon" />
                    Purchase with Bitcoin</button>
                <button v-on:click="withdrawSetButton('eth')">
                    <img src="@/assets/img/cashier/eth.png" alt="Crypto Icon" />
                    Purchase with Ethereum</button>
                <button v-on:click="withdrawSetButton('ltc')">
                    <img src="@/assets/img/cashier/ltc.png" alt="Crypto Icon" />
                    Purchase with Litecoin</button>
                <button v-on:click="withdrawSetButton('doge')">
                    <img src="@/assets/img/cashier/doge.png" alt="Crypto Icon" />
                    Purchase with Dogecoin</button>
                <button v-on:click="withdrawSetButton('trx')">
                    <img src="@/assets/img/cashier/trx.png" alt="Crypto Icon" />
                    Purchase with TRX</button>
                <button v-on:click="withdrawSetButton('usdt_trc20')">
                    <img src="@/assets/img/cashier/usdt_trc20.png" alt="Crypto Icon" />
                    Purchase with USDT(TRC20)</button>
                <button v-on:click="withdrawSetButton('usdt_erc20')">
                    <img src="@/assets/img/cashier/usdt_erc20.png" alt="Crypto Icon" />
                    Purchase with USDT(ERC20)</button>
            </div>
        </div>
    </div>
</template>

<script>

export default {
    name: 'CryptWithdrawSelect',
    props: {
        withdrawSelect: {
            type: String,
            default: 'eth', // Default selected value
        },
        selectedCoin: {
            type: String,
            default: 'Ethereum', // Default selected coin name
        }
    },
    data() {
        return {
            withdrawDropdown: false,
        }
    },
    methods: {
        withdrawToggleDropdown() {
            this.withdrawDropdown = !this.withdrawDropdown;
        },
        withdrawSetButton(value) {
            this.withdrawToggleDropdown();
            this.withdrawSelect = value; // Update the selected value
            this.$emit('withdrawSelect', this.withdrawSelect); // Emit the updated value to parent component
            this.selectedCoin = this.getCoinName(value); // Update the selected coin name
        },
        getCoinName(coin) {
            switch (coin) {
                case 'sol':
                    return 'Solana';
                case 'btc':
                    return 'Bitcoin';
                case 'eth':
                    return 'Ethereum';
                case 'ltc':
                    return 'Litecoin';
                case 'doge':
                    return 'Dogecoin';
                case 'trx':
                    return 'TRX';
                case 'usdt_trc20':
                    return 'USDT(TRC20)';
                case 'usdt_erc20':
                    return 'USDT(ERC20)';
                default:
                    return coin;
            }
        }
    },
    created() {
        let self = this;
        document.addEventListener('click', function (event) {
            if (!self.$el.contains(event.target) && self.withdrawDropdown == true) {
                self.withdrawToggleDropdown();
            }
        });
    }
}
</script>

<style scoped>
.withdraw-select {
    width: 100%;
    position: relative;
    z-index: 11;
}


.withdraw-select button.button-toggle {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    border-radius: 10px;
    background: #232B3A;
    box-shadow: 0px 1px 1px 1px #010D119C;
}


.withdraw-select button.button-toggle svg {
    fill: #97adbb;
    transition: all 0.3s ease;
}

.withdraw-select.select-open button.button-toggle svg {
    transform: rotate(180deg);
    fill: #eee;
}

.withdraw-select button.button-toggle .button-value {
    font-size: 16px;
    font-weight: 600;
    color: #b4cbdb;
    display: flex;
    align-items: center;
    text-shadow: 1px 1px 2px #010D119C;
  
}

.withdraw-select button.button-toggle .button-value img {
    width: 30px;
    height: 30px;
    margin-right: 12px;
    transition: all 0.3s ease;
    opacity: 1;
    border-radius: 50%;
    box-shadow: 0px 1px 1px 1px #010D119C;
}

.withdraw-select button.button-toggle .button-value span {
    color: #ffffff;
}


.withdraw-select .select-menu {
    width: 100%;
    height: 0;
    position: absolute;
    top: 52px;
    left: 0;
    overflow: hidden;
    transition: height 0.2s ease;

    z-index: 10;
}

.withdraw-select.select-open .select-menu {
    height: 310px;
    overflow-y: scroll;
}


.withdraw-select .menu-inner {
    width: 100%;
    height: 302px;
    overflow-y: scroll;
    padding: 3px;
    border-radius: 10px;
    background: #232B3A;
    box-shadow: 0px 1px 1px 1px #010D119C;
}

.withdraw-select .menu-inner button {
    width: 100%;
    height: 47px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 600;
    color: #ddd;
    text-shadow: 1px 1px 3px #010D119C;
    transition: 0.3s ease;
}

.withdraw-select .menu-inner button img {
    width: 28px;
    margin-right: 10px;
    border-radius: 50%;
    box-shadow: 0px 1px 1px 0.5px #010D119C;
}

.withdraw-select .menu-inner button:hover {
    background: #3C7D9BC4;
}
</style>