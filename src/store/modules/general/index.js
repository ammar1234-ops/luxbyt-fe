const state = {
  adminUnreadStats: {
    usersNumber: 0,
    unreadUsers: 0,
    depositsNumber: 0,
    unreadDeposits: 0,
    withdrawsNumber: 0,
    unreadWithdraws: 0,
  },

  generalSidebarMobile: null,
  generalSettings: null,
  generalTimeDiff: null,
  generalBets: {
    bets: null,
    loading: false,
  },
  generalRain: {
    site: null,
    active: null,
  },
  generalUserInfo: {
    data: null,
    loading: false,
  },
  //new
  generalSidebarMobileShow: false,
  generalSidebarDesktopShow: false,
  generalChatMobileShow: false,
  generalChatDesktopShow: false,
};

const getters = {
  adminUnreadStats: (state) => state.adminUnreadStats,
  generalSidebarMobile: (state) => state.generalSidebarMobile,
  generalSettings: (state) => state.generalSettings,
  generalTimeDiff: (state) => state.generalTimeDiff,
  generalBets: (state) => state.generalBets,
  generalRain: (state) => state.generalRain,
  generalUserInfo: (state) => state.generalUserInfo,
  //new
  generalSidebarMobileShow: (state) => state.generalSidebarMobileShow,
  generalSidebarDesktopShow: (state) => state.generalSidebarDesktopShow,
  generalChatMobileShow: (state) => state.generalChatMobileShow,
  generalChatDesktopShow: (state) => state.generalChatDesktopShow,
};

const mutations = {
  //new
  set_admin_unread_stats(state, data) {

    if (data.usersNumber !== undefined && data.usersNumber !== null) {
      state.adminUnreadStats.usersNumber = data.usersNumber;
    }
    if (data.unreadUsers !== undefined && data.unreadUsers !== null) {
      state.adminUnreadStats.unreadUsers = data.unreadUsers;
    }
    if (data.depositsNumber !== undefined && data.depositsNumber !== null) {
      state.adminUnreadStats.depositsNumber = data.depositsNumber;
    }
    if (data.unreadDeposits !== undefined && data.unreadDeposits !== null) {
      state.adminUnreadStats.unreadDeposits = data.unreadDeposits;
    }
    if (data.withdrawsNumber !== undefined && data.withdrawsNumber !== null) {
      state.adminUnreadStats.withdrawsNumber = data.withdrawsNumber;
    }
    if (data.unreadWithdraws !== undefined && data.unreadWithdraws !== null) {
      state.adminUnreadStats.unreadWithdraws = data.unreadWithdraws;
    }
  },

  general_set_sidebar_mobile_show(state, value) {
    state.generalSidebarMobileShow = value;
  },
  general_set_sidebar_desktop_show(state, value) {
    state.generalSidebarDesktopShow = value;
  },
  general_set_chat_mobile_show(state, value) {
    state.generalChatMobileShow = value;
  },
  general_set_chat_desktop_show(state, value) {
    state.generalChatDesktopShow = value;
  },

  //original
  general_set_sidebar_mobile(state, value) {
    state.generalSidebarMobile = value;
  },
  general_set_settings(state, settings) {
    state.generalSettings = settings;
  },
  general_set_time_diff(state, time) {
    state.generalTimeDiff = time - new Date().getTime();
  },
  general_set_bets(state, bets) {
    state.generalBets.bets = bets;
  },
  general_add_bets_all(state, bet) {
    state.generalBets.bets.all.unshift(bet);
    state.generalBets.bets.all.sort((a, b) => {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  },
  general_remove_bets_all(state) {
    state.generalBets.bets.all.pop();
  },
  general_add_bets_whale(state, bet) {
    state.generalBets.bets.whale.unshift(bet);
    state.generalBets.bets.whale.sort((a, b) => {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  },
  general_remove_bets_whale(state) {
    state.generalBets.bets.whale.pop();
  },
  general_add_bets_lucky(state, bet) {
    state.generalBets.bets.lucky.unshift(bet);
    state.generalBets.bets.lucky.sort((a, b) => {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  },
  general_remove_bets_lucky(state) {
    state.generalBets.bets.lucky.pop();
  },
  general_add_bets_my(state, bet) {
    state.generalBets.bets.my.unshift(bet);
    state.generalBets.bets.my.sort((a, b) => {
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
  },
  general_remove_bets_my(state) {
    state.generalBets.bets.my.pop();
  },
  general_set_bets_loading(state, status) {
    state.generalBets.loading = status;
  },
  general_set_rain_site(state, rain) {
    state.generalRain.site = rain;
  },
  general_set_rain_active(state, rain) {
    state.generalRain.active = rain;
  },
  general_set_user_info_data(state, user) {
    state.generalUserInfo.data = user;
  },
  general_set_user_info_loading(state, status) {
    state.generalUserInfo.loading = status;
  },
};

const actions = {
  //new
  generalSetSidebarDesktopShow({ commit }, value) {
    commit("general_set_sidebar_desktop_show", value);
  },
  generalSetSidebarMobileShow({ commit }, value) {
    commit("general_set_sidebar_mobile_show", value);
  },
  generalSetChatMobileShow({ commit }, value) {
    commit("general_set_chat_mobile_show", value);
  },
  generalSetChatDesktopShow({ commit }, value) {
    commit("general_set_chat_desktop_show", value);
  },
  //original
  generalSetSidebarMobile({ commit }, value) {
    // console.log("always this is called3")
    commit("general_set_sidebar_mobile", value);
  },
  generalClearRainActive({ commit }) {
    // console.log("always this is called4")
    commit("general_set_rain_active", null);
  },
  generalSetUserInfoData({ commit }, user) {
    // console.log("always this is called2")
    commit("general_set_user_info_data", user);
  },
  generalSocketInit({ commit }, data) {
    commit("general_set_settings", data.settings);
    commit("general_set_time_diff", data.time);
    commit('general_set_rain_site', data.rains.site);
    commit('general_set_rain_active', data.rains.active);
  },

  generalSocketAdminUnreadStats({ commit }, data) {
    commit("set_admin_unread_stats", data);
  },

  generalSocketBet({ getters, commit }, data) {
    // console.log("always this is called5")
    if (getters.generalBets.bets !== null) {
      commit("general_add_bets_all", data.bet);
      if (getters.generalBets.bets.all.length >= 15) {
        commit("general_remove_bets_all");
      }

      if (data.bet.payout >= 10000000) {
        commit("general_add_bets_whale", data.bet);
        if (getters.generalBets.bets.whale.length >= 15) {
          commit("general_remove_bets_whale");
        }
      }

      if (data.bet.payout >= 10 && data.bet.multiplier >= 500) {
        commit("general_add_bets_lucky", data.bet);
        if (getters.generalBets.bets.lucky.length >= 15) {
          commit("general_remove_bets_lucky");
        }
      }

      if (
        getters.authUser.user !== null &&
        data.bet.user !== null &&
        getters.authUser.user._id === data.bet.user._id
      ) {
        commit("general_add_bets_my", data.bet);
        if (getters.generalBets.bets.my.length >= 15) {
          commit("general_remove_bets_my");
        }
      }
    }
  },
  generalSocketSettings({ commit }, data) {
    // console.log("always this is called6");
    commit("general_set_settings", data.settings);
  },
  generalSocketUser({ getters, commit }, data) {
    if (
      new Date(getters.authUser.user.updatedAt).getTime() <=
      new Date(data.user.updatedAt).getTime()
    ) {
      commit("auth_update_user", data.user);
    }
  },
  generalSocketRain({ getters, commit }, data) {
    // console.log("always this is called7")
    if (data.rain.type === "site") {
      commit("general_set_rain_site", data.rain);
    }

    if (data.rain.state === "running") {
      commit("general_set_rain_active", data.rain);
    }
  },
  generalGetBetsDataSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called8")
    if (
      getters.socketGeneral === null ||
      getters.generalBets.loading === true
    ) {
      return;
    }
    commit("general_set_bets_loading", true);
    getters.socketGeneral.emit("getBetsData", data, (res) => {
      if (res.success === true) {
        commit("general_set_bets", res.bets);
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("general_set_bets_loading", false);
    });
  },
  generalGetUserInfoSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called9")
    if (
      getters.socketGeneral === null ||
      getters.generalUserInfo.loading === true
    ) {
      return;
    }
    commit("general_set_user_info_loading", true);

    getters.socketGeneral.emit("getUserInfo", data, (res) => {
      if (res.success === true) {
        commit("general_set_user_info_data", res.user);
      } else {
        dispatch("notificationShow", res.error);
        if (
          ["ChatUser", "Tip", "Mute", "Ban"].includes(getters.modalsShow) ===
          true
        ) {
          dispatch("modalsSetShow", null);
        }
      }

      commit("general_set_user_info_loading", false);
    });
  },
  generalSendVaultDepositSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called10")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralVaultDeposit");

    getters.socketGeneral.emit("sendVaultDeposit", data, (res) => {
      if (res.success === true) {
        commit("auth_set_user", {
          ...getters.authUser.user,
          balance: res.user.balance,
          vault: res.user.vault,
        });
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendVaultWithdrawSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called11")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralVaultWithdraw");

    getters.socketGeneral.emit("sendVaultWithdraw", data, (res) => {
      if (res.success === true) {
        commit("auth_set_user", {
          ...getters.authUser.user,
          balance: res.user.balance,
          vault: res.user.vault,
        });
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendVaultLockSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called12")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralVaultLock");

    getters.socketGeneral.emit("sendVaultLock", data, (res) => {
      if (res.success === true) {
        commit("auth_set_user", {
          ...getters.authUser.user,
          balance: res.user.balance,
          vault: res.user.vault,
        });
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendPromoClaimSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called13")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralPromoClaim");

    getters.socketGeneral.emit("sendPromoClaim", data, (res) => {
      if (res.success === true) {
        dispatch("notificationShow", {
          type: "success",
          message: "You've successfully claimed a promo code.",
        });
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendRainCreateSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called14")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralRainCreate");

    getters.socketGeneral.emit("sendRainCreate", data, (res) => {
      if (res.success === false) {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendRainTipSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called15")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralRainTip");

    getters.socketGeneral.emit("sendRainTip", data, (res) => {
      if (res.success === false) {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
  generalSendRainJoinSocket({ getters, commit, dispatch }, data) {
    // console.log("always this is called16")
    if (getters.socketGeneral === null || getters.socketSendLoading !== null) {
      return;
    }
    commit("socket_set_send_loading", "GeneralRainJoin");

    getters.socketGeneral.emit("sendRainJoin", data, (res) => {
      if (res.success === true) {
        dispatch("notificationShow", {
          type: "success",
          message: "You've successfully joined the rain.",
        });
      } else {
        dispatch("notificationShow", res.error);
      }

      commit("socket_set_send_loading", null);
    });
  },
};

const general = {
  state,
  mutations,
  actions,
  getters,
};

export default general;
