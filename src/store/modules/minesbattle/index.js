const state = {
    minesBattleGame: null
}

const getters = {
    minesBattleGame: state => state.minesBattleGame
}

const mutations = {
    mines_set_game(state, game) {
        state.minesBattleGame = game;
    }
}

const actions = {
    minesBattleClearGame({ commit }) {
        commit('mines_set_game', null);
    },
    minesBattleSocketInit({ commit }, data) {
        commit('mines_set_game', data.game);
    },
    minesBattleSendBetSocket({ getters, commit, dispatch }, data) {
        if(getters.socketMinesBattle === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'MinesBet');

        getters.socketMinesBattle.emit('sendBet', data, (res) => {
            if(res.success === true) {
                commit('auth_update_user', res.user);
                commit('mines_set_game', res.game);
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    minesBattleSendRevealSocket({ getters, commit, dispatch }, data) {
        if(getters.socketMinesBattle === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'MinesReveal');

        getters.socketMinesBattle.emit('sendReveal', data, (res) => {
            if(res.success === true) {
                commit('mines_set_game', res.game);

                if(getters.soundMines === 1 && (res.game.state !== 'completed' || res.game.payout > 0)) {
                    getters.soundMinesReveal.volume = getters.soundVolume;
                    getters.soundMinesReveal.currentTime = 0;
                    getters.soundMinesReveal.play();              
                } else if(getters.soundMines === 1) {
                    getters.soundExplosion.volume = getters.soundVolume;
                    getters.soundExplosion.play();              
                }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    },
    minesBattleSendCashoutSocket({ getters, commit, dispatch }, data) {
        if(getters.socketMinesBattle === null || getters.socketSendLoading !== null) { return; }
        commit('socket_set_send_loading', 'MinesCashout');

        getters.socketMinesBattle.emit('sendCashout', data, (res) => {
            if(res.success === true) {
                commit('auth_update_user', res.user);
                commit('mines_set_game', res.game);
                if(getters.soundMines === 1) {           
                    getters.soundCash.volume = getters.soundVolume;
                    getters.soundCash.currentTime = 0;
                    getters.soundCash.play();              
                }
            } else {
                dispatch('notificationShow', res.error);
            }

            commit('socket_set_send_loading', null);
        });
    }
}

const mines = {
    state,
    mutations,
    actions,
    getters
}

export default mines;