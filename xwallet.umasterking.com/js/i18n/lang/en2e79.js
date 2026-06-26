// 准备翻译的语言环境信息
const i18Messages = {
    en_US: {
        //loginPage
        '登录/注册': 'Login/Register',
        '登录': 'Login',
        '注册': 'Register',
        '请输入用户名': 'Please input username',
        '请输入密码': 'Please input password',
        '请输入登录密码': 'Please input login password',
        '请输入您的姓名': 'Please input your name',
        '注册并登录':'Register and Login',

        //homePage
        '充值': 'Recharge',
        '提现': 'Withdraw',
        '收款码': 'Cards',
        '保证金': 'Deposit',
        '接单记录': 'Orders',
        '申诉记录': 'Appeal',
        '帐变记录': 'Account',
        '个人充提': 'R&W',
        '接单情况': 'Summary',
        '代理中心': 'Agent',
        '系统公告': 'Bulletin',
        '在线客服': 'OnlineService',
        '退出登录': 'Logout',
        '我的主页': 'HomePage',
        '确认提现': 'Withdraw',

        //footer
        '排行榜': 'RankingList',
        '接单': 'Receiving',
        '审核': 'Review',
        '我的': 'Home',

        //ranking-list
        '奖励金排行榜': 'BountyRankingList',
        '今日奖励金排行榜': 'Today BountyRankingList',
        '累计排行榜': 'All',
        '排行': 'Ranking',
        '账号': 'User',
        '奖励金': 'Bounty',
        '累计奖励金排行榜': 'All',
        '今日排行榜': 'Today BountyRankingList',

        //person-info
        '姓名': 'Name',
        '用户名': 'UserName',
        '真实姓名': 'RealName',
        '手机号': 'PhoneNo',
        '提现银行卡信息': 'Withdrawal UPI',
        '银行卡': 'BankCard',
        '电子账户': 'E-Wallet',
        '登录密码': 'LoginPassword',
        '资金密码': 'MoneyPwd',
        '点击修改登录密码': 'Click Here Update',
        '点击修改资金密码': 'Click Here Update',
        '旧的登录密码': 'Old Login Password',
        '新的登录密码': 'New Login Password',
        '确认登录密码': 'Confirm Login Password',
        '确认修改': 'Confirm Update',
        '确认设置': 'Confirm Set',
        '返回': 'Back',
        '旧的资金密码': 'Old Money Password',
        '新的资金密码': 'New Money Password',
        '确认资金密码': 'Confirm Money Password',
        '资金密码不正确': 'Wrong Money Password',
        '电子邮件': 'Email Address',


        '个人信息': 'Personal Info',
        '修改登录密码': 'Update Login Password',
        '请输入旧的登录密码': 'Please input old login password',
        '请输入新的登录密码': 'Please input new login password',
        '提示': 'tips',
        '请输入确认登录密码': 'Please confirm new login password',
        '密码不一致': 'The two passwords are inconsistent',
        '登录密码不合法!请输入以字母开头,长度为6-15个字母和数字的密码': 'Illegal login password! Please enter a password that starts with a letter and is 6-15 letters and numbers in length',
        '登录密码不合法!请输入以字母开头，长度为8-15位的密码，必须同时包括数字、大写字母、小写字母和特殊字符': 'Illegal login password! Please enter a password that starts with a letter and is 8-15 characters long. It must include numbers, uppercase letters, lowercase letters, and special characters.',
        '登录密码修改成功': 'Update Success',
        '修改资金密码': 'Update Money Password',
        '请输入旧的资金密码': 'Please input old money password',
        '请输入新的资金密码': 'Please input new money password',
        '请输入确认资金密码': 'Please confirm new money password',
        '资金密码修改成功': 'Update Success',
        '请输入验证码': 'Please enter OTP',




        '绑定银行卡': 'Bind bank card',
        '开户银行': 'BankName',
        '开户姓名': 'CardName',
        '银行卡号': 'BankCard account number',
        '点击更换银行卡': 'Update Bank Card',
        '点击补充银行卡': 'Add Bank Card',
        '未补充': 'Add',
        '请输入开户银行': 'Please Input Bank Name',
        '请输入开户人姓名': 'Please Input Bank Card Name',
        '请输入银行卡账号': 'Please Input Bank Card Code',
        '确认绑定': 'Confirm',
        '确认操作': 'Confirm',
        '操作成功': 'Success',
        '保存': 'Save',

        //virtual-wallet-info
        '电子账户': 'UPI',
        '账户地址': 'Account',
        '点击更换电子账户': 'Update  ',
        '点击补充电子账户': 'Add ',
        '绑定电子账户': 'Add Account',
        '请输入账户地址': 'Please Input Account',
        '成功': 'Success',

        //agent-center
        '代理中心': 'AgentCenter',
        '团队': 'Team',
        '下级账号管理': 'SubUser',
        '下级开户': 'Open SubUser',
        '充值记录': 'Recharge',
        '提现记录': 'Withdraw',

        //lower-level-account-manage  1中文 和js 列举   2 中文修改  3 js修改  4 后台修改todo
        '注册时间': 'RegisterTime',
        '最近登录时间': 'LastLogin',
        '返点': 'Rebate',
        '调整返点': 'ChangeRebate',
        '上一页': 'Last',
        '下一页': 'Next',
        '通道': 'PayType',
        '指定账号及直接下级': 'OneUser&SubUser',
        '所有账号': 'All User',
        '查询': 'Query',

        //lower-level-open-an-account
        '用户类型': 'UserType',
        '会员': 'User',
        '代理': 'Agent',
        '增加': 'Add',
        '操作': 'Operation',
        '请选择': 'Please Select',
        '删除': 'Delete',
        '生成链接': 'Create Url',
        '邀请注册链接': 'Invite Register Url',
        '邀请码': 'InviteCode',
        '复制': 'Copy',
        '下级开户': 'SubUser',
        '请选择开户类型': 'Please Select UserType',
        '至少增加一个通道': 'At Least One PayType',
        '请选择通道': 'Please Select PayType',
        '请设置返点': 'Please Set Rebate',
        '不能设置重复的通道': 'PayType Cannot Repeat ',

        //lower-level-account-receive-order-record
        '状态': 'Status',
        '帐变类型':'Account Transaction Type',
        '时间': 'Time',
        '类型': 'Type',
        '金额': 'Amount',
        '团队接单明细': 'Team Orders',


        //lower-level-withdraw-details
        '订单号': 'OrderNo',
        '所有下级会员': 'All Sub User',
        '所有下级代理': 'All Sub Agent',
        '团队提现明细': 'Team Withdraw',


        '团队帐变': 'Team Account',


        //lower-level-withdraw-details
        '团队充值明细': 'Team Recharge',
        '账户': 'Account',
        '请先转账后再填写以下信息': 'Please fill in the following information after payment',
        '转账日期': 'Pay Date',
        '转账时间': 'Pay Time',
        '转账人': 'Name',
        '充值金额': 'Amount',

        '请选择充值通道': 'Please Select An Account',
        '暂没有可用的充值通道': 'No Available Account',
        '请输入转账日期': 'Please Input PaymentDate',
        '请输入转账时间': 'Please Input PaymentTime',
        '请输入转账人': 'Please Input Name',
        '请输入充值金额': 'Please Input Amount',
        '正在创建充值订单': 'Recharge Log Creating',
        '提交成功,预计30分钟到帐': 'Recharge Log submitted,we will adjust your quota within 30 minutes',
        '充值订单创建成功,正在跳转到转账页面': 'Recharge Log submitted,',


        '充值或提现': 'All',
        '提交时间': 'Submit Time',

        '提现到': 'withdraw To ',
        '提现到银行卡': 'withdraw To UPI ',
        '提现到电子账户': 'withdraw To UPI',
        '提现金额': 'Amount',
        '提交': 'Submit',
        '卢比': '₹',

        '在线客服': 'Online Service',

        '用户名不合法!请输入以字母开头,长度为6-12个字母和数字的用户名': 'Illegal user name! Please enter a user name that starts with a letter and is 6-12 letters and numbers in length',
        '请输入姓名': 'Please Input Name',
        '请输入手机号': 'Please Input PhoneNo',
        '请输入邀请码': 'Please Input InviteCode',
        '请输入资金密码': 'Please enter the fund password to withdraw and recharge',
        '资金密码不合法!请输入以字母开头,长度为6-15个字母和数字的密码': 'Illegal money password! Please enter a password that starts with a letter and is 6-15 letters and numbers in length',


        '新增收款码': 'Add BankCard&UPI',
        '收款方式': 'CollectionType',
        '收款人': 'Payee',
        '此处必须是收款码的昵称': 'Please Input the nick name of the pay code',
        '点击选择图片': 'Click to select a picture',

        '请选择收款通道': 'Please select a collection channel',
        '请选择收款人': 'Please select payee',
        '请输入收款金额': 'Please enter the collection amount',
        '请选择要上传的图片': 'Please select a picture to upload',
        '操作成功,已通知系统进行审核': 'The operation is successful. The system has been notified for approval',
        '金额类型': 'Amount',
        '累计收款金额': 'TotalAmount',
        '今日收款金额': 'TodayAmount',
        '收款次数': 'Times',
        '查看收款码': 'View collection code',
        '不固定': 'not fixed',
        '次': 'times',

        '切换收款码': 'Manage',
        '自动接单': 'Automatic',
        '开始接单': 'Start',
        '停止接单': 'Stop',
        '确认': 'Confirm',
        '回': 'Back',
        '已经停止接单': 'Order stopped',
        '正在获取订单': 'Getting order',
        '暂无最新订单': 'No latest order',
        '已获取最新订单': 'New order has been obtained',
        '自动接单成功': 'Automatic order receiving succeeded',
        '接单成功,请及时审核': 'Order received successfully, please review in time',
        '收款通道': 'CollectionType',
        '立即接单': 'Take orders immediately',

        '审核订单': 'Review order',
        '确认收到款了吗?': 'Are you sure you have received the payment?',
        '接单时间': 'ReceivingTime',
        '收款金额': 'Amount',
        '收款账号': 'Your Account',
        '确认已支付': 'Confirm Collection',
        '申诉': 'Appeal',
        '查看申诉详情': 'Check Appeal Detail',
        '申诉类型': 'AppealType',
        '发起申诉': 'Start appeal',
        '请选择申诉类型': 'Please select AppealType',
        '请输入实际支付金额': 'Please enter the actual payment amount',
        '实际支付金额须小于收款金额': 'The actual payment amount must be less than the collection amount',
        '实际支付金额须大于收款金额': 'The actual payment amount must be greater than the collection amount',
        '请上传截图': 'Please upload screenshot',
        '发起申诉成功': 'Appeal initiated successfully',
        '实际支付金额': 'actual payment amount',
        '截图': 'screenshot',
        '你的账号':'Your Account',

        '帐变类型': 'TransactionType',
        '帐变时间': 'TransactionTime',
        '个人帐变': 'My Account Detail',



        '今日接单情况': 'Today Order summary information',
        '已支付订单量': 'Order  paid',
        '订单量': 'Order all ',
        '奖励金': 'Bonus',
        '成功率': 'Success rate',
        '代理佣金': 'AgencyBonus',
        '累计接单情况': 'All Order summary information',


        '申诉记录': 'Appeal',
        '撤销成功': 'Revocation succeeded',
        '发起时间': 'AppealTime',
        '用户反映实际支付金额': 'Actual amount from user:',
        '商户反映实际支付金额': 'Actual amount from merchant:',
        '用户发起': 'from user',
        '商户发起': 'from merchant',
        '提供截图': 'Provide screenshots',
        '查看详情': 'Check detail',
        '处理方式': 'Result',

        '商户的截图': 'screenshots of merchant',
        '我的截图': 'screenshots of mine',
        '未提供截图': 'no screenshots',
        '申诉详情': 'Appeal Detail',
        '撤销申诉': 'Cancel appeal',
        '撤销成功': 'Cancel success',


        '请输入金额': 'Please Input Amount',
        '金额不足': 'balance is not enough',
        '发起成功,系统审核通过后会马上为您出款': 'After successful initiation, the system will pay you immediately after passing the review',







    },
    zh_CN: {
    }
}

function  jsTrans(cnName){
    let lang = getCookie('lang');
    if(lang==null||lang==undefined){
        lang='zh_CN';
    }
    if(lang=='en_US'){
        return i18Messages.en_US[cnName];
    }else{
        return cnName;
    }
}