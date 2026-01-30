<template>
    <div class="affiliate-filter-sort" v-bind:class="{ 'sort-open': adminDropdown === true }">
        <button v-on:click="adminToggleDropdown" class="button-toggle">
            <div class="button-value">
                Sort by: <span>{{ streammerFilterSort }}</span>
            </div>
            <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M9.5176 1.66411e-06L0.482354 8.43375e-08C0.0547936 9.58042e-09 -0.16302 0.516304 0.143533 0.822859L4.66115 5.34052C4.8467 5.52607 5.15325 5.52607 5.33888 5.34052L9.8565 0.822861C10.163 0.516306 9.94516 1.73887e-06 9.5176 1.66411e-06Z" />
            </svg>
        </button>
        <div class="sort-menu">
            <div class="menu-inner">
                <button v-on:click="adminSetButton('Username Asc')">Username Asc</button>
                <button v-on:click="adminSetButton('Username Dsc')">Username Dsc</button>
                <button v-on:click="adminSetButton('Newest')">Newest</button>
                <button v-on:click="adminSetButton('Oldest')">Oldest</button>
                <button v-on:click="adminSetButton('Balance')">Balance</button>
                <button v-on:click="adminSetButton('Deposit')">Deposit</button>
                <button v-on:click="adminSetButton('Last Deposit')">Last Deposit</button>
                <button v-on:click="adminSetButton('WithDraw')">WithDraw</button>
                <button v-on:click="adminSetButton('Wagered')">Wagered</button>
            </div>
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AffiliateFilterSort',
    data() {
        return {
            adminDropdown: false
        }
    },
    methods: {
        ...mapActions([
            'streammerSetFilterSort',
            'streammerSetUserListPage',
            'streammerGetUserListSocket'
        ]),
        adminToggleDropdown() {
            this.adminDropdown = !this.adminDropdown;
        },
        adminSetButton(value) {
            this.streammerSetFilterSort(value);
            this.adminToggleDropdown();
            if (this.$route.name === 'StreammerUsers') {
                this.streammerSetUserListPage(1);

                const data = { page: 1, search: this.streammerFilterSearch, sort: this.streammerFilterSort.toLowerCase(), select: this.streammerFilterSelect.toLowerCase() };
                this.streammerGetUserListSocket(data);
            }
        }
    },
    computed: {
        ...mapGetters([
            'streammerFilterSort',
            'streammerFilterSelect',
            'streammerFilterSearch'
        ])
    },
    created() {
        let self = this;
        document.addEventListener('click', function (event) {
            if (!self.$el.contains(event.target) && self.adminDropdown == true) {
                self.adminToggleDropdown();
            }
        });
    }
}
</script>

<style scoped>
.affiliate-filter-sort {
    width: 100%;
    position: relative;
    z-index: 12;
}

.affiliate-filter-sort button.button-toggle {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 20px;
    border-radius: 8px;
    background: #151A23;
    border: 1px solid #185e49;
}

.affiliate-filter-sort button.button-toggle svg {
    fill: #bbbfd0;
    transition: all 0.3s ease;
}

.affiliate-filter-sort.sort-open button.button-toggle svg {
    transform: rotate(180deg);
}

.affiliate-filter-sort button.button-toggle .button-value {
    font-size: 16px;
    font-weight: 600;
    color: #A4ABC0;
}

.affiliate-filter-sort button.button-toggle .button-value span {
    color: #ffffff;
}

.affiliate-filter-sort .sort-menu {
    width: 100%;
    height: 0;
    position: absolute;
    top: 52px;
    left: 0;
    overflow: hidden;
    transition: height 0.2s ease;
}

.affiliate-filter-sort.sort-open .sort-menu {
    height: 440px;
}

.affiliate-filter-sort .menu-inner {
    width: 100%;
    padding: 3px;
    background: #151A23;
    border-radius: 8px;
    border: 1px solid #185e49;
}

.affiliate-filter-sort .menu-inner button {
    width: 100%;
    height: 47px;
    display: flex;
    align-items: center;
    padding: 0 14px;
    border-radius: 5px;
    font-size: 14px;
    font-weight: 600;
    color: #ddd;
    transition: 0.3s ease;
}

.affiliate-filter-sort .menu-inner button:hover {
    background: #13425826;
}
</style>
