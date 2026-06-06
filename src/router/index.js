import Vue from "vue";
import VueRouter from "vue-router";

// Load vuex store
import store from "../store";

// Eager landing route — keeps first paint snappy
import Home from "../views/Home";

// Lazy-loaded route views. Splitting these dramatically reduces dev cold-start
// because webpack only compiles a route when it's first navigated to.
const Crash = () => import(/* webpackChunkName: "group-games" */ "../views/Crash");
const Roll = () => import(/* webpackChunkName: "group-games" */ "../views/Roll");
const Roulette = () => import(/* webpackChunkName: "group-games" */ "../views/Roulette");
const Blackjack = () => import(/* webpackChunkName: "group-blackjack" */ "../views/blackjack/Blackjack");
const BlackjackOverview = () => import(/* webpackChunkName: "group-blackjack" */ "../views/blackjack/BlackjackOverview");
const BlackjackTables = () => import(/* webpackChunkName: "group-blackjack" */ "../views/blackjack/BlackjackTables");
const BlackjackTable = () => import(/* webpackChunkName: "group-blackjack" */ "../views/blackjack/BlackjackTable");
const Mines = () => import(/* webpackChunkName: "group-games" */ "../views/Mines");
const Towers = () => import(/* webpackChunkName: "group-games" */ "../views/Towers");
const Unbox = () => import(/* webpackChunkName: "group-unbox" */ "../views/unbox/Unbox");
const UnboxOverview = () => import(/* webpackChunkName: "group-unbox" */ "../views/unbox/UnboxOverview");
const UnboxBox = () => import(/* webpackChunkName: "group-unbox" */ "../views/unbox/UnboxBox");
const Battles = () => import(/* webpackChunkName: "group-battles" */ "../views/battles/Battles");
const BattlesOverview = () => import(/* webpackChunkName: "group-battles" */ "../views/battles/BattlesOverview");
const BattlesGame = () => import(/* webpackChunkName: "group-battles" */ "../views/battles/BattlesGame");
const BattlesCreate = () => import(/* webpackChunkName: "group-battles" */ "../views/battles/BattlesCreate");
const Upgrader = () => import(/* webpackChunkName: "group-games" */ "../views/Upgrader");
const Plinko = () => import(/* webpackChunkName: "group-games" */ "../views/Plinko");
const Leaderboard = () => import(/* webpackChunkName: "group-misc" */ "../views/Leaderboard");
const FairOverView = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairOverView.vue");
const Fair = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/Fair.vue");
const FairBlackjack = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairBlackjack.vue");
const FairCrash = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairCrash.vue");
const FairMines = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairMines.vue");
const FairBattles = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairBattles.vue");
const FairCases = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairCases.vue");
const FairPlinko = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairPlinko.vue");
const FairRoulette = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairRoulette.vue");
const FairTowers = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairTowers.vue");
const FairUpgrader = () => import(/* webpackChunkName: "group-fair" */ "../views/fair/FairUpgrader.vue");
const Faq = () => import(/* webpackChunkName: "group-misc" */ "../views/Faq.vue");
const Terms = () => import(/* webpackChunkName: "group-misc" */ "../views/Terms.vue");
const Privacy = () => import(/* webpackChunkName: "group-misc" */ "../views/Privacy.vue");
const Affiliate = () => import(/* webpackChunkName: "group-misc" */ "../views/Affiliate.vue");
const Rewards = () => import(/* webpackChunkName: "group-misc" */ "../views/Rewards.vue");
const Marketplace = () => import(/* webpackChunkName: "group-misc" */ "../views/Marketplace.vue");
const Cashier = () => import(/* webpackChunkName: "group-user" */ "../views/cashier/Cashier");
const Deposit = () => import(/* webpackChunkName: "group-user" */ "../views/deposit/Deposit");
const DepositCrypto = () => import(/* webpackChunkName: "group-user" */ "../views/deposit/DepositCrypto");
const DepositDLS = () => import(/* webpackChunkName: "group-user" */ "../views/deposit/DepositDLS");

const Withdraw = () => import(/* webpackChunkName: "group-user" */ "../views/withdraw/Withdraw");
const WithdrawDLS = () => import(/* webpackChunkName: "group-user" */ "../views/withdraw/WithdrawDLS");
const WithdrawCrypto = () => import(/* webpackChunkName: "group-user" */ "../views/withdraw/WithdrawCrypto");

const Profile = () => import(/* webpackChunkName: "group-user" */ "../views/profile/Profile");
const ProfileOverview = () => import(/* webpackChunkName: "group-user" */ "../views/profile/ProfileOverview");
const ProfileSettings = () => import(/* webpackChunkName: "group-user" */ "../views/profile/ProfileSettings");
const ProfileBets = () => import(/* webpackChunkName: "group-user" */ "../views/profile/ProfileBets");
const ProfileTransactions = () => import(/* webpackChunkName: "group-user" */ "../views/profile/ProfileTransactions");
const Admin = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/Admin");
const AdminDashboard = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminDashboard");
const AdminUsers = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminUsers");
const AdminAffiliates = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminAffiliates");
const AdminPromo = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminPromo");
const AdminCashier = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminCashier");
const AdminBoxes = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminBoxes");
const AdminItems = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminItems");
const AdminRain = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminRain");
const AdminLeaderboards = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminLeaderboards");
const AdminFilter = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminFilter");
const AdminStats = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminStats");
const AdminCryptoTransactions = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminCryptoTransactions");
const AdminSettings = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminSettings");
const AdminControl = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminControl");
const AdminLuck = () => import(/* webpackChunkName: "group-admin" */ "../views/admin/AdminLuck");
const Streammer = () => import(/* webpackChunkName: "group-admin" */ "../views/streammer/Admin");
const StreammerDashboard = () => import(/* webpackChunkName: "group-admin" */ "../views/streammer/AdminDashboard");
const StreammerUsers = () => import(/* webpackChunkName: "group-admin" */ "../views/streammer/AdminUsers");
Vue.use(VueRouter);

const routes = [
  {
    path: "/",
    name: "Home",
    component: Home,
  },
  {
    path: "/crash",
    name: "Crash",
    component: Crash,
  },
  // {
  //   path: "/deposit",
  //   component: Deposit,
  //   meta: {
  //     auth: true,
  //   },
  //   children: [
  //     {
  //       path: "crypto",
  //       name: "DepositCrypto",
  //       component: DepositCrypto,
  //     },
  //     // {
  //     //   path: "dls",
  //     //   name: "DepositDLS",
  //     //   component: DepositDLS,
  //     // },
  //   ],
  // },
  // {
  //   path: "/withdraw",
  //   component: Withdraw,
  //   meta: {
  //     auth: true,
  //   },
  //   children: [
  //     {
  //       path: "crypto",
  //       name: "WithdrawCrypto",
  //       component: WithdrawCrypto,
  //     },
  //     // {
  //     //   path: "dls",
  //     //   name: "WithdrawDLS",
  //     //   component: WithdrawDLS,
  //     // },
  //   ],
  // },
  {
    path: "/slide",
    name: "Slide",
    component: Roll,
  },
  {
    path: "/roulette",
    name: "Roulette",
    component: Roulette,
  },
  {
    path: "/blackjack",
    component: Blackjack,
    children: [
      {
        path: "",
        name: "BlackjackOverview",
        component: BlackjackOverview,
      },
      {
        path: "tables",
        name: "BlackjackTables",
        component: BlackjackTables,
      },
      {
        path: "table/:tableId",
        name: "BlackjackTable",
        component: BlackjackTable,
      },
    ],
  },
  {
    path: "/mines",
    name: "Mines",
    component: Mines,
  },
  {
    path: "/towers",
    name: "Towers",
    component: Towers,
  },
  {
    path: "/cases",
    component: Unbox,
    children: [
      {
        path: "",
        name: "UnboxOverview",
        component: UnboxOverview,
      },
      {
        path: ":boxId",
        name: "UnboxBox",
        component: UnboxBox,
      },
    ],
  },
  {
    path: "/battles",
    component: Battles,
    children: [
      {
        path: "",
        name: "BattlesOverview",
        component: BattlesOverview,
      },
      {
        path: "create",
        name: "BattlesCreate",
        meta: {
          auth: true,
        },
        component: BattlesCreate,
      },
      {
        path: ":gameId",
        name: "BattlesGame",
        component: BattlesGame,
      },
    ],
  },
  // {
  //   path: "/mbattles",
  //   component: MinesBattles,
  //   children: [
  //     {
  //       path: "",
  //       name: "MinesBattlesOverview",
  //       component: MinesBattlesOverview,
  //     },
  //     {
  //       path: "create",
  //       name: "MinesBattlesCreate",
  //       meta: {
  //         auth: true,
  //       },
  //       component: MinesBattlesCreate,
  //     },
  //     {
  //       path: ":gameId",
  //       name: "MinesBattlesGame",
  //       component: MinesBattlesGame,
  //     },
  //   ],
  // },
  {
    path: "/roll",
    name: "Roll",
    component: Roll,
  },
  // {
  //   path: "/upgrader",
  //   name: "Upgrader",
  //   component: Upgrader,
  // },
  {
    path: "/plinko",
    name: "Plinko",
    component: Plinko,
  },
  {
    path: "/profile",
    component: Profile,
    meta: {
      auth: true,
    },
    children: [
      {
        path: "",
        name: "ProfileOverview",
        component: ProfileOverview,
      },
      {
        path: "settings",
        name: "ProfileSettings",
        component: ProfileSettings,
      },
      {
        path: "bets",
        name: "ProfileBets",
        component: ProfileBets,
      },
      {
        path: "transactions",
        name: "ProfileTransactions",
        component: ProfileTransactions,
      },
    ],
  },
  {
    path: "/fair",
    component: Fair,
    meta: {
      auth: false,
    },
    children: [
      {
        path: "",
        name: "FairOverView",
        component: FairOverView,
      },
      {
        path: "crash",
        name: "FairCrash",
        component: FairCrash,
      },
      {
        path: "cases",
        name: "FairCases",
        component: FairCases,
      },
      {
        path: "battles",
        name: "FairBattles",
        component: FairBattles,
      },
      {
        path: "blackjack",
        name: "FairBlackjack",
        component: FairBlackjack,
      },
      {
        path: "mines",
        name: "FairMines",
        component: FairMines,
      },
      {
        path: "towers",
        name: "FairTowers",
        component: FairTowers,
      },
      {
        path: "plinko",
        name: "FairPlinko",
        component: FairPlinko,
      },
      // {
      //   path: "upgrader",
      //   name: "FairUpgrader",
      //   component: FairUpgrader,
      // },
      {
        path: "roulette",
        name: "FairRoulette",
        component: FairRoulette,
      },
    ],
  },
  {
    path: "/leaderboard",
    name: "Leaderboard",
    component: Leaderboard,
  },
  {
    path: "/affiliate",
    name: "Affiliate",
    component: Affiliate,
  },
  {
    path: "/rewards",
    name: "Rewards",
    component: Rewards,
  },
  {
    path: "/marketplace",
    name: "Marketplace",
    component: Marketplace,
  },
  {
    path: "/cashier",
    name: "Cashier",
    component: Cashier,
    meta: {
      auth: true,
    },
  },
  {
    path: "/faq",
    name: "Faq",
    component: Faq,
  },
  {
    path: "/terms",
    name: "Terms",
    component: Terms,
  },
  {
    path: "/privacy",
    name: "Privacy",
    component: Privacy,
  },
  {
    path: "/admin",
    component: Admin,
    meta: {
      auth: true,
      admin: true,
    },
    children: [
      {
        path: "",
        name: "AdminDashboard",
        component: AdminDashboard,
      },
      {
        path: "users",
        name: "AdminUsers",
        component: AdminUsers,
        meta: {
          auth: true,
          admin: true,
          // fulladmin: true,
        },
      },
      {
        path: "affiliates",
        name: "AdminAffiliates",
        component: AdminAffiliates,
        meta: {
          auth: true,
          admin: true,
          // fulladmin: true,
        },
      },
      {
        path: "promo",
        name: "AdminPromo",
        component: AdminPromo,
        meta: {
          auth: true,
          admin: true,
          // fulladmin: true,
        },
      },
      {
        path: "cashier",
        name: "AdminCashier",
        component: AdminCashier,
        meta: {
          fulladmin: true,
        },
      },
      {
        path: "boxes",
        name: "AdminBoxes",
        component: AdminBoxes,
        meta: {
          auth: true,
          admin: true,
          // fulladmin: true,
        },
      },
      {
        path: "items",
        name: "AdminItems",
        component: AdminItems,
        meta: {
          auth: true,
          admin: true,
          // fulladmin: true,
        },
      },
      {
        path: "rain",
        name: "AdminRain",
        component: AdminRain,
        meta: {
          auth: true,
          admin: true,
        },
      },
      {
        path: "leaderboard",
        name: "AdminLeaderboard",
        component: AdminLeaderboards,
        meta: {
          auth: true,
          admin: true,
        },
      },
      {
        path: "filter",
        name: "AdminFilter",
        component: AdminFilter,
        meta: {
          auth: true,
          admin: true,
        },
      },
      {
        path: "stats",
        name: "AdminStats",
        component: AdminStats,
        meta: {
          auth: true,
          admin: true,
        },
      },
      {
        path: "transactions",
        name: "AdminTransactions",
        component: AdminCryptoTransactions,
        meta: {
          auth: true,
          admin: true,
        },
      },
      // Legacy path — keeps existing bookmarks working.
      {
        path: "cryptotransactions",
        redirect: { name: "AdminTransactions" },
      },
      {
        path: "settings",
        name: "AdminSettings",
        component: AdminSettings,
        meta: {
          auth: true,
          admin: true,
        },
      },
      // {
      //   path: "luck",
      //   name: "AdminLuck",
      //   component: AdminLuck,
      //   meta: {
      //     fulladmin: true,
      //   },
      // },
      // {
      //     path: "control",
      //     name: "AdminControl",
      //     component: AdminControl,
      //     meta: {
      //       fulladmin: true,
      //     },
      // },
    ],
  },
  // {
  //   path: "/manage",
  //   component: Streammer,
  //   meta: {
  //     auth: true,
  //     mod: true,
  //     partner: true,
  //   },
  //   children: [
  //     {
  //       path: "",
  //       name: "StreammerDashboard",
  //       component: StreammerDashboard,
  //     },
  //     {
  //       path: "users",
  //       name: "StreammerUsers",
  //       component: StreammerUsers,
  //       meta: {
  //         mod: true,
  //         partner: true,
  //       },
  //     },
  //   ],
  // },
  {
    path: "/verify",
    beforeEnter: (to, from, next) => {
      const data = { userId: to.query.userId, token: to.query.token };
      store.dispatch("authSendCredentialsVerify", data);

      next("/");
    },
  },
  {
    path: "/steam-success",
    beforeEnter: (to, from, next) => {
      store.dispatch("authConsumeOAuthRedirect", {
        token: to.query.token,
        error: to.query.error,
        provider: "Steam",
      });
      next("/");
    },
  },
  {
    path: "/google-success",
    beforeEnter: (to, from, next) => {
      store.dispatch("authConsumeOAuthRedirect", {
        token: to.query.token,
        error: to.query.error,
        provider: "Google",
      });
      next("/");
    },
  },
  {
    path: "/reset",
    beforeEnter: (to, from, next) => {
      store.dispatch("modalsSetData", {
        userId: to.query.userId,
        token: to.query.token,
      });
      store.dispatch("modalsSetShow", "Reset");

      next("/");
    },
  },
];

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
});

router.beforeEach(async function (to, from, next) {
  if (store.getters.authToken !== null && store.getters.authUser.user === null && store.getters.authUser.loading === false) {
    await store.dispatch("authGetUser");
  }

  const affiliateCode = to.query.a !== undefined ? to.query.a : localStorage.getItem("affiliate-code") !== null ? localStorage.getItem("affiliate-code") : null;
  if (affiliateCode !== null) {
    if (store.getters.authUser.user !== null) {
      localStorage.removeItem("affiliate-code");
      // store.dispatch("modalsSetData", { code: affiliateCode });
      // store.dispatch("modalsSetShow", "Claim");
    } else {
      localStorage.setItem("affiliate-code", affiliateCode);
    }
  }

  if (to.matched.some((record) => record.meta.auth) && store.getters.authUser.user === null) {
    next(false);
  } else if (to.matched.some((record) => record.meta.admin) && (store.getters.authUser.user === null || store.getters.authUser.user.rank !== "admin")) {
    next(false);
  } else if (to.matched.some((record) => record.meta.fulladmin) && (store.getters.authUser.user === null || store.getters.authUser.user.fullrank !== "fulladmin")) {
    next(false);
  } else if ((to.matched.some((record) => record.meta.mod) || to.matched.some((record) => record.meta.partner)) && (store.getters.authUser.user === null || (store.getters.authUser.user.rank !== "mod" && store.getters.authUser.user.rank !== "partner"))) {
    next(false);
  } else {
    next();
  }
});

export default router;
