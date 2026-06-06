<template>
    <div class="admin-settings-select">
        <div class="select-name">{{ name }}</div>
        <input v-model="adminValue1" name="adminValue1" />
        <select v-model="adminValue2" v-bind:disabled="socketSendLoading !== null" name="adminValue2">
            <option value="0">0</option>
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20">20</option>
            <option value="25">25</option>
            <option value="30">30</option>
            <option value="35">35</option>
            <option value="40">40</option>
            <option value="45">45</option>
            <option value="50">50</option>
            <option value="100">100</option>
            <option value="150">150</option>
            <option value="200">200</option>
        </select>
        <button v-on:click="buttonClick()" v-bind:disabled="socketSendLoading !== null">
            <div class="button-inner">UPDATE</div>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminSettingsSelectOne',
    props: [
        'name',
        'setting1',
        'setting2'
    ],
    data() {
        return {
            adminValue1: null,
            adminValue2: null,
        }
    },
    methods: {
        ...mapActions([
            'adminSendDepositSettingsValueSocket'
        ]),
        buttonClick() {
            const data = { setting1: this.setting1, value1: this.adminValue1, setting2: this.setting2, value2: this.adminValue2 };
            this.adminSendDepositSettingsValueSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'generalSettings'
        ]),
        adminGetValue1() {
            let value = this.generalSettings;

            for (let key of this.setting1.split('.')) {
                value = value[key];
            }

            return value
        },
        adminGetValue2() {
            let value = this.generalSettings;

            for (let key of this.setting2.split('.')) {
                value = value[key];
            }

            return value
        }
    },
    created() {
        this.adminValue1 = this.adminGetValue1
        this.adminValue2 = this.adminGetValue2;
    }
}
</script>

<style scoped>
.admin-settings-select {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    padding: 0 10px;
    border-radius: 5px;
    background-color: var(--bg-card);
}

.admin-settings-select .select-name {
    display: flex;
    align-items: center;
    font-size: 14px;

    color: var(--text-dim);
}

.admin-settings-select select,
.admin-settings-select input {
    width: 60px;
    height: 33px;
    padding: 0 5px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
    background: var(--bg-modal);
}

.admin-settings-select button {
    width: 45px;
    height: 22px;
    filter: drop-shadow(0px 4px 25px var(--bg-dark));
}

.admin-settings-select button:disabled {
    cursor: not-allowed;
}

.button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    color: var(--text-main);
    border-radius: 5px;
    background: var(--win);
    padding: 12px 30px;
    box-shadow: 0 2px 0 0 var(--win);
}
</style>