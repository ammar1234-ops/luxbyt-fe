const state = {
    streammerFilterSearch: '',
    streammerFilterSort: 'Newest',
    streammerFilterAmount: '3',
    streammerFilterSelect: 'All',
    streammerFilterType: 'Wager',
    streammerFilterDuration: '7',
    streammerUserList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerUserTransactionList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerUserGameList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerAffiliateList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerPromoList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerCashierList: {
      data: null,
      count: null,
      codes: null,
      loading: false,
      page: 1
    },
    streammerBoxList: {
        data: null,
        count: null,
        items: null,
        loading: false,
        page: 1
    },
    streammerRainList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerLeaderboardList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerFilterList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    },
    streammerStatsData: {
        data: null,
        loading: false
    },
    streammerStatsList: {
        data: null,
        count: null,
        loading: false,
        page: 1
    }
}

const getters = {
    streammerFilterSearch: state => state.streammerFilterSearch,
    streammerFilterSort: state => state.streammerFilterSort,
    streammerFilterAmount: state => state.streammerFilterAmount,
    streammerFilterSelect: state => state.streammerFilterSelect,
    streammerFilterType: state => state.streammerFilterType,
    streammerFilterDuration: state => state.streammerFilterDuration,
    streammerUserList: state => state.streammerUserList,
    streammerUserTransactionList: state => state.streammerUserTransactionList,
    streammerUserGameList: state => state.streammerUserGameList,
    streammerAffiliateList: state => state.streammerAffiliateList,
    streammerPromoList: state => state.streammerPromoList,
    streammerCashierList: state => state.streammerCashierList,
    streammerBoxList: state => state.streammerBoxList,
    streammerRainList: state => state.streammerRainList,
    streammerLeaderboardList: state => state.streammerLeaderboardList,
    streammerFilterList: state => state.streammerFilterList,
    streammerStatsData: state => state.streammerStatsData,
    streammerStatsList: state => state.streammerStatsList
}

const mutations = {
    streammer_set_filter_search(state, value) {
        state.streammerFilterSearch = value;
    },
    streammer_set_filter_sort(state, value) {
        state.streammerFilterSort = value;
    },
    streammer_set_filter_amount(state, value) {
        state.streammerFilterAmount = value;
    },
    streammer_set_filter_select(state, value) {
        state.streammerFilterSelect = value;
    },
    streammer_set_filter_type(state, value) {
        state.streammerFilterType = value;
    },
    streammer_set_filter_duration(state, value) {
        state.streammerFilterDuration = value;
    },
    streammer_set_user_list(state, data) {
        state.streammerUserList.data = data.users;
        state.streammerUserList.count = data.count;
    },
    streammer_update_user_list(state, user) {
        state.streammerUserList.data.splice(state.streammerUserList.data.findIndex((element) => element._id === user._id), 1, user);
    },
    streammer_set_user_list_loading(state, status) {
        state.streammerUserList.loading = status;
    },
    streammer_set_user_list_page(state, page) {
        state.streammerUserList.page = page;
    },
    streammer_set_user_data(state, data) {
        state.streammerUserData.data = data.user;
    },
    streammer_set_user_data_loading(state, status) {
        state.streammerUserData.loading = status;
    },
    streammer_set_user_transaction_list(state, data) {
        state.streammerUserTransactionList.data = data.transactions;
        state.streammerUserTransactionList.count = data.count;
    },
    streammer_set_user_transaction_list_loading(state, status) {
        state.streammerUserTransactionList.loading = status;
    },
    streammer_set_user_transaction_list_page(state, page) {
        state.streammerUserTransactionList.page = page;
    },
    streammer_set_user_game_list(state, data) {
        state.streammerUserGameList.data = data.games;
        state.streammerUserGameList.count = data.count;
    },
    streammer_set_user_game_list_loading(state, status) {
        state.streammerUserGameList.loading = status;
    },
    streammer_set_user_game_list_page(state, page) {
        state.streammerUserGameList.page = page;
    },
    streammer_set_affiliate_list(state, data) {
        state.streammerAffiliateList.data = data.affiliates;
        state.streammerAffiliateList.count = data.count;
    },
    streammer_update_affiliate_list(state, affiliate) {
        state.streammerAffiliateList.data.splice(state.streammerAffiliateList.data.findIndex((element) => element._id === affiliate._id), 1, affiliate);
    },
    streammer_set_affiliate_list_loading(state, status) {
        state.streammerAffiliateList.loading = status;
    },
    streammer_set_affiliate_list_page(state, page) {
        state.streammerAffiliateList.page = page;
    },
    streammer_set_promo_list(state, data) {
        state.streammerPromoList.data = data.promos;
        state.streammerPromoList.count = data.count;
    },
    streammer_add_promo_list(state, promo) {
        state.streammerPromoList.data.push(promo);
    },
    streammer_remove_promo_list(state, promo) {
        state.streammerPromoList.data.splice(state.streammerPromoList.data.findIndex((element) => element._id === promo._id), 1);
    },
    streammer_set_promo_list_loading(state, status) {
        state.streammerPromoList.loading = status;
    },
    streammer_set_promo_list_page(state, page) {
        state.streammerPromoList.page = page;
    },
    streammer_set_cashier_list(state, data) {
        state.streammerCashierList.data = data.transactions;
        state.streammerCashierList.count = data.count;
    },
    streammer_set_cashier_list_codes(state, codes) {
        state.streammerCashierList.codes = codes;
    },
    streammer_remove_cashier_list(state, transaction) {
        state.streammerCashierList.data.splice(state.streammerCashierList.data.findIndex((element) => element._id === transaction._id), 1);
    },
    streammer_set_cashier_list_loading(state, status) {
        state.streammerCashierList.loading = status;
    },
    streammer_set_cashier_list_page(state, page) {
        state.streammerCashierList.page = page;
    },
    streammer_set_box_list(state, data) {
        state.streammerBoxList.data = data.boxes;
        state.streammerBoxList.count = data.count;
        state.streammerBoxList.items = data.items;
    },
    streammer_add_box_list(state, box) {
        state.streammerBoxList.data.unshift(box);
    },
    streammer_set_box_list_loading(state, status) {
        state.streammerBoxList.loading = status;
    },
    streammer_set_box_list_page(state, page) {
        state.streammerBoxList.page = page;
    },
    streammer_set_rain_list(state, data) {
        state.streammerRainList.data = data.rains;
        state.streammerRainList.count = data.count;
    },
    streammer_set_rain_list_loading(state, status) {
        state.streammerRainList.loading = status;
    },
    streammer_set_rain_list_page(state, page) {
        state.streammerRainList.page = page;
    },
    streammer_set_leaderboard_list(state, data) {
        state.streammerLeaderboardList.data = data.leaderboards;
        state.streammerLeaderboardList.count = data.count;
    },
    streammer_add_leaderboard_list(state, leaderboard) {
        state.streammerLeaderboardList.data.unshift(leaderboard);
    },
    streammer_update_leaderboard_list(state, leaderboard) {
        state.streammerLeaderboardList.data.splice(state.streammerLeaderboardList.data.findIndex((element) => element._id === leaderboard._id), 1, leaderboard);
    },
    streammer_remove_leaderboard_list(state, leaderboard) {
        state.streammerLeaderboardList.data.splice(state.streammerLeaderboardList.data.findIndex((element) => element._id === leaderboard._id), 1);
    },
    streammer_set_leaderboard_list_loading(state, status) {
        state.streammerLeaderboardList.loading = status;
    },
    streammer_set_leaderboard_list_page(state, page) {
        state.streammerLeaderboardList.page = page;
    },
    streammer_set_filter_list(state, data) {
        state.streammerFilterList.data = data.filters;
        state.streammerFilterList.count = data.count;
    },
    streammer_add_filter_list(state, filter) {
        state.streammerFilterList.data.unshift(filter);
    },
    streammer_remove_filter_list(state, filter) {
        state.streammerFilterList.data.splice(state.streammerFilterList.data.findIndex((element) => element._id === filter._id), 1);
    },
    streammer_set_filter_list_loading(state, status) {
        state.streammerFilterList.loading = status;
    },
    streammer_set_filter_list_page(state, page) {
        state.streammerFilterList.page = page;
    },
    streammer_set_stats_data(state, data) {
        state.streammerStatsData.data = { stats: data.stats, list: data.list };
    },
    streammer_set_stats_data_loading(state, status) {
        state.streammerStatsData.loading = status;
    },
    streammer_set_stats_list(state, data) {
        state.streammerStatsList.data = data.stats;
        state.streammerStatsList.count = data.count;
    },
    streammer_set_stats_list_loading(state, status) {
        state.streammerStatsList.loading = status;
    },
    streammer_set_stats_list_page(state, page) {
        state.streammerStatsList.page = page;
    }
}

const actions = {
    streammerSetFilterSearch({ commit }, value) {
        commit('streammer_set_filter_search', value);
    },
    streammerSetFilterSort({ commit }, value) {
        commit('streammer_set_filter_sort', value);
    },
    streammerSetFilterAmount({ commit }, value) {
        commit('streammer_set_filter_amount', value);
    },
    streammerSetFilterSelect({ commit }, value) {
        commit('streammer_set_filter_select', value);
    },
    streammerSetFilterType({ commit }, value) {
        commit('streammer_set_filter_type', value);
    },
    streammerSetFilterDuration({ commit }, value) {
        commit('streammer_set_filter_duration', value);
    },
    streammerSetUserListPage({ commit }, page) {
        commit('streammer_set_user_list_page', page);
    },
    streammerSetUserTransactionListPage({ commit }, page) {
        commit('streammer_set_user_transaction_list_page', page);
    },
    streammerSetUserGameListPage({ commit }, page) {
        commit('streammer_set_user_game_list_page', page);
    },
    streammerSetAffiliateListPage({ commit }, page) {
        commit('streammer_set_affiliate_list_page', page);
    },
    streammerSetPromoListPage({ commit }, page) {
        commit('streammer_set_promo_list_page', page);
    },
    streammerSetCashierListPage({ commit }, page) {
        commit('streammer_set_cashier_list_page', page);
    },
    streammerSetBoxListPage({ commit }, page) {
        commit('streammer_set_box_list_page', page);
    },
    streammerSetRainListPage({ commit }, page) {
        commit('streammer_set_rain_list_page', page);
    },
    streammerSetLeaderboardListPage({ commit }, page) {
        commit('streammer_set_leaderboard_list_page', page);
    },
    streammerSetFilterListPage({ commit }, page) {
        commit('streammer_set_filter_list_page', page);
    },
    streammerSetStatsListPage({ commit }, page) {
        commit('streammer_set_stats_list_page', page);
    },
    streammerGetUserListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerUserList.loading === true) { return; }
        commit('streammer_set_user_list_loading', true);

        getters.socketStreammer.emit('getUserList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_user_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_user_list_loading', false);
        });
    },
    streammerGetUserTransactionListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerUserTransactionList.loading === true) { return; }
        commit('streammer_set_user_transaction_list_loading', true);

        getters.socketStreammer.emit('getUserTransactionList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_user_transaction_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_user_transaction_list_loading', false);
        });
    },
    streammerGetUserGameListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerUserGameList.loading === true) { return; }
        commit('streammer_set_user_game_list_loading', true);

        getters.socketStreammer.emit('getUserGameList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_user_game_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_user_game_list_loading', false);
        });
    },
    streammerGetAffiliateListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerAffiliateList.loading === true) { return; }
        commit('streammer_set_affiliate_list_loading', true);

        getters.socketStreammer.emit('getAffiliateList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_affiliate_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_affiliate_list_loading', false);
        });
    },
    streammerGetPromoListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerPromoList.loading === true) { return; }
        commit('streammer_set_promo_list_loading', true);

        getters.socketStreammer.emit('getPromoList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_promo_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_promo_list_loading', false);
        });
    },
    streammerGetCashierListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerCashierList.loading === true) { return; }
        commit('streammer_set_cashier_list_loading', true);

        getters.socketStreammer.emit('getCashierList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_cashier_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_cashier_list_loading', false);
        });
    },
    streammerGetBoxListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerBoxList.loading === true) { return; }
        commit('streammer_set_box_list_loading', true);

        getters.socketStreammer.emit('getBoxList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_box_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_box_list_loading', false);
        });
    },
    streammerGetRainListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerRainList.loading === true) { return; }
        commit('streammer_set_rain_list_loading', true);

        getters.socketStreammer.emit('getRainList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_rain_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_rain_list_loading', false);
        });
    },
    streammerGetLeaderboardListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerLeaderboardList.loading === true) { return; }
        commit('streammer_set_leaderboard_list_loading', true);

        getters.socketStreammer.emit('getLeaderboardList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_leaderboard_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_leaderboard_list_loading', false);
        });
    },
    streammerGetFilterListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerLeaderboardList.loading === true) { return; }
        commit('streammer_set_filter_list_loading', true);

        getters.socketStreammer.emit('getFilterList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_filter_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_filter_list_loading', false);
        });
    },
    streammerGetStatsDataSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerStatsData.loading === true) { return; }
        commit('streammer_set_stats_data_loading', true);
        getters.socketStreammer.emit('getStatsData', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_stats_data', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_stats_data_loading', false);
        });
    },
    streammerGetStatsListSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.streammerStatsList.loading === true) { return; }
        commit('streammer_set_stats_list_loading', true);

        getters.socketStreammer.emit('getStatsList', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_stats_list', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('streammer_set_stats_list_loading', false);
        });
    },
    streammerSendSettingValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerSettingValue');

        getters.socketStreammer.emit('sendSettingValue', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the page settings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendUserValueSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerUserValue');

        getters.socketStreammer.emit('sendUserValue', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.streammerUserList.data !== null) {
                    commit('streammer_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the user.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendUserBalanceSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerUserBalance');

        getters.socketStreammer.emit('sendUserBalance', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });

                if(getters.streammerUserList.data !== null) {
                    commit('streammer_update_user_list', res.user);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users balance.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendUserMuteSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerUserMute');

        getters.socketStreammer.emit('sendUserMute', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });
                dispatch('modalsSetShow', null)

                if(getters.streammerUserList.data !== null) { commit('streammer_update_user_list', res.user); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendUserBanSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerUserBan');

        getters.socketStreammer.emit('sendUserBan', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { user: res.user });
                dispatch('modalsSetShow', null)

                if(getters.streammerUserList.data !== null) { commit('streammer_update_user_list', res.user); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendAffiliateBlockSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerAffiliateBlock');

        getters.socketStreammer.emit('sendAffiliateBlock', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.streammerAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('streammer_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully update the users affiliate block.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendAffiliateClearSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerAffiliateClear');

        getters.socketStreammer.emit('sendAffiliateClear', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.streammerAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('streammer_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully cleared the users affiliates.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendAffiliateCodeSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerAffiliateBlock');

        getters.socketStreammer.emit('sendAffiliateCode', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.streammerAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('streammer_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users affiliate code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendAffiliateAvailableSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerAffiliateAvailable');

        getters.socketStreammer.emit('sendAffiliateAvailable', data, (res) => {
            if(res.success === true) {
                dispatch('modalsSetData', { affiliate: res.affiliate });

                if(getters.streammerAffiliateList.data.findIndex((element) => element._id === res.affiliate._id) !== -1) {
                    commit('streammer_update_affiliate_list', res.affiliate);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully updated the users available earnings.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendPromoCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerPromoCreate');

        getters.socketStreammer.emit('sendPromoCreate', data, (res) => {
            if(res.success === true) {
                commit('streammer_add_promo_list', res.promo);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new promo code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendPromoRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerPromoRemove');

        getters.socketStreammer.emit('sendPromoRemove', data, (res) => {
            if(res.success === true) {
                commit('streammer_remove_promo_list', res.promo);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully removed the promo code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendCashierCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerCashierCreate');

        getters.socketStreammer.emit('sendCashierCreate', data, (res) => {
            if(res.success === true) {
                commit('streammer_set_cashier_list_codes', res.codes);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new gift code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendCashierCryptoActionSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerCashierCryptoAction');

        getters.socketStreammer.emit('sendCashierCryptoAction', data, (res) => {
            if(res.success === true) {
                commit('streammer_remove_cashier_list', res.transaction);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendCashierRobuxCancelSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerCashierRobuxCancel');

        getters.socketStreammer.emit('sendCashierRobuxCancel', data, (res) => {
            if(res.success === true) {
                commit('streammer_remove_cashier_list', res.offer);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendBoxCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerBoxCreate');

        getters.socketStreammer.emit('sendBoxCreate', data, (res) => {
            if(res.success === true) {
                commit('streammer_add_box_list', res.box);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new box.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendBoxRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerBoxRemove');

        getters.socketStreammer.emit('sendBoxRemove', data, (res) => {
            if(res.success === true) {
                commit('streammer_remove_box_list', res.box);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendRainAmountSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerRainAmount');

        getters.socketStreammer.emit('sendRainAmount', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully update the rain amount.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendLeaderboardCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerLeaderboardCreate');

        getters.socketStreammer.emit('sendLeaderboardCreate', data, (res) => {
            if(res.success === true) {
                commit('streammer_add_leaderboard_list', res.leaderboard);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully created a new leaderboard.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendLeaderboardStopSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerLeaderboardStop');

        getters.socketStreammer.emit('sendLeaderboardStop', data, (res) => {
            if(res.success === true) {
                if(res.leaderboard.state === 'created') {
                    commit('streammer_remove_leaderboard_list', res.leaderboard);
                } else {
                    commit('streammer_update_leaderboard_list', res.leaderboard);
                }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendFilterCreateSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerFilterCreate');

        getters.socketStreammer.emit('sendFilterCreate', data, (res) => {
            if(res.success === true) {
                commit('streammer_add_filter_list', res.filter);

                dispatch('notificationShow', { type: 'success', message: 'You have successfully added a new filter phrase.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    streammerSendFilterRemoveSocket({ getters, commit, dispatch }, data) {
        if(getters.socketStreammer === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'StreammerFilterRemove');

        getters.socketStreammer.emit('sendFilterRemove', data, (res) => {
            if(res.success === true) {
                commit('streammer_remove_filter_list', res.filter);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    }
}

const streammer = {
    state,
    mutations,
    actions,
    getters
}

export default streammer;
