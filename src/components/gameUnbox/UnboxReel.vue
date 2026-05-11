<template>
    <div class="cases-reel">
        <div v-for="(item, index) in reel" v-bind:key="index" class="reel-element" v-bind:class="[
            'element-' + item.color,
            { 'element-active': index === pos },
            { 'bg-active': index === 60 && running === false }
        ]">
            <img v-bind:src="item.item.image" />
            <div v-if="index === 60 && running === false" class="element-info">
                <span>{{ item.item.name }}</span>
                <div class="info-amount">
                    <img src="@/assets/img/gem.png" alt="icon" />
                    <div class="amount-value">
                        <span>{{ unboxFormatValue(item.item.amountFixed).split('.')[0] }}</span>.{{
                            unboxFormatValue(item.item.amountFixed).split('.')[1] }}
                    </div>
                </div>
            </div>
            <div v-bind:class="[{ 'test-active': index === 60 && running === false }]"></div>
        </div>
    </div>
</template>

<script>

export default {
    name: 'UnboxReel',
    props: [
        'reel',
        'pos',
        'running'
    ],
    methods: {
        unboxFormatValue(value) {
            return parseFloat(Math.floor(value / 10) / 100).toFixed(2).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
    }
}
</script>

<style scoped>
.cases-reel {
    height: 100%;
    display: flex;
    align-items: center
}

.cases-spinner.spinner-2 .cases-reel,
.cases-spinner.spinner-3 .cases-reel,
.cases-spinner.spinner-4 .cases-reel {
    width: 100%;
    flex-direction: column;
    padding-top: 50px;


}

.cases-reel .reel-element {
    width: 105px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    margin-right: 25px;
    opacity: .25
}



.cases-spinner.spinner-2 .reel-element,
.cases-spinner.spinner-3 .reel-element,
.cases-spinner.spinner-4 .reel-element {
    width: 100%;
    flex-direction: row;

    margin-right: 0;
    margin-bottom: 40px;
}

.cases-reel .reel-element:last-child {
    margin-right: 0;
    margin-bottom: 0
}

.cases-reel .reel-element.element-active {
    opacity: 1
}

/* Landed (final) item — bigger scale + amber glow so the result pops.
   !important is needed because .element-active also matches the same
   item (when pos === 60) with transform: scale(1.15) at equal specificity
   defined earlier in source order — without !important, that wins and
   bg-active styling is silently overridden. */
.cases-reel .reel-element.bg-active {
    opacity: 1;
}

.cases-reel .reel-element.bg-active > img {
    transform: scale(1.25) !important;
    filter: drop-shadow(0 6px 22px rgba(255, 188, 0, 0.6));
    transition: transform 0.3s ease, filter 0.3s ease;
}

.cases-reel .reel-element img {
    width: 115px;
    /* width: 100%; */
    transition: all .2s ease
}

/* .cases-spinner.spinner-2 .reel-element img,
.cases-spinner.spinner-3 .reel-element img,
.cases-spinner.spinner-4 .reel-element img {
    width: 105px;
    width: 100%;
    transition: all .2s ease
} */

.cases-reel .reel-element.element-active img {
    transform: scale(1.15)
}

.cases-reel .element-info {
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;

    margin-top: 10px
}



/* Multi-spin: position name + price as an absolute overlay BELOW the image
   (instead of side-by-side). This keeps the reel-element box height equal
   to image height, preserving the reel's spin-animation math (which is
   calibrated to ~125px-per-item). The info appears in the 40px margin gap
   between this item and the next one in the column. */
.cases-spinner.spinner-2 .reel-element,
.cases-spinner.spinner-3 .reel-element,
.cases-spinner.spinner-4 .reel-element {
    position: relative;
}

/* Lift the landed item so (image + info below) is vertically centered
   around the marker line — not the image alone with info hanging below. */
.cases-spinner.spinner-2 .reel-element.bg-active,
.cases-spinner.spinner-3 .reel-element.bg-active,
.cases-spinner.spinner-4 .reel-element.bg-active {
    transform: translateY(-18px);
    transition: transform 0.3s ease;
}

.cases-spinner.spinner-2 .element-info,
.cases-spinner.spinner-3 .element-info,
.cases-spinner.spinner-4 .element-info {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: max-content;
    max-width: 100%;
    margin: 4px 0 0 0;
    align-items: center;
    pointer-events: none;
}

.cases-reel .element-info.slide-fade-enter-active {
    transition: all .3s ease
}

.cases-reel .element-info.slide-fade-enter-from {
    transform: translateY(-15px);
    opacity: 0
}

.cases-spinner.spinner-2 .element-info.slide-fade-enter-from,
.cases-spinner.spinner-3 .element-info.slide-fade-enter-from,
.cases-spinner.spinner-4 .element-info.slide-fade-enter-from {
    transform: translate(-50%, -10px);
    opacity: 0;
}

.cases-reel .element-info span {
    width: auto;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-align: center;
    font-family: 'Outfit', sans-serif;
    font-size: 14px;
    font-weight: 700;
    color: var(--text-main);
    letter-spacing: 0.2px;
}

/* Multi-spin name: truncate at ~10 chars with ellipsis */
.cases-spinner.spinner-2 .element-info span,
.cases-spinner.spinner-3 .element-info span,
.cases-spinner.spinner-4 .element-info span {
    width: auto;
    max-width: 110px;
    text-align: center;
}

.cases-reel .info-amount {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    margin-top: 4px;
}

.cases-reel .info-amount img {
    width: 14px;
    height: 14px;
    margin-right: 0;
}

.cases-reel .amount-value {
    font-family: 'Outfit', sans-serif;
    font-size: 13px;
    font-weight: 800;
    color: var(--primary);
}

/* Decimals match the integer style — one continuous number */
.cases-reel .amount-value span {
    font-size: inherit;
    font-weight: inherit;
    color: inherit;
}

/* Tablet (≤1024px): scale typography down a touch.
   Image width is NEVER changed on smaller viewports — the spin animation
   math is hardcoded around the desktop image height. */
@media (max-width: 1024px) {
    .cases-reel .element-info span { font-size: 13px; }
    .cases-reel .amount-value { font-size: 12px; }
    .cases-reel .info-amount img { width: 12px; height: 12px; }

    .cases-spinner.spinner-2 .element-info span,
    .cases-spinner.spinner-3 .element-info span,
    .cases-spinner.spinner-4 .element-info span {
        max-width: 95px;
    }
}

/* Mobile (≤768px): smaller text, tighter name truncation. Info still
   appears below the image (absolute overlay), so layout is unchanged
   and the spin still lands correctly. */
@media (max-width: 768px) {
    .cases-reel .element-info span { font-size: 12px; }
    .cases-reel .info-amount img { width: 11px; height: 11px; }
    .cases-reel .amount-value { font-size: 11px; }

    .cases-spinner.spinner-2 .element-info span,
    .cases-spinner.spinner-3 .element-info span,
    .cases-spinner.spinner-4 .element-info span {
        max-width: 80px;
    }
}

@media (max-width: 480px) {
    .cases-reel .element-info span { font-size: 10px; }
    .cases-reel .info-amount img { width: 10px; height: 10px; }
    .cases-reel .amount-value { font-size: 10px; }

    .cases-spinner.spinner-2 .element-info span,
    .cases-spinner.spinner-3 .element-info span,
    .cases-spinner.spinner-4 .element-info span {
        max-width: 56px;
    }

    /* Visually shrink the reel artwork via transform — does NOT change
       layout box height, so the spin-position math (125px per item) still
       lands on the correct item. We override the active/bg-active scales
       proportionally since CSS transforms replace, not compose. */
    .cases-spinner.spinner-2 .reel-element img,
    .cases-spinner.spinner-3 .reel-element img,
    .cases-spinner.spinner-4 .reel-element img {
        transform: scale(0.55);
    }

    .cases-spinner.spinner-2 .reel-element.element-active img,
    .cases-spinner.spinner-3 .reel-element.element-active img,
    .cases-spinner.spinner-4 .reel-element.element-active img {
        transform: scale(0.63);   /* 0.55 * 1.15 */
    }

    .cases-spinner.spinner-2 .reel-element.bg-active > img,
    .cases-spinner.spinner-3 .reel-element.bg-active > img,
    .cases-spinner.spinner-4 .reel-element.bg-active > img {
        transform: scale(0.69) !important;   /* 0.55 * 1.25 */
    }
}
</style>