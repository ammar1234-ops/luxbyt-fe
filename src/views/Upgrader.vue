<template>
    <div class="upgrader">
        <UpgraderGame />
        <UpgraderItems />
    </div>
</template>

<script>
import { mapActions } from 'vuex';
import UpgraderGame from '@/components/gameUpgrader/UpgraderGame';
import UpgraderItems from '@/components/gameUpgrader/UpgraderItems';

export default {
    name: 'Upgrader',
    metaInfo: {
        title: 'Upgrader - luxbyt.com'
    },
    components: {
        UpgraderGame,
        UpgraderItems
    },
    methods: {
        ...mapActions([
            'upgraderSetItemsDataPage',
            'upgraderEmptyItemsDataSelected',
            'socketConnectUpgrader'
        ])
    },
    beforeRouteLeave(to, from, next) {
        this.upgraderSetItemsDataPage(1);
        this.upgraderEmptyItemsDataSelected();

        next();
    },
    created() {
        this.socketConnectUpgrader();
    },
}
</script>

<style scoped>
.upgrader {
    /* width: 1300px; */
    width: 100%;
    min-height: calc(100vh - 112px);
    padding: 70px 0;
}

@media only screen and (max-width: 1330px) {

    .upgrader {
        width: 100%;
        padding: 20px 10px;
    }

}
</style>
