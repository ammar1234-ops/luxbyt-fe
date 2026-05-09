<template>
    <div class="box-header">
        <router-link to="/cases" class="link-back">
            <i class="fas fa-arrow-left"></i> Go Back
        </router-link>
        <div v-if="unboxBoxData.box !== null" class="header-info">
            <img v-bind:src="unboxImagePath + '/public/img/' + unboxBoxData.box.slug + '.webp'" />
            <span>{{ unboxBoxData.box.name }}</span>
        </div>
        <router-link to="/fair/cases" class="link-fair">
            <i class="fas fa-balance-scale"></i>
            <span>Fairness</span>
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
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    font-family: 'Outfit', sans-serif;
}

.cases-box a.link-back,
.cases-box a.link-fair {
    height: 40px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0 16px;
    border: 1px solid var(--glass-border);
    border-radius: 10px;
    font-size: 13px;
    font-weight: 700;
    color: var(--text-main);
    background: rgba(255, 255, 255, 0.04);
    text-decoration: none;
    transition: all 0.2s ease;
}

.cases-box a.link-back i,
.cases-box a.link-fair i {
    font-size: 12px;
    color: var(--primary);
    transition: color 0.2s ease;
}

.cases-box a.link-back:hover,
.cases-box a.link-fair:hover {
    color: var(--primary);
    background: rgba(255, 188, 0, 0.08);
    border-color: rgba(255, 188, 0, 0.3);
}

.cases-box .header-info {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    text-transform: uppercase;
    font-family: 'Montserrat', sans-serif;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.5px;
    gap: 12px;
    color: var(--text-main);
    flex: 1;
    min-width: 0;
}

.cases-box .header-info img {
    width: 64px;
    height: 64px;
    object-fit: contain;
    flex-shrink: 0;
}

.cases-box .header-info span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

@media (max-width: 768px) {
    .cases-box a.link-back,
    .cases-box a.link-fair {
        padding: 0 12px;
        font-size: 12px;
    }

    .cases-box a.link-fair span {
        display: none;
    }

    .cases-box a.link-fair {
        width: 40px;
        padding: 0;
        justify-content: center;
    }

    .cases-box .header-info {
        font-size: 13px;
        gap: 8px;
    }

    .cases-box .header-info img {
        width: 44px;
        height: 44px;
    }
}

@media (max-width: 500px) {
    .cases-box .box-header {
        flex-wrap: wrap;
        gap: 8px;
    }

    .cases-box .header-info {
        order: -1;
        flex: 1 1 100%;
        justify-content: flex-start;
    }

    .cases-box a.link-back {
        flex: 1;
    }
}
</style>