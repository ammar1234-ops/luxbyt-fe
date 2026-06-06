<template>
    <div class="admin-settings-toggle">
        <div class="toggle-name">{{ name }}</div>
        <div class="element-input">
            <input v-model="settingValue" type="text" :placeholder="placeholderText" />
            <button v-on:click="adminBoxStateButton()" v-bind:disabled="socketSendLoading !== null">
                <div class="button-inner">UPDATE</div>
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminSiteProfit',
    props: [
        'name',
        'setting',
        'placeholder'
    ],
    data() {
        return {
            name: null,
            settingValue: null,
            placeholderText: null,
        }
    },
    methods: {
        ...mapActions([
            'adminSendSettingValueSocket'
        ]),
        adminBoxStateButton() {
            if (this.setting === 'general.siteProfit') {
                const data = { setting: this.setting, value: this.settingValue * 1000 };
                console.log(data);
                this.adminSendSettingValueSocket(data);
            }
            else {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, percent] = pair.split('-').map(Number);
                        return { value, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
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
        this.placeholderText = this.placeholder;
        if (this.setting === 'general.siteProfit') {
            this.settingValue = this.adminGetValue / 1000;
        }
        else {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.percent}`).join(',');
        }
    }
}
</script>

<style scoped>
.admin-settings-toggle {
    width: 500px;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    padding: 0 10px;
    border-radius: 5px;
    background-color: var(--bg-card);
}

.admin-settings-toggle .toggle-name {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: var(--text-dim);
}

.admin-settings-toggle button {
    max-width: 20px;
    height: 22px;
    position: relative;
    filter: drop-shadow(0px 4px 25px #0F293F59);
}

.admin-settings-toggle button:disabled {
    cursor: not-allowed;
}

.element-input {
    display: flex;
}

.element-input input {
    display: flex;
    width: 200px;
    height: 33px;
    margin-right: 20px;
    padding: 0 15px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-main);
    background: var(--bg-card);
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
    padding: 16px 30px;
    box-shadow: 0 2px 0 0 var(--win);
}
</style>