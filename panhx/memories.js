// ============================================================
// 回忆数据 —— 单独维护在这个文件里，改这里即可，不用动页面
//
// 每段回忆一个 { ... }，数组里的顺序就是页面显示顺序
// 同一年写多个 { ... }，会自动归到同一组
//
// 字段说明：
//   year   年份（用于分组 + 顶部年份导航，如 '2019'）
//   date   日期/时间标签（随便写，如 '06.29'、'夏天'、'圣诞节'）
//   title  标题
//   text   几句描述
//   photos 照片数组，1~8 张
//     src  照片路径（照片放在 Love_files/memories/ 下，写 './Love_files/memories/xxx.jpg'）
//     note 照片下方的小字备注
//
// 新增或修改 Love_files/memories/*.jpg 后，请运行 panhx/generate_thumbnails.sh
// 生成同名缩略图到 Love_files/memories/thumbs/（长边 480px / JPEG q68，整张等比缩小不裁剪）。
// 页面列表只加载缩略图，灯箱使用这里的原图。
// ============================================================
window.MEMORIES = [
    {
        year: '2018',
        date: '06.23',
        title: '第一次约会',
        text: '2018 年 6 月 23 日，世界之窗，我们的第一次约会。那时还没有在一起，只是两个刚认识的人在景点里走走逛逛，你蹲在回廊里比着剪刀手，笑得眼睛弯弯。后来想想，故事就是从这一天悄悄开始的。',
        photos: [
            { src: './Love_files/memories/2018_worldwindow_01.jpg', note: '回廊里的你' }
        ]
    },
    {
        year: '2018',
        date: '08.05',
        title: '麦里浩径徒步',
        text: '第一次一起去香港麦里浩径徒步，翻山越岭，一路海景。累是真的累，开心也是真的开心。',
        photos: [
            { src: './Love_files/memories/2018_maili_01.jpg', note: '沙滩' },
            { src: './Love_files/memories/2018_maili_02.jpg', note: '徒步的我们' },
            { src: './Love_files/memories/2018_maili_03.jpg', note: '海边的你' },
            { src: './Love_files/memories/2018_maili_04.jpg', note: '一路同行' }
        ]
    },
    {
        year: '2018',
        date: '09.08',
        title: '一起去大鹏',
        text: '那年秋天，我们牵手走过大鹏古城的石板路，在许愿墙前驻足，又一起去看海。世界那么大，和你一起，哪里都是风景。',
        photos: [
            { src: './Love_files/memories/2018_dapeng_01.jpg', note: '古城老街' },
            { src: './Love_files/memories/2018_dapeng_02.jpg', note: '海边' }
        ]
    },
    {
        year: '2018',
        date: '12.24',
        title: '万象天地的圣诞',
        text: '平安夜，万象天地的"时光博物馆"。灯光、圣诞装饰，还有第一次一起过节的我们。',
        photos: [
            { src: './Love_files/memories/2018_christmas_01.jpg', note: '圣诞夜的我们' },
            { src: './Love_files/memories/2018_christmas_02.jpg', note: '打卡拍照' },
            { src: './Love_files/memories/2018_christmas_03.jpg', note: '花墙前' },
            { src: './Love_files/memories/2018_christmas_04.jpg', note: '时光博物馆' }
        ]
    },
    {
        year: '2019',
        date: '03.17',
        title: '泡温泉',
        text: '春天去恩平锦江温泉，泡在热气腾腾的池子里，旁边就是假山瀑布。偷得浮生半日闲。',
        photos: [
            { src: './Love_files/memories/2019_wenquan_01.jpg', note: '泡温泉' },
            { src: './Love_files/memories/2019_wenquan_02.jpg', note: '瀑布池里' },
            { src: './Love_files/memories/2019_wenquan_03.jpg', note: '温泉合照' }
        ]
    },
    // {
    //     year: '2019',
    //     date: '03.31',
    //     title: '绝望坡徒步',
    //     text: '冲着"绝望坡"的名头去徒步，山路不好走，好在风景值得。你走得比我快，一路等我。',
    //     photos: [
    //         { src: './Love_files/memories/2019_juewangpo_01.jpg', note: '远山' },
    //         { src: './Love_files/memories/2019_juewangpo_02.jpg', note: '山野' },
    //         { src: './Love_files/memories/2019_juewangpo_03.jpg', note: '绝望坡路牌' },
    //         { src: './Love_files/memories/2019_juewangpo_04.jpg', note: '山脊徒步' }
    //     ]
    // },
    {
        year: '2019',
        date: '05.02',
        title: '海边露营',
        text: '五一假期，大辣岬岛，我们第一次一起在海边露营。搭帐篷、看海、围着篝火聊天，清晨醒来就是浪声。那时的我们什么都觉得新鲜，什么都想一起去试试。',
        photos: [
            { src: './Love_files/memories/2019_camp_01.jpg', note: '海边的帐篷' },
            { src: './Love_files/memories/2019_camp_02.jpg', note: '海边的你' },
            { src: './Love_files/memories/2019_camp_03.jpg', note: '我们的合照' },
            { src: './Love_files/memories/2019_camp_04.jpg', note: '夜晚的篝火' }
        ]
    },
    {
        year: '2019',
        date: '07.07',
        title: '人才公园的傍晚',
        text: '夏天的傍晚，深圳人才公园。在草坪上自拍、看城市亮起灯，日子简单又舒服。',
        photos: [
            { src: './Love_files/memories/2019_rencai_01.jpg', note: '草坪' },
            { src: './Love_files/memories/2019_rencai_02.jpg', note: '傍晚的你' },
            { src: './Love_files/memories/2019_rencai_03.jpg', note: '比心的你' },
            { src: './Love_files/memories/2019_rencai_04.jpg', note: '草地上' }
        ]
    },
    {
        year: '2019',
        date: '09.01',
        title: '彩云之南',
        text: '第一次一起出远门，去了云南泸沽湖。坐猪槽船漂在湖面上，牵手走过林间的小路，再一起在草海边的长凳上坐着看远山。天很蓝，湖很静，日子慢得像在度假。',
        photos: [
            { src: './Love_files/memories/2019_yunnan_01.jpg', note: '林间小路上的我们' },
            { src: './Love_files/memories/2019_yunnan_02.jpg', note: '草海边的长凳' },
            { src: './Love_files/memories/2019_yunnan_03.jpg', note: '泸沽湖的猪槽船' },
            { src: './Love_files/memories/2019_yunnan_04.jpg', note: '坐在水中的石台上' },
            { src: './Love_files/memories/2019_yunnan_05.jpg', note: '湖面上的倒影' },
            { src: './Love_files/memories/2019_yunnan_06.jpg', note: '木栈道边' },
            { src: './Love_files/memories/2019_yunnan_07.jpg', note: '古城水边的午后' }
        ]
    },
    {
        year: '2020',
        date: '04.18',
        title: '广州动物园',
        text: '去广州动物园看小熊猫、看天鹅，晚上顺路去珠江边看广州塔亮灯。',
        photos: [
            { src: './Love_files/memories/2020_zoo_01.jpg', note: '花丛前的我们' },
            { src: './Love_files/memories/2020_zoo_02.jpg', note: '小熊猫' },
            { src: './Love_files/memories/2020_zoo_03.jpg', note: '天鹅' },
            { src: './Love_files/memories/2020_zoo_04.jpg', note: '广州塔夜色' }
        ]
    },
    {
        year: '2020',
        date: '05.20',
        title: '520',
        text: '2020 年的 520，你抱着一束红玫瑰笑得很甜。仪式感这件事，我们俩一直都很认真。',
        photos: [
            { src: './Love_files/memories/2020_520_01.jpg', note: '红玫瑰' },
            { src: './Love_files/memories/2020_520_02.jpg', note: '闻见花香' }
        ]
    },
    {
        year: '2020',
        date: '10.01',
        title: '国庆回汕尾',
        text: '国庆回汕尾老家，一桌子的海鲜，海边并肩坐着比心，还有一起去挑的那对对戒。',
        photos: [
            { src: './Love_files/memories/2020_shanwei_gq_01.jpg', note: '海鲜大餐' },
            { src: './Love_files/memories/2020_shanwei_gq_02.jpg', note: '海边' },
            { src: './Love_files/memories/2020_shanwei_gq_03.jpg', note: '沙滩上比心' },
            { src: './Love_files/memories/2020_shanwei_gq_04.jpg', note: '对戒' }
        ]
    },
    {
        year: '2020',
        date: '12.12',
        title: '我们领证啦',
        text: '2020 年 12 月 12 日，在南山民政局，两本红本本，一束香槟玫瑰。从这一天起，我们成了彼此法律上的家人。',
        photos: [
            { src: './Love_files/memories/2020_marry_01.jpg', note: '红本本与玫瑰' },
            { src: './Love_files/memories/2020_marry_02.jpg', note: '民政局门口' },
            { src: './Love_files/memories/2020_marry_03.jpg', note: '白头偕老' }
        ]
    },
    {
        year: '2021',
        date: '01.16',
        title: '天露山',
        text: '自驾去新兴天露山，走走玻璃桥、看看花田。山风很大，心情很好。',
        photos: [
            { src: './Love_files/memories/2021_tianlu_01.jpg', note: '花田' },
            { src: './Love_files/memories/2021_tianlu_02.jpg', note: '玻璃桥' },
            { src: './Love_files/memories/2021_tianlu_03.jpg', note: '桥上的我' },
            { src: './Love_files/memories/2021_tianlu_04.jpg', note: '花树下的你' },
            { src: './Love_files/memories/2021_tianlu_05.jpg', note: '桥面倒影' }
        ]
    },
    {
        year: '2021',
        date: '02.14',
        title: '回家过年',
        text: '春节回汕尾老家，一大家子团团圆圆。团年饭、拜年、晚上放仙女棒，年味十足。',
        photos: [
            { src: './Love_files/memories/2021_shanwei_ny_01.jpg', note: '吹着海风' },
            { src: './Love_files/memories/2021_shanwei_ny_04.jpg', note: '团年饭' },
            { src: './Love_files/memories/2021_shanwei_ny_05.jpg', note: '烟花的你' }
        ]
    },
    {
        year: '2021',
        date: '02.17',
        title: '摘草莓',
        text: '去草莓园摘草莓，蹲在田垄里挑最大最红的。自己摘的草莓，格外甜。',
        photos: [
            { src: './Love_files/memories/2021_caomei_02.jpg', note: '草莓田里' },
            { src: './Love_files/memories/2021_caomei_03.jpg', note: '满满一篮' }
        ]
    },
    {
        year: '2021',
        date: '02.19',
        title: '欢乐港湾',
        text: '傍晚的欢乐港湾，落日、摩天轮、海边的风。逛到天黑，一起看夜景。',
        photos: [
            { src: './Love_files/memories/2021_huanle_01.jpg', note: '落日码头' },
            { src: './Love_files/memories/2021_huanle_03.jpg', note: '夜色步道' },
            { src: './Love_files/memories/2021_huanle_04.jpg', note: '摩天轮下的我们' }
        ]
    },
    {
        year: '2021',
        date: '03.14',
        title: '为你披上婚纱',
        text: '2021 年 3 月，试婚纱、拍婚纱照。你在镜子前转来转去，白纱、中式礼服一套套地换。看着你穿上婚纱的那一刻，我知道这辈子就是你了。',
        photos: [
            { src: './Love_files/memories/2021_wedding_01.jpg', note: '第一次试纱' },
            { src: './Love_files/memories/2021_wedding_02.jpg', note: '白纱与西装' },
            { src: './Love_files/memories/2021_wedding_03.jpg', note: '中式红礼服' },
            { src: './Love_files/memories/2021_wedding_04.jpg', note: '秋千上的我们' },
            { src: './Love_files/memories/2021_wedding_05.jpg', note: '依偎' }
        ]
    },
    {
        year: '2021',
        date: '04.17',
        title: '长沙行',
        text: '婚前的小旅行，去了长沙。橘子洲头、爱晚亭、岳麓山下，一路吃吃喝喝。和喜欢的人一起，连走错路都开心。',
        photos: [
            { src: './Love_files/memories/2021_changsha_01.jpg', note: '古建筑前合影' },
            { src: './Love_files/memories/2021_changsha_02.jpg', note: '草坪上' },
            { src: './Love_files/memories/2021_changsha_03.jpg', note: '橘子洲头' }
        ]
    },
    {
        year: '2021',
        date: '06.13',
        title: '提亲',
        text: '2021 年 6 月 13 日，正式提亲。你抱着花，身后是红气球和囍字。两家人的关系从这一天起，一步步走向一个新的家。',
        photos: [
            { src: './Love_files/memories/2021_tiqin_01.jpg', note: '抱着花束' },
            { src: './Love_files/memories/2021_tiqin_02.jpg', note: '红气球与囍字' }
        ]
    },
    {
        year: '2021',
        date: '06.24',
        title: '生日快乐',
        text: '你的生日。挑了蛋糕、吃一顿好的、吹蜡烛许愿，还有我准备的礼物。往后每一年，都陪你过。',
        photos: [
            { src: './Love_files/memories/2021_birthday_01.jpg', note: '挑蛋糕' },
            { src: './Love_files/memories/2021_birthday_02.jpg', note: '生日晚餐' },
            { src: './Love_files/memories/2021_birthday_03.jpg', note: '许愿' },
            { src: './Love_files/memories/2021_birthday_04.jpg', note: '礼物' }
        ]
    },
    {
        year: '2021',
        date: '06.27',
        title: '文和友',
        text: '去文和友打卡，复古的街景、满墙的霓虹招牌，像回到老长沙。你在老街里逛到停不下来。',
        photos: [
            { src: './Love_files/memories/2021_wenheyou_01.jpg', note: '文和友' },
            { src: './Love_files/memories/2021_wenheyou_02.jpg', note: '复古街景' },
            { src: './Love_files/memories/2021_wenheyou_03.jpg', note: '老街里的你' },
            { src: './Love_files/memories/2021_wenheyou_04.jpg', note: '俯瞰老街' }
        ]
    },
    {
        year: '2021',
        date: '08.14',
        title: '阿尔卑斯冰雪世界',
        text: '七夕去深圳阿尔卑斯冰雪世界，欧式小镇、白马马车，还有满地的"雪"。',
        photos: [
            { src: './Love_files/memories/2021_aerbeisi_01.jpg', note: '花艺打卡' },
            { src: './Love_files/memories/2021_aerbeisi_02.jpg', note: '欧式小镇' },
            { src: './Love_files/memories/2021_aerbeisi_03.jpg', note: '小楼前' },
            { src: './Love_files/memories/2021_aerbeisi_04.jpg', note: '白马马车' }
        ]
    },
    {
        year: '2021',
        date: '08.14',
        title: '第一次滑冰',
        text: '在冰场上扶着海豚，一点一点往前挪。第一次滑冰，紧张又好笑。',
        photos: [
            { src: './Love_files/memories/2021_huabing_01.jpg', note: '小镇街景' },
            { src: './Love_files/memories/2021_huabing_02.jpg', note: '坐着滑雪' },
            { src: './Love_files/memories/2021_huabing_03.jpg', note: '一起合影' },
            { src: './Love_files/memories/2021_huabing_04.jpg', note: '扶着海豚学滑冰' }
        ]
    },
    {
        year: '2022',
        date: '01.13',
        title: '我们的婚礼',
        text: '2022 年 1 月 13 日，婚礼。堵门的热闹、单膝跪地的誓言、舞台上的灯光，还有你穿白纱朝我走来的样子。这一天，我们把彼此交到了对方手里。',
        photos: [
            { src: './Love_files/memories/2022_hunyan_01.jpg', note: '单膝跪地' },
            { src: './Love_files/memories/2022_hunyan_02.jpg', note: '婚礼仪式' },
            { src: './Love_files/memories/2022_hunyan_03.jpg', note: '堵门抢亲' },
            { src: './Love_files/memories/2022_hunyan_04.jpg', note: '婚礼外景' }
        ]
    },
    {
        year: '2022',
        date: '02.01',
        title: '广州永庆坊',
        text: '春节去广州永庆坊，骑楼老街、红砖墙、荔枝湾的水。逛吃逛吃，年味满满。',
        photos: [
            { src: './Love_files/memories/2022_yongqing_01.jpg', note: '福星高照前合影' },
            { src: './Love_files/memories/2022_yongqing_02.jpg', note: '红砖墙打卡' },
            { src: './Love_files/memories/2022_yongqing_03.jpg', note: '荔枝湾' },
            { src: './Love_files/memories/2022_yongqing_04.jpg', note: '晚餐' }
        ]
    },
    {
        year: '2022',
        date: '07',
        title: '肚子里的小生命',
        text: '2022 年夏天，我们有了小楷。孕照里你挺着肚子笑得温柔，我扶着你的肚子，又紧张又期待。一个家，从此要变成三个人了。',
        photos: [
            { src: './Love_files/memories/2022_huaiyun_01.jpg', note: '一起期待' },
            { src: './Love_files/memories/2022_huaiyun_02.jpg', note: '孕照' }
        ]
    },
    {
        year: '2022',
        date: '07.09',
        title: '顺德园林',
        text: '去顺德逛清晖园，亭台楼阁、锦鲤池塘。傍晚在江边看日落，安静又惬意。',
        photos: [
            { src: './Love_files/memories/2022_shunde_01.jpg', note: '清晖园' },
            { src: './Love_files/memories/2022_shunde_02.jpg', note: '花窗旁' },
            { src: './Love_files/memories/2022_shunde_03.jpg', note: '江边日落' },
            { src: './Love_files/memories/2022_shunde_04.jpg', note: '园林里的你' }
        ]
    },
    {
        year: '2022',
        date: '12.19',
        title: '欢迎你，小楷',
        text: '2022 年 12 月 19 日，我们的小楷出生了。小小的脚印、小小的你，让这个家从此多了一份牵挂，也多了一份热闹。',
        photos: [
            { src: './Love_files/memories/2022_baby_01.jpg', note: '第一个脚印' },
            { src: './Love_files/memories/2022_baby_02.jpg', note: '小小的你' },
            { src: './Love_files/memories/2022_baby_03.jpg', note: '妈妈和你' }
        ]
    },
    {
        year: '2023',
        date: '01.16',
        title: '小楷满月了',
        text: '满月、百日，小楷一天天长大。从襁褓里的小小一只，到会笑、会闹、会抓东西。蛋糕、气球、"不差钱"的福袋，还有我们仨的第一张全家福。',
        photos: [
            { src: './Love_files/memories/2023_baby_01.jpg', note: '满月的你' },
            { src: './Love_files/memories/2023_baby_02.jpg', note: '不差钱福袋' },
            { src: './Love_files/memories/2023_baby_03.jpg', note: '我们仨' },
            { src: './Love_files/memories/2023_baby_04.jpg', note: '100天快乐' }
        ]
    },
    {
        year: '2023',
        date: '04.01',
        title: '虹桥公园',
        text: '带小楷去光明虹桥公园，推着婴儿车走红色的桥，一家三代一起散步。',
        photos: [
            { src: './Love_files/memories/2023_hongqiao_01.jpg', note: '虹桥上' },
            { src: './Love_files/memories/2023_hongqiao_02.jpg', note: '推着小楷' },
            { src: './Love_files/memories/2023_hongqiao_03.jpg', note: '三代同框' },
            { src: './Love_files/memories/2023_hongqiao_04.jpg', note: '走虹桥' }
        ]
    },
    {
        year: '2023',
        date: '07.01',
        title: '巽寮湾看海',
        text: '带小楷第一次去巽寮湾。游泳圈、沙滩、海浪，小家伙戴着墨镜坐在圈里不肯起来，爸爸背着他往海里走。',
        photos: [
            { src: './Love_files/memories/2023_xunliao_01.jpg', note: '圈里的小楷' },
            { src: './Love_files/memories/2023_xunliao_02.jpg', note: '睡着的你' },
            { src: './Love_files/memories/2023_xunliao_03.jpg', note: '海边的你' },
            { src: './Love_files/memories/2023_xunliao_04.jpg', note: '爸爸背你踩水' },
            { src: './Love_files/memories/2023_xunliao_05.jpg', note: '回酒店啦' }
        ]
    },
    {
        year: '2023',
        date: '09.09',
        title: '再游香港',
        text: '香港一日游，街头的招牌、海边的金色猩猩，还有夜里亮起灯的维港。走到腿酸，看到天黑。',
        photos: [
            { src: './Love_files/memories/2023_hk_01.jpg', note: '香港街头' },
            { src: './Love_files/memories/2023_hk_02.jpg', note: '香港街头合影' },
            { src: './Love_files/memories/2023_hk_03.jpg', note: '猩猩前的合照' },
            { src: './Love_files/memories/2023_hk_04.jpg', note: '金色猩猩' },
            { src: './Love_files/memories/2023_hk_05.jpg', note: '维港夜色' }
        ]
    },
    {
        year: '2023',
        date: '12.31',
        title: '跨年去上海',
        text: '2023 年最后一天，我们在上海跨年。白天逛豫园，看老房子、假山池水，外滩的灯亮起来；再进迪士尼，看城堡、在商店里挑玩偶，等到烟花在头顶炸开。新的一年，也要和你一起。',
        photos: [
            { src: './Love_files/memories/2023_shanghai_01.jpg', note: '外滩的夜' },
            { src: './Love_files/memories/2023_shanghai_02.jpg', note: '老房子的你' },
            { src: './Love_files/memories/2023_shanghai_03.jpg', note: '豫园里的你' },
            { src: './Love_files/memories/2023_shanghai_04.jpg', note: '豫园合影' },
            { src: './Love_files/memories/2023_shanghai_05.jpg', note: '城堡前的你' },
            { src: './Love_files/memories/2023_shanghai_06.jpg', note: '迪士尼的合照' },
            { src: './Love_files/memories/2023_shanghai_07.jpg', note: '商店里的朱迪' },
            { src: './Love_files/memories/2023_shanghai_08.jpg', note: '跨年的烟花' }
        ]
    },
    {
        year: '2024',
        date: '02.14',
        title: '带娃回汕尾',
        text: '春节带小楷回汕尾老家，海边玩沙、学走路。小家伙在沙滩上留下一串小脚印。',
        photos: [
            { src: './Love_files/memories/2024_shanwei_01.jpg', note: '陪你玩沙' },
            { src: './Love_files/memories/2024_shanwei_02.jpg', note: '学走路' },
            { src: './Love_files/memories/2024_shanwei_03.jpg', note: '一家三口' },
            { src: './Love_files/memories/2024_shanwei_04.jpg', note: '海边的我们' }
        ]
    },
    {
        year: '2024',
        date: '12.19',
        title: '新家',
        text: '2024 年 12 月 19 日，深圳的新家入伙。贴福字、搬家具、招呼亲友来吃入伙饭。这是属于我们自己的窝，从此往后，灯火可亲。',
        photos: [
            { src: './Love_files/memories/2024_xinjia_01.jpg', note: '新家客厅' },
            { src: './Love_files/memories/2024_xinjia_02.jpg', note: '入伙贴福' },
            { src: './Love_files/memories/2024_xinjia_03.jpg', note: '入伙饭' },
            { src: './Love_files/memories/2024_xinjia_04.jpg', note: '热闹的客厅' }
        ]
    },
    {
        year: '2025',
        date: '06.01',
        title: '珠海澳门',
        text: '2025 年六一，带小楷去珠海澳门。威尼斯人的天空、圆明新园的白色宫殿、教堂里的光。小朋友第一次出远门，一路新鲜。',
        photos: [
            { src: './Love_files/memories/2025_zhuhai_01.jpg', note: '澳门威尼斯人' },
            { src: './Love_files/memories/2025_zhuhai_02.jpg', note: '圆明新园' },
            { src: './Love_files/memories/2025_zhuhai_03.jpg', note: '教堂的光' },
            { src: './Love_files/memories/2025_zhuhai_04.jpg', note: '妈妈和你' },
            { src: './Love_files/memories/2025_zhuhai_06.jpg', note: '水法前的我们' }
        ]
    },
    {
        year: '2025',
        date: '08.01',
        title: '贵州的瀑布',
        text: '2025 年暑假，去贵州看黄果树瀑布。水从高处轰隆隆落下，凉气扑面。站在瀑布前，牵着你和孩子，觉得这一趟值了。',
        photos: [
            { src: './Love_files/memories/2025_guizhou_01.jpg', note: '黄果树瀑布' },
            { src: './Love_files/memories/2025_guizhou_02.jpg', note: '瀑布前的你' },
            { src: './Love_files/memories/2025_guizhou_03.jpg', note: '瀑布前的我' },
            { src: './Love_files/memories/2025_guizhou_04.jpg', note: '瀑布前的合照' }
        ]
    },
    {
        year: '2025',
        date: '08.30',
        title: '再游广州动物园',
        text: '带小楷去广州动物园，喂长颈鹿、看狮子。小朋友看什么都新鲜，一路叽叽喳喳。',
        photos: [
            { src: './Love_files/memories/2025_zoo_01.jpg', note: '狮子' },
            { src: './Love_files/memories/2025_zoo_02.jpg', note: '长颈鹿' },
            { src: './Love_files/memories/2025_zoo_03.jpg', note: '喂长颈鹿' },
            { src: './Love_files/memories/2025_zoo_04.jpg', note: '看动物' }
        ]
    },
    {
        year: '2025',
        date: '10.02',
        title: '潮汕的味道',
        text: '国庆假期，去潮汕。广济桥的夜色、海边的风，还有吃不完的牛肉和粿条。小楷在古城里跑跑跳跳，一家人的旅行，热闹又踏实。',
        photos: [
            { src: './Love_files/memories/2025_chaoshan_01.jpg', note: '海边的你' },
            { src: './Love_files/memories/2025_chaoshan_02.jpg', note: '广济门夜色' },
            { src: './Love_files/memories/2025_chaoshan_03.jpg', note: '古城里的小楷' }
        ]
    },
    {
        year: '2026',
        date: '08.29',
        title: '河源万绿湖',
        text: '自驾去河源万绿湖，湖光山色，一家三代游船。晚上泡温泉、看表演，舒舒服服。',
        photos: [
            { src: './Love_files/memories/2026_wanlvhu_01.jpg', note: '吃饭的小楷' },
            { src: './Love_files/memories/2026_wanlvhu_02.jpg', note: '赤脚撒欢' },
            { src: './Love_files/memories/2026_wanlvhu_03.jpg', note: '温泉泡池' },
            { src: './Love_files/memories/2026_wanlvhu_04.jpg', note: '湖边三代' },
            { src: './Love_files/memories/2026_wanlvhu_05.jpg', note: '晚上看表演' }
        ]
    },
    {
        year: '2026',
        date: '10.04',
        title: '桔钓沙',
        text: '国庆去大鹏桔钓沙。小楷在沙滩上玩水玩沙，我们就在旁边看着，岁月静好。',
        photos: [
            { src: './Love_files/memories/2026_jiesha_01.jpg', note: '小楷的背影' },
            { src: './Love_files/memories/2026_jiesha_02.jpg', note: '逛小店' },
            { src: './Love_files/memories/2026_jiesha_03.jpg', note: '海边玩沙' },
            { src: './Love_files/memories/2026_jiesha_04.jpg', note: '绿道散步' }
        ]
    }
];
