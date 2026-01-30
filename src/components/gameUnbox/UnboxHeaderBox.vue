<template>
    <div class="box-header">
        <router-link to="/cases" class="link-back router-link-active">
            GO BACK </router-link>
        <div v-if="unboxBoxData.box !== null" class="header-info">
            <img v-bind:src="unboxImagePath + '/public/img/' + unboxBoxData.box.slug + '.webp'" />
            {{ unboxBoxData.box.name }}
        </div>
        <router-link to="/fair/cases" class="link-fair">
            <svg xmlns="http://www.w3.org/2000/svg" height="16" width="20" viewBox="0 0 640 512">
                <path
                    d="M384 32H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H398.4c-5.2 25.8-22.9 47.1-46.4 57.3V448H512c17.7 0 32 14.3 32 32s-14.3 32-32 32H320 128c-17.7 0-32-14.3-32-32s14.3-32 32-32H288V153.3c-23.5-10.3-41.2-31.6-46.4-57.3H128c-17.7 0-32-14.3-32-32s14.3-32 32-32H256c14.6-19.4 37.8-32 64-32s49.4 12.6 64 32zm55.6 288H584.4L512 195.8 439.6 320zM512 416c-62.9 0-115.2-34-126-78.9c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C627.2 382 574.9 416 512 416zM126.8 195.8L54.4 320H199.3L126.8 195.8zM.9 337.1c-2.6-11 1-22.3 6.7-32.1l95.2-163.2c5-8.6 14.2-13.8 24.1-13.8s19.1 5.3 24.1 13.8l95.2 163.2c5.7 9.8 9.3 21.1 6.7 32.1C242 382 189.7 416 126.8 416S11.7 382 .9 337.1z">
                </path>
            </svg>
            FAIRNESS
        </router-link>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'UnboxHeaderBox',
    data() {
        return {
            unboxImagePath: process.env.VUE_APP_BACKEND_URL
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow'
        ]),
        unboxFairButton() {
            if (this.authUser.user === null) {
                this.notificationShow({ type: 'error', message: 'Please sign in to perform this action.' });
                return;
            }

            this.modalsSetShow('FairSeed');
        }
    },
    computed: {
        ...mapGetters([
            'authUser',
            'unboxBoxData'
        ])
    }
}
</script>

<style scoped>
.cases-box .box-header {
    width: 100%;
    display: grid;
    grid-template-columns: repeat(3, auto);
    justify-content: space-between;
}

.cases-box a.link-back,
.cases-box a.link-fair {
    height: 44px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-radius: 5px;

    font-size: 14px;
  
    color: #9D6B26;

    background: #151A23;
}

.cases-box a.link-back:hover,
.cases-box a.link-fair:hover {
    color: #fff
}

.cases-box a.link-fair svg {
    width: 16px;
    margin-right: 8px;
    fill: #9D6B26;
    transition: fill .3s ease
}

.cases-box a.link-fair:hover svg {
    fill: #fff
}

.cases-box .header-info {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    position: relative;
    text-transform: uppercase;
    font-size: 14px;
    font-weight: 600;
    gap: 8px;
    color: #fff;
}

.cases-box .header-info img {
    width: 100px;
}

.cases-box .box-items {
    width: 100%;
    margin-top: 35px
}

.cases-box .items-title {
    font-size: 15px;
    font-weight: 600;
    color: #626c7e
}

.items-content {
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    margin-top: 15px
}

/* @container main (max-width: 1024px) {
    .cases-box .box-header {
        grid-template-columns: repeat(2, auto)
    }

    .cases-box a.link-back {
        grid-column: 1/1;
        grid-row: 1/1
    }

    .cases-box a.link-fair {
        grid-column: 2/2;
        grid-row: 1/1
    }

    .cases-box .header-info {
        grid-column: 1/3;
        grid-row: 2/2;

    }
} */

@container main (max-width: 450px) {
    .cases-box .box-header {
        grid-template-columns: repeat(2, auto)
    }

    .cases-box a.link-back {
        grid-column: 1/1;
        grid-row: 1/1
    }

    .cases-box a.link-fair {
        grid-column: 2/2;
        grid-row: 1/1
    }

    .cases-box .header-info {
        grid-column: 1/3;
        grid-row: 2/2;

    }
}
</style>