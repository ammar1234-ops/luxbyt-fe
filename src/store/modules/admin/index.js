const state = {
    adminFilterSearch: '',
    adminFilterSort: 'Newest',
    adminFilterAmount: '3',
    adminFilterSelect: 'All',
    adminFilterType: 'Wager',
    adminFilterDuration: '7',
    adminUserList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminUserTransactionList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminUserGameList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminAffiliateList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminPromoList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminCashierList: {
      data: null,
      count: null,
      codes: null,
      loading: false,
      page: 1
    },
    adminBoxList: {
        data: null,
        count: null,
        items: null,
        loading: false,
        page: 1
    },
    adminItemList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminRainList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminLeaderboardList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminFilterList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminStatsData: {
        data: null,
        loading: false
    },
    adminStatsList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminCryptoTransactionList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    adminAffiliateItem: {
        data: null,
        loading: false
    },
    adminLeaderboardCreators: {
        data: null,
        loading: false
    }
}

const getters = {
    adminFilterSearch: state => state.adminFilterSearch,
    adminFilterSort: state => state.adminFilterSort,
    adminFilterAmount: state => state.adminFilterAmount,
    adminFilterSelect: state => state.adminFilterSelect,
    adminFilterType: state => state.adminFilterType,
    adminFilterDuration: state => state.adminFilterDuration,
    adminUserList: state => state.adminUserList,
    adminUserTransactionList: state => state.adminUserTransactionList,
    adminUserGameList: state => state.adminUserGameList,
    adminAffiliateList: state => state.adminAffiliateList,
    adminPromoList: state => state.adminPromoList,
    adminCashierList: state => state.adminCashierList,
    adminBoxList: state => state.adminBoxList,
    adminItemList: state => state.adminItemList,
    adminRainList: state => state.adminRainList,
    adminLeaderboardList: state => state.adminLeaderboardList,
    adminFilterList: state => state.adminFilterList,
    adminStatsData: state => state.adminStatsData,
    adminStatsList: state => state.adminStatsList, 
    adminLeaderboardCreators: state => state.adminLeaderboardCreators,
    adminCryptoTransactionList: state => state.adminCryptoTransactionList, 
    adminAffiliateItem: state => state.adminAffiliateItem
}

const mutations = {
    admin_set_filter_search(state, value) {
        state.adminFilterSearch = value;
    },
    admin_set_filter_sort(state, value) {
        state.adminFilterSort = value;
    },
    admin_set_filter_amount(state, value) {
        state.adminFilterAmount = value;
    },
    admin_set_filter_select(state, value) {
        state.adminFilterSelect = value;
    },
    admin_set_filter_type(state, value) {
        state.adminFilterType = value;
    },
    admin_set_filter_duration(state, value) {
        state.adminFilterDuration = value;
    },
    admin_set_user_list(state, data) {
        state.adminUserList.data = data.users;
        state.adminUserList.count = data.count;
    },
    admin_update_user_list(state, user) {
        state.adminUserList.data.splice(state.adminUserList.data.findIndex((element) => element._id === user._id), 1, user);
    },
    admin_update_item_list(state, item) {
        state.adminItemList.data.splice(state.adminItemList.data.findIndex((element) => element._id === item._id), 1, item);
    },
    admin_remove_item_list(state, item) {
        state.adminItemList.data.splice(state.adminItemList.data.findIndex((element) => element._id === item._id), 1);
    },
    admin_remove_box_list(state, item) {
        state.adminBoxList.data.splice(state.adminBoxList.data.findIndex((element) => element._id === item._id), 1);
    },
    admin_set_user_list_loading(state, status) {
        state.adminUserList.loading = status;
    },
    admin_set_user_list_page(state, page) {
        state.adminUserList.page = page;
    },
    admin_set_user_data(state, data) {
        state.adminUserData.data = data.user;
    },
    admin_set_user_data_loading(state, status) {
        state.adminUserData.loading = status;
    },
    admin_set_user_transaction_list(state, data) {
        state.adminUserTransactionList.data = data.transactions;
        state.adminUserTransactionList.count = data.count;
    },
    admin_set_user_transaction_list_loading(state, status) {
        state.adminUserTransactionList.loading = status;
    },
    admin_set_user_transaction_list_page(state, page) {
        state.adminUserTransactionList.page = page;
    },
    admin_set_user_game_list(state, data) {
        state.adminUserGameList.data = data.games;
        state.adminUserGameList.count = data.count;
    },
    admin_set_user_game_list_loading(state, status) {
        state.adminUserGameList.loading = status;
    },
    admin_set_user_game_list_page(state, page) {
        state.adminUserGameList.page = page;
    },
    admin_set_affiliate_list(state, data) {
        state.adminAffiliateList.data = data.affiliates;
        state.adminAffiliateList.count = data.count;
    },
    admin_set_affiliate_item(state, data) {
        state.adminAffiliateItem.data = data.affiliate;
    },
    admin_update_affiliate_list(state, affiliate) {
        state.adminAffiliateList.data.splice(state.adminAffiliateList.data.findIndex((element) => element._id === affiliate._id), 1, affiliate);
    },
    admin_set_affiliate_list_loading(state, status) {
        state.adminAffiliateList.loading = status;
    },
    admin_set_affiliate_item_loading(state, status) {
        state.adminAffiliateItem.loading = status;
    },
    admin_set_affiliate_list_page(state, page) {
        state.adminAffiliateList.page = page;
    },
    admin_set_promo_list(state, data) {
        state.adminPromoList.data = data.promos;
        state.adminPromoList.count = data.count;
    },
    admin_add_promo_list(state, promo) {
        state.adminPromoList.data.push(promo);
    },
    admin_remove_promo_list(state, promo) {
        state.adminPromoList.data.splice(state.adminPromoList.data.findIndex((element) => element._id === promo._id), 1);
    },
    admin_set_promo_list_loading(state, status) {
        state.adminPromoList.loading = status;
    },
    admin_set_promo_list_page(state, page) {
        state.adminPromoList.page = page;
    },
    admin_set_cashier_list(state, data) {
        state.adminCashierList.data = data.transactions;
        state.adminCashierList.count = data.count;
    },
    admin_set_cashier_list_codes(state, codes) {
        state.adminCashierList.codes = codes;
    },
    admin_remove_cashier_list(state, transaction) {
        state.adminCashierList.data.splice(state.adminCashierList.data.findIndex((element) => element._id === transaction._id), 1);
    },
    admin_set_cashier_list_loading(state, status) {
        state.adminCashierList.loading = status;
    },
    admin_set_cashier_list_page(state, page) {
        state.adminCashierList.page = page;
    },
    admin_set_box_list(state, data) {
        state.adminBoxList.data = data.boxes;
        state.adminBoxList.count = data.count;
        state.adminBoxList.items = data.items;
    },
    admin_update_box_list(state, box) {
        state.adminBoxList.data.splice(state.adminBoxList.data.findIndex((element) => element._id === box._id), 1, box);
    },
    admin_add_box_list(state, box) {
        state.adminBoxList.data.unshift(box);
    },
    admin_set_box_list_loading(state, status) {
        state.adminBoxList.loading = status;
    },
    admin_set_box_list_page(state, page) {
        state.adminBoxList.page = page;
    },
    admin_set_item_list(state, data) {
        state.adminItemList.data = data.data;
        state.adminItemList.count = data.count;
    },
    admin_add_item_list(state, item) {
        state.adminItemList.data.unshift(item);
    },
    admin_set_item_list_loading(state, status) {
        state.adminItemList.loading = status;
    },
    admin_set_item_list_page(state, page) {
        state.adminItemList.page = page;
    },
    admin_set_rain_list(state, data) {
        state.adminRainList.data = data.rains;
        state.adminRainList.count = data.count;
    },
    admin_set_rain_list_loading(state, status) {
        state.adminRainList.loading = status;
    },
    admin_set_rain_list_page(state, page) {
        state.adminRainList.page = page;
    },
    admin_set_leaderboard_list(state, data) {
        state.adminLeaderboardList.data = data.leaderboards;
        state.adminLeaderboardList.count = data.count;
    },
    admin_add_leaderboard_list(state, leaderboard) {
        state.adminLeaderboardList.data.unshift(leaderboard);
    },
    admin_update_leaderboard_list(state, leaderboard) {
        state.adminLeaderboardList.data.splice(state.adminLeaderboardList.data.findIndex((element) => element._id === leaderboard._id), 1, leaderboard);
    },
    admin_remove_leaderboard_list(state, leaderboard) {
        state.adminLeaderboardList.data.splice(state.adminLeaderboardList.data.findIndex((element) => element._id === leaderboard._id), 1);
    },
    admin_remove_item_list(state, item) {
        state.adminItemList.data.splice(state.adminItemList.data.findIndex((element) => element._id === item._id), 1);
    },
    admin_set_leaderboard_list_loading(state, status) {
        state.adminLeaderboardList.loading = status;
    },
    admin_set_leaderboard_list_page(state, page) {
        state.adminLeaderboardList.page = page;
    },
    admin_set_filter_list(state, data) {
        state.adminFilterList.data = data.filters;
        state.adminFilterList.count = data.count;
    },
    admin_add_filter_list(state, filter) {
        state.adminFilterList.data.unshift(filter);
    },
    admin_remove_filter_list(state, filter) {
        state.adminFilterList.data.splice(state.adminFilterList.data.findIndex((element) => element._id === filter._id), 1);
    },
    admin_set_filter_list_loading(state, status) {
        state.adminFilterList.loading = status;
    },
    admin_set_filter_list_page(state, page) {
        state.adminFilterList.page = page;
    },
    admin_set_stats_data(state, data) {
        state.adminStatsData.data = { stats: data.stats, list: data.list };
    },
    admin_set_stats_data_loading(state, status) {
        state.adminStatsData.loading = status;
    },
    admin_set_stats_list(state, data) {
        state.adminStatsList.data = data.stats;
        state.adminStatsList.count = data.count;
    },
    admin_set_stats_list_loading(state, status) {
        state.adminStatsList.loading = status;
    },
    admin_set_stats_list_page(state, page) {
        state.adminStatsList.page = page;
    },
    admin_set_crypto_transaction_list_page(state, page) {
        state.adminCryptoTransactionList.page = page;
    },
    admin_set_crypto_transaction_list(state, data) {
        state.adminCryptoTransactionList.data = data.transactions;
        state.adminCryptoTransactionList.count = data.count;
    },
    admin_set_crypto_transaction_list_loading(state, status) {
        state.adminCryptoTransactionList.loading = status;
    },
    admin_set_leaderboard_creators(state, res) {
        state.adminLeaderboardCreators.data = res.data;
    },
    admin_set_leaderboard_creators_loading(state, status) {
        state.adminLeaderboardCreators.loading = status;
    },
}

const actions = {
    adminSetFilterSearch({ commit }, value) {
        commit('admin_set_filter_search', value);
    },
    adminSetFilterSort({ commit }, value) {
        commit('admin_set_filter_sort', value);
    },
    adminSetFilterAmount({ commit }, value) {
        commit('admin_set_filter_amount', value);
    },
    adminSetFilterSelect({ commit }, value) {
        commit('admin_set_filter_select', value);
    },
    adminSetFilterType({ commit }, value) {
        commit('admin_set_filter_type', value);
    },
    adminSetFilterDuration({ commit }, value) {
        commit('admin_set_filter_duration', value);
    },
    adminSetUserListPage({ commit }, page) {
        commit('admin_set_user_list_page', page);
    },
    adminSetUserTransactionListPage({ commit }, page) {
        commit('admin_set_user_transaction_list_page', page);
    },
    adminSetUserGameListPage({ commit }, page) {
        commit('admin_set_user_game_list_page', page);
    },
    adminSetAffiliateListPage({ commit }, page) {
        commit('admin_set_affiliate_list_page', page);
    },
    adminSetPromoListPage({ commit }, page) {
        commit('admin_set_promo_list_page', page);
    },
    adminSetCashierListPage({ commit }, page) {
        commit('admin_set_cashier_list_page', page);
    },
    adminSetBoxListPage({ commit }, page) {
        commit('admin_set_box_list_page', page);
    },
    adminSetItemListPage({ commit }, page) {
        commit('admin_set_item_list_page', page);
    },
    adminSetRainListPage({ commit }, page) {
        commit('admin_set_rain_list_page', page);
    },
    adminSetLeaderboardListPage({ commit }, page) {
        commit('admin_set_leaderboard_list_page', page);
    },
    adminSetFilterListPage({ commit }, page) {
        commit('admin_set_filter_list_page', page);
    },
    adminSetStatsListPage({ commit }, page) {
        commit('admin_set_stats_list_page', page);
    },
    adminSetCryptoTransactionListPage({ commit }, page) {
        commit('admin_set_crypto_transaction_list_page', page);
    },
    adminGetUserListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminUserList.loading === true) { return; }
        commit('admin_set_user_list_loading', true);

        getters.socketAdmin.emit('getUserList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_user_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_user_list_loading', false);
        });
    },
    adminGetUserTransactionListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminUserTransactionList.loading === true) { return; }
        commit('admin_set_user_transaction_list_loading', true);

        getters.socketAdmin.emit('getUserTransactionList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_user_transaction_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_user_transaction_list_loading', false);
        });
    },
    adminGetUserGameListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminUserGameList.loading === true) { return; }
        commit('admin_set_user_game_list_loading', true);

        getters.socketAdmin.emit('getUserGameList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_user_game_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_user_game_list_loading', false);
        });
    },
    adminGetAffiliateListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminAffiliateList.loading === true) { return; }
        commit('admin_set_affiliate_list_loading', true);

        getters.socketAdmin.emit('getAffiliateList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_affiliate_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_affiliate_list_loading', false);
        });
    },
    adminGetAffiliateItemSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminAffiliateItem.loading === true) { return; }
        commit('admin_set_affiliate_item_loading', true);
        getters.socketAdmin.emit('getAffiliateItem', data, (res) => {
            if(res.success === true) {
                commit('admin_set_affiliate_item', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_affiliate_item_loading', false);
        });
    },
    adminGetPromoListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminPromoList.loading === true) { return; }
        commit('admin_set_promo_list_loading', true);

        getters.socketAdmin.emit('getPromoList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_promo_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_promo_list_loading', false);
        });
    },
    adminGetCashierListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminCashierList.loading === true) { return; }
        commit('admin_set_cashier_list_loading', true);

        getters.socketAdmin.emit('getCashierList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_cashier_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_cashier_list_loading', false);
        });
    },
    adminGetBoxListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminBoxList.loading === true) { return; }
        commit('admin_set_box_list_loading', true);
        getters.socketAdmin.emit('getBoxList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_box_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_box_list_loading', false);
        });
    },
    adminSendBoxNameSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxName');

        getters.socketAdmin.emit('sendBoxName', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box name.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxAmountSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxAmount');

        getters.socketAdmin.emit('sendBoxAmount', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box amount.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxStateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxState');

        getters.socketAdmin.emit('sendBoxState', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box state.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxTypeSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxType');

        getters.socketAdmin.emit('sendBoxType', data, (res) => {
            if (res.success === true) {
                console.log(JSON.stringify(res.item, null, 2));
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box type.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxCategorySocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxCategory');

        getters.socketAdmin.emit('sendBoxCategory', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box categories.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxImageSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxImage');

        getters.socketAdmin.emit('sendBoxImage', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box image.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxItemsSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxItems');

        getters.socketAdmin.emit('sendBoxItems', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });
                if(getters.adminBoxList.data !== null) {
                    commit('admin_update_box_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the box items.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminGetItemListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminItemList.loading === true) { return; }
        commit('admin_set_item_list_loading', true);
        getters.socketAdmin.emit('getItemList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_item_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_item_list_loading', false);
        });
    },
    adminSendItemNameSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemName');

        getters.socketAdmin.emit('sendItemName', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });

                if(getters.adminItemList.data !== null) {
                    commit('admin_update_item_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the item name.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendItemTitleSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemTitle');

        getters.socketAdmin.emit('sendItemTitle', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });

                if(getters.adminItemList.data !== null) {
                    commit('admin_update_item_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the item name.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendItemAmountSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemAmount');

        getters.socketAdmin.emit('sendItemAmount', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });

                if(getters.adminItemList.data !== null) {
                    commit('admin_update_item_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the item amount.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendItemImageSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemImage');

        getters.socketAdmin.emit('sendItemImage', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });

                if(getters.adminItemList.data !== null) {
                    commit('admin_update_item_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the item image.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendItemDeleteSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemRemove');

        getters.socketAdmin.emit('sendItemRemove', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { item: res.item });

                if(getters.adminItemList.data !== null) {
                    commit('admin_remove_item_list', res.item);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully deleted the item.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminGetRainListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminRainList.loading === true) { return; }
        commit('admin_set_rain_list_loading', true);

        getters.socketAdmin.emit('getRainList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_rain_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_rain_list_loading', false);
        });
    },
    adminGetLeaderboardListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminLeaderboardList.loading === true) { return; }
        commit('admin_set_leaderboard_list_loading', true);

        getters.socketAdmin.emit('getLeaderboardList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_leaderboard_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_leaderboard_list_loading', false);
        });
    },
    adminGetFilterListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminLeaderboardList.loading === true) { return; }
        commit('admin_set_filter_list_loading', true);

        getters.socketAdmin.emit('getFilterList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_filter_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_filter_list_loading', false);
        });
    },
    adminGetStatsDataSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminStatsData.loading === true) { return; }
        commit('admin_set_stats_data_loading', true);
        getters.socketAdmin.emit('getStatsData', data, (res) => {
            if(res.success === true) {
                commit('admin_set_stats_data', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_stats_data_loading', false);
        });
    },
    adminGetStatsListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminStatsList.loading === true) { return; }
        commit('admin_set_stats_list_loading', true);

        getters.socketAdmin.emit('getStatsList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_stats_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_stats_list_loading', false);
        });
    },
    adminGetCryptoTransactionListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminStatsList.loading === true) { return; }
        commit('admin_set_crypto_transaction_list_loading', true);

        getters.socketAdmin.emit('getCryptoTransactionList', data, (res) => {
            if(res.success === true) {
                commit('admin_set_crypto_transaction_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_crypto_transaction_list_loading', false);
        });
    },
    adminSendSettingValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminSettingValue');

        getters.socketAdmin.emit('sendSettingValue', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the value settings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendDepositSettingsValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminSettingValue');

        console.log('hey', data);

        getters.socketAdmin.emit('sendDepositSettingsValue', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the value settings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendControlValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'adminControlValue');

        getters.socketAdmin.emit('sendControlValue', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the value settings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendUserValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminUserValue');

        getters.socketAdmin.emit('sendUserValue', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.adminUserList.data !== null) {
                    commit('admin_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the user.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendUserBalanceSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminUserBalance');

        getters.socketAdmin.emit('sendUserBalance', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.adminUserList.data !== null) {
                    commit('admin_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users balance.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendUserLimitSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminUserLimit');

        getters.socketAdmin.emit('sendUserLimit', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.adminUserList.data !== null) {
                    commit('admin_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users balance.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateBonusSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateBonu');

        getters.socketAdmin.emit('sendAffiliateBonus', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.adminUserList.data !== null) {
                    commit('admin_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users balance.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendUserMuteSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminUserMute');

        getters.socketAdmin.emit('sendUserMute', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });
                dispatch('modalsSetShow', null)

                if(getters.adminUserList.data !== null) { commit('admin_update_user_list', res.user); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendUserBanSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminUserBan');

        getters.socketAdmin.emit('sendUserBan', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });
                dispatch('modalsSetShow', null)

                if(getters.adminUserList.data !== null) { commit('admin_update_user_list', res.user); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateBlockSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateBlock');

        getters.socketAdmin.emit('sendAffiliateBlock', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.adminAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('admin_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully update the users affiliate block.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateClearSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateClear');

        getters.socketAdmin.emit('sendAffiliateClear', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.adminAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('admin_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully cleared the users affiliates.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateCodeSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateBlock');

        getters.socketAdmin.emit('sendAffiliateCode', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.adminAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('admin_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users affiliate code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateAvailableSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateAvailable');

        getters.socketAdmin.emit('sendAffiliateAvailable', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.adminAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('admin_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users available earnings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendPromoCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminPromoCreate');

        getters.socketAdmin.emit('sendPromoCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_add_promo_list', res.promo);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new promo code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliateCashSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminAffiliateAvailable');

        getters.socketAdmin.emit('sendAffiliateCash', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.adminAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('admin_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users available earnings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendPromoRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminPromoRemove');

        getters.socketAdmin.emit('sendPromoRemove', data, (res) => {
            if(res.success === true) {
                commit('admin_remove_promo_list', res.promo);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully removed the promo code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendCashierCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminCashierCreate');

        getters.socketAdmin.emit('sendCashierCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_set_cashier_list_codes', res.codes);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new gift code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendCashierCryptoActionSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminCashierCryptoAction');

        getters.socketAdmin.emit('sendCashierCryptoAction', data, (res) => {
            if(res.success === true) {
                commit('admin_remove_cashier_list', res.transaction);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendCashierRobuxCancelSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminCashierRobuxCancel');

        getters.socketAdmin.emit('sendCashierRobuxCancel', data, (res) => {
            if(res.success === true) {
                commit('admin_remove_cashier_list', res.offer);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxCreate');

        getters.socketAdmin.emit('sendBoxCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_add_box_list', res.box);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new box.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendItemCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminItemCreate');

        getters.socketAdmin.emit('sendItemCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_add_item_list', res.item);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new box.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendBoxRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminBoxRemove');

        getters.socketAdmin.emit('sendBoxRemove', data, (res) => {
            if(res.success === true) {
                commit('admin_remove_box_list', res.box);
                dispatch('notificationShow', { type: 'success', message: 'You have successfully removed a new box.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendRainAmountSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminRainAmount');

        getters.socketAdmin.emit('sendRainAmount', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully update the rain amount.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendLeaderboardCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminLeaderboardCreate');

        getters.socketAdmin.emit('sendLeaderboardCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_add_leaderboard_list', res.leaderboard);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new leaderboard.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendLeaderboardStopSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminLeaderboardStop');

        getters.socketAdmin.emit('sendLeaderboardStop', data, (res) => {
            if(res.success === true) {
                if(res.leaderboard.state === 'created') {
                    commit('admin_remove_leaderboard_list', res.leaderboard);
                } else {
                    commit('admin_update_leaderboard_list', res.leaderboard);
                }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendFilterCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminFilterCreate');

        getters.socketAdmin.emit('sendFilterCreate', data, (res) => {
            if(res.success === true) {
                commit('admin_add_filter_list', res.filter);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully added a new filter phrase.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendFilterRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'AdminFilterRemove');

        getters.socketAdmin.emit('sendFilterRemove', data, (res) => {
            if(res.success === true) {
                commit('admin_remove_filter_list', res.filter);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    adminSendAffiliatorValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('admin_set_leaderboard_creators_loading', true);

        getters.socketAdmin.emit('sendLeaderboardAffiliators', data, (res) => {
            if(res.success === true) {
                commit('admin_set_leaderboard_creators', res);
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the leaderboard creators.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_leaderboard_creators_loading', null);
        });
    },
    adminSendSAffiliatorValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('admin_set_leaderboard_creators_loading', true);

        getters.socketAdmin.emit('sendStopLeaderboardAffiliators', data, (res) => {
            if(res.success === true) {
                commit('admin_set_leaderboard_creators', res);
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the leaderboard creators.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_leaderboard_creators_loading', null);
        });
    },
    adminSendDAffiliatorValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.socketSendLoading !== null) { return; }
        commit('admin_set_leaderboard_creators_loading', true);

        getters.socketAdmin.emit('sendDeleteLeaderboardAffiliators', data, (res) => {
            if(res.success === true) {
                commit('admin_set_leaderboard_creators', res);
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the leaderboard creators.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_leaderboard_creators_loading', null);
        });
    },
    adminGetLeaderboardCreators({ getters, commit, dispatch }, data) {
        if(getters.socketAdmin === null || getters.adminLeaderboardCreators.loading === true) { return; }
        commit('admin_set_leaderboard_creators_loading', true);

        getters.socketAdmin.emit('getLeaderboardCreators', data, (res) => {
            if(res.success === true) {
                commit('admin_set_leaderboard_creators', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('admin_set_leaderboard_creators_loading', false);
        });
    },
    adminCheckNewUsersSocket({ getters, commit, dispatch }, data) {
        commit('socket_set_send_loading', 'AdminCheckNewUsers');

        getters.socketAdmin.emit('checkNewUsers', data, (res) => {
            if(res.success === true) {
                // commit('set_admin_unread_stats', res);
            } else {
                dispatch('notificationShow', res.error);
            }
        });

        commit('socket_set_send_loading', null);
    },
    adminCheckNewDepositsSocket({ getters, commit, dispatch }, data) {
        commit('socket_set_send_loading', 'AdminCheckNewDeposits');

        getters.socketAdmin.emit('checkNewDeposits', data, (res) => {
            if(res.success === true) {
                // commit('set_admin_unread_stats', res);
            } else {
                dispatch('notificationShow', res.error);
            }
        });

        commit('socket_set_send_loading', null);
    },
    adminCheckNewWithdrawsSocket({ getters, commit, dispatch }, data) {
        commit('socket_set_send_loading', 'AdminCheckNewWithdraws');

        getters.socketAdmin.emit('checkNewWithdraws', data, (res) => {
            if(res.success === true) {
                // commit('set_admin_unread_stats', res);
            } else {
                dispatch('notificationShow', res.error);
            }
        });

        commit('socket_set_send_loading', null);
    },
}

const admin = {
    state,
    mutations,
    actions,
    getters
}

export default admin;
