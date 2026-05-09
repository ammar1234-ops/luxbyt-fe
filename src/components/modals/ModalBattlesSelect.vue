<template>
  <div class="modal-battles-select">
    <div class="content-title">SELECT CASES</div>
    <div class="select-filters">
      <div class="battles-filter-search">
        <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M19.2895 15.7606L15.9977 12.4688C16.5962 11.2718 16.9952 9.87531 16.9952 8.4788C16.9952 3.79052 13.2047 0 8.51641 0C3.82812 0 0.0375977 3.79052 0.0375977 8.4788C0.0375977 13.1671 3.82812 16.9576 8.51641 16.9576C9.91292 16.9576 11.3094 16.5586 12.5064 15.9601L15.7982 19.2519C16.7957 20.2494 18.292 20.2494 19.2895 19.2519C20.1872 18.2544 20.1872 16.7581 19.2895 15.7606ZM8.51641 14.9626C4.92538 14.9626 2.03261 12.0698 2.03261 8.4788C2.03261 4.88778 4.92538 1.99501 8.51641 1.99501C12.1074 1.99501 15.0002 4.88778 15.0002 8.4788C15.0002 12.0698 12.1074 14.9626 8.51641 14.9626Z">
          </path>
        </svg>
        <input v-on:input="battlesSetFilterSearch(battlesSearch)" v-model="battlesSearch" type="text"
          placeholder="Search for cases..." />
      </div>
      <BattlesFilterSortCases />
      <BattlesFilterPrice />

    </div>
    <div class="select-close">
      <button v-on:click="modalsSetShow(null)" aria-label="Close">
        <svg width="11" height="11" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
          <path fill-rule="evenodd" clip-rule="evenodd"
            d="M11.0005 1.22222L9.77827 0L5.50019 4.27808L1.22222 0.000111474L0 1.22233L4.27797 5.5003L0.000501987 9.77776L1.22272 11L5.50019 6.72252L9.77776 11.0001L11 9.77788L6.72241 5.5003L11.0005 1.22222Z">
          </path>
        </svg>
      </button>
    </div>
    <div class="select-content">
      <div class="content-list">
        <transition name="fade" mode="out-in">
          <div v-if="socketBattles.connected === false" class="content-loading" key="loading">
            <div class="loading-placeholder"></div>
            <div class="loading-placeholder"></div>
            <div class="loading-placeholder"></div>
          </div>
          <div v-else-if="
            battlesGetBoxes.length > 0 || battlesGetBoxes.length === 0
          " class="list-data" key="data">
            <BattlesBoxElement v-for="box of battlesGetBoxes" v-bind:key="box._id" v-bind:box="box" />
          </div>
          <div v-else class="content-empty" key="empty">
            There are no boxes.
          </div>
        </transition>
      </div>
    </div>
    <div class="battles-value-cases">
      <div class="battles-cases-count"><span>{{ battlesGetCount }}</span> Cases</div>
      <span class="battles-value"><img src="@/assets/img/coins.webp" alt="icon" />{{
        battlesFormatValue(battlesGetCost).split(".")[0] }}.{{
          battlesFormatValue(battlesGetCost).split(".")[1] }}</span>
    </div>
    <button class="button-accept" v-on:click="modalsSetShow(null)"><svg width="56" height="57" viewBox="0 0 56 57"
        fill="none" xmlns="http://www.w3.org/2000/svg">
        <g clip-path="url(#clip0_643_7280)">
          <path
            d="M54.7236 25.9313H54.5622V8.0823C54.5622 4.92591 51.9944 2.35797 48.838 2.35797H15.2836C14.8378 2.35797 14.4764 2.71931 14.4764 3.16526C14.4764 3.61121 14.8378 3.97255 15.2836 3.97255H48.838C51.104 3.97255 52.9476 5.81619 52.9476 8.0823V25.9313H52.6427V24.585C52.6427 23.8602 52.1087 23.2595 51.4138 23.1511V8.84902C51.4138 6.94403 49.8639 5.39403 47.9588 5.39403H7.99209C6.08699 5.39403 4.5371 6.94392 4.5371 8.84902V20.867C3.84219 20.9754 3.30819 21.5761 3.30819 22.3009V25.9313H3.00325V8.0823C3.00325 5.81619 4.84678 3.97255 7.1129 3.97255H11.6048C12.0506 3.97255 12.4121 3.61121 12.4121 3.16526C12.4121 2.71931 12.0506 2.35797 11.6048 2.35797H7.1129C3.9565 2.35808 1.38867 4.9258 1.38867 8.0823V25.9313H1.22721C0.781373 25.9313 0.419922 26.2926 0.419922 26.7386V30.8762C0.419922 31.3221 0.781373 31.6835 1.22721 31.6835H1.38824V46.5899C1.38824 49.7463 3.95618 52.3143 7.11257 52.3143H9.9101V53.1626C9.9101 53.6085 10.2716 53.9699 10.7174 53.9699H15.2382C15.6841 53.9699 16.0455 53.6085 16.0455 53.1626V52.3143H39.9055V53.1626C39.9055 53.6085 40.2669 53.9699 40.7127 53.9699H45.2336C45.6794 53.9699 46.0409 53.6085 46.0409 53.1626V52.3143H48.8385C51.9949 52.3143 54.5627 49.7464 54.5627 46.5899V38.5067C54.5627 38.0608 54.2013 37.6994 53.7554 37.6994C53.3096 37.6994 52.9481 38.0608 52.9481 38.5067V46.5899C52.9481 48.8561 51.1046 50.6997 48.8385 50.6997H46.0409V31.6835H52.9481V34.8279C52.9481 35.2739 53.3096 35.6352 53.7554 35.6352C54.2013 35.6352 54.5627 35.2739 54.5627 34.8279V31.6835H54.7238C55.1696 31.6835 55.531 31.3221 55.531 30.8762V26.7386C55.5309 26.2926 55.1695 25.9313 54.7236 25.9313ZM6.15168 8.84902C6.15168 7.8342 6.97727 7.00861 7.99209 7.00861H47.9589C48.9737 7.00861 49.7993 7.8342 49.7993 8.84902V23.1319H48.4911V19.7566C48.4911 18.9553 47.8393 18.3035 47.038 18.3035H43.7671L41.6819 16.2183V13.3367C41.6819 12.5354 41.0301 11.8836 40.2288 11.8836H31.9107C31.5499 11.8836 31.2038 12.0168 30.9359 12.2589L27.6644 15.2177H24.2425C24.0648 13.5661 22.6629 12.2756 20.9649 12.2756C19.2669 12.2756 17.865 13.5661 17.6873 15.2177H10.4264C9.62518 15.2177 8.97332 15.8695 8.97332 16.6708V20.8478H6.15168V8.84902ZM42.577 19.3967L40.7123 21.2615L38.8476 19.3967L40.7123 17.532L42.577 19.3967ZM22.6473 15.5727C22.6473 16.5003 21.8925 17.2551 20.9649 17.2551C20.0373 17.2551 19.2825 16.5003 19.2825 15.5727C19.2825 14.6449 20.0373 13.8902 20.9649 13.8902C21.8925 13.8903 22.6473 14.6449 22.6473 15.5727ZM4.92277 22.4624H9.13467C9.93594 22.4624 10.5878 21.8105 10.5878 21.0093V16.8323H17.9184C18.4143 18.027 19.5927 18.8696 20.9648 18.8696C22.3369 18.8696 23.5153 18.027 24.0112 16.8323H27.9754C28.1755 16.8323 28.3685 16.758 28.517 16.6237L31.9729 13.498H40.0675V15.8933L37.1351 18.8257C36.8198 19.1411 36.8198 19.6522 37.1351 19.9674L40.1415 22.9739C40.2991 23.1315 40.5058 23.2103 40.7123 23.2103C40.9189 23.2103 41.1255 23.1315 41.2831 22.9739L44.2896 19.9674C44.3055 19.9515 44.32 19.9347 44.3345 19.9178H46.8765V23.2932C46.8765 24.0944 47.5283 24.7463 48.3296 24.7463H51.0281V25.9311H32.2788C32.1307 25.7557 31.9095 25.6441 31.6621 25.6441H24.2888C24.0413 25.6441 23.8201 25.7557 23.672 25.9311H19.7411V21.6549C19.7411 21.209 19.3796 20.8476 18.9338 20.8476H14.9511C14.5053 20.8476 14.1439 21.209 14.1439 21.6549V25.9311H4.92277V22.4624ZM30.8548 27.2589V39.1442H25.0961V27.2589H30.8548ZM18.1265 22.4624V25.9313H15.7584V22.4624H18.1265ZM9.91 50.6997H7.11247C4.84635 50.6997 3.00271 48.8561 3.00271 46.5899V31.6835H9.91V50.6997ZM2.0345 30.0689V27.5459H23.4815V30.0689H2.0345ZM39.9053 50.6997H16.0455V39.045C16.0455 38.5991 15.6841 38.2377 15.2382 38.2377C14.7924 38.2377 14.4309 38.5991 14.4309 39.045V52.3553H11.5247V31.6835H14.4309V35.3661C14.4309 35.8121 14.7924 36.1734 15.2382 36.1734C15.6841 36.1734 16.0455 35.8121 16.0455 35.3661V31.6835H23.4815V39.9515C23.4815 40.3975 23.843 40.7588 24.2888 40.7588H31.6621C32.1079 40.7588 32.4693 40.3975 32.4693 39.9515V31.6835H39.9053V50.6997ZM44.4262 52.3553H41.5199V31.6835H44.4262V52.3553ZM53.9164 30.0689H32.4693V27.5459H53.9164V30.0689Z"
            fill="url(#paint0_linear_643_7280)" />
          <path
            d="M18.9381 44.9655C18.4923 44.9655 18.1309 45.3268 18.1309 45.7727V45.8737C18.1309 46.3197 18.4923 46.681 18.9381 46.681C19.384 46.681 19.7454 46.3197 19.7454 45.8737V45.7727C19.7454 45.3268 19.384 44.9655 18.9381 44.9655Z"
            fill="url(#paint1_linear_643_7280)" />
          <path
            d="M23.4557 44.9655C23.0099 44.9655 22.6484 45.3268 22.6484 45.7727V45.8737C22.6484 46.3197 23.0099 46.681 23.4557 46.681C23.9016 46.681 24.263 46.3197 24.263 45.8737V45.7727C24.263 45.3268 23.9016 44.9655 23.4557 44.9655Z"
            fill="url(#paint2_linear_643_7280)" />
          <path
            d="M27.9772 44.9655C27.5314 44.9655 27.1699 45.3268 27.1699 45.7727V45.8737C27.1699 46.3197 27.5314 46.681 27.9772 46.681C28.4231 46.681 28.7845 46.3197 28.7845 45.8737V45.7727C28.7845 45.3268 28.4231 44.9655 27.9772 44.9655Z"
            fill="url(#paint3_linear_643_7280)" />
          <path
            d="M32.4967 44.9655C32.0509 44.9655 31.6895 45.3268 31.6895 45.7727V45.8737C31.6895 46.3197 32.0509 46.681 32.4967 46.681C32.9426 46.681 33.304 46.3197 33.304 45.8737V45.7727C33.304 45.3268 32.9426 44.9655 32.4967 44.9655Z"
            fill="url(#paint4_linear_643_7280)" />
          <path
            d="M37.0202 44.9655C36.5743 44.9655 36.2129 45.3268 36.2129 45.7728V45.8737C36.2129 46.3197 36.5743 46.681 37.0202 46.681C37.466 46.681 37.8275 46.3197 37.8275 45.8737V45.7728C37.8275 45.3268 37.466 44.9655 37.0202 44.9655Z"
            fill="url(#paint5_linear_643_7280)" />
          <path
            d="M27.9762 33.3978C26.9177 33.3978 26.0566 34.259 26.0566 35.3174C26.0566 36.0872 26.5131 36.7508 27.1689 37.0565V37.6106C27.1689 38.0566 27.5303 38.4179 27.9762 38.4179C28.422 38.4179 28.7835 38.0566 28.7835 37.6106V37.0565C29.4392 36.7508 29.8957 36.0872 29.8957 35.3174C29.8957 34.259 29.0346 33.3978 27.9762 33.3978ZM27.9762 35.6224C27.8079 35.6224 27.6712 35.4856 27.6712 35.3175C27.6712 35.1493 27.8079 35.0125 27.9762 35.0125C28.1444 35.0125 28.2811 35.1493 28.2811 35.3175C28.2811 35.4856 28.1443 35.6224 27.9762 35.6224Z"
            fill="url(#paint6_linear_643_7280)" />
          <path
            d="M29.088 18.1376C27.5177 18.1376 26.2402 19.415 26.2402 20.9854C26.2402 22.5556 27.5178 23.8331 29.088 23.8331C30.6583 23.8331 31.9358 22.5556 31.9358 20.9854C31.9358 19.4149 30.6584 18.1376 29.088 18.1376ZM29.088 22.2184C28.408 22.2184 27.8548 21.6651 27.8548 20.9853C27.8548 20.3052 28.4081 19.7521 29.088 19.7521C29.768 19.7521 30.3212 20.3053 30.3212 20.9853C30.3212 21.6651 29.7681 22.2184 29.088 22.2184Z"
            fill="url(#paint7_linear_643_7280)" />
          <path
            d="M34.1688 15.0564H33.3346C32.8888 15.0564 32.5273 15.4178 32.5273 15.8637C32.5273 16.3097 32.8888 16.671 33.3346 16.671H34.1688C34.6147 16.671 34.9761 16.3097 34.9761 15.8637C34.9761 15.4178 34.6147 15.0564 34.1688 15.0564Z"
            fill="url(#paint8_linear_643_7280)" />
          <path
            d="M34.9989 17.7051H34.1647C33.7189 17.7051 33.3574 18.0664 33.3574 18.5124C33.3574 18.9583 33.7189 19.3197 34.1647 19.3197H34.9989C35.4448 19.3197 35.8062 18.9583 35.8062 18.5124C35.8062 18.0664 35.4448 17.7051 34.9989 17.7051Z"
            fill="url(#paint9_linear_643_7280)" />
          <path
            d="M24.7098 20.91H23.8756C23.4298 20.91 23.0684 21.2714 23.0684 21.7173C23.0684 22.1633 23.4298 22.5246 23.8756 22.5246H24.7098C25.1557 22.5246 25.5171 22.1633 25.5171 21.7173C25.5171 21.2714 25.1557 20.91 24.7098 20.91Z"
            fill="url(#paint10_linear_643_7280)" />
          <path
            d="M16.3153 17.707H15.4811C15.0353 17.707 14.6738 18.0684 14.6738 18.5143C14.6738 18.9603 15.0353 19.3216 15.4811 19.3216H16.3153C16.7612 19.3216 17.1226 18.9603 17.1226 18.5143C17.1226 18.0684 16.7612 17.707 16.3153 17.707Z"
            fill="url(#paint11_linear_643_7280)" />
          <path
            d="M13.3993 19.2005H12.5651C12.1193 19.2005 11.7578 19.5619 11.7578 20.0078C11.7578 20.4538 12.1193 20.8151 12.5651 20.8151H13.3993C13.8451 20.8151 14.2066 20.4536 14.2066 20.0078C14.2066 19.5618 13.8451 19.2005 13.3993 19.2005Z"
            fill="url(#paint12_linear_643_7280)" />
          <path
            d="M37.0204 22.7526H36.1862C35.7404 22.7526 35.3789 23.1139 35.3789 23.5599C35.3789 24.0058 35.7404 24.3672 36.1862 24.3672H37.0204C37.4662 24.3672 37.8277 24.0058 37.8277 23.5599C37.8277 23.1139 37.4662 22.7526 37.0204 22.7526Z"
            fill="url(#paint13_linear_643_7280)" />
          <path
            d="M44.5556 22.2184H43.7214C43.2755 22.2184 42.9141 22.5797 42.9141 23.0257C42.9141 23.4716 43.2755 23.833 43.7214 23.833H44.5556C45.0014 23.833 45.3628 23.4716 45.3628 23.0257C45.3628 22.5797 45.0014 22.2184 44.5556 22.2184Z"
            fill="url(#paint14_linear_643_7280)" />
          <path
            d="M11.5556 23.1319H10.7214C10.2755 23.1319 9.91406 23.4933 9.91406 23.9392C9.91406 24.3851 10.2755 24.7465 10.7214 24.7465H11.5556C12.0014 24.7465 12.3628 24.3851 12.3628 23.9392C12.3628 23.4933 12.0014 23.1319 11.5556 23.1319Z"
            fill="url(#paint15_linear_643_7280)" />
        </g>
        <defs>
          <linearGradient id="paint0_linear_643_7280" x1="27.9755" y1="2.35797" x2="27.9755" y2="53.9699"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint1_linear_643_7280" x1="18.9381" y1="44.9655" x2="18.9381" y2="46.681"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint2_linear_643_7280" x1="23.4557" y1="44.9655" x2="23.4557" y2="46.681"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint3_linear_643_7280" x1="27.9772" y1="44.9655" x2="27.9772" y2="46.681"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint4_linear_643_7280" x1="32.4967" y1="44.9655" x2="32.4967" y2="46.681"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint5_linear_643_7280" x1="37.0202" y1="44.9655" x2="37.0202" y2="46.681"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint6_linear_643_7280" x1="27.9762" y1="33.3978" x2="27.9762" y2="38.4179"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint7_linear_643_7280" x1="29.088" y1="18.1376" x2="29.088" y2="23.8331"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint8_linear_643_7280" x1="33.7517" y1="15.0564" x2="33.7517" y2="16.671"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint9_linear_643_7280" x1="34.5818" y1="17.7051" x2="34.5818" y2="19.3197"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint10_linear_643_7280" x1="24.2927" y1="20.91" x2="24.2927" y2="22.5246"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint11_linear_643_7280" x1="15.8982" y1="17.707" x2="15.8982" y2="19.3216"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint12_linear_643_7280" x1="12.9822" y1="19.2005" x2="12.9822" y2="20.8151"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint13_linear_643_7280" x1="36.6033" y1="22.7526" x2="36.6033" y2="24.3672"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint14_linear_643_7280" x1="44.1385" y1="22.2184" x2="44.1385" y2="23.833"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <linearGradient id="paint15_linear_643_7280" x1="11.1385" y1="23.1319" x2="11.1385" y2="24.7465"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#B4FF00" />
            <stop offset="1" stop-color="#FAFFED" />
          </linearGradient>
          <clipPath id="clip0_643_7280">
            <rect width="55.1111" height="55.1111" fill="white" transform="translate(0 0.944443)" />
          </clipPath>
        </defs>
      </svg>
      Add Cases</button>


  </div>
</template>

<script>
import { mapGetters, mapActions } from "vuex";
import IconClose from "@/components/icons/IconClose";
import ButtonLoading from "@/components/ButtonLoading";
import BattlesFilterSearch from "@/components/battles/BattlesFilterSearch";
import BattlesFilterPrice from "@/components/gameBattles/BattlesFilterPrice";
import BattlesFilterSortCases from "@/components/gameBattles/BattlesFilterSortCases";
import BattlesBoxElement from "@/components/gameBattles/BattlesBoxElement";

export default {
  name: "ModalBattlesSelect",
  components: {
    IconClose,
    ButtonLoading,
    BattlesFilterSearch,
    BattlesFilterPrice,
    BattlesFilterSortCases,
    BattlesBoxElement,
  },
  data() {
    return {
      battlesSearch: "",
    };
  },
  methods: {
    ...mapActions([
      "modalsSetShow",
      "battlesSendCreateSocket",
      "battlesSetFilterSearch", "battlesEmptySelected",
    ]),
    battlesFormatValue(value) {
      return parseFloat(Math.floor(value / 10) / 100)
        .toFixed(2)
        .toString()
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    },


  },
  computed: {
    ...mapGetters([
      "socketBattles",
      "socketSendLoading",
      "battlesFilterSortCases",
      "battlesFilterSearch",
      "battlesFilterPrice",
      "battlesBoxes",
      "battlesSelected",
      "battlesFilterMode",
      "battlesFilterType",
      "battlesFilterLevel",
      "battlesFilterFunding",
      "battlesFilterPrivate",
      "battlesFilterAffiliate",
      "battlesFilterCursed",
      "battlesFilterTerminal",
    ]),
    battlesGetBoxes() {
      let boxes = [];
      for (const box of this.battlesBoxes) {
        if (
          box.name
            .toLowerCase()
            .includes(this.battlesFilterSearch.toLowerCase().trim()) === true
        ) {
          boxes.push(box);
        }
      }
      if (this.battlesFilterPrice == "0 - 10") {
        boxes = boxes.filter((element) => element.amount <= 1000 * 10);
      } else if (this.battlesFilterPrice == "10 - 50") {
        boxes = boxes.filter(
          (element) =>
            element.amount > 1000 * 10 && element.amount <= 1000 * 50
        );
      } else if (this.battlesFilterPrice == "50 - 200") {
        boxes = boxes.filter(
          (element) =>
            element.amount > 1000 * 50 && element.amount <= 1000 * 200
        );
      } else if (this.battlesFilterPrice == "+200") {
        boxes = boxes.filter((element) => element.amount > 1000 * 200);
      }

      if (this.battlesFilterSortCases === "highest") {
        boxes.sort(function (a, b) {
          return b.amount - a.amount;
        });
      } else if (this.battlesFilterSortCases === "lowest") {
        boxes.sort(function (a, b) {
          return a.amount - b.amount;
        });
      } else if (this.battlesFilterSortCases === "popular") {
        boxes.sort(function (a, b) {
          return b.categories.indexOf('popular') - a.categories.indexOf('popular');
        });
      } else if (this.battlesFilterSortCases === "newest") {
        boxes.sort(function (a, b) {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        });
      } else if (this.battlesFilterSortCases === "oldest") {
        boxes.sort(function (a, b) {
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        });
      }



      return boxes;
    },
    battlesGetCountPlayer() {
      let count = 2;

      if (
        this.battlesFilterMode === "2v2" ||
        this.battlesFilterMode === "1v1v1v1"
      ) {
        count = 4;
      } else if (this.battlesFilterMode === "1v1v1") {
        count = 3;
      } else if (this.battlesFilterMode === "3v3")
        count = 6;

      return count;
    },
    battlesGetCost() {
      let cost = 0;

      for (let box of this.battlesSelected) {
        cost = Math.floor(cost + box.amount);
      }

      cost = Math.floor(
        cost +
        (cost *
          this.battlesGetCountPlayer *
          Math.floor(this.battlesFilterFunding)) /
        100
      );

      return cost;
    },
    battlesGetCount() {
      return this.battlesSelected.length;
    },
    battlesGetCost() {
      let cost = 0;

      for (let box of this.battlesSelected) {
        cost = Math.floor(cost + box.amount);
      }

      cost = Math.floor(
        cost +
        (cost *
          this.battlesGetCountPlayer *
          Math.floor(this.battlesFilterFunding)) /
        100
      );

      return cost;
    },
  },
};
</script>

<style scoped>
.modal-battles-select {
  width: 1020px;
  height: 80vh;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 148px 0 86px 0;
  border-radius: 16px;
  background: rgba(13, 13, 13, 0.96);
  border: 1px solid var(--glass-border);
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.55);
  font-family: 'Outfit', sans-serif;
  color: var(--text-main);
}

.modal-battles-select .content-title {
  position: absolute;
  width: 100%;
  height: 80px;
  top: 0;
  font-family: 'Montserrat', sans-serif;
  font-weight: 800;
  font-size: 18px;
  letter-spacing: 1px;
  color: var(--text-main);
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-battles-select .content-title::after {
  content: '';
  width: calc(100% - 32px);
  height: 1px;
  position: absolute;
  bottom: 0;
  background: var(--glass-border);
}

.modal-battles-select .select-filters {
  width: calc(100% - 32px);
  position: absolute;
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  top: 92px;
  left: 16px;
}

.modal-battles-select .select-close {
  position: absolute;
  top: 22px;
  right: 16px;
}

.modal-battles-select .select-close button {
  width: 32px;
  height: 32px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 1px solid var(--glass-border);
  border-radius: 8px;
  color: var(--text-dim);
  background: rgba(255, 255, 255, 0.04);
  cursor: pointer;
  transition: all 0.2s ease;
}

.modal-battles-select .select-close button:hover {
  color: var(--accent);
  background: rgba(255, 71, 87, 0.08);
  border-color: rgba(255, 71, 87, 0.3);
}

.modal-battles-select .select-close button svg {
  width: 11px;
  height: 11px;
  fill: currentColor;
  transition: fill 0.2s ease;
}

.modal-battles-select .select-content {


  width: 100%;
  padding: 0 12px;
  overflow-y: scroll;
}

.modal-battles-select .content-list {
  width: 100%;

  /* margin-top: 12px; */
}

.modal-battles-select .list-data,
.modal-battles-select .list-loading {
  position: relative;
  width: 100%;
}

.modal-battles-select .list-data {
  display: grid;
  justify-content: center;
  grid-template-columns: repeat(3, minmax(100px, 350px));
  gap: 12px;
}

.modal-battles-select .list-loading {
  display: flex;
  justify-content: center;
  align-items: center;
}

.modal-battles-select .list-loading.fade-leave-active {
  transition: opacity 0.5s;
}

.modal-battles-select .list-loading.fade-leave-to {
  opacity: 0;
}

.modal-battles-select .list-empty {
  width: 100%;
  height: 280px;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 14px;
  font-weight: 600;
  color: var(--text-dim);
}

.modal-battles-select .list-data.fade-enter-active,
.modal-battles-select .list-empty.fade-enter-active {
  transition: opacity 0.5s;
}

.modal-battles-select .list-data.fade-enter-from,
.modal-battles-select .list-empty.fade-enter-from {
  opacity: 0;
}

.modal-battles-select .button-accept {
  position: absolute;
  bottom: 14px;
  right: 16px;
  width: 200px;
  height: 48px;
  font-family: inherit;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  color: #000;
  background: linear-gradient(135deg, var(--primary), var(--secondary));
  border: none;
  border-radius: 10px;
  cursor: pointer;
  box-shadow: 0 6px 20px rgba(255, 188, 0, 0.35);
  transition: transform 0.2s ease, filter 0.2s ease, box-shadow 0.2s ease;
}

.modal-battles-select .button-accept:hover {
  transform: translateY(-1px);
  filter: brightness(1.05);
  box-shadow: 0 10px 28px rgba(255, 188, 0, 0.5);
}

.modal-battles-select .button-accept svg {
  width: 22px;
  height: 22px;
}

/* Recolor the ornate accept-icon SVG (was lime/cream) → black so it reads on amber */
.modal-battles-select .button-accept svg path { fill: #000 !important; }

.modal-battles-select .battles-value-cases {
  position: absolute;
  bottom: 14px;
  left: 20px;
  height: 48px;
  gap: 16px;
  display: flex;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
}

.modal-battles-select .battles-value-cases .battles-cases-count {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  background: rgba(255, 188, 0, 0.08);
  border: 1px solid rgba(255, 188, 0, 0.2);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.4px;
  text-transform: uppercase;
  color: var(--primary);
}

.modal-battles-select .battles-value-cases .battles-cases-count span {
  color: var(--text-main);
  font-size: 16px;
  font-weight: 800;
}

.modal-battles-select .battles-value-cases .battles-value {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--text-main);
  font-size: 16px;
  font-weight: 800;
}

.modal-battles-select .battles-value-cases .battles-value img {
  width: 18px;
  height: 18px;
}

.battles-filter-search {
  width: calc(100% - 410px - 20px);
  position: relative;
}

.battles-filter-search svg {
  width: 16px;
  position: absolute;
  top: 50%;
  left: 14px;
  transform: translateY(-50%);
  fill: var(--text-dim);
  pointer-events: none;
  transition: fill 0.2s ease;
}

.battles-filter-search input {
  width: 100%;
  height: 40px;
  padding: 0 14px 0 42px;
  border: 1px solid var(--glass-border);
  border-radius: 10px;
  font-family: inherit;
  font-size: 13px;
  font-weight: 500;
  color: var(--text-main);
  background: var(--bg-card);
  outline: none;
  transition: border-color 0.2s ease;
}

.battles-filter-search input:focus {
  border-color: rgba(255, 188, 0, 0.4);
}

.battles-filter-search:focus-within svg {
  fill: var(--primary);
}

.battles-filter-search input::-moz-placeholder {
  font-size: 13px;
  color: var(--text-dim);
  opacity: 0.7;
}

.battles-filter-search input::placeholder {
  font-size: 13px;
  color: var(--text-dim);
  opacity: 0.7;
}

@media only screen and (max-width: 1024px) {
  .modal-battles-select {
    width: 748px;
  }

  .modal-battles-select .list-data {
    grid-template-columns: repeat(2, minmax(100px, 300px));
    gap: 12px;
  }
}

@media only screen and (max-width: 768px) {
  .modal-battles-select {
    width: calc(100vw - 16px);
    height: calc(100vh - 32px);
    padding: 130px 0 100px 0;
    border-radius: 14px;
  }

  .modal-battles-select .content-title {
    height: 64px;
    font-size: 15px;
  }

  .modal-battles-select .select-close {
    top: 16px;
    right: 12px;
  }

  .modal-battles-select .select-filters {
    width: calc(100% - 24px);
    top: 72px;
    left: 12px;
    flex-wrap: nowrap;
    justify-content: flex-start;
    gap: 6px;
  }

  /* Search expands, dropdowns collapse to icon-only chips */
  .battles-filter-search {
    flex: 1 1 auto;
    width: auto;
  }

  .modal-battles-select .select-content {
    padding: 0 12px;
  }

  .modal-battles-select .list-data {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
  }

  /* Bottom action bar: stack value left, accept right */
  .modal-battles-select .battles-value-cases {
    bottom: 16px;
    left: 12px;
    height: auto;
    gap: 10px;
    font-size: 12px;
  }

  .modal-battles-select .battles-value-cases .battles-value {
    font-size: 14px;
  }

  .modal-battles-select .button-accept {
    width: auto;
    min-width: 140px;
    padding: 0 16px;
    height: 42px;
    bottom: 16px;
    right: 12px;
    font-size: 12px;
  }

  .modal-battles-select .button-accept svg {
    width: 18px;
    height: 18px;
  }
}

@media only screen and (max-width: 540px) {
  .modal-battles-select {
    padding: 124px 0 132px 0;
  }

  .modal-battles-select .list-data {
    grid-template-columns: 1fr;
  }

  /* On very narrow screens, give value bar its own row above the accept button */
  .modal-battles-select .battles-value-cases {
    width: calc(100% - 24px);
    flex-wrap: wrap;
    bottom: 70px;
    gap: 8px;
  }

  .modal-battles-select .button-accept {
    width: calc(100% - 24px);
    left: 12px;
    right: 12px;
  }
}
</style>
