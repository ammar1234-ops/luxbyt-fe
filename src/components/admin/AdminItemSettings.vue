<template>
    <div class="admin-user-settings">
        <div class="settings-element element-number">
            <div class="element-name">SET Name</div>
            <div class="element-input">
                <input v-model="name" type="text" />
                <button v-on:click="adminItemNameButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET Title</div>
            <div class="element-input">
                <input v-model="title" type="text" />
                <button v-on:click="adminItemTitleButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET Image</div>
            <div class="element-input">
                <img class="item-img" :src="image" alt="icon" />
                <input v-on:change="itemImageChange" id="image" type="file" accept="image/*" />
                <button v-on:click="adminItemImageButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET Amount</div>
            <div class="element-input">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <input v-model="amount" type="text" />
                <button v-on:click="adminItemAmountButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <button v-on:dblclick="removeItem()" v-bind:disabled="socketSendLoading !== null">
            <div class="button-remove">Delete Item</div>
        </button>
    </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex';

export default {
    name: 'AdminItemSettings',
    data() {
        return {
            name: null,
            title: null,
            image: null,
            amount: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'adminSendUserValueSocket',
            'adminSendItemNameSocket',
            'adminSendItemTitleSocket',
            'generalSetUserInfoData',
            'adminSendItemAmountSocket',
            'adminSendItemImageSocket',
            'adminSendItemDeleteSocket'
        ]),
        adminItemAmountButton() {
            const amount = this.amount;

            if (amount === null || isNaN(amount)) {
                this.notificationShow({ type: 'error', message: 'Your entered amount is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, amount: amount * 1000 };
            this.adminSendItemAmountSocket(data);
        },
        adminItemImageButton() {
            const image = this.image;

            if (image === null) {
                this.notificationShow({ type: 'error', message: 'Your entered image is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, image: image };
            this.adminSendItemImageSocket(data);
        },
        adminItemNameButton() {
            const name = this.name;

            if (name === null) {
                this.notificationShow({ type: 'error', message: 'Your entered name is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, name: name };
            this.adminSendItemNameSocket(data);
        },
        adminItemTitleButton() {
            const title = this.title;

            if (title === null) {
                this.notificationShow({ type: 'error', message: 'Your entered title is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, title: title };
            this.adminSendItemTitleSocket(data);
        },
        itemImageChange(e) {
            const image = e.target.files[0];
            this.adminFormatImage(image);
        },
        adminFormatImage(image) {
            const reader = new FileReader();

            reader.onload = (event) => {
                this.image = event.target.result;
            }

            reader.readAsDataURL(image);
        },
        removeItem() {
            const data = { boxId: this.modalsData.item._id };
            this.adminSendItemDeleteSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData'
        ])
    },
    watch: {
        'modalsData': {
            handler(data, oldData) {
                this.name = this.modalsData.item.name;
                this.image = this.modalsData.item.image;
                this.title = this.modalsData.item.title;
                this.amount = (Math.floor(this.modalsData.item.amount / 10) / 100).toFixed(2);
            },
            deep: true
        }
    },
    created() {
        this.name = this.modalsData.item.name;
        this.image = this.modalsData.item.image;
        this.title = this.modalsData.item.title;
        this.amount = (Math.floor(this.modalsData.item.amount / 10) / 100).toFixed(2);
    }
}
</script>

<style scoped>
.admin-user-settings {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.admin-user-settings .settings-element {
    width: 100%;
    height: 47px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
    padding: 0 20px;
    border-radius: 5px;
    background: var(--bg-dark);
}


.admin-user-settings .settings-element:nth-child(3) {
    width: 100%;
    height: 147px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 15px;
    padding: 0 20px;
    border-radius: 5px;
    background: var(--bg-dark);
}

.admin-user-settings .settings-element:first-of-type {
    margin-top: 0;
}

.admin-user-settings .element-name {
    display: flex;
    align-items: center;
    font-size: 14px;

    color: var(--text-dim);
}

.admin-user-settings .settings-element.element-toggle button {
    width: 45px;
    height: 22px;
    position: relative;
    filter: drop-shadow(0px 4px 25px #0F293F59);
}

.admin-user-settings .settings-element.element-toggle button:disabled {
    cursor: not-allowed;
}

.admin-user-settings .settings-element.element-toggle button::before {
    content: '';
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 34px;
    background: rgba(255,71,87,.4)
}

.admin-user-settings .settings-element.element-toggle button::after {
    content: '';
    width: 19px;
    height: 19px;
    position: absolute;
    top: 1px;
    left: 2px;
    border-radius: 50%;
    background: var(--loss);
    transition: transform .3s ease
}

.admin-user-settings .settings-element.element-toggle button.button-active::before {
    background: rgba(46,213,115,.4)
}

.admin-user-settings .settings-element.element-toggle button.button-active::after {
    transform: translateX(26px);
    background: var(--win)
}

.admin-user-settings .settings-element.element-text .element-input,
.admin-user-settings .settings-element.element-number .element-input {
    position: relative;
    display: flex;
    align-items: center;
}

.admin-user-settings .settings-element.element-number .element-input img {
    width: 15px;
    height: 15px;
    position: absolute;
    top: 9px;
    left: 15px;
}

.admin-user-settings .settings-element.element-number .element-input .item-img {
    width: 100px;
    height: 100px;
    position: absolute;
    top: -32px;
    left: -80px;
}

.admin-user-settings .settings-element.element-text .element-input input,
.admin-user-settings .settings-element.element-number .element-input input,
.admin-user-settings .settings-element.element-select .element-input select {
    width: 220px;
    height: 33px;
    margin-right: 20px;
    padding: 0 15px;
    border-radius: 5px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-main);
    background: var(--bg-card);
}

.admin-user-settings .settings-element.element-number .element-input input {
    padding: 0 15px 0 37px;
}

.admin-user-settings .settings-element.element-button button,
.admin-user-settings .settings-element.element-text .element-input button,
.admin-user-settings .settings-element.element-number .element-input button,
.admin-user-settings .settings-element.element-select .element-input button {
    width: 60px;
    height: 30px;
}

.admin-user-settings .settings-element.element-button button .button-inner,
.admin-user-settings .settings-element.element-text .element-input button .button-inner,
.admin-user-settings .settings-element.element-number .element-input button .button-inner,
.admin-user-settings .settings-element.element-select .element-input button .button-inner {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;

    color: var(--text-main);
    border-radius: 5px;
    background: var(--win);
    box-shadow: 0 2px 0 0 var(--win);
}

.admin-user-settings .settings-element.element-button button.button-red .button-inner {
    background: var(--loss);
    box-shadow: 0 2px 0 0 var(--loss);
}

.button-remove {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;

    color: var(--text-main);
    border-radius: 5px;
    padding: 16px 32px;
    margin-top: 60px;
    background: var(--loss);
    box-shadow: 0 2px 0 0 var(--loss);
}

@media only screen and (max-width: 793px) {

    .admin-user-settings {
        padding: 0 20px;
    }

}
</style>
