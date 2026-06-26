
Vue.http.interceptors.push(function(request) {
	return function(response) {
		if (response.body.code === 999) {
			if(window.location.href.indexOf('/login') !== -1
				|| window.location.href.indexOf('/register') !== -1
				|| window.location.href.indexOf('/v2/forgetLoginPwd') !== -1
				|| window.location.href.indexOf('/xcoin-forget-login-pwd') !== -1
				|| window.location.href.indexOf('/privacyAgreement') !== -1
				|| window.location.href.indexOf('/signUp') !== -1){
				return
			}
			layer.open({
				title : tc('提示'),
				icon : '7',
				closeBtn : 0,
				btn : [],
				content : 'you are offline, please retry login!',
				time : 2000,
				end : function() {
					window.location.href = '/login';
				}
			});
		} else if (response.body.code != 200) {
			response.ok = false;
			if(response.body.msg){
				layer.msg(response.body.msg);
			} else {
				if(response.status !== 200){
					layer.msg('error:' + response.status);
				}
			}
		}
	};
});

var GLOBAL = {
	systemSetting : {
		currencyUnit : ''
	}
};
initGlobal();

function initGlobal() {
	var systemSetting = sessionStorage.getItem('systemSetting');
	if (systemSetting != null) {
		GLOBAL.systemSetting = JSON.parse(systemSetting);
	} else {
		loadSystemSetting();
	}
}

function loadSystemSetting() {
	var that = this;
	Vue.http.get('/masterControl/getSystemSetting').then(function(res) {
		GLOBAL.systemSetting = res.body.data;
		sessionStorage.setItem('systemSetting', JSON.stringify(GLOBAL.systemSetting));
	});
}

/**
 * 由于js存在精度丢失的问题,需要对其进行四舍五入处理
 * 
 * @param num
 * @param digit
 *            小数位数, 不填则默认4为小数
 * @returns
 */
function numberFormat(num, digit) {
	if (digit == null) {
		digit = 4;
	}
	return parseFloat(Number(num).toFixed(digit));
}


function sleepNow (numberMillis){
	var now = new Date();
	var exitTime = now.getTime() + numberMillis;
	while (true) {
		now = new Date();
		if (now.getTime() > exitTime) return;
	}
}
/**
 * 获取url参数
 * 
 * @param name
 * @returns
 */
function getQueryString(name) {
	var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)', 'i');
	var r = window.location.search.substr(1).match(reg);
	if (r != null)
		return unescape(r[2]);
	return null;
}

//写Cookie
function addCookie(objName, objValue, objHours) {
	var str = objName + "=" + escape(objValue); //编码
	if (objHours > 0) {//为0时不设定过期时间，浏览器关闭时cookie自动消失
		var date = new Date();
		var ms = objHours * 3600 * 1000;
		date.setTime(date.getTime() + ms);
		str += "; expires=" + date.toGMTString();
	}
	document.cookie = str;
}

//读Cookie
function getCookie(objName) {//获取指定名称的cookie的值
	var arrStr = document.cookie.split("; ");
	for (var i = 0; i < arrStr.length; i++) {
		var temp = arrStr[i].split("=");
		if (temp[0] == objName) return unescape(temp[1]);  //解码
	}
	return "";
}

function isXHelperApp() {
	return getCookie('XHelperApp') === '1'
}

function isXWalletApp() {
	return getCookie('XWalletApp') === '1'
}

function toStar(str){
	if(null != str && str != undefined){
		if(str.length <= 3){
			return "*" + str.substring(1,str.length);
		} else if(str.length > 3 && str.length <= 6){
			return "**" + str.substring(2,str.length);
		} else if(str.length > 6){
			return str.substring(0,2) + "****" + str.substring(6,str.length)
		}
	} else {
		return "";
	}
}

function getQueryVariable(variable)
{
	var query = window.location.search.substring(1);
	var vars = query.split("&");
	for (var i=0;i<vars.length;i++) {
		var pair = vars[i].split("=");
		if(pair[0] == variable){return pair[1];}
	}
	return(false);
}


function handelCopy(val) {
	app.$copyText(val).then(
		function (e) {
			app.$notify({ type: 'success', message: 'copyed: ' + val });
		},
		function (e) {
			app.$notify({ type: 'fail', message: 'copy fail'});
		}
	);
}

function cutTooLongStr(content, len) {
	if(len === undefined){
		len = 6;
	}
	if(content && content.length > len){
		return content.substring(0, len) + '...'
	}
	return content;
}

function cutTooLongStrFromLast(content, len) {
	if(len === undefined){
		len = 6;
	}
	if(content && content.length > len){
		return '...' + content.substring(content.length - len, content.length)
	}
	return content;
}

