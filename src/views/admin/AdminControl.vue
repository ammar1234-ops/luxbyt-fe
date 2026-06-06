<template>
    <div>
        <div class="admin-control">
            <div class="profit-control">
                <div class="total-profit">
                    <AdminSettingsToggle name="Total" setting="games.totalIsOn.enabled" />
                    <div class="total-profit-value">{{ Math.floor(generalSettings?.general?.siteProfit?.value / 1000) }}
                    </div>
                    <AdminSettingsInput name="+ / -" setting="general.siteProfit.value" />
                </div>

                <div class="games-control">

                    <div class="private-control crash-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Crash" setting="games.crash.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.crash.minControlPercent" />
                                <input v-model="generalSettings.games.crash.maxControlPercent" />
                                <button v-on:click="updateValues('crash', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.crash.minFixedValue" />
                                <input v-model="generalSettings.games.crash.maxFixedValue" />
                                <button v-on:click="updateValues('crash', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                    <div class="private-control roll-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Slide" setting="games.roll.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.roll.minControlPercent" />
                                <input v-model="generalSettings.games.roll.maxControlPercent" />
                                <button v-on:click="updateValues('roll', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.roll.minFixedValue" />
                                <input v-model="generalSettings.games.roll.maxFixedValue" />
                                <button v-on:click="updateValues('roll', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                    <div class="private-control mines-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Mines" setting="games.mines.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.mines.minControlPercent" />
                                <input v-model="generalSettings.games.mines.maxControlPercent" />
                                <button v-on:click="updateValues('mines', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.mines.minFixedValue" />
                                <input v-model="generalSettings.games.mines.maxFixedValue" />
                                <button v-on:click="updateValues('mines', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                    <div class="private-control towers-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Towers" setting="games.towers.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.towers.minControlPercent" />
                                <input v-model="generalSettings.games.towers.maxControlPercent" />
                                <button v-on:click="updateValues('towers', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.towers.minFixedValue" />
                                <input v-model="generalSettings.games.towers.maxFixedValue" />
                                <button v-on:click="updateValues('towers', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                    <div class="private-control roulette-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Roulette" setting="games.roulette.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.roulette.minControlPercent" />
                                <input v-model="generalSettings.games.roulette.maxControlPercent" />
                                <button v-on:click="updateValues('roulette', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.roulette.minFixedValue" />
                                <input v-model="generalSettings.games.roulette.maxFixedValue" />
                                <button v-on:click="updateValues('roulette', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                    <div class="private-control blackjack-control">
                        <div class="button-toggle">
                            <AdminSettingsToggle name="Blackjack" setting="games.blackjack.isOn" />
                        </div>
                        <div class="values-container">
                            <div class="percent-values">
                                <input v-model="generalSettings.games.blackjack.minControlPercent" />
                                <input v-model="generalSettings.games.blackjack.maxControlPercent" />
                                <button v-on:click="updateValues('blackjack', 'percent')">% UPDATE</button>
                            </div>
                            <div class="fixed-values">
                                <input v-model="generalSettings.games.blackjack.minFixedValue" />
                                <input v-model="generalSettings.games.blackjack.maxFixedValue" />
                                <button v-on:click="updateValues('blackjack', 'fixed')">$ UPDATE</button>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    </div>
</template>

<script>
import AdminSettingsToggle from '@/components/admin/AdminSettingsToggle';
import AdminSettingsSelect from '@/components/admin/AdminSettingsSelect';
import AdminSettingsSelectOne from '@/components/admin/AdminSettingsSelectOne';
import AdminSettingsSelectRedeem from '@/components/admin/AdminSettingsSelectRedeem';
import AdminSettingsInput from '@/components/admin/AdminSettingsInput';
import AdminSiteProfit from '@/components/admin/AdminSiteProfit';
import AdminDataInput from '@/components/admin/AdminDataInput';
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminControl',
    components: {
        AdminSettingsToggle,
        AdminSettingsSelect,
        AdminSettingsSelectOne,
        AdminSettingsSelectRedeem,
        AdminSettingsInput,
        AdminSiteProfit,
        AdminDataInput
    },
    methods: {
        ...mapActions([
            'adminGetLeaderboardCreators', 'adminSendSettingValueSocket', 'adminSendControlValueSocket'
        ]),
        updateValues(game, type) {
            let minValue, maxValue;

            if (type === 'percent') {
                minValue = this.generalSettings.games[game].minControlPercent;
                maxValue = this.generalSettings.games[game].maxControlPercent;
            } else if (type === 'fixed') {
                minValue = this.generalSettings.games[game].minFixedValue;
                maxValue = this.generalSettings.games[game].maxFixedValue;
            }

            const data = { game: game, type: type, minValue: minValue, maxValue: maxValue };

            this.adminSendControlValueSocket(data);
        },
    },
    computed: {
        ...mapGetters([
            'adminLeaderboardCreators', 'generalSettings', 'socketSendLoading'
        ])
    },
    created() {
        this.adminGetLeaderboardCreators();
    }
}
</script>

<style scoped>
.admin-control {
    width: 100%;
    display: flex;
    gap: 15px;
    flex-direction: column;
    padding: 10px;
    border-radius: 5px;
    background-color: var(--glass-bg);
    box-shadow: 0 2px 0 0 var(--bg-card);
}

.profit-control .total-profit {
    width: 100%;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 30px;
    padding: 0 10px 10px 10px;
    background-color: var(--bg-card);
}

.total-profit .total-profit-value {
    margin-top: 10px;
    width: 180px;
    height: 47px;
    color: var(--text-main);
    font-size: 35px;
    background-color: var(--bg-card);

    display: flex;
    align-items: center;
    justify-content: center;
}

.games-control {
    display: grid;
    grid-template-columns: calc(50% - 10px) calc(50% - 10px);
    gap: 20px;
}

.games-control .private-control {
    height: 160px;
    display: flex;
    flex-direction: column;
    margin-top: 10px;
    padding: 0 10px 10px 10px;
    gap: 10px;
    background-color: var(--bg-card);
}

.private-control .values-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.private-control .values-container .percent-values,
.private-control .values-container .fixed-values {
    width: 100%;
    display: grid;
    grid-template-columns: auto auto auto;
    gap: 10px;
}

.private-control .values-container input {
    width: 100%;
    height: 35px;
    color: var(--text-main);
    background-color: var(--bg-card);
    padding: 10px;

    box-sizing: border-box;
}

.private-control .values-container button {
    width: 100%;
    height: 35px;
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