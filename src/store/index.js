import Vue from "vue";
import Vuex from "vuex";

import modals from "./modules/modals";
import notifications from "./modules/notifications";
import sound from "./modules/sound";
import socket from "./modules/socket";
import auth from "./modules/auth";
import general from "./modules/general";
import user from "./modules/user";
import chat from "./modules/chat";
import rain from "./modules/rain";
import crash from './modules/crash';
import roll from "./modules/roll";
import blackjack from "./modules/blackjack";
import mines from "./modules/mines";
import minesbattle from "./modules/minesbattle";
import towers from "./modules/towers";
import unbox from "./modules/unbox";
import battles from "./modules/battles";
import upgrader from "./modules/upgrader";
import plinko from "./modules/plinko";
import roulette from "./modules/roulette";
import cashier from "./modules/cashier";
import rakeback from "./modules/rakeback";
import affiliates from "./modules/affiliates";
import leaderboard from "./modules/leaderboard";
import admin from "./modules/admin";
import streammer from "./modules/streammer";

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    modals,
    notifications,
    sound,
    socket,
    auth,
    general,
    user,
    chat,
    rain,
    crash,
    roll,
    blackjack,
    mines,
    minesbattle,
    towers,
    unbox,
    battles,
    upgrader,
    plinko,
    roulette,
    cashier,
    rakeback,
    affiliates,
    leaderboard,
    admin,
    streammer,
  },
});
