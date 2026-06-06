<template>
    <div>
        <div class="admin-settings">
            <div class="settings-section">
                <div class="section-title">Deposit bonus</div>
                <AdminSettingsToggle name="Enabled" setting="depositbonus.enabled" />
                <AdminSettingsSelectOne name="Bonus" setting1="depositbonus.minDepositBonusAmount"
                    setting2="depositbonus.amount" />
                <AdminSettingsSelectOne name="First Bonus" setting1="depositbonus.minFirstDepositBonusAmount"
                    setting2="depositbonus.famount" />
            </div>
            <div class="settings-section">
                <div class="section-title">Redeem</div>
                <AdminSettingsToggle name="Enabled" setting="redeem.enabled" />
                <AdminSettingsSelectRedeem name="Redeem Amount" setting="redeem.amount" />
            </div>
            <div class="settings-section">
                <div class="section-title">Rain Virtual Users</div>
                <AdminSettingsToggle name="Enabled" setting="rainrestrict.enabled" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Affiliate settings</div>
                <AdminDataInput name="Running affiliators" setting="eleaderbordcreators"
                    placeholder="affliator ids by comma" />
                <AdminDataInput name="Stopped affiliators" setting="sleaderbordcreators"
                    placeholder="affliator ids by comma" />
                <AdminDataInput name="Deleting affiliators" setting="dleaderbordcreators"
                    placeholder="affliator ids by comma" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Case Opening</div>
                <AdminSettingsToggle name="Strong" setting="games.cunbox.enabled" />
                <AdminSettingsToggle name="Weak" setting="games.cmunbox.enabled" />
            </div>
            <div class="settings-section">
                <div class="section-title">Cases Battle</div>
                <AdminSettingsToggle name="Strong" setting="games.cbattles.enabled" />
                <AdminSettingsToggle name="Weak" setting="games.cmbattles.enabled" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <AdminSettingsToggle name="Total Enabled" setting="games.ctotal.enabled" />
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Mines and Towers</div>
                <AdminSettingsInput name="Percent Mines Values" setting="games.cmines"
                    placeholder="amount-minivalue-percent" />
                <AdminSettingsInput name="Count Mines Values" setting="games.csmines"
                    placeholder="amount-count-step-percent" />
                <AdminSettingsInput name="Towers Values" setting="games.ctowers"
                    placeholder="amount-minivalue-percent" />
                <AdminSettingsInput name="Count Towers Values" setting="games.cstowers"
                    placeholder="amount-count-step-percent" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Mod Mines and Towers</div>
                <AdminSettingsInput name="Percent Mines Values" setting="games.mcmines"
                    placeholder="amount-minivalue-percent" />
                <AdminSettingsInput name="Count Mines Values" setting="games.mcsmines"
                    placeholder="amount-count-step-percent" />
                <AdminSettingsInput name="Towers Values" setting="games.mctowers"
                    placeholder="amount-minivalue-percent" />
                <AdminSettingsInput name="Count Towers Values" setting="games.mcstowers"
                    placeholder="amount-count-step-percent" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Cases</div>
                <AdminSettingsInput name="Case Values" setting="games.cases" />
                <AdminSettingsInput name="Mod Case Values" setting="games.mcases" />
            </div>
        </div>
        <div class="admin-settings" style="margin-top: 20px;">
            <div class="settings-section">
                <div class="section-title">Crash and Slide, Roulette</div>
                <AdminSettingsInput name="Crash Values" setting="games.crashees" />
                <AdminSettingsInput name="Slide Values" setting="games.slides" />
                <AdminSettingsToggle name="Roulette" setting="games.croulette.enabled" />
                <AdminSettingsToggle name="Blackjack" setting="games.cblackjack.enabled" />
                <AdminSettingsInput name="Blackjack Card count" setting="games.cblackjack.value" />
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
    name: 'AdminLuck',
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
            'adminGetLeaderboardCreators'
        ])
    },
    computed: {
        ...mapGetters([
            'adminLeaderboardCreators'
        ])
    },
    created() {
        this.adminGetLeaderboardCreators();
    }
}
</script>

<style scoped>
.admin-settings {
    width: 100%;
    display: flex;
    grid-template-columns: repeat(4, 1fr);
    grid-template-rows: repeat(4, auto);
    gap: 10px;
}

.admin-settings .settings-section {
    width: 100%;
    padding: 15px 10px;
    border-radius: 5px;
    background-color: var(--glass-bg);
    box-shadow: 0 2px 0 0 var(--bg-card);
}

.admin-settings .settings-section:nth-child(1) {
    grid-column: 1 / 1;
    grid-row: 1 / 3;
}

.admin-settings .settings-section:nth-child(2) {
    grid-column: 1 / 1;
    grid-row: 3 / 3;
}

.admin-settings .settings-section:nth-child(3) {
    grid-column: 2 / 2;
    grid-row: 1 / 4;
}

.admin-settings .section-title {
    padding-left: 10px;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-dim);
}

@container (max-width: 1100px) {

    .admin-settings {
        grid-template-columns: repeat(3, 1fr);
    }

}

@container (max-width: 850px) {

    .admin-settings {
        grid-template-columns: repeat(2, 1fr);
    }

}

@container (max-width: 500px) {

    .admin-settings {
        grid-template-columns: repeat(1, 1fr);
    }

    .admin-settings .settings-section:nth-child(3) {
        grid-column: 1 / 1;
        grid-row: 4 / 4;
    }

}
</style>