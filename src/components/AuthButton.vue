<template>
  <button v-on:click="modalsSetShow('Login')" class="auth-button">
    <div class="button-inner">
      <svg width="30" height="31" viewBox="0 0 30 31" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M25.4919 26.2272C19.6607 32.0585 10.2046 32.0585 4.37341 26.2272C-1.4578 20.396 -1.4578 10.94 4.37341 5.10875C10.2046 -0.72246 19.6607 -0.72246 25.4919 5.10875C31.3231 10.94 31.3231 20.396 25.4919 26.2272Z"
          fill="url(#paint0_linear_0_1186)" />
        <path
          d="M14.9336 0.734672C18.2345 0.734672 21.5367 1.82119 24.2537 3.99689C24.951 4.55549 24.9989 5.60202 24.367 6.23393L5.50157 25.0994C4.86965 25.7313 3.82313 25.6846 3.26453 24.9861C1.08883 22.2691 0.000976562 18.9682 0.000976562 15.6673C0.000976562 11.8452 1.45945 8.02436 4.37506 5.10742C7.29067 2.19048 11.1128 0.733337 14.935 0.733337L14.9336 0.734672Z"
          fill="#9D6B26" />
        <path
          d="M20.0116 3.51429L2.7806 20.7453C2.12602 21.3999 1.00484 21.1386 0.720883 20.2574C0.240947 18.7682 0.000976562 17.2178 0.000976562 15.6673C0.000976562 11.8452 1.45945 8.02436 4.37506 5.10742C7.29067 2.19048 11.1128 0.733337 14.935 0.733337C16.4854 0.733337 18.0359 0.973308 19.525 1.45324C20.4049 1.73721 20.6662 2.85838 20.0129 3.51296L20.0116 3.51429Z"
          fill="url(#paint1_linear_0_1186)" />
        <path
          d="M4.37305 26.2272C10.2043 32.0597 19.6603 32.0597 25.4915 26.2272C31.3227 20.396 31.3227 10.9399 25.4915 5.1087L4.37305 26.2272Z"
          fill="url(#paint2_linear_0_1186)" />
        <path
          d="M29.8668 15.6672C29.8668 19.4894 28.4084 23.3102 25.4928 26.2271C20.6294 31.0905 13.2464 31.8984 7.54717 28.6495C6.76861 28.2055 6.6193 27.147 7.25255 26.5138L25.7807 7.98559C26.406 7.36034 27.4632 7.48833 27.9018 8.25623C29.2109 10.5453 29.8655 13.1049 29.8655 15.6659L29.8668 15.6672Z"
          fill="url(#paint3_linear_0_1186)" />
        <path
          d="M10.6769 28.1483C10.0276 28.7976 10.3316 29.9081 11.2222 30.1361C16.1642 31.3986 21.6247 30.0961 25.4936 26.2286C29.361 22.3611 30.6635 16.8992 29.401 11.9572C29.1731 11.0667 28.0639 10.7627 27.4133 11.4119L10.6769 28.1483Z"
          fill="url(#paint4_linear_0_1186)" />
        <path
          d="M7.39296 8.12838C11.5564 3.96494 18.3075 3.96494 22.4709 8.12838C26.6344 12.2918 26.6344 19.0429 22.4709 23.2063C18.3075 27.3698 11.5564 27.3698 7.39296 23.2063C3.22953 19.0429 3.22953 12.2918 7.39296 8.12838Z"
          fill="#3D2A14" />
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M10.7286 10.7349C10.7286 8.78263 12.3084 7.20001 14.2571 7.20001C16.2059 7.20001 17.7857 8.78263 17.7857 10.7349C17.7857 12.6872 16.2059 14.2698 14.2571 14.2698C12.3084 14.2698 10.7286 12.6872 10.7286 10.7349ZM14.2571 8.31629C12.9238 8.31629 11.8429 9.39914 11.8429 10.7349C11.8429 12.0707 12.9238 13.1535 14.2571 13.1535C15.5905 13.1535 16.6714 12.0707 16.6714 10.7349C16.6714 9.39914 15.5905 8.31629 14.2571 8.31629Z"
          fill="url(#paint5_linear_0_1186)" />
        <path
          d="M18.5286 18.6729C18.5286 18.3646 18.2791 18.1147 17.9714 18.1147C17.6637 18.1147 17.4143 18.3646 17.4143 18.6729V19.107H16.9808C16.6731 19.107 16.4237 19.3569 16.4237 19.6651C16.4237 19.9734 16.6731 20.2233 16.9808 20.2233H17.4143V20.6574C17.4143 20.9656 17.6637 21.2155 17.9714 21.2155C18.2791 21.2155 18.5286 20.9656 18.5286 20.6574V20.2233H18.9618C19.2695 20.2233 19.5189 19.9734 19.5189 19.6651C19.5189 19.3569 19.2695 19.107 18.9618 19.107H18.5286V18.6729Z"
          fill="url(#paint6_linear_0_1186)" />
        <path fill-rule="evenodd" clip-rule="evenodd"
          d="M17.8316 16.133C17.878 16.1312 17.9246 16.1302 17.9714 16.1302C19.9202 16.1302 21.5 17.7129 21.5 19.6651C21.5 21.6174 19.9202 23.2 17.9714 23.2C17.0952 23.2 16.2935 22.88 15.6765 22.3504C15.2222 22.4193 14.7465 22.4558 14.2571 22.4558C12.7422 22.4558 11.3433 22.1055 10.3038 21.5104C9.28 20.9244 8.5 20.0297 8.5 18.9209C8.5 17.8122 9.28 16.9175 10.3038 16.3315C11.3433 15.7364 12.7422 15.3861 14.2571 15.3861C15.5976 15.3861 16.8442 15.6602 17.8316 16.133ZM17.9714 17.2465C16.6381 17.2465 15.5571 18.3294 15.5571 19.6651C15.5571 21.0009 16.6381 22.0837 17.9714 22.0837C19.3048 22.0837 20.3857 21.0009 20.3857 19.6651C20.3857 18.3294 19.3048 17.2465 17.9714 17.2465ZM14.8521 21.319C14.5908 20.8255 14.4429 20.2626 14.4429 19.6651C14.4429 18.4215 15.0839 17.3279 16.053 16.6978C15.5027 16.5726 14.8968 16.5023 14.2571 16.5023C12.9002 16.5023 11.6991 16.8184 10.8566 17.3007C9.99835 17.792 9.61429 18.3857 9.61429 18.9209C9.61429 19.4562 9.99835 20.0499 10.8566 20.5412C11.6991 21.0235 12.9002 21.3395 14.2571 21.3395C14.4588 21.3395 14.6574 21.3326 14.8521 21.319Z"
          fill="url(#paint7_linear_0_1186)" />
        <defs>
          <linearGradient id="paint0_linear_0_1186" x1="14.9326" y1="0.735344" x2="14.9326" y2="30.6007"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint1_linear_0_1186" x1="10.1893" y1="0.733337" x2="10.1893" y2="21.111"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint2_linear_0_1186" x1="17.119" y1="5.1087" x2="17.119" y2="30.6016"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint3_linear_0_1186" x1="18.3621" y1="7.58783" x2="18.3621" y2="30.601"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint4_linear_0_1186" x1="20.0981" y1="11.0641" x2="20.0981" y2="30.6021"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint5_linear_0_1186" x1="15" y1="7.20001" x2="15" y2="23.2"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint6_linear_0_1186" x1="15" y1="7.20001" x2="15" y2="23.2"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
          <linearGradient id="paint7_linear_0_1186" x1="15" y1="7.20001" x2="15" y2="23.2"
            gradientUnits="userSpaceOnUse">
            <stop stop-color="#9D6B26" />
            <stop offset="1" stop-color="#9D6B26" />
          </linearGradient>
        </defs>
      </svg>
      &nbsp; &nbsp;Log in
    </div>
  </button>
</template>

<script>
import { mapActions } from "vuex";
import IconRoblox from "@/components/icons/IconRoblox";

export default {
  name: "AuthButton",
  components: {
    IconRoblox,
  },
  methods: {
    ...mapActions(["modalsSetShow"]),
  },
};
</script>

<style scoped>
button.auth-button {
  width: 144px;
  height: 55px;
  display: flex;
  align-items: center;
  border-radius: 20px;
  padding: 0 16px;
  font-family: ADLaM Display;
  font-weight: 400;
  font-size: 16px;
  letter-spacing: 0%;
  color: #fff;
  text-shadow: 0px 3.833px 3.833px #0000003B;
  background: #9D6B26;
  text-align: center;
  transition: all 0.3s ease;
}

button.auth-button .button-inner {
  display: flex;
  justify-content: center;
  align-items: center;
}

.auth-button:active {
  transition-duration: 0.2s;
  transform: translateY(2px);
}
</style>
