<template>
    <div v-bind:class="{ 'filter-item-sort': true, 'sort-ascending': filterValue === 'ascending' }">
        <button v-on:click="handleFilterSort" class="sort-toggle"
            v-bind:class="{ 'sort-lowest': filterValue === 'descending' }">
            {{ filterValue === 'ascending' ? ' PRICE ASCENDING ' : ' PRICE DESCENDING ' }}
            <svg width="11" height="8" viewBox="0 0 11 9" xmlns="http://www.w3.org/2000/svg" class="icon-toggle">
                <path d="M5.5 9L10.2631 0.75H0.73686L5.5 9Z"></path>
            </svg>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UpgraderFilterSortCases',
    props: ['filterValue'],
    methods: {
        ...mapActions([
            'upgraderSetFilterSort'
        ]),
        handleFilterSort() {
            let sortValue = this.filterValue === 'ascending' ? 'descending' : 'ascending';
            this.$emit('setFilterValue', sortValue);
        }
    },
    computed: {
        ...mapGetters([
            'upgraderFilterSort'
        ])
    }
}
</script>

<style scoped>
.filter-item-sort {
    position: relative
}

.filter-item-sort button.sort-toggle {
    display: flex;
    align-items: center;
    font-size: 14px;
  
    color: #D4AF3C
}

.filter-item-sort button.sort-toggle svg {
    height: 9px;
    margin-left: 6px;
    fill: #D4AF3C;
    transition: all .3s ease
}

.filter-item-sort.sort-ascending button.sort-toggle svg {
    transform: rotate(180deg)
}

@media only screen and (max-width: 475px) {
    .filter-item-sort {
        margin-top: 20px
    }
}
</style>