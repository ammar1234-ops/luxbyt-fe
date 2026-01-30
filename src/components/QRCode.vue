<template>
    <canvas ref="qrcode"></canvas>
</template>

<script>
import { toCanvas } from 'qrcode';

export default {
    name: 'Qrcode',
    props: ['value', 'options'],
    methods: {
        generateQrcode: function () {
            toCanvas(this.$refs.qrcode, this.value, this.options, function (err) {
                if (err) { throw err; }
            });
        }
    },
    mounted() {
        this.generateQrcode();
    },
    watch: {
        value: function (newVal) {
            this.generateQrcode(); // Re-generate QR code whenever `value` changes
        }
    }

}
</script>
