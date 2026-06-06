<template>
    <div class="admin-settings-select">
        <div class="select-name">{{ name }}</div>
        <select v-model="adminValue" v-on:change="adminSettingsSelect()" v-bind:disabled="socketSendLoading !== null">
            <option value="0.01">0.01</option>
            <option value="0.02">0.02</option>
            <option value="0.03">0.03</option>
            <option value="0.04">0.04</option>
            <option value="0.05">0.05</option>
            <option value="0.06">0.06</option>
            <option value="0.07">0.07</option>
            <option value="0.08">0.08</option>
            <option value="0.09">0.09</option>
            <option value="0.1">0.1</option>
            <option value="0.5">0.5</option>
            <option value="1">1</option>
            <option value="2">2</option>
        </select>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminSettingsSelectRedeem',
    props: [
        'name',
        'setting'
    ],
    data() {
        return {
            adminValue: null
        }
    },
    methods: {
        ...mapActions([
            'adminSendSettingValueSocket'
        ]),
        adminSettingsSelect(value) {
            const data = { setting: this.setting, value: this.adminValue };
            this.adminSendSettingValueSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'generalSettings'
        ]),
        adminGetValue() {
            let value = this.generalSettings;

            for (let key of this.setting.split('.')) {
                value = value[key];
            }

            return value
        }
    },
    created() {
        this.adminValue = this.adminGetValue;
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

.admin-settings-select select {
    width: 60px;
    height: 33px;
    padding: 0 5px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-dim);
    background: var(--bg-modal);
}
</style>