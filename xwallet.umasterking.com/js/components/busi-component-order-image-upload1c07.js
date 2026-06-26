Vue.component('busi-component-order-image-upload', {
    props: {
        defaultImg: {
            type: String,
            default: '/images/img_upload.png'
        },
        show: {
            type: Boolean,
            default: false
        },
        usdtOrderId: undefined,
        txid: undefined
    },
    data: function () {
        return {
            theImgBase64: undefined,
            isXHelperApp: isXHelperApp(),
            formUploadImg: {
                usdtOrderId: this.usdtOrderId,
                txid: this.txid,
                resultImgBase64: undefined
            }
        }
    },
    mounted: function () {
        window.uploadImgCallback = this.uploadImgCallback
    },
    watch: {
        // 侦听根级属性
        show(val, oldVal){
            this.formUploadImg.txid = this.txid
        }
    },
    methods: {
        uploadImg: function () {
            if (window.xhelper) {
                window.xhelper.uploadImg('uploadImgCallback')
            }
        },
        uploadImgCallback: function (imgBase64) {
            this.theImgBase64 = imgBase64
            this.formUploadImg.resultImgBase64 = imgBase64
        },
        onClose: function (){
            this.theImgBase64 = undefined
            this.$emit('close')
        },
        onBeforeClose: function (action, done){
            if(action === 'confirm') {
                if(!this.formUploadImg.resultImgBase64) {
                    this.$toast({
                        message: 'select a new photo',
                        position: 'bottom',
                    });
                    done(false);
                    return
                }

                if(!this.formUploadImg.txid) {
                    this.$toast({
                        message: 'Txid cannot be null',
                        position: 'bottom',
                    });
                    done(false);
                    return
                }

                this.$toast.loading({
                    message: 'submiting',
                    forbidClick: true,
                });
                var that = this;
                this.formUploadImg.usdtOrderId = this.usdtOrderId
                that.$http.post('/zf/usdt/apiPfUsdtOrderUploadResult', this.formUploadImg).then(function (res) {
                    that.$toast.clear();
                    that.$toast.success('upload success')
                    that.$emit('change', res.body.data.imgUrl)
                });
                done();
                this.$emit('close')
            } else {
                done()
            }
        }
    },
    template: `
            <van-dialog v-model="show" :title="usdtOrderId" show-cancel-button confirm-button-text="Submit" cancel-button-text="Cancel" 
            :before-close="onBeforeClose" @close="onClose">
                        <div style="width:100%;text-align: center">
                                        <van-field v-model="formUploadImg.txid" label="Txid" placeholder="input the transaction id" clearable/>

                                        <img style="width: 40%;margin: 8px"
                                         :src="theImgBase64 ? theImgBase64 : defaultImg"
                                         @click="uploadImg">
                                        </img>
                                        <van-row type="flex" justify="center" style="margin-top: 0.5rem">
                                        <van-button size="small" type="info" style="width: 60%;margin: 1rem" @click="uploadImg">Select photo</van-button>
                                        </van-row>
                                        </div>
            </van-dialog>
               `
})