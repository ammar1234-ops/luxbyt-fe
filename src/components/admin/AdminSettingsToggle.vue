<template>
    <div class="admin-settings-toggle">
        <div class="toggle-name">{{ name }}</div>
        <button v-on:click="adminSettingsToggle(!adminGetValue)"
            v-bind:class="{ 'button-active': adminGetValue === true }"
            v-bind:disabled="socketSendLoading !== null"></button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminSettingsToggle',
    props: [
        'name',
        'setting'
    ],
    methods: {
        ...mapActions([
            'adminSendSettingValueSocket'
        ]),
        adminSettingsToggle(value) {
            const data = { setting: this.setting, value: value };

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
    }
}
</script>

<style scoped>
.admin-settings-toggle {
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

.admin-settings-toggle .toggle-name {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: var(--text-dim);
}

.admin-settings-toggle button {
    width: 45px;
    height: 22px;
    position: relative;
    filter: drop-shadow(0px 4px 25px var(--bg-dark));
}

.admin-settings-toggle button:disabled {
    cursor: not-allowed;
}

.admin-settings-toggle button::before {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 34px;
    background: rgba(255,71,87,.4)
}

.admin-settings-toggle button.button-active::before {
    background: rgba(46,213,115,.4)
}

.admin-settings-toggle button::after {
    content: '';
    width: 19px;
    height: 19px;
    position: absolute;
    top: 1px;
    left: 2px;
    border-radius: 50%;
    background: var(--loss);
    transition: transform .3s ease
}

.admin-settings-toggle button.button-active::after {
    transform: translateX(26px);
    background: var(--win)
}
</style>