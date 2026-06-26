Vue.component('busi-component-image-upload', {
    props: {
        defaultImg: {
            type: String,
            default: '/images/img_upload.png'
        },
        xwallet: {
            type: Boolean,
            default: false
        },
        // 浏览器测试兜底开关：无 App bridge(window.xhelper)时用 <input type=file> 选图。
        // 默认 false → 不传该 prop 的页面行为完全不变（浏览器里点击仍无反应，与原逻辑一致）。
        // 仅招聘表单传 true，便于在 Chrome 端到端验证。
        browserFallback: {
            type: Boolean,
            default: false
        }
    },
    data: function () {
        return {
            theImgBase64: undefined,
            isXHelperApp: isXHelperApp(),
            callbackName: 'uploadImgCallback_' + Math.random().toString(36).substr(2, 9)
        }
    },
    mounted: function () {
        // window.uploadImgCallback = this.uploadImgCallback
        window[this.callbackName] = this.uploadImgCallback
    },
    beforeDestroy() {
        delete window[this.callbackName]
    },
    methods: {
        uploadImg: function () {
            if (window.xhelper) {
                // window.xhelper.uploadImg('uploadImgCallback')
                window.xhelper.uploadImg(this.callbackName);
            } else if (this.browserFallback && this.$refs.fileInput) {
                // 浏览器测试兜底：无 App bridge 时改用 file input 选图（仅 browser-fallback=true 的页面）
                this.$refs.fileInput.click();
            }
        },
        onFilePicked: function (e) {
            var that = this;
            var file = e.target.files && e.target.files[0];
            if (!file) return;
            var reader = new FileReader();
            reader.onload = function () {
                // reader.result 为 data:image/...;base64,xxxx，与 App xhelper 回吐格式一致
                that.uploadImgCallback(reader.result);
            };
            reader.readAsDataURL(file);
            e.target.value = '';   // 清空以允许重复选同一文件
        },
        uploadImgCallback: function (imgBase64) {
            this.theImgBase64 = imgBase64
            this.$emit('change', this.theImgBase64)
        },
    },
    template: `<div style="width:100%;text-align: center">
                <img style="width: 40%;height: 150px"
                 :src="theImgBase64 ? theImgBase64 : defaultImg"
                 @click="uploadImg">
                </img>
                <van-row type="flex" justify="center" style="margin-top: 0.5rem">
                <van-button v-if="!xwallet" size="small" type="info" style="width: 60%" @click="uploadImg">Select photo</van-button>
                <van-button v-if="xwallet" size="small" type="info" style="width: 60%;background-color:#12BA7B;border:1px solid #12BA7B" @click="uploadImg">Select photo</van-button>
                </van-row>
                <input v-if="browserFallback" ref="fileInput" type="file" accept="image/*" @change="onFilePicked" style="display:none">
                </div>
               `
})