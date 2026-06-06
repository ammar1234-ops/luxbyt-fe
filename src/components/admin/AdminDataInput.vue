<template>
    <div class="admin-settings-toggle">
        <div class="toggle-name">{{ name }}</div>
        <div class="element-input">
            <input v-model="leaderboardValue" type="text" :placeholder="placeholderText" />
            <button v-on:click="adminBoxStateButton()">
                <div class="button-inner">UPDATE</div>
            </button>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminDataInput',
    props: [
        'name',
        'setting',
        'placeholder'
    ],
    data() {
        return {
            leaderboardValue: null
        }
    },
    methods: {
        ...mapActions([
            'adminSendAffiliatorValueSocket',
            'adminSendSAffiliatorValueSocket',
            'adminSendDAffiliatorValueSocket',
            'adminGetLeaderboardCreators'
        ]),
        adminBoxStateButton() {
            if (this.setting === 'eleaderbordcreators')
                this.adminSendAffiliatorValueSocket({ data: this.leaderboardValue })
            if (this.setting === 'sleaderbordcreators')
                this.adminSendSAffiliatorValueSocket({ data: this.leaderboardValue })
            if (this.setting === 'dleaderbordcreators')
                this.adminSendDAffiliatorValueSocket({ data: this.leaderboardValue })
        }
    },
    computed: {
        ...mapGetters([
            'adminLeaderboardCreators'
        ])
    },
    created() {
        this.placeholderText = this.placeholder;
    },
    watch: {
        adminLeaderboardCreators: {
            handler(newVal) {
                if (newVal && newVal.data) {
                    if (this.setting === 'eleaderbordcreators')
                        this.leaderboardValue = newVal.data
                            .filter(item => item.enabled === true).map(item => item.creators).join(',');
                    if (this.setting === 'sleaderbordcreators')
                        this.leaderboardValue = newVal.data
                            .filter(item => item.enabled === false).map(item => item.creators).join(',');
                }
            },
            immediate: true,
            deep: true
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
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    padding: 0 10px;
    border-radius: 5px;
    background-color: var(--bg-card);
}

.admin-settings-toggle .toggle-name {
    width: 100%;
    max-width: 140px;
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

.element-input {
    display: flex;
    flex: 1;
    gap: 10px;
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

    box-sizing: border-box;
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