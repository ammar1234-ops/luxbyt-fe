const state = {
    cashierFilterSearch: '',
    cashierFilterAmountMin: '',
    cashierFilterAmountMax: '',
    cashierFilterSort: 'Highest',
    cashierLimitedSelected: [],
    cashierRobuxData: {
        offers: null,
        count: null,
        loading: false,
        page: 1
    },
    cashierLimitedData: {
        deposit: null,
        withdraw: null,
        selected: [],
        loading: false,
        loadedAt: null,
        page: 1
    },
    cashierCryptoData: {
        prices: null,
        addresses: null,
        loading: false
    },
    cashierSteamData: {
        skins: [],
        history: [],
        searchTerm: '',
        searchGame: 'csgo',
        loading: false,
        searching: false
    },
    marketplaceSteamData: {
        items: [],
        page: 1,
        pageSize: 35,
        total: 0,
        totalPages: 1,
        game: 'csgo',
        search: '',
        sort: 'price_asc',
        category: 'all',
        categoryCounts: {},
        minPrice: null,
        maxPrice: null,
        loading: false,
        browseSupported: true
    },
    featuredSkinsData: {
        items: [],
        loading: false,
        loadedAt: null
    },
    cashierActiveTradesData: {
        items: [],
        loading: false,
        loadedAt: null
    }
}

const getters = {
    cashierFilterSearch: state => state.cashierFilterSearch,
    cashierFilterAmountMin: state => state.cashierFilterAmountMin,
    cashierFilterAmountMax: state => state.cashierFilterAmountMax,
    cashierFilterSort: state => state.cashierFilterSort,
    cashierRobuxData: state => state.cashierRobuxData,
    cashierLimitedData: state => state.cashierLimitedData,
    cashierCryptoData: state => state.cashierCryptoData,
    cashierSteamData: state => state.cashierSteamData,
    marketplaceSteamData: state => state.marketplaceSteamData,
    featuredSkinsData: state => state.featuredSkinsData,
    cashierActiveTradesData: state => state.cashierActiveTradesData
}

const mutations = {
    cashier_set_filter_search(state, value) {
        state.cashierFilterSearch = value;
    },
    cashier_set_filter_amount_min(state, value) {
        state.cashierFilterAmountMin = value;
    },
    cashier_set_filter_amount_max(state, value) {
        state.cashierFilterAmountMax = value;
    },
    cashier_set_filter_sort(state, value) {
        state.cashierFilterSort = value;
    },
    cashier_set_robux_data(state, data) {
        state.cashierRobuxData.offers = data.offers;
        state.cashierRobuxData.count = data.count;
    },
    cashier_add_robux_data(state, offer) {
        state.cashierRobuxData.offers.unshift(offer);
    },
    cashier_update_robux_data(state, offer) {
        state.cashierRobuxData.offers.splice(state.cashierRobuxData.offers.findIndex((element) => element._id === offer._id), 1, offer);
    },
    cashier_remove_robux_data(state, offer) {
        state.cashierRobuxData.offers.splice(state.cashierRobuxData.offers.findIndex((element) => element._id === offer._id), 1);
    },
    cashier_set_robux_data_loading(state, status) {
        state.cashierRobuxData.loading = status;
    },
    cashier_set_robux_data_page(state, page) {
        state.cashierRobuxData.page = page;
    },
    cashier_set_limited_data(state, data) {
        state.cashierLimitedData.deposit = data.deposit;
        state.cashierLimitedData.withdraw = data.withdraw;
        state.cashierLimitedData.loadedAt = new Date();
    },
    cashier_add_limited_data_withdraw(state, transaction) {
        state.cashierLimitedData.withdraw.push(transaction);
    },
    cashier_update_limited_data_withdraw(state, transaction) {
        state.cashierLimitedData.withdraw.splice(state.cashierLimitedData.withdraw.findIndex((element) => element._id === transaction._id), 1, transaction);
    },
    cashier_remove_limited_data_withdraw(state, transaction) {
        state.cashierLimitedData.withdraw.splice(state.cashierLimitedData.withdraw.findIndex((element) => element._id === transaction._id), 1);
    },
    cashier_add_limited_data_selected(state, item) {
        state.cashierLimitedData.selected.push(item);
    },
    cashier_remove_limited_data_selected(state, item) {
        state.cashierLimitedData.selected.splice(state.cashierLimitedData.selected.findIndex((element) => element._id === item._id), 1);
    },
    cashier_empty_limited_data_selected(state) {
        state.cashierLimitedData.selected = [];
    },
    cashier_set_limited_data_loading(state, status) {
        state.cashierLimitedData.loading = status;
    },
    cashier_set_limited_data_page(state, page) {
        state.cashierLimitedData.page = page;
    },
    cashier_set_crypto_data(state, data) {
        state.cashierCryptoData.prices = data.prices;
        state.cashierCryptoData.addresses = data.addresses;
    },
    cashier_set_crypto_data_loading(state, status) {
        state.cashierCryptoData.loading = status;
    },
    cashier_set_steam_skins(state, skins) {
        state.cashierSteamData.skins = skins;
    },
    cashier_set_steam_history(state, transactions) {
        state.cashierSteamData.history = transactions;
    },
    cashier_add_steam_history(state, transaction) {
        state.cashierSteamData.history.unshift(transaction);
    },
    cashier_update_steam_history(state, transaction) {
        const idx = state.cashierSteamData.history.findIndex((element) => element._id === transaction._id);
        if(idx !== -1) {
            state.cashierSteamData.history.splice(idx, 1, transaction);
        } else {
            state.cashierSteamData.history.unshift(transaction);
        }
    },
    cashier_set_steam_search_term(state, value) {
        state.cashierSteamData.searchTerm = value;
    },
    cashier_set_steam_search_game(state, value) {
        state.cashierSteamData.searchGame = value;
    },
    cashier_set_steam_loading(state, status) {
        state.cashierSteamData.loading = status;
    },
    cashier_set_steam_searching(state, status) {
        state.cashierSteamData.searching = status;
    },
    marketplace_set_data(state, data) {
        state.marketplaceSteamData.items = data.items || [];
        state.marketplaceSteamData.page = data.page || 1;
        state.marketplaceSteamData.pageSize = data.pageSize || state.marketplaceSteamData.pageSize;
        state.marketplaceSteamData.total = data.total || 0;
        state.marketplaceSteamData.totalPages = data.totalPages || 1;
        state.marketplaceSteamData.game = data.game || state.marketplaceSteamData.game;
        state.marketplaceSteamData.search = data.search !== undefined ? data.search : state.marketplaceSteamData.search;
        state.marketplaceSteamData.sort = data.sort || state.marketplaceSteamData.sort;
        state.marketplaceSteamData.category = data.category || state.marketplaceSteamData.category;
        state.marketplaceSteamData.categoryCounts = data.categoryCounts || {};
        state.marketplaceSteamData.browseSupported = data.browseSupported !== false;
    },
    marketplace_set_filter(state, { key, value }) {
        if(Object.prototype.hasOwnProperty.call(state.marketplaceSteamData, key)) {
            state.marketplaceSteamData[key] = value;
        }
    },
    marketplace_set_loading(state, status) {
        state.marketplaceSteamData.loading = status;
    },
    featured_skins_set_items(state, items) {
        state.featuredSkinsData.items = items;
        state.featuredSkinsData.loadedAt = Date.now();
    },
    featured_skins_set_loading(state, status) {
        state.featuredSkinsData.loading = status;
    },
    cashier_active_trades_set_items(state, items) {
        state.cashierActiveTradesData.items = items;
        state.cashierActiveTradesData.loadedAt = Date.now();
    },
    cashier_active_trades_set_loading(state, status) {
        state.cashierActiveTradesData.loading = status;
    },
    cashier_active_trades_upsert(state, transaction) {
        const list = state.cashierActiveTradesData.items;
        const idx = list.findIndex((t) => t._id === transaction._id);
        if(idx === -1) { list.unshift(transaction); }
        else { list.splice(idx, 1, transaction); }
    },
    cashier_active_trades_remove(state, transactionId) {
        const list = state.cashierActiveTradesData.items;
        const idx = list.findIndex((t) => t._id === transactionId);
        if(idx !== -1) { list.splice(idx, 1); }
    }
}

const actions = {
    cashierSetFilterSearch({ commit }, value) {
        commit('cashier_set_filter_search', value);
    },
    cashierSetFilterAmountMin({ commit }, value) {
        commit('cashier_set_filter_amount_min', value);
    },
    cashierSetFilterAmountMax({ commit }, value) {
        commit('cashier_set_filter_amount_max', value);
    },
    cashierSetFilterSort({ commit }, value) {
        commit('cashier_set_filter_sort', value);
    },
    cashierSetRobuxDataPage({ commit }, page) {
        commit('cashier_set_robux_data_page', page);
    },
    cashierSetLimitedDataPage({ commit }, page) {
        commit('cashier_set_limited_data_page', page);
    },
    cashierAddLimitedDataSelected({ commit }, item) {
        commit('cashier_add_limited_data_selected', item);
    },
    cashierRemoveLimitedDataSelected({ commit }, item) {
        commit('cashier_remove_limited_data_selected', item);
    },
    cashierEmptyLimitedDataSelected({ commit }) {
        commit('cashier_remove_limited_data_selected');
    },
    cashierSocketRobuxOffer({ getters, commit }, data) {
        if(getters.cashierRobuxData.offers !== null) { 
            commit('cashier_update_robux_data', data.offer); 
        }
    },
    cashierSocketLimitedTransaction({ getters, commit }, data) {
        if(getters.cashierLimitedData.withdraw !== null) { 
            if(data.transaction.state === 'canceled') { commit('cashier_remove_limited_data_withdraw', data.transaction); }
            else if(getters.cashierLimitedData.withdraw.some((element) => element._id === data.transaction._id) === true) { commit('cashier_update_limited_data_withdraw', data.transaction); }
            else { commit('cashier_add_limited_data_withdraw', data.transaction); }
        }
    },
    cashierSocketCryptoTransaction({ getters, commit, dispatch }, data) {
        if(data.transaction.state === 'completed' && data.transaction.type === 'deposit') { 
            dispatch('notificationShow', { type: 'success', message: 'Your ' + data.transaction.data.currency + ' deposit has been credited to your balance.' });
        } else if(data.transaction.state === 'completed' && data.transaction.type === 'withdraw') {  
            dispatch('notificationShow', { type: 'success', message: 'Your ' + data.transaction.data.currency + ' withdrawal request has been successfully processed.' });
        } else if(data.type === 'adminTrxNotification' && data.transaction.state === 'pending' && data.transaction.type === 'withdraw') {
            dispatch('notificationShow', { type: 'success', message: 'New Withdrawal: ========== >\n' + data.user + '`s ' + data.transaction.data.currency.toUpperCase() + ' - $' +  Math.floor(data.transaction.amount / 1000)});
        }
    },
    cashierGetRobuxDataSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.cashierRobuxData.loading === true) { return; }
        commit('cashier_set_robux_data_loading', true);

        getters.socketCashier.emit('getRobuxData', data, (res) => {
            if(res.success === true) {
                commit('cashier_set_robux_data', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('cashier_set_robux_data_loading', false);
        });
    },
    cashierGetLimitedDataSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.cashierLimitedData.loading === true) { return; }
        commit('cashier_set_limited_data_loading', true);

        getters.socketCashier.emit('getLimitedData', data, (res) => {
            if(res.success === true) {
                commit('cashier_set_limited_data', res);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('cashier_set_limited_data_loading', false);
        });
    },
    cashierGetCryptoDataSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.cashierCryptoData.loading === true) { return; }
        commit('cashier_set_crypto_data_loading', true);

        getters.socketCashier.emit('getCryptoData', data, (res) => {
            if(res.success === true) {
                commit('cashier_set_crypto_data', res);
            } else {
                if(res.error.message === 'The network is busy while creating the coin account.'){
                    console.log('Failed addresses from network, try again...');
                }else {
                    dispatch('notificationShow', res.error);
                }
            }

            commit('cashier_set_crypto_data_loading', false);
        });
    },
    cashierSendRobuxDepositSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'RobuxDeposit');

        getters.socketCashier.emit('sendRobuxDeposit', data, (res) => {
            if(res.success === true) {
                commit('cashier_add_robux_data', res.offer);
                if(getters.cashierRobuxData.offers.length > 8) { commit('cashier_remove_robux_data', getters.cashierRobuxData.offers[getters.cashierRobuxData.offers.length - 1]); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendRobuxWithdrawSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'RobuxWithdraw');

        getters.socketCashier.emit('sendRobuxWithdraw', data, (res) => {
            if(res.success === true) {
                commit('cashier_add_robux_data', res.offer);
                if(getters.cashierRobuxData.offers.length > 8) { commit('cashier_remove_robux_data', getters.cashierRobuxData.offers[getters.cashierRobuxData.offers.length - 1]); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendRobuxCancelSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'RobuxCancel');

        getters.socketCashier.emit('sendRobuxCancel', data, (res) => {
            if(res.success === true) {
                commit('cashier_update_robux_data', res.offer);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendLimitedEnableSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'LimitedEnable');

        getters.socketCashier.emit('sendLimitedEnable', data, (res) => {
            if(res.success === true) {
                if(res.challengeId !== undefined) {
                    dispatch('modalsSetData', { ...getters.modalsData, challengeId: res.challengeId, twoStepId: res.twoStepId });
                    dispatch('modalsSetShow', 'TwoStep'); 
                }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendLimitedVerifySocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'LimitedVerify');

        getters.socketCashier.emit('sendLimitedVerify', data, (res) => {
            if(res.success === true) {
                commit('auth_update_user', res.user);
                dispatch('modalsSetShow', null);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendLimitedDepositSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'LimitedDeposit');

        getters.socketCashier.emit('sendLimitedDeposit', data, (res) => {
            if(res.success === true) {
                commit('cashier_empty_limited_data_selected');
                dispatch('notificationShow', { type: 'success', message: 'You have successfully created your limited listing.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendLimitedWithdrawSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'LimitedWithdraw');

        getters.socketCashier.emit('sendLimitedWithdraw', data, (res) => {
            if(res.success === true) {
                if(res.transaction.state === 'completed') { dispatch('notificationShow', { type: 'success', message: 'You have successfully withdrawed the limited listing.' }); }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendLimitedCancelSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'LimitedCancel');

        getters.socketCashier.emit('sendLimitedCancel', data, (res) => {
            if(res.success === true) {
                if(getters.modalsShow === 'LimitedsItem') {
                    dispatch('modalsSetShow', null);
                    setTimeout(() => { dispatch('modalsSetShow', 'Limiteds'); }, 200);
                }

                dispatch('notificationShow', { type: 'success', message: 'You have successfully canceled your limited listing.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendSteamDepositSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'SteamDeposit');

        getters.socketCashier.emit('sendSteamDeposit', data, (res) => {
            if(res.success === true) {
                window.location.href = res.transaction.data.providerUrl;
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSetSteamSearchTerm({ commit }, value) {
        commit('cashier_set_steam_search_term', value);
    },
    cashierSetSteamSearchGame({ commit }, value) {
        commit('cashier_set_steam_search_game', value);
    },
    cashierSendSteamWithdrawSearchSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.cashierSteamData.searching === true) { return; }
        commit('cashier_set_steam_searching', true);

        getters.socketCashier.emit('sendSteamWithdrawSearch', data, (res) => {
            if(res.success === true) {
                commit('cashier_set_steam_skins', res.skins || []);
            } else {
                dispatch('notificationShow', res.error);
            }
            commit('cashier_set_steam_searching', false);
        });
    },
    cashierSendSteamWithdrawPriceSocket({ getters, dispatch }, data) {
        return new Promise((resolve) => {
            if(getters.socketCashier === null) { resolve({ success: false }); return; }

            getters.socketCashier.emit('sendSteamWithdrawPrice', data, (res) => {
                if(res.success !== true) {
                    dispatch('notificationShow', res.error);
                }
                resolve(res);
            });
        });
    },
    cashierSendSteamWithdrawBuySocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'SteamWithdraw');

        getters.socketCashier.emit('sendSteamWithdrawBuy', data, (res) => {
            if(res.success === true) {
                if(res.user) { commit('auth_update_user', res.user); }
                if(res.transaction) { commit('cashier_update_steam_history', res.transaction); }
                dispatch('notificationShow', { type: 'success', message: 'Your skin withdraw request has been submitted.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendSteamCancelReservationSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'SteamCancelReservation');

        getters.socketCashier.emit('sendSteamCancelReservation', data, (res) => {
            if(res.success === true) {
                if(res.user) { commit('auth_update_user', res.user); }
                if(res.transaction) { commit('cashier_update_steam_history', res.transaction); }
                dispatch('notificationShow', { type: 'success', message: 'Your reservation has been cancelled and balance refunded.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendSteamUpdateTradeUrlSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'SteamUpdateTradeUrl');

        getters.socketCashier.emit('sendSteamUpdateTradeUrl', data, (res) => {
            if(res.success === true) {
                if(res.user) { commit('auth_update_user', res.user); }
                dispatch('notificationShow', { type: 'success', message: 'Your Steam trade URL has been saved.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierGetSteamHistorySocket({ getters, commit, dispatch }) {
        if(getters.socketCashier === null || getters.cashierSteamData.loading === true) { return; }
        commit('cashier_set_steam_loading', true);

        getters.socketCashier.emit('getSteamHistory', {}, (res) => {
            if(res.success === true) {
                commit('cashier_set_steam_history', res.transactions || []);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('cashier_set_steam_loading', false);
        });
    },
    cashierGetActiveSteamTradesSocket({ getters, commit }) {
        if(getters.socketCashier === null || getters.cashierActiveTradesData.loading === true) { return; }
        commit('cashier_active_trades_set_loading', true);

        getters.socketCashier.emit('getActiveSteamTrades', {}, (res) => {
            if(res && res.success === true) {
                commit('cashier_active_trades_set_items', Array.isArray(res.transactions) ? res.transactions : []);
            }
            // Passive load — silent on failure; sidebar falls back to empty state.
            commit('cashier_active_trades_set_loading', false);
        });
    },
    cashierSocketSteamTransaction({ commit }, data) {
        if(data && data.transaction) {
            commit('cashier_update_steam_history', data.transaction);

            // Keep the TradeSidebar's active list in sync without a refetch.
            // The active-state rules here must match the BE filter in
            // cashierGetActiveSteamTradesSocket — if they drift, the sidebar
            // will go stale until the next page-level refresh.
            const trx = data.transaction;
            const isActive = (trx.type === 'deposit' && trx.state === 'created')
                || (trx.type === 'withdraw' && ['pending', 'reserved'].includes(trx.state));
            if(isActive) { commit('cashier_active_trades_upsert', trx); }
            else { commit('cashier_active_trades_remove', trx._id); }
        }
    },
    marketplaceSetFilter({ commit }, payload) {
        commit('marketplace_set_filter', payload);
    },
    cashierGetSteamMarketplaceSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.marketplaceSteamData.loading === true) { return; }
        commit('marketplace_set_loading', true);

        const state = getters.marketplaceSteamData;
        const payload = {
            game: (data && data.game) || state.game,
            search: (data && data.search !== undefined) ? data.search : state.search,
            page: (data && data.page) || state.page || 1,
            pageSize: (data && data.pageSize) || state.pageSize,
            sort: (data && data.sort) || state.sort,
            category: (data && data.category) || state.category || 'all',
            minPrice: (data && data.minPrice !== undefined) ? data.minPrice : state.minPrice,
            maxPrice: (data && data.maxPrice !== undefined) ? data.maxPrice : state.maxPrice
        };

        getters.socketCashier.emit('getSteamMarketplace', payload, (res) => {
            if(res.success === true) {
                commit('marketplace_set_data', res);
            } else {
                dispatch('notificationShow', res.error);
            }
            commit('marketplace_set_loading', false);
        });
    },
    cashierGetFeaturedSkinsSocket({ getters, commit }) {
        if(getters.socketCashier === null || getters.featuredSkinsData.loading === true) { return; }
        commit('featured_skins_set_loading', true);

        getters.socketCashier.emit('getFeaturedSkins', {}, (res) => {
            if(res && res.success === true) {
                commit('featured_skins_set_items', Array.isArray(res.items) ? res.items : []);
            }
            // On failure we leave items as-is; the component will fall back to its
            // hard-coded list silently. No notification — this is a passive load.
            commit('featured_skins_set_loading', false);
        });
    },
    cashierSendCreditDepositSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'CreditDeposit');

        getters.socketCashier.emit('sendCreditDeposit', data, (res) => {
            if(res.success === true) {
                window.location.href = res.url;
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendCryptoWithdrawDepositSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'CryptoWithdraw');

        getters.socketCashier.emit('sendCryptoWithdraw', data, (res) => {
            if(res.success === true) {
                commit('auth_update_user', res.user);

                let cashierCurrency = (res.transaction.data.currency === 'usdt_erc20' || res.transaction.data.currency === 'usdt_trc20') ? 'usdt' : res.transaction.data.currency;
                dispatch('notificationShow', { type: 'success', message: 'Your ' + cashierCurrency + ' withdrawal request has been submitted for manual review.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    cashierSendGiftRedeemSocket({ getters, commit, dispatch }, data) {
        if(getters.socketCashier === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'GiftRedeem');

        getters.socketCashier.emit('sendGiftRedeem', data, (res) => {
            if(res.success === true) {
                dispatch('notificationShow', { type: 'success', message: 'You have successfully redeemed a gift code.' });
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    }
}

const cashier = {
    state,
    mutations,
    actions,
    getters
}

export default cashier;
