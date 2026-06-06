<template>
    <div class="admin-user-settings">
        <div class="settings-element element-number">
            <div class="element-name">SET Name</div>
            <div class="element-input">
                <input v-model="name" type="text" />
                <button v-on:click="adminBoxNameButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET Image</div>
            <div class="element-input">
                <img class="item-img" v-bind:src="image || modalsData.item.image" />
                <input v-on:change="itemImageChange" id="image" type="file" accept="image/*" />
                <button v-on:click="adminBoxImageButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET Amount</div>
            <div class="element-input">
                <img src="@/assets/img/coins.webp" alt="icon" />
                <input v-model="amount" type="text" />
                <button v-on:click="adminBoxAmountButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number" v-if="authUser.user.rank === 'admin'">
            <div class="element-name">SET State</div>
            <div class="element-input">
                <input v-model="state" type="text" />
                <button v-on:click="adminBoxStateButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number" v-if="authUser.user.rank === 'admin'">
            <div class="element-name">SET Type</div>
            <div class="element-input">
                <input v-model="type" type="text" />
                <button v-on:click="adminBoxTypeButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <div class="settings-element element-number">
            <div class="element-name">SET categories</div>
            <div class="element-input">
                <input v-model="categories" type="text" />
                <button v-on:click="adminBoxCategoryButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div>
        <!-- <div class="settings-element element-number">
            <div class="element-name">SET Items</div>
            <div class="element-input">
                <div class="create-items">
                    <div class="items-title">ITEMS</div>
                    <AdminItemElement v-for="(item, index) in selectedItemList" v-bind:key="index" v-bind:item="item" />
                </div>
                <AdminFilterItem />
                <button v-on:click="updateItemButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-inner">UPDATE</div>
                </button>
            </div>
        </div> -->
        <div class="boxes-filters">

            <div class="filters-create">
                <div class="create-items">
                    <div class="items-title">ITEMS</div>
                    <AdminItemElement v-for="(item, index) in selectedItemList" v-bind:key="index" v-bind:item="item" />
                </div>

                <AdminFilterItem />

                <button v-on:click="updateItemButton()" v-bind:disabled="socketSendLoading !== null">
                    <div class="button-add">UPDATE</div>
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
import AdminItemElement from '@/components/admin/AdminItemElement';
import AdminFilterItem from '@/components/admin/AdminFilterItem';

export default {
    name: 'AdminBoxSettings',
    components: {
        AdminItemElement,
        AdminFilterItem
    },
    data() {
        return {
            amount: null,
            categories: null,
            items: null,
            name: null,
            state: null,
            type: null,
            image: null,
            itemList: null,
            selectedItemList: null
        }
    },
    methods: {
        ...mapActions([
            'notificationShow',
            'modalsSetShow',
            'adminSendUserValueSocket',
            'adminSendBoxNameSocket',
            'generalSetUserInfoData',
            'adminSendBoxAmountSocket',
            'adminSendBoxImageSocket',
            'adminSendBoxRemoveSocket',
            'adminSendBoxStateSocket',
            'adminSendBoxCategorySocket',
            'adminSendBoxItemsSocket',
            'adminSendBoxTypeSocket'
        ]),
        adminBoxAmountButton() {
            const amount = this.amount;

            if (amount === null || isNaN(amount)) {
                this.notificationShow({ type: 'error', message: 'Your entered amount is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, amount: amount * 1000 };
            this.adminSendBoxAmountSocket(data);
        },
        adminBoxImageButton() {
            const image = this.image;

            if (image === null) {
                this.notificationShow({ type: 'error', message: 'Your entered image is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, image: image };
            this.adminSendBoxImageSocket(data);
        },
        adminBoxNameButton() {
            const name = this.name;

            if (name === null || name === '') {
                this.notificationShow({ type: 'error', message: 'Your entered name is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, name: name };
            this.adminSendBoxNameSocket(data);
        },
        adminBoxStateButton() {
            const state = this.state;
            if (state === null || state === '' || (state !== 'active' && state !== 'inactive')) {
                this.notificationShow({ type: 'error', message: 'Your entered state is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, state: state };
            this.adminSendBoxStateSocket(data);
        },
        adminBoxTypeButton() {
            const type = this.type;
            if (type === null || type === '') {
                this.notificationShow({ type: 'error', message: 'Your entered type is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, type: type.split(',') };
            this.adminSendBoxTypeSocket(data);
        },
        adminBoxCategoryButton() {
            const categories = this.categories;
            if (categories === null || categories === '') {
                this.notificationShow({ type: 'error', message: 'Your entered categories is invalid.' });
                return;
            }

            const data = { boxId: this.modalsData.item._id, categories: categories.split(',') };
            this.adminSendBoxCategorySocket(data);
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
            this.adminSendBoxRemoveSocket(data);
        },

        adminRemoveButton(item) {
            const index = this.selectedItemList.findIndex((element) => element.item._id === item.item._id);
            if (index !== -1) { this.selectedItemList.splice(index, 1); }
        },
        adminAddButton(item) {
            if (this.selectedItemList.some((element) => element.item._id === item._id) === true) {
                this.notificationShow({ type: 'error', message: 'You can select items only once per box.' });
                return;
            }

            this.selectedItemList.push({
                item: item,
                percentage: null,
                percentage1: null,
                percentage2: null
            });
        },
        updateItemButton() {
            const items = this.selectedItemList.map((element) => ({ item: element.item._id, tickets: Math.floor(element.percentage * 1000), tickets1: Math.floor(element.percentage1 * 1000), tickets2: Math.floor(element.percentage2 * 1000) }));

            if (items.length <= 0 || items.reduce((total, element) => total + element.tickets, 0) !== 100000) {
                this.notificationShow({ type: 'error', message: 'Your entered items are invalid.' });
                return;
            }
            if (items.length <= 0 || items.reduce((total, element) => total + element.tickets1, 0) !== 100000) {
                console.log(items.reduce((total, element) => total + element.tickets1, 0));
                if (items.reduce((total, element) => total + element.tickets1, 0) == 0) {
                    items.map(item => { item.tickets1 = item.tickets })
                }
                else {
                    this.notificationShow({ type: 'error', message: 'Your entered items1 are invalid.' });
                    return;
                }
                // this.notificationShow({ type: 'error', message: 'Your entered items1 are invalid.' });
                // return;
            }
            if (items.length <= 0 || items.reduce((total, element) => total + element.tickets2, 0) !== 100000) {
                console.log(items.reduce((total, element) => total + element.tickets2, 0));
                if (items.reduce((total, element) => total + element.tickets2, 0) == 0) {
                    items.map(item => { item.tickets2 = item.tickets })
                }
                else {
                    this.notificationShow({ type: 'error', message: 'Your entered items2 are invalid.' });
                    return;
                }
                // this.notificationShow({ type: 'error', message: 'Your entered items1 are invalid.' });
                // return;
            }
            const data = { boxId: this.modalsData.item._id, items: items };
            this.adminSendBoxItemsSocket(data);
        }
    },
    computed: {
        ...mapGetters([
            'socketSendLoading',
            'modalsData',
            'authUser'
        ])
    },
    watch: {
        'modalsData': {
            handler(data, oldData) {
                this.name = this.modalsData.item.name;
                this.categories = this.modalsData.item.categories;
                this.items = this.modalsData.item.items;
                this.state = this.modalsData.item.state;
                if (this.modalsData.item.rewardDuration) {
                    this.type = this.modalsData.item.type + ',' + this.modalsData.item.rewardDuration + ',' + this.modalsData.item.rewardRanking;
                } else {
                    this.type = this.modalsData.item.type;
                }
                this.amount = (Math.floor(this.modalsData.item.amount / 10) / 100).toFixed(2);
                this.itemList = this.modalsData.itemList;
            },
            deep: true
        }
    },
    created() {
        this.itemList = this.modalsData.itemList;
        this.name = this.modalsData.item.name;
        this.categories = this.modalsData.item.categories;
        this.items = this.modalsData.item.items;
        this.slug = this.modalsData.item.slug;
        this.state = this.modalsData.item.state;
        if (this.modalsData.item.rewardDuration) {
            this.type = this.modalsData.item.type + ',' + this.modalsData.item.rewardDuration + ',' + this.modalsData.item.rewardRanking;
        } else {
            this.type = this.modalsData.item.type;
        }
        this.amount = (Math.floor(this.modalsData.item.amount / 10) / 100).toFixed(2);
        this.selectedItemList = this.itemList.filter(item =>
            this.items.some(i => i.item === item._id))
            .map(item => ({
                item: item, // Spread existing properties from itemList
                percentage: this.items.find(i => i.item === item._id)?.tickets / 1000, // Add ticket from items
                percentage1: this.items.find(i => i.item === item._id)?.tickets1 / 1000, // Add ticket from items
                percentage2: this.items.find(i => i.item === item._id)?.tickets2 / 1000 // Add ticket from items
            }));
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


.admin-user-settings .settings-element:nth-child(2) {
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
    background: var(--bg-dark);
}

.admin-user-settings .settings-element.element-toggle button.button-active::after {
    transform: translateX(26px);
    background: var(--bg-dark);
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
    background: var(--bg-dark);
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

.boxes-filters {
    width: 100%;
}

.filters-create {
    width: 100%;
    margin-top: 20px;
}

.filters-create input {
    width: 100%;
    height: 47px;
    display: flex;
    align-items: center;
    margin-top: 12px;
    padding: 0 15px;
    border-radius: 5px;
    font-size: 16px;
    font-weight: 600;
    color: var(--text-main);
    background: var(--bg-dark);
    border: 1px dashed var(--hairline);
}

.filters-create input[type="file"] {
    padding: 11.5px 15px;
    font-size: 14px;
    color: var(--text-dim);
}

.filters-create input:first-child {
    margin-top: 0;
}

.filters-create input::placeholder {
    color: var(--text-dim);
}

.create-items {
    margin-top: 15px;
}

.items-title {
    font-size: 14px;
    color: var(--text-dim);
}

.button-add {
    width: 100%;
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    font-size: 12px;
    color: var(--text-main);
    border-radius: 5px;
    background: var(--bg-dark);
    margin-top: 20px;
    padding: 6px;
}

@media only screen and (max-width: 793px) {

    .admin-user-settings {
        padding: 0 20px;
    }

}
</style>
