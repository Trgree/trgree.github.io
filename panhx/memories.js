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
//   photos 照片数组，1~3 张
//     src  照片路径（照片放在 Love_files/ 下，写 './Love_files/xxx.jpg'）
//     note 照片下方的小字备注
// ============================================================
window.MEMORIES = [
    {
        year: '2018',
        date: '06.29',
        title: '在一起的第一天',
        text: '世界很大，遇见你真好。从这一天起，我们的故事开始了。',
        photos: [
            { src: './Love_files/bg.png', note: '那天' }
        ]
    },
    {
        year: '2019',
        date: '夏天',
        title: '一起看海',
        text: '牵着你的手，看海、看天、看很远很远的以后。',
        photos: [
            { src: './Love_files/bg2.jpeg', note: '海边' },
            { src: './Love_files/bg5.jpeg', note: '浪花' },
            { src: './Love_files/bg6.jpeg', note: '背影' }
        ]
    },
    {
        year: '2020',
        date: '秋天',
        title: '湖边的倒影',
        text: '背靠背坐着，水里有我们，也有安静的时光。',
        photos: [
            { src: './Love_files/bg3.jpeg', note: '倒影' }
        ]
    },
    {
        year: '2021',
        date: '春天',
        title: '公园里的日常',
        text: '没有目的地，只是和你走走停停，就很开心。',
        photos: [
            { src: './Love_files/bg4.jpeg', note: '自拍' },
            { src: './Love_files/bg.jpeg', note: '草地' }
        ]
    }
];
