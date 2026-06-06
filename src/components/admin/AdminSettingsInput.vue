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
    name: 'AdminSettingsInput',
    props: [
        'name',
        'setting',
        'placeholder'
    ],
    data() {
        return {
            settingValue: null,
            placeholderText: null,
        }
    },
    methods: {
        ...mapActions([
            'adminSendSettingValueSocket'
        ]),
        adminBoxStateButton() {
            if (this.setting === 'games.cmines') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, remain, percent] = pair.split('-').map(Number);
                        return { value, remain, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.csmines') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, count, step, percent] = pair.split('-').map(Number);
                        return { value, count, step, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.ctowers') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, remain, percent] = pair.split('-').map(Number);
                        return { value, remain, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.cstowers') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, count, step, percent] = pair.split('-').map(Number);
                        return { value, count, step, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            if (this.setting === 'games.mcmines') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, remain, percent] = pair.split('-').map(Number);
                        return { value, remain, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.mcsmines') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, count, step, percent] = pair.split('-').map(Number);
                        return { value, count, step, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.mctowers') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, remain, percent] = pair.split('-').map(Number);
                        return { value, remain, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.mcstowers') {
                const data = {
                    setting: this.setting, value: this.settingValue.split(',').map(pair => {
                        const [value, count, step, percent] = pair.split('-').map(Number);
                        return { value, count, step, percent };
                    })
                };
                this.adminSendSettingValueSocket(data);
            }
            else if (this.setting === 'games.cblackjack.value') {
                const data = { setting: this.setting, value: this.settingValue };
                this.adminSendSettingValueSocket(data);
                console.log(data);
            }
            else if (this.setting === 'general.siteProfit.value') {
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
        if (this.setting === 'games.cmines') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.remain}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.csmines') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.count}-${item.step}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.ctowers') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.remain}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.cstowers') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.count}-${item.step}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.mcmines') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.remain}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.mcsmines') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.count}-${item.step}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.mctowers') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.remain}-${item.percent}`).join(',');
        }
        else if (this.setting === 'games.mcstowers') {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.count}-${item.step}-${item.percent}`).join(',');
        }
        else if (this.setting === 'general.siteProfit.value') {
            this.settingValue = this.adminGetValue / 1000;
        }
        else if (this.setting === 'games.cblackjack.value') {
            this.settingValue = this.adminGetValue;
        }
        else {
            this.settingValue = this.adminGetValue.map(item => `${item.value}-${item.percent}`).join(',');
        }
    }
}
</script>

<style scoped>
.admin-settings-toggle {
    width: 100%;
    height: 47px;
    gap: 20px;
    display: flex;
    align-items: center;
    margin-top: 10px;
    padding: 0 30px 0 10px;
    border-radius: 5px;
    background-color: var(--bg-card);
}

.admin-settings-toggle .toggle-name {
    max-width: 140px;
    width: 100%;
    display: flex;
    align-items: center;
    font-size: 14px;
    color: var(--text-dim);
}

.admin-settings-toggle button {
    width: 45px;
    height: 22px;
    filter: drop-shadow(0px 4px 25px var(--bg-dark));
}

.admin-settings-toggle button:disabled {
    cursor: not-allowed;
}

.element-input {
    display: flex;
    flex: 1;
    gap: 20px;
}

.element-input input {
    width: 100%;
    height: 33px;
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