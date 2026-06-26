// <script src="/js/cjs/vue-resource/1.5.1/vue-resource.min.js"></script>
// <script src="/js/cjs/vue-i18n/dist/vue-i18n.js"></script>
// import Vue from 'vue'
// import VueI18n from 'vue-i18n'
// import Cookies from 'js-cookie'
// import elementEnLocale from 'element-ui/lib/locale/lang/en' // element-ui lang
// import elementZhLocale from 'element-ui/lib/locale/lang/zh-CN'// element-ui lang
// import enLocale from './en'
// import zhLocale from './zh'

// 通过选项创建 VueI18n 实例
var locale = 'en_US'
const i18n = new VueI18n({
    locale, // 设置地区
    messages: i18Messages, // 设置地区信息
    silentTranslationWarn: true, // 去除国际化警告
})
Vue.use(i18n)

function tc(content){
    return i18n.tc(content)
}


