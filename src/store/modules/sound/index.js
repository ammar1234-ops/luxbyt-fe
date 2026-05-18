const state = {
    soundVolume: localStorage.getItem('soundVolume') === null ? 0.6 : Number(localStorage.getItem('soundVolume')),
    soundDuels: localStorage.getItem('soundDuels') === null ? 1 : Number(localStorage.getItem('soundDuels')),
    soundMines: localStorage.getItem('soundMines') === null ? 1 : Number(localStorage.getItem('soundMines')),
    soundPlinko: localStorage.getItem('soundPlinko') === null ? 1 : Number(localStorage.getItem('soundPlinko')),
    soundTowers: localStorage.getItem('soundTowers') === null ? 1 : Number(localStorage.getItem('soundTowers')),
    soundBattles: localStorage.getItem('soundBattles') === null ? 1 : Number(localStorage.getItem('soundBattles')),
    soundRoulette: localStorage.getItem('soundRoulette') === null ? 1 : Number(localStorage.getItem('soundRoulette')),
    soundBlackjack: localStorage.getItem('soundBlackjack') === null ? 1 : Number(localStorage.getItem('soundBlackjack')),
    soundRoll: localStorage.getItem('soundRoll') === null ? 1 : Number(localStorage.getItem('soundRoll')),
    soundSuccess: new Audio(require('@/assets/sounds/success.mp3')),
    soundError: new Audio(require('@/assets/sounds/error.mp3')),
    soundExplosion: new Audio(require('@/assets/sounds/explosion.mp3')),
    soundTick: new Audio(require('@/assets/sounds/tick.mp3')),
    soundUnbox: new Audio(require('@/assets/sounds/unbox.mp3')),
    soundCash: new Audio(require('@/assets/sounds/cash.mp3')),
    soundMinesReveal: new Audio(require('@/assets/sounds/minesReveal.mp3')),
    soundClick: new Audio(require('@/assets/sounds/click.mp3')),
    soundPeg: new Audio(require('@/assets/sounds/peg.mp3')),
    soundWheel: new Audio(require('@/assets/sounds/wheel.mp3')),
    soundCard: new Audio(require('@/assets/sounds/card.mp3')),
}

const getters = {
    soundVolume: state => state.soundVolume,
    soundDuels: state => state.soundDuels,
    soundMines: state => state.soundMines,
    soundPlinko: state => state.soundPlinko,
    soundTowers: state => state.soundTowers,
    soundBattles: state => state.soundBattles,
    soundRoulette: state => state.soundRoulette,
    soundBlackjack: state => state.soundBlackjack,
    soundRoll: state => state.soundRoll,
    soundSuccess: state => state.soundSuccess,
    soundError: state => state.soundError,
    soundExplosion: state => state.soundExplosion,
    soundTick: state => state.soundTick,
    soundUnbox: state => state.soundUnbox,
    soundCash: state => state.soundCash,
    soundMinesReveal: state => state.soundMinesReveal,
    soundClick: state => state.soundClick,
    soundPeg: state => state.soundPeg,
    soundWheel: state => state.soundWheel,
    soundCard: state => state.soundCard,
}

const mutations = {
    sound_set_volume(state, value) {
        state.soundVolume = value;
    },
    sound_set_duels(state, value) {
        state.soundDuels = value;
    },
    sound_set_mines(state, value) {
        state.soundMines = value;
    },
    sound_set_plinko(state, value) {
        state.soundPlinko = value;
    },
    sound_set_towers(state, value) {
        state.soundTowers = value;
    },
    sound_set_battles(state, value) {
        state.soundBattles = value;
    },
    sound_set_roulette(state, value) {
        state.soundRoulette = value;
    },
    sound_set_blackjack(state, value) {
        state.soundBlackjack = value;
    },
    sound_set_roll(state, value) {
        state.soundRoll = value;
    }
}

const actions = {
    soundSetVolume({ commit }, value) {
        localStorage.setItem('soundVolume', value);
        commit('sound_set_volume', value);
    },
    soundSetDuels({ commit }, value) {
        commit('sound_set_duels', value);
        localStorage.setItem('soundDuels', value);
    },
    soundSetMines({ commit }, value) {
        commit('sound_set_mines', value);
        localStorage.setItem('soundMines', value);
    },
    soundSetPlinko({ commit }, value) {
        commit('sound_set_plinko', value);
        localStorage.setItem('soundPlinko', value);
    },
    soundSetTowers({ commit }, value) {
        commit('sound_set_towers', value);
        localStorage.setItem('soundTowers', value);
    },
    soundSetBattles({ commit }, value) {
        commit('sound_set_battles', value);
        localStorage.setItem('soundBattles', value);
    },
    soundSetRoulette({ commit }, value) {
        commit('sound_set_roulette', value);
        localStorage.setItem('soundRoulette', value);
    },
    soundSetBlackjack({ commit }, value) {
        commit('sound_set_blackjack', value);
        localStorage.setItem('soundBlackjack', value);
    },
    soundSetRoll({ commit }, value) {
        commit('sound_set_roll', value);
        localStorage.setItem('soundRoll', value);
    },
    soundPlayClick({ getters }) {
        if (getters.soundVolume <= 0) return;
        try {
            const audio = getters.soundClick.cloneNode();
            audio.volume = getters.soundVolume;
            audio.play().catch(() => { /* autoplay blocked, ignore */ });
        } catch (err) { /* ignore */ }
    }
}

const sound = {
    state,
    mutations,
    actions,
    getters
}

export default sound;
