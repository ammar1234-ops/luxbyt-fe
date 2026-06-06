<template>
    <div class="admin">
        <div class="admin-container">
            <div class="container-header">
                <router-link to="/admin" class="header-title">ADMIN PANEL</router-link>
                <AdminFilterNavbar />
            </div>
            <div class="container-content">
                <transition name="slide-fade" mode="out-in">
                    <router-view />
                </transition>
            </div>
        </div>
    </div>
</template>

<script>
import AdminFilterNavbar from '@/components/admin/AdminFilterNavbar';
import { seoMeta } from '@/utils/seo';

export default {
    name: 'Admin',
    metaInfo: seoMeta({
        title: 'Admin',
        path: '/admin',
        noindex: true,
    }),
    components: {
        AdminFilterNavbar
    }
}
</script>

<style scoped>
.admin {
    width: 100%;
    padding: 55px 50px 45px 50px;
}

.admin .admin-container {
    width: 100%;
    padding: 30px;
    border-radius: 15px;
    background: var(--bg-card);
}

.admin .container-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.admin .container-header a.header-title {
    font-size: 32px;
    color: var(--primary);
}

.admin .container-content {
    width: 100%;
    margin-top: 30px;
    border-top: 1px solid var(--bg-dark);
}

.admin .container-content .slide-fade-enter-active {
    transition: all .3s ease-out;
}

.admin .container-content .slide-fade-enter {
    opacity: 0;
}

@media only screen and (max-width: 750px) {

    .admin {
        padding: 55px 10px 45px 10px;
    }

    .admin .admin-container {
        padding: 15px;
    }

}

@media only screen and (max-width: 650px) {

    .admin .container-header {
        flex-direction: column;
        align-items: flex-start;
    }

    .admin .container-content {
        margin-top: 10px;
    }

}
</style>
