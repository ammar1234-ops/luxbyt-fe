<template>
    <div class="overview-header">
        <div class="cases-filter-search">
            <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path
                    d="M19.2895 15.7606L15.9977 12.4688C16.5962 11.2718 16.9952 9.87531 16.9952 8.4788C16.9952 3.79052 13.2047 0 8.51641 0C3.82812 0 0.0375977 3.79052 0.0375977 8.4788C0.0375977 13.1671 3.82812 16.9576 8.51641 16.9576C9.91292 16.9576 11.3094 16.5586 12.5064 15.9601L15.7982 19.2519C16.7957 20.2494 18.292 20.2494 19.2895 19.2519C20.1872 18.2544 20.1872 16.7581 19.2895 15.7606ZM8.51641 14.9626C4.92538 14.9626 2.03261 12.0698 2.03261 8.4788C2.03261 4.88778 4.92538 1.99501 8.51641 1.99501C12.1074 1.99501 15.0002 4.88778 15.0002 8.4788C15.0002 12.0698 12.1074 14.9626 8.51641 14.9626Z">
                </path>
            </svg>
            <input v-on:input="unboxSetFilterSearch(unboxSearch)" v-model="unboxSearch" type="text"
                placeholder="Search for cases...">
        </div>
        <div class="dropdown-box">
            <UnboxFilterSelect />
            <UnboxFilterSort />
            <UnboxFilterPrice />
        </div>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';
import UnboxFilterSort from './UnboxFilterSort.vue';

import UnboxFilterPrice from './UnboxFilterPrice.vue';
import UnboxFilterSelect from './UnboxFilterSelect.vue';
export default {
    name: 'UnboxHeaderOverview',
    components: {
        UnboxFilterSort,
        UnboxFilterPrice,
        UnboxFilterSelect
    },
    data() {
        return {
            unboxSearch: ''
        }
    },
    methods: {
        ...mapActions([
            'unboxSetFilterSelect', 'unboxSetFilterSearch'
        ])
    },
    computed: {
        ...mapGetters([
            'unboxFilterSelect', 'unboxFilterSearch'
        ])
    },
    created() {
        this.unboxSearch = this.unboxFilterSearch;
        this.unboxSetFilterSelect('all')
    }
}
</script>

<style scoped>
.cases-overview .overview-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-family: 'Outfit', sans-serif;
}

.cases-overview .dropdown-box {
    display: flex;
    gap: 10px;
}

.cases-filter-search {
    flex: 1;
    min-width: 0;
    position: relative;
}

.cases-filter-search svg {
    width: 16px;
    position: absolute;
    top: 50%;
    left: 14px;
    transform: translateY(-50%);
    fill: var(--text-dim);
    pointer-events: none;
    transition: fill 0.2s ease;
}

.cases-filter-search input {
    width: 100%;
    height: 40px;
    padding: 0 14px 0 42px;
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    font-family: inherit;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-main);
    background: var(--bg-card);
    outline: none;
    transition: border-color 0.2s ease;
}

.cases-filter-search input:focus {
    border-color: rgba(255, 188, 0, 0.4);
}

.cases-filter-search:focus-within svg {
    fill: var(--primary);
}

.cases-filter-search input::-moz-placeholder {
    font-size: 13px;
    color: var(--text-dim);
    opacity: 0.7;
}

.cases-filter-search input::placeholder {
    font-size: 13px;
    color: var(--text-dim);
    opacity: 0.7;
}

@media (max-width: 768px) {
    .cases-overview .overview-header {
        flex-wrap: nowrap;
        gap: 8px;
    }

    .cases-filter-search {
        flex: 1 1 auto;
    }

    .cases-overview .dropdown-box {
        flex-shrink: 0;
        gap: 6px;
    }
}
</style>