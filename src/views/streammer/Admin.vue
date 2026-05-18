<template>
    <div class="admin">
        <div class="admin-container">
            <div class="container-header">
                <!-- <router-link to="/manage" class="header-title"></router-link>
                <AdminFilterNavbar /> -->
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
import AdminFilterNavbar from '@/components/streammer/AdminFilterNavbar';
import { seoMeta } from '@/utils/seo';

export default {
    name: 'Admin',
    metaInfo: seoMeta({
        title: 'Manage',
        path: '/manage',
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
    background:#141414;
    /* position: relative;
        overflow: hidden; */

    box-shadow: 0px 16.112px 50.349px 0px #00000040;

}

.admin .container-header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.admin .container-header a.header-title {
    font-size: 32px;
  
    color: #fff
}

.admin .container-content {
    width: 100%;
    margin-top: 30px;
    padding-top: 20px;
    border-top: 1px solid #0d1416;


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
