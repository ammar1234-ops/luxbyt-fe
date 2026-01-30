<template>

    <div class="unbox-filter-select" v-bind:class="{ 'filter-open': selectDropdown === true }">
        <button v-on:click="selectToggleDropdown()" class="button-toggle">
            <div class="button-inner">
                <div class="inner-value">
                    <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path
                            d="M0.0747223 0.4245C0.135935 0.297432 0.231739 0.1902 0.351135 0.115113C0.47053 0.0400265 0.608678 0.000128836 0.749722 5.28408e-08H15.7497C15.891 -5.29869e-05 16.0295 0.0398245 16.1492 0.115037C16.2688 0.19025 16.3648 0.297738 16.426 0.425114C16.4872 0.55249 16.5112 0.694571 16.4952 0.834984C16.4792 0.975398 16.4238 1.10843 16.3355 1.21875L10.4997 8.51325V15.75C10.4998 15.8983 10.4558 16.0433 10.3734 16.1667C10.2911 16.29 10.174 16.3862 10.037 16.443C9.94597 16.4809 9.84831 16.5003 9.74972 16.5C9.55082 16.5 9.36009 16.4209 9.21947 16.2803L6.21947 13.2803C6.07881 13.1396 5.99976 12.9489 5.99972 12.75V8.51325L0.163973 1.21875C0.0757275 1.10824 0.0205269 0.975038 0.00473404 0.834504C-0.0110569 0.693971 0.0132046 0.551837 0.0747223 0.4245Z" />
                    </svg>
                    <div class="text"> Filter By:</div>

                    <span>{{ unboxFilterSelect }}</span>
                </div>
                <svg class="toggle-icon" width="10" height="6" viewBox="0 0 10 6" fill="none"
                    xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M9.5176 1.66411e-06L0.482354 8.43375e-08C0.0547936 9.58042e-09 -0.16302 0.516304 0.143533 0.822859L4.66115 5.34052C4.8467 5.52607 5.15325 5.52607 5.33888 5.34052L9.8565 0.822861C10.163 0.516306 9.94516 1.73887e-06 9.5176 1.66411e-06Z" />
                </svg>
            </div>
        </button>

        <div class="select-menu">
            <div class="menu-inner">
                <button class="select" v-on:click="selectCasesButton('all')">All</button>
                <button class="select" v-on:click="selectCasesButton('popular')">Popular</button>
                <button class="select" v-on:click="selectCasesButton('high risk')">High Risk</button>
                <button class="select" v-on:click="selectCasesButton('50-50')">50-50</button>
                <button class="select" v-on:click="selectCasesButton('low risk')">Low Risk</button>
            </div>
        </div>
    </div>



</template>


<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UnboxFilterSelect',
    data() {
        return {
            selectDropdown: false
        }
    },
    methods: {
        ...mapActions([
            'unboxSetFilterSelect'
        ]),
        selectToggleDropdown() {
            this.selectDropdown = !this.selectDropdown;
            this.unboxDropdown = false;
        },
        selectCasesButton(value) {
            this.unboxSetFilterSelect(value);
            this.selectToggleDropdown();
        }
    },
    computed: {
        ...mapGetters([
            'unboxFilterSelect'
        ])
    }
    , created() {
        let self = this;
        document.addEventListener('click', function (event) {
            if (!self.$el.contains(event.target) && self.selectDropdown == true) {
                self.selectToggleDropdown();
            }
        });
    }
}
</script>

<style scoped>
div.unbox-filter-select {
    width: 210px;
    height: 44px;
    position: relative;
    padding: 1px;
    background: #151A23;
    border: 1px solid #1c3a31;
    border-radius: 8px;
    display: flex;
}


div.unbox-filter-select .button-toggle {
    width: 100%;
}

div.unbox-filter-select .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 15px;

}

div.unbox-filter-select .button-inner svg.toggle-icon {
    width: 9px;
    fill: #bbbfd0;
    transition: all 0.3s ease;
}

div.unbox-filter-select.filter-open .button-inner svg.toggle-icon {
    transform: rotate(180deg);
}

div.unbox-filter-select .inner-value {
    display: flex;
    align-items: center;
    font-size: 14px;

    font-weight: 600;
    color: #A4ABC0;
}

div.unbox-filter-select .inner-value svg {
    width: 16px;
    margin-right: 8px;
    fill: #9D6B26;
}

div.unbox-filter-select .inner-value span {
    text-transform: uppercase;
    margin-left: 5px;
  
    color: #fff;
}

.unbox-filter-select .select-menu {
    width: 100%;
    min-width: 150px;
    height: 0;
    position: absolute;
    top: 51px;
    right: 0;
    overflow: hidden;
    transition: height 0.2s ease;
    z-index: 1;
}

.unbox-filter-select.filter-open .select-menu {
    height: 237px;
}

.unbox-filter-select .menu-inner {
    width: 100%;
    background: #151A23;
    border-radius: 8px;
    border: 1px solid #1c3a31;
}

.unbox-filter-select .menu-inner button {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 0 14px;
    font-size: 14px;
    font-weight: 600;
    color: #eee;
    /* border-bottom: 1px solid #1c3a31; */
    transition: all 0.3s ease;
}

.unbox-filter-select .menu-inner button:last-child {
    border-bottom: none;
}

.unbox-filter-select .menu-inner button:hover {
    background: #13425826;
}

@container main (max-width: 768px) {

    div.unbox-filter-select {
        width: 63px;
        /* margin-top: 8px; */
    }

    .unbox-filter-select .button-inner .inner-value .text,
    .unbox-filter-select .button-inner .inner-value span,
    .b {
        display: none;
    }


}
</style>