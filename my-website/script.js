window.onerror = function(msg, url, line) {
    alert("エラー内容: " + msg + "\n行番号: " + line);
};

function getSubjectColorClass(s, isWeeklyModified) {
    if (isWeeklyModified) return "weekly-changed";
    if (!s) return "";
    if (s.indexOf("総合的な探求") !== -1 || s.indexOf("総探") !== -1 || s.indexOf("LHR") !== -1 || s.indexOf("行事") !== -1 || s.indexOf("テスト") !== -1 || s.indexOf("普通選択") !== -1 || s.indexOf("普通科目選択") !== -1) return "spec";
    if (s.indexOf("体育") !== -1 || s.indexOf("保健") !== -1) return "sub-pe";
    if (s.indexOf("国語") !== -1 || s.indexOf("言語") !== -1 || s.indexOf("論理教養") !== -1 || s.indexOf("論国") !== -1 || s.indexOf("国探") !== -1) return "sub-jp";
    if (s.indexOf("数学") !== -1 || s.indexOf("数Ⅱ") !== -1 || s.indexOf("数B") !== -1 || s.indexOf("解析") !== -1) return "sub-math";
    if (s.indexOf("英語") !== -1 || s.indexOf("論理・表現") !== -1 || s.indexOf("英B") !== -1) return "sub-eng";
    if (s.indexOf("簿記") !== -1 || s.indexOf("会計") !== -1 || s.indexOf("原価") !== -1 || s.indexOf("ビジネス") !== -1 || s.indexOf("マーケ") !== -1 || s.indexOf("商品") !== -1 || s.indexOf("観光") !== -1 || s.indexOf("経済") !== -1 || s.indexOf("アントレ") !== -1 || s.indexOf("課題研究") !== -1 || s.indexOf("総合実践") !== -1 || s.indexOf("グ経") !== -1 || s.indexOf("ビジマネ") !== -1 || s.indexOf("管理") !== -1) return "sub-biz";
    if (s.indexOf("情報") !== -1 || s.indexOf("ソフト") !== -1 || s.indexOf("プログ") !== -1 || s.indexOf("ネット") !== -1 || s.indexOf("ネ活") !== -1) return "sub-info";
    if (s.indexOf("地理") !== -1 || s.indexOf("歴史") !== -1 || s.indexOf("公共") !== -1 || s.indexOf("倫理") !== -1) return "sub-soc";
    if (s.indexOf("科学") !== -1 || s.indexOf("生物") !== -1 || s.indexOf("化学") !== -1) return "sub-sci";
    if (s.indexOf("音楽") !== -1 || s.indexOf("美術") !== -1 || s.indexOf("書道") !== -1 || s.indexOf("家庭") !== -1 || s.indexOf("芸術") !== -1) return "sub-art";
    return "";
}

const LT = String.fromCharCode(60);
const GT = String.fromCharCode(62);
function tag(name, attrs, inner) {
    return LT + name + (attrs ? " " + attrs : "") + GT + (inner !== undefined ? inner + LT + "/" + name + GT : "");
}

const PASSWORDS = { student: "student123", teacher: "teacher456", admin: "code789", kobai: "kobai123" };
let userRole = "";
let isWeeklyEditMode = false;
let changeHistory = [];
let annualEvents = [];
let curG = "", curC = "";
let curWeeklyG = "", curWeeklyC = "";

let sub1 = ["現代の国語", "言語文化", "地理総合", "数学Ⅰ", "科学と人間生活", "体育", "保健", "英語コミュニケーションⅠ", "論理・表現Ⅰ", "ビジネス基礎", "簿記", "情報処理", "総合的な探求の時間", "LHR"];
let sub2 = ["文学国語", "公共", "数学A", "生物基礎", "体育", "保健", "英語コミュニケーションⅡ", "英語総合A", "家庭基礎", "ビジネス・コミュニケーション", "マーケティング", "ビジネス法規", "財務会計Ⅰ", "原価計算", "ソフトウェア活用", "プログラミング", "ネットワーク活用", "総合的な探求の時間", "LHR"];
let sub3 = ["論理国語", "論理教養", "国語探究", "歴史総合", "倫理", "数学Ⅱ", "数学B", "化学基礎", "体育", "音楽Ⅰ", "美術Ⅰ", "書道Ⅰ", "音楽表現", "書道表現", "英語コミュニケーションⅢ", "課題研究", "総合実践", "商品開発と流通", "観光ビジネス", "ビジネス・マネジメント", "グローバル経済", "財務会計Ⅱ", "管理会計", "ネットワーク活用", "ネットワーク管理", "アントレプレナーシップ", "総合的な探求の時間", "LHR", "芸術", "普通科目選択", "プログラミング / ネットワーク活用", "ネ活 / ネ活", "グ経・管理 / ビジマネ", "商品開発 / ビジマネ", "ビジマネ / ネ活", "観光 / アントレ", "財Ⅱ / グ経", "財Ⅱ / 英語B", "財Ⅱ / アントレ", "ネ活 / 国探", "グ経・管理 / 解析", "グ経・管理 / 英B"];
const subjectCategories = [
    {
        name: "商業（簿記・会計・ビジネス）",
        subjects: [
            "ビジネス基礎", "簿記", "ビジネス・コミュニケーション",
            "マーケティング", "ビジネス法規", "財務会計Ⅰ",
            "財務会計Ⅱ", "原価計算", "総合実践",
            "商品開発と流通", "観光ビジネス",
            "ビジネス・マネジメント", "グローバル経済",
            "管理会計", "アントレプレナーシップ"
        ]
    },
    {
        name: "国語・地歴公民",
        subjects: [
            "現代の国語", "言語文化", "文学国語",
            "論理国語", "論理教養", "国語探究",
            "地理総合", "歴史総合", "公共", "倫理"
        ]
    },
    {
        name: "数学・科学",
        subjects: [
            "数学Ⅰ", "数学A", "数学Ⅱ", "数学B",
            "科学と人間生活", "生物基礎", "化学基礎"
        ]
    }
];
const subjectCategories2 = [
    {
        name: "英語",
        subjects: [
            "英語コミュニケーションⅠ",
            "英語コミュニケーションⅡ",
            "英語コミュニケーションⅢ",
            "論理・表現Ⅰ", "英語総合A"
        ]
    },
    {
        name: "情報",
        subjects: [
            "情報処理", "ソフトウェア活用",
            "プログラミング", "ネットワーク活用",
            "ネットワーク管理"
        ]
    },
    {
        name: "体育・芸術・その他",
        subjects: [
            "体育", "保健", "音楽Ⅰ", "美術Ⅰ",
            "書道Ⅰ", "音楽表現", "書道表現",
            "家庭基礎", "課題研究", "芸術", "普通科目選択",
            "総合的な探求の時間", "LHR"
        ]
    }
];
const allCategories = subjectCategories.concat(subjectCategories2);

const subjectSelectionHtml = allCategories.map(function(category) {
    const buttons = category.subjects.map(function(subject) {
        const colorClass = getSubjectColorClass(subject, false);
        return tag(
            "button",
            'class="subject-select-btn ' + colorClass + '" onclick="srcSub(' + "'" + subject + "'" + ')"',
            subject
        );
    }).join("");
    return tag("div", 'class="subject-category"',
        tag("h3", "", category.name) +
        tag("div", 'class="subject-button-list"', buttons)
    );
}).join("");

let db = {};
let weeklyDb = {};
let lastResetWeekKey = "";
let teachers = [];
let teacherTrips = [];
let teacherAssignments = [];
let teacherRoles = [];

let customAccounts = [];
let currentUserName = "";
let posDb = {};
let libraryDb = [];

const dText = ["月", "火", "水", "木", "金"];
const STORAGE_KEY = "timetable_system_data_v3";

function normalizeSubjectName(name) {
    if (!name) return "";
    let s = String(name).trim();
    const map = {
        "現国": "現代の国語", "言文": "言語文化", "文国": "文学国語",
        "数Ⅰ": "数学Ⅰ", "数１": "数学Ⅰ", "数1": "数学Ⅰ", "数A": "数学A",
        "原価": "原価計算", "ソ活": "ソフトウェア活用", "ネ活": "ネットワーク活用",
        "地総": "地理総合", "ビジ基礎": "ビジネス基礎", "ビ基": "ビジネス基礎",
        "ビ方": "ビジネス法規", "ビ法": "ビジネス法規", "マーケ": "マーケティング",
        "ビジコミュ": "ビジネス・コミュニケーション", "財会Ⅰ": "財務会計Ⅰ", "財Ⅰ": "財務会計Ⅰ",
        "情処": "情報処理", "科人": "科学と人間生活", "論表": "論理・表現Ⅰ",
        "英Ⅰ": "英語コミュニケーションⅠ", "英１": "英語コミュニケーション１", "英1": "英語コミュニケーション1",
        "英Ⅱ": "英語コミュニケーションⅡ", "英２": "英語コミュニケーション２", "英2": "英語コミュニケーション2",
        "英Ⅲ": "英語コミュニケーションⅢ", "英３": "英語コミュニケーションⅢ", "英3": "英語コミュニケーションⅢ",
        "家基": "家庭基礎", "修了": "修了式", "始業": "始業式", "卒業": "卒業証書授与式",
        "生基": "生物基礎", "プロ": "プログラミング", "総探": "総合的な探求の時間", "論国": "論理国語"
    };
    if (s.indexOf(" / ") !== -1) {
        return s.split(" / ").map(function(part) { return map[part.trim()] || part.trim(); }).join(" / ");
    }
    return map[s] || s;
}
function getCurrentWeekMondayKey(dateObj) {
    const d = new Date(dateObj.getTime());
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    d.setDate(diff);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
}

function checkWeeklyAutoReset() {
    const currentMonKey = getCurrentWeekMondayKey(new Date());
    if (lastResetWeekKey !== "" && lastResetWeekKey !== currentMonKey) {
        weeklyDb = {};
        lastResetWeekKey = currentMonKey;
        recordHistory("【システム自動実行】日曜24時を過ぎたため、週間時間割を年間時間割と同じ状態にリセットしました。");
        saveData();
        const weeklyPanel = document.getElementById("panelWeekly");
        if (weeklyPanel && weeklyPanel.style.display === "block" && curWeeklyG && curWeeklyC) {
            setDefaultWeek();
            selWeeklyC(curWeeklyC, null);
        }
    } else if (lastResetWeekKey === "") {
        lastResetWeekKey = currentMonKey;
    }
}

function shuf(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = r.at(i); r.splice(i, 1, r.at(j)); r.splice(j, 1, tmp);
    }
    return r;
}

function saveData() {
    const payload = {
        db: db, weeklyDb: weeklyDb, annualEvents: annualEvents,
        lastResetWeekKey: lastResetWeekKey, changeHistory: changeHistory,
        subjects: { sub1: sub1, sub2: sub2, sub3: sub3 },
        teachers: teachers, teacherTrips: teacherTrips,
        teacherAssignments: teacherAssignments, teacherRoles: teacherRoles,
        customAccounts: customAccounts,
        submissionDb: typeof submissionDb !== "undefined" ? submissionDb : {},
        posDb: posDb,
        libraryDb: libraryDb
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    if (typeof firebase !== "undefined") {
        if (!firebase.apps || firebase.apps.length === 0) {
            const cfg = {
                apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
                authDomain: "://firebaseapp.com",
                databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
                projectId: "zikannwari-735b4",
                storageBucket: "zikannwari-735b4.firebasestorage.app",
                messagingSenderId: "742735766142",
                appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
                measurementId: "G-M0BRMJ3VDW"
            };
            firebase.initializeApp(cfg);
        }
        firebase.database().ref("timetable_shared_data").set(payload);
    }
}

function initDefaultEvents() {
    annualEvents = [
        { date: "4月8日", title: "始業式・入学式" }, { date: "5月中旬", title: "1学期中間考査" },
        { date: "6月下旬", title: "1学期期末考査" }, { date: "7月20日", title: "1学期終業式" },
        { date: "9月1日", title: "2学期始業式" }, { date: "10月中旬", title: "2学期中間考査・体育祭" },
        { date: "11月上旬", title: "文化祭" }, { date: "12月上旬", title: "2学期期末考査" },
        { date: "12月24日", title: "2学期終業式" }, { date: "1月8日", title: "3学期始業式" },
        { date: "3月1日", title: "卒業証書授与式" }, { date: "3月24日", title: "修了式" }
    ];
}

function init() {
    buildUI();
    generateInitialTimetable();
    startRealtimeTimetableSync();

    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
        try {
            const parsed = JSON.parse(saved);
            weeklyDb = parsed.weeklyDb || {};
            teachers = parsed.teachers || [];
            teacherTrips = parsed.teacherTrips || [];
            teacherAssignments = parsed.teacherAssignments || [];
            teacherRoles = parsed.teacherRoles || [];
            customAccounts = parsed.customAccounts || [];
            posDb = parsed.posDb || {};
            libraryDb = parsed.libraryDb || [];
            if (libraryDb.length === 0) initDefaultLibrary();
            annualEvents = parsed.annualEvents || [];
            if (annualEvents.length === 0) initDefaultEvents();
            lastResetWeekKey = parsed.lastResetWeekKey || "";
            changeHistory = parsed.changeHistory || [];
            if (parsed.subjects) {
                sub1 = parsed.subjects.sub1 || sub1; sub2 = parsed.subjects.sub2 || sub2; sub3 = parsed.subjects.sub3 || sub3;
            }
            checkWeeklyAutoReset(); setDefaultWeek(); setInterval(checkWeeklyAutoReset, 60000); return;
        } catch (e) {
            console.error(e);
        }
    }
    weeklyDb = {}; initDefaultEvents(); initDefaultLibrary();
    lastResetWeekKey = getCurrentWeekMondayKey(new Date()); saveData(); setDefaultWeek();
    setInterval(checkWeeklyAutoReset, 60000);
}
function generateInitialTimetable() {
    const slots = [];
    for (let d = 0; d < 5; d++) {
        let max = (d === 1) ? 5 : 6;
        for (let p = 1; p <= max; p++) slots.push({ d: d, p: p });
    }
    let shufSlots = shuf(slots);
    const peAssignments = {};
    ["1", "2", "3"].forEach(function(g) {
        ["AB", "CD", "EF", "GH"].forEach(function(pKey) {
            peAssignments[g + "-" + pKey] = [shufSlots.pop(), shufSlots.pop()];
        });
    });

    ["1", "2", "3"].forEach(function(g) {
        ["A", "B", "C", "D", "E", "F", "G", "H"].forEach(function(c) {
            const grid = [];
            for (let i = 0; i < 8; i++) grid.push(["", "", "", "", ""]);
            grid.at(6).splice(1, 1, "総合的な探求の時間");
            grid.at(7).splice(1, 1, "LHR");
            let pKey = (c === "A" || c === "B") ? "AB" : (c === "C" || c === "D") ? "CD" : (c === "E" || c === "F") ? "EF" : "GH";
            if (peAssignments[g + "-" + pKey]) {
                peAssignments[g + "-" + pKey].forEach(function(s) { grid.at(s.p).splice(s.d, 1, "体育"); });
            }
            for (let d = 0; d < 5; d++) {
                const subjectList = g === "1" ? sub1 : g === "2" ? sub2 : sub3;
                let pool = shuf(subjectList.filter(function(s) { return ["体育", "総合的な探求の時間", "LHR"].indexOf(s) === -1; }));
                let used = [];
                for (let p = 1; p <= 7; p++) { if (grid.at(p).at(d) !== "") used.push(grid.at(p).at(d)); }
                for (let p = 1; p <= (d === 1 ? 7 : 6); p++) {
                    if (grid.at(p).at(d) !== "") continue;
                    for (let i = 0; i < pool.length; i++) {
                        if (used.indexOf(pool.at(i)) === -1) {
                            grid.at(p).splice(d, 1, pool.at(i)); used.push(pool.at(i)); pool.splice(i, 1); break;
                        }
                    }
                    if (grid.at(p).at(d) === "") grid.at(p).splice(d, 1, shuf(subjectList).at(0));
                }
            }
            db[g + "-" + c] = grid;
        });
    });

    const photoGrid1E = [
        ["","","","","",""],
        ["","現国","言文","簿記","数Ⅰ","数Ⅰ"],
        ["","数Ⅰ","保健","体育","ビ基","簿記"],
        ["","情処","ビ基","情処","科人","言文"],
        ["","科人","論表","論表","現国","情処"],
        ["","英Ⅰ","英Ⅰ","地総","情処","体育"],
        ["","簿記","総探","英Ⅰ","簿記","地総"],
        ["","","LHR","","",""]
    ];
    const photoGrid2A = [
        ["","","","","",""], ["","公共","ソ活","プロ","ソ活","プロ"], ["","家庭基礎","公共","保健","体育","プロ"],
        ["","家庭基礎","体育","文学国語","英Ⅱ","英Ⅱ"], ["","数学A","英Ⅱ","数学A","生物基礎","ソ活"], ["","英Ⅱ","プロ","ネ活","文学国語","生物基礎"],
        ["","プロ","総探","ソ活","ネ活","文学国語"], ["","","LHR","","",""]
    ];
    const photoGrid2B = [
        ["","","","","",""], ["","公共","ソ活","財会Ⅰ","ソ活","財会Ⅰ"], ["","家庭基礎","公共","保健","体育","原価"],
        ["","家庭基礎","体育","文学国語","英Ⅱ","英Ⅱ"], ["","数学A","英Ⅱ","数学A","生物基礎","ソ活"], ["","英Ⅱ","財会Ⅰ","原価","文学国語","生物基礎"],
        ["","財会Ⅰ","総探","ソ活","原価","文学国語"], ["","","LHR","","",""]
    ];
    const photoGrid2G = [
        ["","","","","",""], ["","マーケ","体育","保健","ビジコミュ","公共"], ["","ビ法","ビジコミュ","家基","ネ活","文国"],
        ["","文国","英Ⅱ","家基","公共","ネ活"], ["","ネ活","生基","英Ⅱ","体育","マーケ"], ["","生基","文国","ビ法","英Ⅱ","ビ法"],
        ["","英Ⅱ","総探","数A","マーケ","数A"], ["","","LHR","","",""]
    ];
    const photoGrid2H = [
        ["","","","","",""], ["","財Ⅰ","体育","保健","財Ⅰ","公共"], ["","ソ活","財Ⅰ","家基","原価","文国"],
        ["","文国","英Ⅱ","家基","公共","原価"], ["","原価","生基","英Ⅱ","体育","財Ⅰ"], ["","生基","文国","ソ活","英Ⅱ","ソ活"],
        ["","英Ⅱ","総探","数A","ソ活","数A"], ["","","LHR","","",""]
    ];
    const photoGrid3A = [
        ["","","","","",""], ["","ネットワーク管理","歴史総合","数学Ⅱ","総合実践","数学Ⅱ"], ["","数学Ⅱ","プログラミング / ネットワーク活用","芸術","英語コミュニケーションⅢ","体育"],
        ["","英語コミュニケーションⅢ","課題研究","英語コミュニケーションⅢ","課題研究","芸術"], ["","体育","論理国語","歴史総合","歴史総合","論理国語"], ["","総合実践","普通科目選択","体育","プログラミング / ネットワーク活用","英語コミュニケーションⅢ"],
        ["","普通科目選択","総合的な探求の時間","論理国語","数学Ⅱ","ネットワーク管理"], ["","","LHR","","",""]
    ];
    const photoGrid3B = [
        ["","","","","",""], ["","ネットワーク活用","数学Ⅱ","英語コミュニケーションⅢ","数学Ⅱ","歴史総合"], ["","歴史総合","プログラミング / ネットワーク活用","芸術","論理国語","体育"],
        ["","総合実践","英語コミュニケーションⅢ","数学Ⅱ","英語コミュニケーションⅢ","芸術"], ["","体育","課題研究","論理国語","課題研究","数学Ⅱ"], ["","英語コミュニケーションⅢ","普通科目選択","体育","プログラミング / ネットワーク活用","論理国語"],
        ["","普通科目選択","総合的な探求の時間","総合実践","歴史総合","ネットワーク活用"], ["","","LHR","","",""]
    ];
    const photoGrid3C = [
        ["","","","","",""],
        ["","体育","総合実践","論理国語","論理国語","体育"],
        ["","英語コミュニケーションⅢ","総合実践","ネットワーク活用 / 国語探究","歴史総合","歴史総合"],
        ["","普通科目選択","課題研究","芸術","課題研究","英語コミュニケーションⅢ"],
        ["","歴史総合","財務会計Ⅱ / グローバル経済","体育","財務会計Ⅱ / 英語総合B","芸術"],
        ["","ネットワーク活用 / 国語探究","グ経・管理 / 解析","英語コミュニケーションⅢ","英語コミュニケーションⅢ","論理国語"],
        ["","グ経・管理 / 解析","総合的な探求の時間","財務会計Ⅱ / グローバル経済","普通科目選択","グ経・管理 / 英語総合B"],
        ["","","LHR","","",""]
    ];
    const photoGrid3D = [
        ["","","","","",""], ["","体育","英語コミュニケーションⅢ","歴史総合","英語コミュニケーションⅢ","体育"], ["","論理国語","歴史総合","ネットワーク活用 / ネットワーク活用","論理国語","総合実践"],
        ["","普通科目選択","課題研究","芸術","課題研究","総合実践"], ["","英語コミュニケーションⅢ","財務会計Ⅱ / アントレプレナーシップ","体育","財務会計Ⅱ / アントレプレナーシップ","芸術"],
        ["","ネットワーク活用 / ネットワーク活用","グ経・管理 / ビジマネ","論理国語","歴史総合","普通科目選択"], ["","グ経・管理 / ビジマネ","総合的な探求の時間","財務会計Ⅱ / アントレプレナーシップ","普通科目選択","グ経・管理 / ビジマネ"], ["","","LHR","","",""]
    ];
    const photoGrid3E = [
        ["","","","","",""], ["","体育","英語コミュニケーションⅢ","歴史総合","歴史総合","体育"], ["","英語コミュニケーションⅢ","論理国語","ネットワーク活用","英語コミュニケーションⅢ","総合実践"],
        ["","普通科目選択","課題研究","英語コミュニケーションⅢ","課題研究","総合実践"], ["","歴史総合","財務会計Ⅱ / アントレプレナーシップ","体育","財務会計Ⅱ / アントレプレナーシップ","論理国語"],
        ["","ネットワーク活用","グ経・管理 / ビジマネ","芸術","論理国語","芸術"], ["","グ経・管理 / ビジマネ","総合的な探求の時間","財務会計Ⅱ / アントレプレナーシップ","普通科目選択","グ経・管理 / ビジマネ"], ["","","LHR","","",""]
    ];
    const photoGrid3F = [
        ["","","","","",""], ["","商品開発 / ビジマネ","歴史総合","観光 / アントレ","総合実践","観光 / アントレ"], ["","体育","英語コミュニケーションⅢ","商品開発 / ビジマネ","総合実践","英語コミュニケーションⅢ"],
        ["","論理国語","論理国語","ビジマネ / ネットワーク活用","英語コミュニケーションⅢ","歴史総合"], ["","観光 / アントレ","課題研究","英語コミュニケーションⅢ","課題研究","体育"],
        ["","歴史総合","普通科目選択","芸術","ビジマネ / ネットワーク活用","芸術"], ["","普通科目選択","総合的な探求の時間","体育","論理国語","商品開発 / ビジマネ"], ["","","LHR","","",""]
    ];
    const photoGrid3G = [
        ["","","","","",""], ["","商品開発 / ビジマネ","総合実践","観光 / アントレ","英語コミュニケーションⅢ","観光 / アントレ"], ["","体育","総合実践","商品開発 / ビジマネ","歴史総合","芸術"],
        ["","普通科目選択","歴史総合","ビジマネ / ネットワーク活用","論理国語","論理国語"], ["","観光 / アントレ","課題研究","芸術","課題研究","体育"],
        ["","英語コミュニケーションⅢ","英語コミュニケーションⅢ","歴史総合","ビジマネ / ネットワーク活用","英語コミュニケーションⅢ"], ["","論理国語","総合的な探求の時間","体育","普通科目選択","商品開発 / ビジマネ"], ["","","LHR","","",""]
    ];
    const photoGrid3H = [
        ["","","","","",""], ["","商品開発 / ビジマネ","総合実践","観光 / アントレ","英語コミュニケーションⅢ","観光 / アントレ"], ["","体育","総合実践","商品開発 / ビジマネ","歴史総合","芸術"],
        ["","普通科目選択","歴史総合","ビジマネ / ネットワーク活用","論理国語","論理国語"], ["","観光 / アントレ","課題研究","芸術","課題研究","体育"],
        ["","英語コミュニケーションⅢ","英語コミュニケーションⅢ","歴史総合","ビジマネ / ネットワーク活用","英語コミュニケーションⅢ"], ["","論理国語","総合的な探求の時間","体育","普通科目選択","商品開発 / ビジマネ"], ["","","LHR","","",""]
    ];

    for (let p = 1; p <= 7; p++) {
        for (let d = 0; d < 5; d++) {
            db["1-E"].at(p).splice(d, 1, normalizeSubjectName(photoGrid1E.at(p).at(d + 1)));
            db["2-A"].at(p).splice(d, 1, normalizeSubjectName(photoGrid2A.at(p).at(d + 1)));
            db["2-B"].at(p).splice(d, 1, normalizeSubjectName(photoGrid2B.at(p).at(d + 1)));
            db["2-G"].at(p).splice(d, 1, normalizeSubjectName(photoGrid2G.at(p).at(d + 1)));
            db["2-H"].at(p).splice(d, 1, normalizeSubjectName(photoGrid2H.at(p).at(d + 1)));

            db["3-A"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3A.at(p).at(d + 1)));
            db["3-B"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3B.at(p).at(d + 1)));
            db["3-C"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3C.at(p).at(d + 1)));
            db["3-D"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3D.at(p).at(d + 1)));
            db["3-E"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3E.at(p).at(d + 1)));
            db["3-F"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3F.at(p).at(d + 1)));
            db["3-G"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3G.at(p).at(d + 1)));
            db["3-H"].at(p).splice(d, 1, normalizeSubjectName(photoGrid3H.at(p).at(d + 1)));
        }
    }
}
function buildUI() {
    const classes = ["A","B","C","D","E","F","G","H"];
    let wClsBtns = "", aClsBtns = "", eClsBtns = "";
    classes.forEach(function(c) {
        wClsBtns += tag("button", 'class="btn" onclick="selWeeklyC(\'' + c + '\',this)"', c);
        aClsBtns += tag("button", 'class="btn" onclick="selC(\'' + c + '\',this)"', c);
        eClsBtns += tag("button", 'class="btn" onclick="selC(\'' + c + '\',this)"', c);
    });
    let pOpts = "";
    for (let i = 1; i <= 7; i++) pOpts += tag("option", 'value="' + i + '"', i + "限");

    const loginHtml = tag("div", 'class="login-container" id="loginScreen"',
        tag("h2", "", "システムログイン") +
        tag("p", "", "アカウントIDとパスワードを入力してください") +
        tag("div", 'style="width:85%; margin:10px auto;"',
            tag("input", 'type="text" id="loginIdInput" class="login-input" placeholder="アカウントID（既存の共通パスのみでもOK）" style="width:100%; margin-bottom:8px;"') +
            tag("div", 'style="display:flex; align-items:center; gap:5px; width:100%;"',
                tag("input", 'type="password" id="passInput" class="login-input" placeholder="パスワードを入力" onkeydown="if(event.key===\'Enter\') checkPassword()" style="width:100%; margin:0;"') +
                tag("button", 'type="button" id="passwordEye" onclick="togglePassword()" style="background:none; border:none; cursor:pointer; padding:8px;"',
                    '<svg id="passwordEyeIcon" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
                )
            )
        ) +
        tag("button", 'class="login-btn" onclick="checkPassword()"', "ログイン") +
        tag("div", 'class="login-error" id="errorMsg"', "IDまたはパスワードが正しくありません") +
        tag("hr", 'style="margin:20px 0; border:none; border-top:1px solid #ddd;"') +
        tag("button", 'type="button" class="tab-btn" style="font-size:12px;" onclick="toggleRegisterArea()"', "＋ 新しいアカウントを追加する") +
        tag("div", 'id="registerArea" style="display:none; margin-top:15px; padding:12px; background:#f8f9fa; border-radius:8px; border:1px solid #ddd; text-align:left;"',
            tag("p", 'style="margin:0 0 8px 0; font-weight:bold; font-size:13px; color:#2c3e50;"', "新規アカウント作成") +
            tag("input", 'type="text" id="regIdInput" placeholder="希望のアカウントID (例: tanaka)" style="width:100%; padding:8px; margin-bottom:8px; box-sizing:border-box; border:1px solid #ccc; border-radius:4px;"') +
            tag("input", 'type="password" id="regPassInput" placeholder="希望のパスワード" style="width:100%; padding:8px; margin-bottom:8px; box-sizing:border-box; border:1px solid #ccc; border-radius:4px;"') +
            tag("select", 'id="regRoleSelect" onchange="toggleRolePasscodeInput()" style="width:100%; padding:8px; margin-bottom:8px; border:1px solid #ccc; border-radius:4px;"',
                tag("option", 'value="生徒"', "権限：生徒（閲覧のみ）") +
                tag("option", 'value="購買"', "権限：購買（POSレジ専用）") +
                tag("option", 'value="教師"', "権限：教師（編集可能）") +
                tag("option", 'value="コード組"', "権限：コード組（全機能）")
            ) +
            tag("input", 'type="password" id="regRolePasscodeInput" placeholder="権限認証パスコードを入力" style="display:none; width:100%; padding:8px; margin-bottom:10px; box-sizing:border-box; border:1px solid #e67e22; border-radius:4px; background:#fffdf9;"') +
            tag("div", 'id="regTeacherSelectArea" style="display:none; margin-bottom:10px; padding:10px; background:#eef6fc; border:1px solid #3498db; border-radius:6px; text-align:left;"',
                tag("label", 'style="display:block; font-size:12px; font-weight:bold; color:#2980b9; margin-bottom:4px;"', "1. 先生の名前（教員管理へ自動連携）") +
                tag("select", 'id="regTeacherSelect" onchange="toggleNewTeacherInput()" style="width:100%; padding:7px; margin-bottom:6px; border:1px solid #ccc; border-radius:4px;"', "") +
                tag("input", 'type="text" id="regNewTeacherNameInput" placeholder="先生の苗字・名前を入力 (例: 田中)" style="width:100%; padding:7px; margin-bottom:10px; box-sizing:border-box; border:1px solid #ccc; border-radius:4px;"') +
                tag("label", 'style="display:block; font-size:12px; font-weight:bold; color:#2980b9; margin-bottom:4px;"', "2. 担任クラス（任意）") +
                tag("div", 'style="display:flex; gap:6px; margin-bottom:10px;"',
                    tag("select", 'id="regHomeroomType" style="width:95px; padding:7px; border:1px solid #ccc; border-radius:4px;"',
                        tag("option", 'value=""', "なし") +
                        tag("option", 'value="main"', "主（担任）") +
                        tag("option", 'value="sub"', "副（副担任）")
                    ) +
                    tag("select", 'id="regHomeroomClass" style="flex:1; padding:7px; border:1px solid #ccc; border-radius:4px;"', "")
                ) +
                tag("label", 'style="display:block; font-size:12px; font-weight:bold; color:#2980b9; margin-bottom:4px;"', "3. 授業を教えているクラス（複数選択可）") +
                tag("div", 'id="regTeachingClassesBox" style="max-height:110px; overflow-y:auto; background:#fff; border:1px solid #ccc; border-radius:4px; padding:6px; margin-bottom:10px; font-size:12px;"', "") +
                tag("label", 'style="display:block; font-size:12px; font-weight:bold; color:#2980b9; margin-bottom:4px;"', "4. 担当教科（複数選択可）") +
                tag("div", 'id="regTeachingSubjectsBox" style="max-height:130px; overflow-y:auto; background:#fff; border:1px solid #ccc; border-radius:4px; padding:6px; font-size:12px;"', "")
            ) +
            tag("button", 'type="button" class="btn" style="width:100%; background:#27ae60; color:white; font-weight:bold; padding:8px;" onclick="registerNewAccount()"', "アカウントを登録")
        )
    );
    const homeHtml = tag("div", 'id="homePage"',
        tag("div", 'class="home-header"',
            tag("h2", "", "メインメニュー") +
            tag("button", 'class="tab-btn" id="darkModeBtn" onclick="toggleDarkMode()"', "🌙 ダークモード") +
            tag("button", 'class="tab-btn" id="settingsMenuBtn" style="display:none;" onclick="openM(\'panelSettings\')"', "⚙️ 設定")
        ) +
        tag("div", 'style="display:flex; gap:6px; margin-bottom:14px;"',
            tag("input", 'type="text" id="homeQuickSearchInput" placeholder="🔎 時間割・図書・行事・教員・商品を検索..." onkeydown="if(event.key===\'Enter\') openQuickSearch()" style="flex:1; padding:10px; border:2px solid #4285C5; border-radius:6px; font-size:14px;"') +
            tag("button", 'class="tab-btn" style="background:#4285C5; padding:0 16px;" onclick="openQuickSearch()"', "検索")
        ) +
        tag("div", 'class="home-menu"',
            tag("button", 'class="home-card weekly-card" onclick="openM(\'panelTimetableHub\')"', "📅 時間割" + tag("small", "", "週間・年間時間割・検索・コマ数")) +
            tag("button", 'class="home-card event-card" onclick="openM(\'panelSchoolInfoHub\')"', "🏫 行事・教員" + tag("small", "", "年間行事予定・教員の出張状況")) +
            tag("button", 'id="posMenuCard" class="home-card pos-card" onclick="openM(\'panelPos\')"', "🛒 POSシステム" + tag("small", "", "レジ会計・商品管理・売上確認")) +
            tag("button", 'id="libraryMenuCard" class="home-card library-card" onclick="openM(\'panelLibrary\')"', "📚 図書室" + tag("small", "", "蔵書検索・貸出状況の確認")) +
            tag("button", 'id="bokiGameMenuCard" class="home-card boki-game-card" onclick="openM(\'panelBokiGame\')"', "🔥 簿記でGO!" + tag("small", "", "全商・日商簿記 3級〜1級 読み＆計算")) +
            tag("button", 'id="infoGameMenuCard" class="home-card info-game-card" onclick="openM(\'panelInfoGame\')"', "💻 情報処理でGO!" + tag("small", "", "全商情報処理 3級〜1級 用語＆計算"))
        )
    );

    const tabsHtml = tag("div", 'class="tabs"',
        tag("button", 'class="tab-btn" onclick="showHome()"', "ホームに戻る") +
        tag("button", 'class="edit-toggle-btn" id="weeklyEditToggleBtn" style="display:none;" onclick="toggleWeeklyEditMode()"', "🔒 閲覧モード（編集する）")
    );

    const timetableHubPanel = tag("div", 'class="panel" id="panelTimetableHub"',
        tag("h2", "", "📅 時間割メニュー") +
        tag("div", 'class="home-menu"',
            tag("button", 'class="home-card weekly-card" onclick="openM(\'panelWeekly\')"', "週間時間割" + tag("small", "", "今週の授業・変更確認")) +
            tag("button", 'class="home-card annual-card" onclick="openM(\'panelGC\')"', "年間時間割" + tag("small", "", "クラス別の基本時間割")) +
            tag("button", 'class="home-card search-card" onclick="openM(\'panelSearchMenu\')"', "教科・校時検索" + tag("small", "", "科目や曜日・時限から探す")) +
            tag("button", 'id="subjectCheckMenuCard" class="home-card" style="display:none; border-color:#16a085;" onclick="openM(\'panelSubjectCheck\')"', "📊 コマ数チェック" + tag("small", "", "期間内の授業回数を集計"))
        )
    );

    const schoolInfoHubPanel = tag("div", 'class="panel" id="panelSchoolInfoHub"',
        tag("h2", "", "🏫 行事・教員情報") +
        tag("div", 'class="home-menu"',
            tag("button", 'class="home-card event-card" onclick="openM(\'panelEvents\')"', "🗓️ 年間行事予定" + tag("small", "", "年間の主な行事一覧")) +
            tag("button", 'id="teacherTripCard" class="home-card" onclick="openM(\'panelHomeTeacherTrip\')"', "🧑‍🏫 教員出張状況" + tag("small", "", "教員の在校・出張を確認"))
        )
    );

    const weeklyPanel = tag("div", 'class="panel weekly-panel" id="panelWeekly"',
        tag("h2", "", "週間時間割") +
        tag("div", 'class="group"',
            tag("span", 'class="label"', "対象週：") + tag("input", 'type="date" id="weekStartDate" onchange="selWeeklyC()"') +
            tag("small", 'class="weekly-note" style="color:#666; font-size:11px;"', "（選択日を含む月〜金を表示）")
        ) +
        tag("div", 'class="group"',
            tag("span", 'class="label"', "学年：") + tag("button", 'class="btn" onclick="selWeeklyG(\'1\', this)"', "1年") +
            tag("button", 'class="btn" onclick="selWeeklyG(\'2\', this)"', "2年") + tag("button", 'class="btn" onclick="selWeeklyG(\'3\', this)"', "3年") +
            tag("button", 'class="btn all-school-btn" style="background:#8e44ad; color:white;" onclick="selWeeklyAll(this)"', "全校")
        ) +
        tag("div", 'class="group" id="weeklyCGroup" style="display:none;"', tag("span", 'class="label"', "クラス：") + wClsBtns)
    );

    const gcPanel = tag("div", 'class="panel annual-panel" id="panelGC"',
        tag("h2", "", "年間時間割（基本）") +
        tag("div", 'class="group"',
            tag("span", 'class="label"', "学年：") + tag("button", 'class="btn" onclick="selG(\'1\', this)"', "1年") +
            tag("button", 'class="btn" onclick="selG(\'2\', this)"', "2年") + tag("button", 'class="btn" onclick="selG(\'3\', this)"', "3年") +
            tag("button", 'class="btn all-school-btn" style="background:#8e44ad; color:white;" onclick="selAllSchool(this)"', "全校")
        ) +
        tag("div", 'class="group" id="cGroup" style="display:none;"', tag("span", 'class="label"', "クラス：") + aClsBtns)
    );

    const searchMenuPanel = tag("div", 'class="panel" id="panelSearchMenu"',
        tag("h2", "", "年間時間割の検索方法を選択") +
        tag("div", 'class="home-menu"',
            tag("button", 'class="home-card search-card" onclick="openM(\'panelSub\')"', "教科検索" + tag("small", "", "教科名から検索（簿記は会計等も表示）")) +
            tag("button", 'class="home-card search-card" onclick="openM(\'panelTime\')"', "曜日・校時検索" + tag("small", "", "曜日と校時から全クラス検索"))
        )
    );

    const subPanel = tag("div", 'class="panel" id="panelSub"',
        tag("button", 'class="tab-btn" onclick="openM(\'panelSearchMenu\')"', "検索方法選択に戻る") +
        tag("h3", 'style="margin-top:16px;"', "自由検索") +
        tag("div", 'class="group" style="margin-top:12px;"',
            tag("span", 'class="label"', "教科名：") + tag("input", 'type="text" id="sIn" placeholder="例: 体育、簿記、数学Ⅰ"') +
            tag("button", 'class="btn" style="background:#e67e22; color:white;" onclick="srcSub()"', "検索")
        ) +
        tag("h3", 'style="margin-top:24px;"', "選択検索") + subjectSelectionHtml
    );

    const timePanel = tag("div", 'class="panel" id="panelTime"',
        tag("button", 'class="tab-btn" onclick="openM(\'panelSearchMenu\')"', "検索方法選択に戻る") +
        tag("div", 'class="group" style="margin-top:12px;"',
            tag("select", 'id="tD"', tag("option", 'value="0"', "月") + tag("option", 'value="1"', "火") + tag("option", 'value="2"', "水") + tag("option", 'value="3"', "木") + tag("option", 'value="4"', "金")) +
            tag("select", 'id="tP"', pOpts) + tag("button", 'class="btn" style="background:#2ecc71; color:white;" onclick="srcTime()"', "検索")
        )
    );
    const eventsPanel = tag("div", 'class="panel" id="panelEvents"',
        tag("h2", "", "年間行事予定") +
        tag("div", 'id="eventEditArea" style="display:none; margin-bottom:10px;"',
            tag("div", 'class="group"',
                tag("input", 'type="text" id="newEventDate" placeholder="日付 (例: 5月15日)" style="width:130px; padding:5px;"'),
                tag("input", 'type="text" id="newEventTitle" placeholder="行事名 (例: 遠足)" style="flex:1; padding:5px;"'),
                tag("button", 'class="btn" style="background:#8e44ad; color:white;" onclick="addEvent()"', "追加")
            )
        ) + tag("ul", 'id="eventList" class="event-list"', "")
    );

    const historyPanel = tag("div", 'class="panel" id="panelHistory"', tag("h2", "", "時間割変更履歴（最新順）") + tag("ul", 'id="historyList" class="history-list"', ""));

    const settingsPanel = tag("div", 'class="panel" id="panelSettings"',
        tag("h2", "", "設定・年間時間割管理") +
        tag("div", 'class="home-menu"',
            tag("button", 'class="home-card" onclick="openM(\'panelEditGC\')"', "年間時間割編集" + tag("small", "", "基本時間割・複数選択科目の設定")) +
            tag("button", 'class="home-card" onclick="openM(\'panelHistory\')"', "変更ログ" + tag("small", "", "年間・週間の変更履歴を確認")) +
            tag("button", 'class="home-card" onclick="openM(\'panelSubject\')"', "教科管理" + tag("small", "", "教科の追加・削除")) +
            tag("button", 'id="teacherManagementCard" class="home-card" onclick="openM(\'panelTeacherManagement\')"', "教員管理" + tag("small", "", "教員の追加・削除・一覧管理")) +
            tag("button", 'id="teacherTripCardSetting" class="home-card" onclick="openM(\'panelTeacherTrip\')"', "出張状態設定" + tag("small", "", "先生の出張期間を登録・確認")) +
            tag("button", 'class="home-card" onclick="syncWeeklyToAnnual()"', "週間を年間に揃える" + tag("small", "", "週間時間割の個別変更を消去")) +
            tag("button", 'id="resetAllDataCard" class="home-card danger-card" onclick="resetAllData()"', "データ初期化" + tag("small", "", "すべて初期状態に戻す"))
        )
    );

    const teacherManagementPanel = tag("div", 'class="panel" id="panelTeacherManagement"',
        tag("h2", "", "教員管理") + tag("p", "", "教員の追加・削除・一覧管理を行います。") +
        tag("div", 'id="teacherList"', "") + tag("input", 'type="text" id="newTeacherName" placeholder="教員名を入力"') +
        tag("button", 'onclick="addTeacher()"', "教員を追加")
    );

    const teacherTripPanel = tag("div", 'class="panel" id="panelTeacherTrip"', tag("h2", "", "先生の出張状態設定") + tag("p", "", "出張する先生と期間を設定できます。") + tag("div", 'id="teacherTripList"', ""));
    const homeTeacherTripPanel = tag("div", 'class="panel" id="panelHomeTeacherTrip"', tag("h2", "", "教員出張・勤務状態") + tag("p", "", "教科・学年から教員の出張状況を検索できます。") + tag("div", 'id="homeTripFilters"', "") + tag("div", 'id="homeTripTable"', ""));
    const editGcPanel = tag("div", 'class="panel" id="panelEditGC"',
        tag("h2", "", "年間時間割編集（複数選択対応）") + tag("div", 'id="multiSelectModalArea"', "") +
        tag("div", 'class="group"',
            tag("span", 'class="label"', "学年：") + tag("button", 'class="btn" onclick="selG(\'1\', this)"', "1年") +
            tag("button", 'class="btn" onclick="selG(\'2\', this)"', "2年") + tag("button", 'class="btn" onclick="selG(\'3\', this)"', "3年")
        ) + tag("div", 'class="group" id="editCGroup" style="display:none;"', tag("span", 'class="label"', "クラス：") + eClsBtns)
    );

    const subjectPanel = tag("div", 'class="panel" id="panelSubject"',
        tag("h2", "", "教科管理") + tag("h3", "", "学年別の教科一覧") +
        tag("div", 'class="group"', tag("button", 'class="btn" onclick="showSubjectList(\'1\')"', "1年") + tag("button", 'class="btn" onclick="showSubjectList(\'2\')"', "2年") + tag("button", 'class="btn" onclick="showSubjectList(\'3\')"', "3年")) +
        tag("div", 'id="subjectListArea"', "")
    );

    let classOpts = tag("option", 'value="ALL"', "全クラス（1-A 〜 3-H）") +
                    tag("option", 'value="ASSIGNED"', "担当しているクラス");

    ["1", "2", "3"].forEach(function(g) {
        ["A", "B", "C", "D", "E", "F", "G", "H"].forEach(function(c) {
            classOpts += tag("option", 'value="' + g + "-" + c + '"', g + "年" + c + "組");
        });
    });

    const subjectCheckPanel = tag("div", 'class="panel" id="panelSubjectCheck"',
        tag("h2", "", "📊 期間・教科コマ数チェック（週間時間割ベース）") +
        tag("p", 'style="font-size:12px; color:#555;"', "指定した期間（何日〜何日）の週間時間割をもとに、実際の授業回数をカウントします（自習・行事など週間での変更も反映されます）。") +
        tag("div", 'class="group" style="flex-wrap:wrap;"',
            tag("span", 'class="label"', "開始日：") + tag("input", 'type="date" id="chkStartDate"') +
            tag("span", 'class="label" style="margin-left:8px;"', "終了日：") + tag("input", 'type="date" id="chkEndDate"')
        ) +
        tag("div", 'class="group" style="flex-wrap:wrap;"',
            tag("span", 'class="label"', "クラス：") + tag("select", 'id="chkTargetClass"', classOpts) +
            tag("span", 'class="label" style="margin-left:8px;"', "教科名：") + tag("input", 'type="text" id="chkSubjectInput" placeholder="空欄ですべての教科を集計" style="width:190px; padding:5px;"') +
            tag("button", 'class="btn" style="background:#16a085; color:white; font-weight:bold; margin-left:8px;" onclick="runSubjectCountCheck()"', "回数をチェック")
        )
    );
    const posPanel = tag("div", 'class="panel pos-panel" id="panelPos"',
        tag("h2", "", "🛒 POSシステム（レジ・在庫・売上管理）") +
        tag("div", 'class="group"',
            tag("span", 'class="label"', "対象日：") +
            tag("input", 'type="date" id="posTargetDate" onchange="resetPosCart(); renderPosScreen()"') +
            tag("button", 'class="btn" onclick="shiftPosDate(-1)"', "◀ 前日") +
            tag("button", 'class="btn" onclick="shiftPosDate(0)"', "今日") +
            tag("button", 'class="btn" onclick="shiftPosDate(1)"', "翌日 ▶")
        ) +
        tag("div", 'id="posWeekTabs" class="group" style="justify-content:center; gap:5px; margin-bottom:12px;"', "") +
        tag("div", 'id="posItemAddArea" style="background:#f8f9fa; padding:10px; border-radius:6px; border:1px solid #ddd; margin-bottom:15px;"',
            tag("div", 'style="font-weight:bold; font-size:13px; margin-bottom:6px; color:#2c3e50;"', "＋ 商品・在庫を追加") +
            tag("div", 'style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;"',
                tag("input", 'type="text" id="posNewName" placeholder="商品名（例: 焼きそば）" style="flex:2; min-width:120px; padding:6px; border:1px solid #ccc; border-radius:4px;"') +
                tag("input", 'type="number" id="posNewPrice" placeholder="金額（円）" style="width:90px; padding:6px; border:1px solid #ccc; border-radius:4px;"') +
                tag("input", 'type="number" id="posNewStock" placeholder="在庫数" min="0" style="width:80px; padding:6px; border:1px solid #ccc; border-radius:4px;"')
            ) +
            tag("div", 'style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:8px; font-size:12px;"',
                tag("label", 'style="display:flex; align-items:center; gap:4px;"',
                    "📷 写真：" + tag("input", 'type="file" id="posNewImage" accept="image/*" style="font-size:11px; max-width:180px;"')
                ) +
                tag("label", 'style="cursor:pointer; font-weight:bold; color:#2980b9; display:flex; align-items:center; gap:4px;"',
                    tag("input", 'type="checkbox" id="posNewSharedStock" checked') + " 🔄 共有在庫にする（週の他日と在庫を連動）"
                )
            ) +
            tag("div", 'style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:8px;"',
                tag("select", 'id="posAddTargetMode" style="flex:1; padding:6px; border:1px solid #ccc; border-radius:4px; font-size:12px;"',
                    tag("option", 'value="single"', "この日のみ追加") +
                    tag("option", 'value="week_mon_fri"', "この週の月〜金に一括追加") +
                    tag("option", 'value="week_mon_sun"', "この週の月〜日に一括追加")
                ) +
                tag("button", 'class="btn" style="background:#27ae60; color:white; font-weight:bold; padding:6px 16px;" onclick="addPosItem()"', "商品を登録")
            ) +
            tag("div", 'style="display:flex; gap:6px; flex-wrap:wrap; align-items:center; padding-top:8px; border-top:1px dashed #ccc;"',
                tag("span", 'style="font-size:12px; font-weight:bold; color:#555;"', "📋 別の日から商品をコピー：") +
                tag("input", 'type="date" id="posCopySourceDate" style="padding:4px; border:1px solid #ccc; border-radius:4px; font-size:12px;"') +
                tag("button", 'class="btn" style="background:#3498db; color:white; font-size:12px; font-weight:bold;" onclick="copyPosItemsFromDate()"', "この日にコピー") +
                tag("button", 'class="btn" style="background:#2980b9; color:white; font-size:12px;" onclick="copyPosItemsFromPrevDay()"', "前日からコピー")
            )
        ) +
        tag("div", 'id="posRegisterArea"', "")
    );

    const libraryPanel = tag("div", 'class="panel library-panel" id="panelLibrary"',
        tag("h2", "", "📚 図書室（蔵書検索・貸出状況）") +
        tag("div", 'class="group" style="flex-wrap:wrap;"',
            tag("input", 'type="text" id="libSearchInput" placeholder="書名・著者・ジャンルで検索..." oninput="renderLibraryScreen()" style="flex:1; min-width:180px; padding:7px; border:1px solid #ccc; border-radius:4px;"') +
            tag("select", 'id="libStatusFilter" onchange="renderLibraryScreen()" style="padding:7px; border:1px solid #ccc; border-radius:4px;"',
                tag("option", 'value="all"', "すべて表示") +
                tag("option", 'value="available"', "🟢 貸出可能のみ") +
                tag("option", 'value="borrowed"', "🔴 貸出中のみ")
            )
        ) +
        tag("div", 'id="libAddArea" style="display:none; background:#f8f9fa; padding:10px; border-radius:6px; border:1px solid #ddd; margin-bottom:14px;"',
            tag("div", 'style="font-weight:bold; font-size:13px; margin-bottom:6px; color:#2c3e50;"', "＋ 新しい本を登録（スタッフ用）") +
            tag("div", 'style="display:flex; gap:6px; flex-wrap:wrap;"',
                tag("input", 'type="text" id="libNewTitle" placeholder="本のタイトル（必須）" style="flex:2; min-width:140px; padding:6px; border:1px solid #ccc; border-radius:4px;"') +
                tag("input", 'type="text" id="libNewAuthor" placeholder="著者名" style="flex:1; min-width:100px; padding:6px; border:1px solid #ccc; border-radius:4px;"') +
                tag("input", 'type="text" id="libNewCategory" placeholder="ジャンル (例: 小説, 商業)" style="width:120px; padding:6px; border:1px solid #ccc; border-radius:4px;"') +
                tag("button", 'class="btn" style="background:#27ae60; color:white; font-weight:bold;" onclick="addLibraryBook()"', "登録")
            )
        ) +
        tag("div", 'id="libListArea"', "")
    );
    const globalSearchPanel = tag("div", 'class="panel search-panel" id="panelGlobalSearch"',
        tag("h2", "", "🔎 システム内 総合検索") +
        tag("div", 'class="group" style="flex-wrap:wrap;"',
            tag("input", 'type="text" id="globalSearchInput" placeholder="キーワードを入力（例: 簿記、田中、焼きそば、文化祭）" oninput="runGlobalSearch()" style="flex:1; min-width:200px; padding:8px; border:1px solid #ccc; border-radius:4px;"') +
            tag("button", 'class="btn" style="background:#3498db; color:white; font-weight:bold; padding:8px 14px;" onclick="runGlobalSearch()"', "検索")
        ) +
        tag("div", 'style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px; font-size:12px;"',
            tag("label", 'style="cursor:pointer;"', tag("input", 'type="checkbox" id="gsChkTimetable" onchange="runGlobalSearch()" checked') + " 時間割") +
            tag("label", 'style="cursor:pointer;"', tag("input", 'type="checkbox" id="gsChkLibrary" onchange="runGlobalSearch()" checked') + " 図書室") +
            tag("label", 'style="cursor:pointer;"', tag("input", 'type="checkbox" id="gsChkPos" onchange="runGlobalSearch()" checked') + " POS商品") +
            tag("label", 'style="cursor:pointer;"', tag("input", 'type="checkbox" id="gsChkEvent" onchange="runGlobalSearch()" checked') + " 年間行事") +
            tag("label", 'style="cursor:pointer;"', tag("input", 'type="checkbox" id="gsChkTeacher" onchange="runGlobalSearch()" checked') + " 教員")
        ) +
        tag("div", 'id="globalSearchResultArea"', "")
    );

    const bokiGamePanel = tag("div", 'class="panel boki-game-panel" id="panelBokiGame"',
        tag("h2", "", "🔥 簿記でGO!（全商・日商 3級〜1級）") +
        tag("div", 'id="bokiGameSelectArea"',
            tag("p", 'style="text-align:center; font-size:13px; color:#555; margin-bottom:12px;"', "挑戦する資格と級を選んでください（用語の読み＆計算問題・全10問）") +
            tag("h3", 'style="text-align:left; color:#e67e22; border-bottom:2px solid #e67e22; padding-bottom:4px;"', "🏫 全商簿記（全国商業高等学校協会）") +
            tag("div", 'style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px; margin-bottom:16px;"',
                tag("button", 'class="btn boki-lvl-btn" style="background:#fff8e1; border:2px solid #f39c12; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'zensho3\')"', "全商 3級" + tag("br") + tag("small", "", "基本の勘定＆計算")) +
                tag("button", 'class="btn boki-lvl-btn" style="background:#ffe0b2; border:2px solid #e67e22; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'zensho2\')"', "全商 2級" + tag("br") + tag("small", "", "商業・工業基礎")) +
                tag("button", 'class="btn boki-lvl-btn" style="background:#ffccbc; border:2px solid #d84315; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'zensho1\')"', "全商 1級" + tag("br") + tag("small", "", "会計・原価計算"))
            ) +
            tag("h3", 'style="text-align:left; color:#2980b9; border-bottom:2px solid #2980b9; padding-bottom:4px;"', "🏢 日商簿記（日本商工会議所）") +
            tag("div", 'style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;"',
                tag("button", 'class="btn boki-lvl-btn" style="background:#e8f4fd; border:2px solid #3498db; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'nissho3\')"', "日商 3級" + tag("br") + tag("small", "", "商業簿記の基本")) +
                tag("button", 'class="btn boki-lvl-btn" style="background:#bbdefb; border:2px solid #1976d2; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'nissho2\')"', "日商 2級" + tag("br") + tag("small", "", "商業・工業簿記")) +
                tag("button", 'class="btn boki-lvl-btn" style="background:#d1c4e9; border:2px solid #512da8; font-weight:bold; padding:12px 4px;" onclick="startBokiGame(\'nissho1\')"', "日商 1級" + tag("br") + tag("small", "", "難読・専門計算"))
            )
        ) +
        tag("div", 'id="bokiGamePlayArea" style="display:none;"', "")
    );
// 【bokiGamePanel の閉じカッコ「);」のすぐ下に以下を追加】
    const infoGamePanel = tag("div", 'class="panel info-game-panel" id="panelInfoGame"',
        tag("h2", "", "💻 情報処理でGO!（全商情報処理検定 3級〜1級）") +
        tag("div", 'id="infoGameSelectArea"',
            tag("p", 'style="text-align:center; font-size:13px; color:#555; margin-bottom:12px;"', "挑戦する級を選んでください（情報用語の読み＆進数・計算問題・全10問）") +
            tag("div", 'style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;"',
                tag("button", 'class="btn info-lvl-btn" style="background:#e8f8f5; border:2px solid #1abc9c; font-weight:bold; padding:14px 4px;" onclick="startInfoGame(\'info3\')"', "全商情報 3級" + tag("br") + tag("small", "", "基礎用語＆2進数")) +
                tag("button", 'class="btn info-lvl-btn" style="background:#d1f2eb; border:2px solid #16a085; font-weight:bold; padding:14px 4px;" onclick="startInfoGame(\'info2\')"', "全商情報 2級" + tag("br") + tag("small", "", "表計算・ネット・基数")) +
                tag("button", 'class="btn info-lvl-btn" style="background:#a3e4d7; border:2px solid #0e6251; font-weight:bold; padding:14px 4px;" onclick="startInfoGame(\'info1\')"', "全商情報 1級" + tag("br") + tag("small", "", "DB・SQL・アルゴリズム"))
            )
        ) +
        tag("div", 'id="infoGamePlayArea" style="display:none;"', "")
    );

    const resPanel = tag("div", 'class="res" id="resB"', tag("h2", 'id="resT"', "") + tag("div", 'id="resC"', ""));

    const mainHtml = tag("div", 'id="mainContent"',
        tag("div", 'class="user-status" id="roleDisplay"', "") + tag("h1", "", "年間・週間時間割総合システム") +
        homeHtml + tabsHtml + timetableHubPanel + schoolInfoHubPanel + homeTeacherTripPanel + weeklyPanel + gcPanel + searchMenuPanel + subPanel + timePanel + eventsPanel + historyPanel + settingsPanel + teacherManagementPanel + teacherTripPanel + editGcPanel + subjectPanel + subjectCheckPanel + posPanel + libraryPanel + globalSearchPanel + bokiGamePanel + infoGamePanel + resPanel
    );

    document.getElementById("appRoot").innerHTML = loginHtml + mainHtml;
}
function syncWeeklyToAnnual() {
    if (!confirm("週間時間割の個別変更をすべてリセットし、年間時間割と同じ状態に戻しますか？")) return;
    weeklyDb = {};
    recordHistory("【手動同期】週間時間割を年間時間割と同じ状態に戻しました。");
    saveData();
    alert("週間時間割を年間時間割と同じ状態にしました。");
}

function resetAllData() {
    if (userRole !== "作成者") return alert("データ初期化はクリエイターモード（作成者）のみ実行できます。");
    if (!confirm("保存されている年間・週間時間割、変更履歴、提出物、POS・図書室データ、およびFirebase上のすべてのチャット・自習通知履歴を完全にリセットしますか？")) return;

    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem("timetable_chat_db");
    localStorage.removeItem("timetable_submission_db");

    if (typeof firebase !== "undefined") {
        if (!firebase.apps || firebase.apps.length === 0) {
            const cfg = {
                apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
                authDomain: "://firebaseapp.com",
                databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
                projectId: "zikannwari-735b4",
                storageBucket: "zikannwari-735b4.firebasestorage.app",
                messagingSenderId: "742735766142",
                appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
                measurementId: "G-M0BRMJ3VDW"
            };
            firebase.initializeApp(cfg);
        }
        firebase.database().ref("timetable_chats").remove();
    }

    weeklyDb = {};
    submissionDb = {};
    posDb = {};
    libraryDb = [];
    if (typeof localChatDb !== "undefined") localChatDb = new Object();
    changeHistory = new Array();

    initDefaultEvents();
    initDefaultLibrary();
    generateInitialTimetable();
    lastResetWeekKey = getCurrentWeekMondayKey(new Date());

    saveData();

    alert("チャット・自習通知・POS・図書室データを含むすべてのデータを初期状態にリセットしました。");
    showHome();
}

function setDefaultWeek() {
    const inputEl = document.getElementById("weekStartDate");
    if (inputEl) inputEl.value = getCurrentWeekMondayKey(new Date());
}

function toggleRegisterArea() {
    const area = document.getElementById("registerArea");
    if (area) {
        area.style.display = area.style.display === "none" ? "block" : "none";
    }
}

function populateRegTeacherSelect() {
    const sel = document.getElementById("regTeacherSelect");
    if (sel) {
        let opts = tag("option", 'value="__NEW__"', "＋ 新しい先生として登録する");
        if (typeof teachers !== "undefined" && teachers.length > 0) {
            teachers.forEach(function(t) {
                opts += tag("option", 'value="' + t + '"', t + " 先生（登録済み）");
            });
        }
        sel.innerHTML = opts;
        toggleNewTeacherInput();
    }

    const hrClassSel = document.getElementById("regHomeroomClass");
    if (hrClassSel) {
        let hrOpts = tag("option", 'value=""', "クラスを選択");
        ["1", "2", "3"].forEach(function(g) {
            ["A", "B", "C", "D", "E", "F", "G", "H"].forEach(function(c) {
                hrOpts += tag("option", 'value="' + g + "-" + c + '"', g + "年" + c + "組");
            });
        });
        hrClassSel.innerHTML = hrOpts;
    }

    const clsBox = document.getElementById("regTeachingClassesBox");
    if (clsBox) {
        let clsHtml = "";
        ["1", "2", "3"].forEach(function(g) {
            let row = tag("strong", 'style="display:inline-block; width:36px;"', g + "年:");
            ["A", "B", "C", "D", "E", "F", "G", "H"].forEach(function(c) {
                const val = g + "-" + c;
                row += tag("label", 'style="margin-right:6px; cursor:pointer; white-space:nowrap;"',
                    tag("input", 'type="checkbox" class="reg-teach-cls" value="' + val + '" onchange="updateRegSubjectOptions()"') + val
                );
            });
            clsHtml += tag("div", 'style="margin-bottom:4px;"', row);
        });
        clsBox.innerHTML = clsHtml;
    }

    updateRegSubjectOptions();
}
function updateRegSubjectOptions() {
    const subBox = document.getElementById("regTeachingSubjectsBox");
    if (!subBox) return;

    const prevChecked = {};
    subBox.querySelectorAll('input[type="checkbox"]:checked').forEach(function(chk) {
        prevChecked[chk.value] = true;
    });

    const checkedClasses = Array.from(document.querySelectorAll(".reg-teach-cls:checked")).map(function(el) { return el.value; });
    const grades = {};
    checkedClasses.forEach(function(cls) { grades[cls.split("-")] = true; });

    let pool = [];
    if (Object.keys(grades).length === 0) {
        pool = sub1.concat(sub2, sub3);
    } else {
        if (grades["1"]) pool = pool.concat(sub1);
        if (grades["2"]) pool = pool.concat(sub2);
        if (grades["3"]) pool = pool.concat(sub3);
    }

    const uniqueSubs = [];
    pool.forEach(function(s) {
        if (s && s !== "総合的な探求の時間" && s !== "LHR" && uniqueSubs.indexOf(s) === -1) {
            uniqueSubs.push(s);
        }
    });

    let subHtml = "";
    uniqueSubs.forEach(function(s) {
        const chkAttr = prevChecked[s] ? " checked" : "";
        subHtml += tag("label", 'style="display:inline-block; margin-right:10px; margin-bottom:4px; cursor:pointer;"',
            tag("input", 'type="checkbox" class="reg-teach-sub" value="' + s + '"' + chkAttr) + " " + s
        );
    });
    subBox.innerHTML = subHtml || "選択できる教科がありません";
}

function toggleNewTeacherInput() {
    const sel = document.getElementById("regTeacherSelect");
    const nameInput = document.getElementById("regNewTeacherNameInput");
    if (!sel || !nameInput) return;
    nameInput.style.display = (sel.value === "__NEW__") ? "block" : "none";
}

function toggleRolePasscodeInput() {
    const role = document.getElementById("regRoleSelect")?.value;
    const codeInput = document.getElementById("regRolePasscodeInput");
    const teacherArea = document.getElementById("regTeacherSelectArea");
    if (!codeInput) return;

    if (role === "購買" || role === "教師" || role === "コード組") {
        codeInput.style.display = "block";
    } else {
        codeInput.style.display = "none";
        codeInput.value = "";
    }

    if (teacherArea) {
        if (role === "教師") {
            teacherArea.style.display = "block";
            populateRegTeacherSelect();
        } else {
            teacherArea.style.display = "none";
        }
    }
}

function registerNewAccount() {
    const idEl = document.getElementById("regIdInput");
    const passEl = document.getElementById("regPassInput");
    const roleEl = document.getElementById("regRoleSelect");
    const codeEl = document.getElementById("regRolePasscodeInput");
    if (!idEl || !passEl || !roleEl) return;

    const newId = idEl.value.trim();
    const newPass = passEl.value.trim();
    const newRole = roleEl.value;
    const inputCode = codeEl ? codeEl.value.trim() : "";

    if (!newId || !newPass) {
        alert("アカウントIDとパスワードの両方を入力してください。");
        return;
    }

    let finalRole = newRole;
    if (newRole === "購買" && inputCode !== "kobai123") {
        alert("購買用の認証パスコードが正しくありません。");
        return;
    }
    if (newRole === "教師" && inputCode !== "teacher456") {
        alert("教師用の認証パスコードが正しくありません。");
        return;
    }
    if (newRole === "コード組") {
        if (inputCode === "suramaru666") {
            finalRole = "作成者";
        } else if (inputCode === "code789") {
            finalRole = "コード組";
        } else {
            alert("コード組の認証パスコードが正しくありません。");
            return;
        }
    }

    if (customAccounts.some(function(acc) { return acc.id === newId; })) {
        alert("このアカウントIDはすでに登録されています。別のIDにしてください。");
        return;
    }

    let linkedTeacherName = "";
    if (newRole === "教師") {
        const teacherSel = document.getElementById("regTeacherSelect");
        const newTeacherInput = document.getElementById("regNewTeacherNameInput");
        if (teacherSel && teacherSel.value === "__NEW__") {
            const enteredName = newTeacherInput ? newTeacherInput.value.trim() : "";
            if (!enteredName) {
                alert("先生の苗字・名前を入力してください。");
                return;
            }
            linkedTeacherName = enteredName;
            if (!teachers.includes(linkedTeacherName)) {
                teachers.push(linkedTeacherName);
            }
        } else if (teacherSel) {
            linkedTeacherName = teacherSel.value;
        }

        const hrType = document.getElementById("regHomeroomType")?.value || "";
        const hrClass = document.getElementById("regHomeroomClass")?.value || "";
        if (hrType && hrClass) {
            let roleObj = teacherRoles.find(function(r) { return r.teacher === linkedTeacherName; });
            if (!roleObj) {
                roleObj = { teacher: linkedTeacherName, homeroom: "", assistant: "" };
                teacherRoles.push(roleObj);
            }
            if (hrType === "main") roleObj.homeroom = hrClass;
            if (hrType === "sub") roleObj.assistant = hrClass;
        }

        const selectedClasses = Array.from(document.querySelectorAll(".reg-teach-cls:checked")).map(function(el) { return el.value; });
        const selectedSubjects = Array.from(document.querySelectorAll(".reg-teach-sub:checked")).map(function(el) { return el.value; });

        selectedClasses.forEach(function(clsName) {
            const grade = clsName.split("-")[0];
            const gradePool = grade === "1" ? sub1 : grade === "2" ? sub2 : sub3;
            const validSubs = selectedSubjects.filter(function(s) { return gradePool.indexOf(s) !== -1; });

            let assignObj = teacherAssignments.find(function(a) { return a.teacher === linkedTeacherName && a.class === clsName; });
            if (!assignObj) {
                assignObj = { teacher: linkedTeacherName, class: clsName, subjects: [] };
                teacherAssignments.push(assignObj);
            }
            if (!Array.isArray(assignObj.subjects)) assignObj.subjects = [];
            validSubs.forEach(function(s) {
                if (!assignObj.subjects.includes(s)) assignObj.subjects.push(s);
            });
        });
    }

    customAccounts.push({ id: newId, pass: newPass, role: finalRole, teacherName: linkedTeacherName });
    saveData();

    const teacherMsg = linkedTeacherName ? "\n（「" + linkedTeacherName + " 先生」の担任・担当クラス・教科を登録しました）" : "";
    alert("アカウント「" + newId + "」（" + finalRole + "）を登録しました！" + teacherMsg + "\n上のログイン欄からログインできます。");

    document.getElementById("loginIdInput").value = newId;
    document.getElementById("passInput").value = newPass;
    idEl.value = "";
    passEl.value = "";
    if (codeEl) codeEl.value = "";
    const newTeacherInput = document.getElementById("regNewTeacherNameInput");
    if (newTeacherInput) newTeacherInput.value = "";
    toggleRegisterArea();
}
function checkPassword() {
    const loginId = (document.getElementById("loginIdInput")?.value || "").trim();
    const input = document.getElementById("passInput").value;
    const errorMsg = document.getElementById("errorMsg");

    const matched = customAccounts.find(function(acc) {
        return acc.id === loginId && acc.pass === input;
    });

    if (matched) {
        if (matched.id === "suramaru" && matched.role !== "作成者") {
            matched.role = "作成者";
            saveData();
        }
        userRole = matched.role;
        currentUserName = matched.teacherName || matched.id;
        errorMsg.style.display = "none";
        const label = matched.role === "生徒" ? "生徒用モード（閲覧のみ）" :
                      matched.role === "購買" ? "購買用モード（POSレジ専用）" :
                      matched.role === "教師" ? "教師用モード（編集可能）" :
                      matched.role === "作成者" ? "クリエイターモード（全機能・初期化可能）" :
                      "コード組モード（全機能編集可能）";

        startSystem(currentUserName + " さん - " + label);
        return;
    }

    if (input === PASSWORDS.student) {
        userRole = "生徒";
        currentUserName = loginId || "生徒";
        errorMsg.style.display = "none";
        startSystem("生徒用モード（閲覧のみ）");
    } else if (input === PASSWORDS.kobai) {
        userRole = "購買";
        currentUserName = loginId || "購買";
        errorMsg.style.display = "none";
        startSystem("購買用モード（POSレジ専用）");
    } else if (input === PASSWORDS.teacher) {
        userRole = "教師";
        currentUserName = loginId || "教師";
        errorMsg.style.display = "none";
        startSystem("教師用モード（編集可能）");
    } else if (input === PASSWORDS.admin) {
        userRole = "コード組";
        currentUserName = loginId || "コード組";
        errorMsg.style.display = "none";
        startSystem("コード組モード（全機能編集可能）");
    } else if (input === "creator000") {
        userRole = "作成者";
        currentUserName = loginId || "作成者";
        errorMsg.style.display = "none";
        startSystem("クリエイターモード（全機能・初期化可能）");
    } else {
        errorMsg.style.display = "block";
    }
}

function startSystem(roleText) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("mainContent").style.display = "block";
    document.getElementById("roleDisplay").innerText = "ログイン中: " + roleText;
    showHome();

    const isStaff = (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    const isKobai = (userRole === "購買");

    document.querySelectorAll("#homePage .home-card").forEach(function(card) {
        if (isKobai) {
            card.style.display = (card.id === "posMenuCard") ? "" : "none";
        } else {
            card.style.display = "";
        }
    });

    const quickBox = document.getElementById("homeQuickSearchInput");
    if (quickBox && quickBox.parentNode) {
        quickBox.parentNode.style.display = isKobai ? "none" : "flex";
    }

    document.getElementById("teacherManagementCard").style.display = isStaff ? "" : "none";
    document.getElementById("teacherTripCardSetting").style.display = "";

    const resetCard = document.getElementById("resetAllDataCard");
    if (resetCard) resetCard.style.display = (userRole === "作成者") ? "" : "none";

    applyDarkMode();

    const chkCard = document.getElementById("subjectCheckMenuCard");
    if (chkCard) chkCard.style.display = isStaff ? "" : "none";

    document.querySelectorAll(".all-school-btn").forEach(function(btn) {
        btn.style.display = isStaff ? "inline-block" : "none";
    });

    const sBtn = document.getElementById("settingsMenuBtn");
    const eArea = document.getElementById("eventEditArea");
    if (isStaff) {
        sBtn.style.display = "inline-block";
        eArea.style.display = "block";
    } else {
        sBtn.style.display = "none";
        eArea.style.display = "none";
    }
}

function toggleWeeklyEditMode() {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    isWeeklyEditMode = !isWeeklyEditMode;
    updateWeeklyEditBtnUI();
    if (curWeeklyG && curWeeklyC) { selWeeklyC(curWeeklyC, null); }
}

function updateWeeklyEditBtnUI() {
    const btn = document.getElementById("weeklyEditToggleBtn");
    if (!btn) return;
    btn.className = isWeeklyEditMode ? "edit-toggle-btn editing" : "edit-toggle-btn";
    btn.innerText = isWeeklyEditMode ? "✏️ 編集中（閲覧に戻す）" : "🔒 閲覧モード（編集する）";
}

function showEvents() {
    const list = document.getElementById("eventList");
    if (annualEvents.length === 0) { list.innerHTML = tag("li", "", "行事予定は登録されていません。"); return; }
    const canEdit = (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    let h = "";
    annualEvents.forEach(function(ev, idx) {
        let left = tag("div", "", tag("span", 'class="event-date-badge"', ev.date) + " " + tag("strong", "", ev.title));
        let right = canEdit ? tag("button", 'class="btn" style="padding:3px 7px; font-size:11px;" onclick="deleteEvent(' + idx + ')"', "削除") : "";
        h += tag("li", "", left + right);
    });
    list.innerHTML = h;
}
function addEvent() {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const dInput = document.getElementById("newEventDate");
    const tInput = document.getElementById("newEventTitle");
    if (!dInput.value.trim() || !tInput.value.trim()) return alert("日付と行事名を入力してください。");
    annualEvents.push({ date: dInput.value.trim(), title: tInput.value.trim() });
    recordHistory("【年間行事追加】" + dInput.value.trim() + " : " + tInput.value.trim());
    saveData(); dInput.value = ""; tInput.value = ""; showEvents();
}

function deleteEvent(idx) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const ev = annualEvents.at(idx);
    if (!confirm("「" + ev.date + " " + ev.title + "」を削除しますか？")) return;
    annualEvents.splice(idx, 1);
    recordHistory("【年間行事削除】" + ev.date + " : " + ev.title);
    saveData(); showEvents();
}

function openMultiSelect(g, c, p, d) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const area = document.getElementById("multiSelectModalArea");
    const optionsPool = g === "1" ? sub1 : g === "2" ? sub2 : sub3;
    const currentStr = db[g + "-" + c].at(p).at(d) || "";
    const selectedArr = currentStr ? currentStr.split(" / ") : [];

    let checksHtml = "";
    optionsPool.forEach(function(opt) {
        const chk = selectedArr.indexOf(opt) !== -1 ? " checked" : "";
        checksHtml += tag("label", 'style="display:flex; align-items:center; gap:4px; cursor:pointer;"', tag("input", 'type="checkbox" class="multi-chk" value="' + opt + '"' + chk) + opt);
    });

    area.innerHTML = tag("div", 'class="multi-modal"',
        tag("strong", "", g + "年" + c + "組 " + dText.at(d) + "曜" + p + "限 の科目を複数選択（選択科目用）") +
        tag("div", 'class="multi-grid"', checksHtml) +
        tag("div", 'class="group" style="margin-bottom:0; justify-content:flex-end;"',
            tag("button", 'class="btn" onclick="closeMultiSelect()"', "キャンセル") +
            tag("button", 'class="btn" style="background:#27ae60; color:white; font-weight:bold;" onclick="saveMultiSelect(\'' + g + '\', \'' + c + '\', ' + p + ', ' + d + '\')"', "決定")
        )
    );
    area.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeMultiSelect() { document.getElementById("multiSelectModalArea").innerHTML = ""; }

function saveMultiSelect(g, c, p, d) {
    const chks = document.querySelectorAll(".multi-chk:checked");
    const vals = []; chks.forEach(function(el) { vals.push(el.value); });
    const newVal = vals.join(" / ");
    const oldVal = db[g + "-" + c].at(p).at(d) || "未設定";

    if (oldVal !== (newVal || "未設定")) { recordHistory("【年間・複数設定】" + g + "年" + c + "組 " + dText.at(d) + "曜" + p + "限: 「" + oldVal + "」 ➔ 「" + (newVal || "未設定") + "」"); }
    db[g + "-" + c].at(p).splice(d, 1, newVal); saveData(); closeMultiSelect(); renderAnnualTable(true);
}

function updateAnnualCell(g, c, p, d, selectElement) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const oldVal = db[g + "-" + c].at(p).at(d) || "未設定";
    const newVal = selectElement.value || "未設定";
    if (oldVal !== newVal) { recordHistory("【年間】" + g + "年" + c + "組 " + dText.at(d) + "曜" + p + "限: 「" + oldVal + "」 ➔ 「" + newVal + "」"); }
    db[g + "-" + c].at(p).splice(d, 1, selectElement.value);
    selectElement.parentNode.parentNode.className = getSubjectColorClass(selectElement.value, false);
    saveData();
}
function updateWeeklyCell(weekStr, g, c, p, d, selectElement) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const baseVal = db[g + "-" + c].at(p).at(d) || "";
    const newVal = selectElement.value;
    const key = weekStr + "_" + g + "-" + c + "_" + p + "_" + d;
    const oldVal = weeklyDb[key] !== undefined ? weeklyDb[key] : baseVal;
    if (oldVal !== newVal) { recordHistory("【週間:" + weekStr + "週】" + g + "年" + c + "組 " + dText.at(d) + "曜" + p + "限: 「" + (oldVal || "未設定") + "」 ➔ 「" + (newVal || "未設定") + "」"); }
    if (newVal === baseVal) { delete weeklyDb[key]; selectElement.parentNode.className = getSubjectColorClass(newVal, false); }
    else { weeklyDb[key] = newVal; selectElement.parentNode.className = getSubjectColorClass(newVal, true); }
    saveData();

    if (newVal === "自習") {
        const className = g + "-" + c;
        let defaultTeacher = "担当不明";
        if (baseVal && typeof teacherAssignments !== "undefined") {
            const matched = teacherAssignments.find(function(a) {
                return a.class === className && Array.isArray(a.subjects) && a.subjects.includes(baseVal);
            });
            if (matched) defaultTeacher = matched.teacher;
        }

        function getBusyClassInfo(teacherName) {
            if (!teacherName || teacherName === "担当不明" || typeof teacherAssignments === "undefined") return "";
            let busyClasses = [];
            Object.keys(db).forEach(function(clsKey) {
                if (clsKey === className) return;
                const wKey = weekStr + "_" + clsKey + "_" + p + "_" + d;
                const subAtSlot = weeklyDb[wKey] !== undefined ? weeklyDb[wKey] : (db[clsKey] && db[clsKey].at(p) ? db[clsKey].at(p).at(d) : "");
                if (!subAtSlot || subAtSlot === "自習") return;

                const subs = subAtSlot.indexOf(" / ") !== -1 ? subAtSlot.split(" / ").map(function(s) { return s.trim(); }) : [subAtSlot.trim()];
                const hasClass = teacherAssignments.some(function(a) {
                    return a.teacher === teacherName && a.class === clsKey && Array.isArray(a.subjects) && subs.some(function(s) { return a.subjects.includes(s); });
                });
                if (hasClass) busyClasses.push(clsKey);
            });
            return busyClasses.length > 0 ? " (⚠️" + busyClasses.join(",") + "授業中)" : "";
        }

        const defaultBusy = getBusyClassInfo(defaultTeacher);
        let teacherOptions = tag("option", 'value="' + defaultTeacher + '"', defaultTeacher + "先生 [元担当]" + defaultBusy);

        let freeOptions = "";
        let busyOptions = "";
        if (typeof teachers !== "undefined" && teachers.length > 0) {
            teachers.forEach(function(t) {
                if (t !== defaultTeacher) {
                    const busyInfo = getBusyClassInfo(t);
                    if (busyInfo) {
                        busyOptions += tag("option", 'value="' + t + '" style="color:#c0392b;"', t + "先生" + busyInfo);
                    } else {
                        freeOptions += tag("option", 'value="' + t + '"', t + "先生 (空き)");
                    }
                }
            });
        }
        teacherOptions += freeOptions + busyOptions;
        teacherOptions += tag("option", 'value="自習監督なし"', "自習監督なし");

        const modalDiv = document.createElement("div");
        modalDiv.id = "selfStudyTeacherModal";
        modalDiv.style = "position:fixed; top:30%; left:50%; transform:translate(-50%, -50%); background:#fff; border:2px solid #e67e22; padding:20px; border-radius:8px; box-shadow:0 4px 15px rgba(0,0,0,0.2); z-index:9999; width:300px; text-align:center;";

        modalDiv.innerHTML =
            tag("p", 'style="margin-top:0; font-weight:bold; color:#e67e22;"', g + "年" + c + "組 " + dText.at(d) + "曜" + p + "限の自習担当") +
            tag("select", 'id="selectedStudyTeacher" style="width:100%; padding:8px; margin-bottom:15px; border-radius:4px; border:1px solid #ddd;"', teacherOptions) +
            tag("div", 'style="display:flex; gap:10px; justify-content:center;"',
                tag("button", 'class="btn" id="btnCancelStudy" style="background:#7f8c8d; color:#fff; padding:6px 12px;"', "キャンセル") +
                tag("button", 'class="btn" id="btnConfirmStudy" style="background:#e67e22; color:white; padding:6px 12px; font-weight:bold;"', "通知を送信")
            );
        document.body.appendChild(modalDiv);

        document.getElementById("btnCancelStudy").onclick = function() {
            const modal = document.getElementById("selfStudyTeacherModal");
            if (modal) document.body.removeChild(modal);
        };

        document.getElementById("btnConfirmStudy").onclick = function() {
            if (typeof firebase === "undefined") {
                alert("Firebaseを読み込み中です。数秒待ってから送信してください。");
                return;
            }
            if (!firebase.apps || firebase.apps.length === 0) {
                const cfg = {
                    apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
                    authDomain: "://firebaseapp.com",
                    databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
                    projectId: "zikannwari-735b4",
                    storageBucket: "zikannwari-735b4.firebasestorage.app",
                    messagingSenderId: "742735766142",
                    appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
                    measurementId: "G-M0BRMJ3VDW"
                };
                firebase.initializeApp(cfg);
            }

            const chosenTeacher = document.getElementById("selectedStudyTeacher").value;
            const tName = chosenTeacher === "自習監督なし" ? "自習監督なし" : chosenTeacher + "先生";
            const autoMessage = g + "年" + c + "組 " + p + "時間目 自習 " + tName;

            const now = new Date();
            const timeStr = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0');

            const msgObj = {
                sender: "【システム通知】",
                text: autoMessage,
                time: timeStr
            };

            firebase.database().ref("timetable_chats/teacher-" + className).push(msgObj);
            firebase.database().ref("timetable_chats/code-" + className).push(msgObj);

            const modal = document.getElementById("selfStudyTeacherModal");
            if (modal) document.body.removeChild(modal);
        };
    }
}
function recordHistory(detailText) {
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0') + ":" + String(now.getSeconds()).padStart(2, '0');
    changeHistory.unshift({ time: timeStr, editor: userRole || "システム", detail: detailText });
}

function openM(id) {
    if (userRole === "購買" && id !== "panelPos") {
        alert("購買アカウントはPOSシステムのみ利用できます。");
        return;
    }

    checkWeeklyAutoReset(); isWeeklyEditMode = false; updateWeeklyEditBtnUI();

    const isStaff = (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    document.querySelectorAll(".all-school-btn").forEach(function(btn) {
        btn.style.display = isStaff ? "inline-block" : "none";
    });

    document.getElementById("homePage").style.display = "none";
    document.querySelector(".tabs").style.display = "flex";
    document.getElementById("weeklyEditToggleBtn").style.display = (id === "panelWeekly" && isStaff) ? "inline-block" : "none";
    document.querySelectorAll('.panel').forEach(function(p) { p.style.display = "none"; });
    document.getElementById("resB").style.display = "none";
    document.getElementById(id).style.display = "block";

    if (id === 'panelGC' || id === 'panelEditGC') {
        curG = ""; curC = ""; closeMultiSelect();
        document.getElementById("cGroup").style.display = "none"; document.getElementById("editCGroup").style.display = "none";
        document.querySelectorAll('.btn').forEach(function(b) { b.classList.remove('active'); });
    }
    if (id === 'panelWeekly') {
        curWeeklyG = ""; curWeeklyC = ""; document.getElementById("weeklyCGroup").style.display = "none";
        document.querySelectorAll('#panelWeekly .btn').forEach(function(b) { b.classList.remove('active'); });
    }
    if (id === 'panelHistory') showHistory();
    if (id === 'panelEvents') showEvents();
    if (id === "panelTeacherManagement") showTeacherManagement();
    if (id === "panelTeacherTrip") showTeacherTrip();
    if (id === "panelHomeTeacherTrip") showHomeTeacherTripTable();
    if (id === "panelSubjectCheck") {
        const sInput = document.getElementById("chkStartDate");
        const eInput = document.getElementById("chkEndDate");
        if (sInput && !sInput.value) sInput.value = getCurrentWeekMondayKey(new Date());
        if (eInput && !eInput.value) {
            const mon = new Date(sInput.value + "T00:00:00");
            mon.setDate(mon.getDate() + 4);
            eInput.value = mon.getFullYear() + "-" + String(mon.getMonth() + 1).padStart(2, '0') + "-" + String(mon.getDate()).padStart(2, '0');
        }
    }
    if (id === "panelPos") {
        const dInput = document.getElementById("posTargetDate");
        if (dInput && !dInput.value) {
            const now = new Date();
            dInput.value = now.getFullYear() + "-" + String(now.getMonth() + 1).padStart(2, '0') + "-" + String(now.getDate()).padStart(2, '0');
        }
        resetPosCart();
        renderPosScreen();
    }
    if (id === "panelLibrary") {
        renderLibraryScreen();
    }
    if (id === "panelGlobalSearch") {
        const inp = document.getElementById("globalSearchInput");
        if (inp) inp.focus();
        runGlobalSearch();
    }
    if (id === "panelBokiGame") {
        resetBokiGameUI();
    }
    if (id === "panelInfoGame") {
        resetInfoGameUI();
    }
}

function showHistory() {
    const listContainer = document.getElementById("historyList");
    if (changeHistory.length === 0) { listContainer.innerHTML = tag("li", "", "履歴はありません。"); return; }
    let h = "";
    changeHistory.forEach(function(item) {
        const badgeColor = item.editor === "コード組" ? "#e74c3c" : item.editor === "教師" ? "#2980b9" : "#7f8c8d";
        h += tag("li", "", tag("span", 'class="history-time"', "[" + item.time + "]") + tag("span", 'class="history-badge" style="background:' + badgeColor + ';"', item.editor) + item.detail);
    });
    listContainer.innerHTML = h;
}

function selG(g, btn) {
    Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    curG = g; curC = ""; closeMultiSelect();
    const isEdit = document.getElementById("panelEditGC").style.display === "block";
    const groupId = isEdit ? "editCGroup" : "cGroup";
    const classGroup = document.getElementById(groupId);
    classGroup.style.display = "flex";
    Array.from(classGroup.children).forEach(function(b) { b.classList.remove('active'); });
    document.getElementById("resB").style.display = "none";
}

function getTeacherAlertText(subjectName, gradeStr, classStr) {
    if (!subjectName || !gradeStr || !classStr) return "";
    const className = gradeStr + "-" + classStr;
    const today = new Date();
    const todayKey = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");

    let alertHtml = "";
    const subs = subjectName.indexOf(" / ") !== -1 ? subjectName.split(" / ").map(s => s.trim()) : [subjectName.trim()];

    subs.forEach(function(s) {
        const matchedAssignment = teacherAssignments.find(a => a.class === className && Array.isArray(a.subjects) && a.subjects.includes(s));
        if (matchedAssignment) {
            const teacherName = matchedAssignment.teacher;
            const isAway = teacherTrips.some(t => t.teacher === teacherName && t.start <= todayKey && t.end >= todayKey);
            if (isAway) { alertHtml += tag("span", 'class="teacher-out-alert"', "⚠️" + teacherName + "出張"); }
        }
    });
    return alertHtml;
}
function selC(c, btn) {
    Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    curC = c;
    const isEdit = document.getElementById("panelEditGC").style.display === "block";
    const canEdit = isEdit && (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    renderAnnualTable(canEdit);
}

function renderAnnualTable(canEdit) {
    document.getElementById("resT").innerText = "【年間時間割】" + curG + "年 " + curC + "組";
    const optionsPool = curG === "1" ? sub1 : curG === "2" ? sub2 : sub3;
    let thead = tag("thead", "", tag("tr", "", tag("th","","校時") + tag("th","","月") + tag("th","","火") + tag("th","","水") + tag("th","","木") + tag("th","","金")));
    let tbodyRows = "";
    for (let p = 1; p <= 7; p++) {
        let rowCells = tag("td", "", p + "限");
        for (let d = 0; d < 5; d++) {
            if (d !== 1 && p === 7) {
                rowCells += tag("td", 'style="color:#ccc"', "-");
            } else {
                const s = db[curG + "-" + curC].at(p).at(d);
                let cls = getSubjectColorClass(s, false);
                let tAlert = getTeacherAlertText(s, curG, curC);
                if (canEdit) {
                    let opts = tag("option", 'value=""' + (s === '' ? ' selected' : ''), "-");
                    if (s !== "" && optionsPool.indexOf(s) === -1) { opts += tag("option", 'value="' + s + '" selected', s); }
                    optionsPool.forEach(function(opt) { opts += tag("option", 'value="' + opt + '"' + (s === opt ? ' selected' : ''), opt); });
                    let sel = tag("select", 'class="edit-select" onchange="updateAnnualCell(\'' + curG + '\', \'' + curC + '\', ' + p + ', ' + d + ', this)"', opts);
                    let mBtn = tag("button", 'class="multi-btn" onclick="openMultiSelect(\'' + curG + '\', \'' + curC + '\', ' + p + ', ' + d + '\')"', "複数");
                    rowCells += tag("td", 'class="' + cls + '"', tag("div", 'class="multi-box"', sel + mBtn + tAlert));
                } else {
                    rowCells += tag("td", 'class="' + cls + '"', s + tAlert);
                }
            }
        }
        tbodyRows += tag("tr", "", rowCells);
    }
    const extraHtml = showClassSubmissions(curG, curC) + showSubjectCountTable(curG, curC) + showClassChat(curG, curC);
    joinChatRoom(curG + "-" + curC);
    document.getElementById("resC").innerHTML = tag("div", 'class="table-wrap"', tag("table", "", thead + tag("tbody", "", tbodyRows))) + extraHtml;
    const resultPanel = document.getElementById("resB"); resultPanel.style.display = "block";
    setTimeout(function() { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" }); }, 200);
}

function selWeeklyG(g, btn) {
    Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    curWeeklyG = g;
    curWeeklyC = "";
    const classGroup = document.getElementById("weeklyCGroup");
    classGroup.style.display = "flex";
    Array.from(classGroup.children).forEach(function(b) { b.classList.remove('active'); });
    document.getElementById("resB").style.display = "none";
}

function selWeeklyC(c, btn) {
    checkWeeklyAutoReset();
    if (btn) { Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); }); btn.classList.add('active'); }
    if (c) curWeeklyC = c;
    if (!curWeeklyG || !curWeeklyC) return;
    const weekStr = document.getElementById("weekStartDate").value;
    if (!weekStr) { alert("対象週の日付を選択してください。"); return; }

    const now = new Date();
    const todayY = now.getFullYear();
    const todayM = now.getMonth();
    const todayD = now.getDate();
    let todayColIndex = -1;

    const baseDate = new Date(weekStr); const dayOfWeek = baseDate.getDay();
    const diffToMon = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(baseDate.setDate(diffToMon));
    const dateHeaders = [];
    for (let i = 0; i < 5; i++) {
        const d = new Date(monday); d.setDate(monday.getDate() + i);
        const isToday = (d.getFullYear() === todayY && d.getMonth() === todayM && d.getDate() === todayD);
        if (isToday) todayColIndex = i;
        dateHeaders.push((d.getMonth() + 1) + "/" + d.getDate() + "(" + dText.at(i) + ")" + (isToday ? " ★今日" : ""));
    }
    const monKey = monday.getFullYear() + "-" + String(monday.getMonth() + 1).padStart(2, '0') + "-" + String(monday.getDate()).padStart(2, '0');
    const canEdit = isWeeklyEditMode && (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    document.getElementById("resT").innerText = "【週間時間割】" + dateHeaders.at(0).replace(" ★今日", "") + "〜" + dateHeaders.at(4).replace(" ★今日", "") + "（" + curWeeklyG + "年" + curWeeklyC + "組）";
    const optionsPool = curWeeklyG === "1" ? sub1 : curWeeklyG === "2" ? sub2 : sub3;

    let msgText = "※赤枠は年間から変更された授業です（毎週日曜24時に自動リセット）。";
    if (userRole === "教師" || userRole === "コード組" || userRole === "作成者") { msgText += canEdit ? "【現在：編集中】プルダウンで変更できます。" : "【現在：閲覧モード】編集するには上部の「閲覧モード」ボタンを押してください。"; }
    let note = tag("p", 'class="weekly-note" style="font-size:11px; color:#555; text-align:center; margin:0 0 6px;"', msgText);

    let thCells = tag("th", "", "校時");
    dateHeaders.forEach(function(dh, idx) {
        const thStyle = (idx === todayColIndex) ? 'style="background:#fff3cd; color:#d35400; border-bottom:3px solid #f39c12;"' : '';
        thCells += tag("th", thStyle, dh);
    });

    let tbodyRows = "";
    for (let p = 1; p <= 7; p++) {
        let rowCells = tag("td", "", p + "限");
        for (let d = 0; d < 5; d++) {
            const todayCellStyle = (d === todayColIndex) ? 'box-shadow: inset 0 0 0 2px #f39c12; background-color: rgba(255, 243, 205, 0.45);' : '';

            if (d !== 1 && p === 7) {
                rowCells += tag("td", 'style="color:#ccc;' + todayCellStyle + '"', "-");
            } else {
                const baseSub = db[curWeeklyG + "-" + curWeeklyC].at(p).at(d);
                const key = monKey + "_" + curWeeklyG + "-" + curWeeklyC + "_" + p + "_" + d;
                const isModified = (weeklyDb[key] !== undefined);
                const currentSub = isModified ? weeklyDb[key] : baseSub;
                let cellClass = getSubjectColorClass(currentSub, isModified);
                let tAlert = getTeacherAlertText(currentSub, curWeeklyG, curWeeklyC);
                const styleAttr = todayCellStyle ? ' style="' + todayCellStyle + '"' : '';

                if (canEdit) {
                    let opts = tag("option", 'value=""' + (currentSub === '' ? ' selected' : ''), "-");
                    const extraOptions = ["テスト", "学年行事", "全校行事", "自習"].concat(optionsPool);
                    if (currentSub !== "" && extraOptions.indexOf(currentSub) === -1) { opts += tag("option", 'value="' + currentSub + '" selected', currentSub); }
                    extraOptions.forEach(function(opt) {
                        opts += tag("option", 'value="' + opt + '"' + (currentSub === opt ? ' selected' : ''), opt);
                    });
                    let sel = tag("select", 'class="edit-select" onchange="updateWeeklyCell(\'' + monKey + '\', \'' + curWeeklyG + '\', \'' + curWeeklyC + '\', ' + p + ', ' + d + ', this)"', opts);
                    rowCells += tag("td", 'class="' + cellClass + '"' + styleAttr, tag("div", 'class="multi-box"', sel + tAlert));
                } else {
                    rowCells += tag("td", 'class="' + cellClass + '"' + styleAttr, currentSub + tAlert);
                }
            }
        }
        tbodyRows += tag("tr", "", rowCells);
    }
    const extraHtml = showClassSubmissions(curWeeklyG, curWeeklyC) + showSubjectCountTable(curWeeklyG, curWeeklyC) + showClassChat(curWeeklyG, curWeeklyC);
    document.getElementById("resC").innerHTML = note + tag("div", 'class="table-wrap"', tag("table", "", tag("thead", "", tag("tr", "", thCells)) + tag("tbody", "", tbodyRows))) + extraHtml;
    if (typeof joinChatRoom === "function") { joinChatRoom(curWeeklyG + "-" + curWeeklyC); }
    document.getElementById("resB").style.display = "block";
}
function runSubjectCountCheck() {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const startStr = document.getElementById("chkStartDate").value;
    const endStr = document.getElementById("chkEndDate").value;
    const targetClass = document.getElementById("chkTargetClass").value;
    const rawSub = document.getElementById("chkSubjectInput").value.trim();
    const filterSub = rawSub ? normalizeSubjectName(rawSub) : "";

    if (!startStr || !endStr) {
        alert("開始日と終了日の両方を指定してください。");
        return;
    }

    const startDate = new Date(startStr + "T00:00:00");
    const endDate = new Date(endStr + "T00:00:00");
    if (startDate > endDate) {
        alert("開始日は終了日より前の日付にしてください。");
        return;
    }

    let targetClasses = [];
    if (targetClass === "ALL") {
        targetClasses = Object.keys(db).sort();
    } else if (targetClass === "ASSIGNED") {
        const myAssigns = teacherAssignments.filter(function(a) { return a.teacher === currentUserName; });
        const set = {};
        myAssigns.forEach(function(a) { if (a.class) set[a.class] = true; });
        targetClasses = Object.keys(set).sort();
        if (targetClasses.length === 0) {
            alert("担当しているクラスが登録されていません。");
            return;
        }
    } else {
        targetClasses = [targetClass];
    }

    const counts = {};

    for (let cur = new Date(startDate); cur <= endDate; cur.setDate(cur.getDate() + 1)) {
        const jsDay = cur.getDay();
        if (jsDay === 0 || jsDay === 6) continue;
        const dIndex = jsDay - 1;
        const monKey = getCurrentWeekMondayKey(cur);
        const maxPeriod = (dIndex === 1) ? 7 : 6;

        targetClasses.forEach(function(clsKey) {
            if (!db[clsKey]) return;
            for (let p = 1; p <= maxPeriod; p++) {
                const wKey = monKey + "_" + clsKey + "_" + p + "_" + dIndex;
                const subVal = (weeklyDb[wKey] !== undefined) ? weeklyDb[wKey] : db[clsKey].at(p).at(dIndex);
                if (!subVal) continue;

                const parts = subVal.indexOf(" / ") !== -1 ? subVal.split(" / ").map(function(s) { return s.trim(); }) : [subVal.trim()];
                parts.forEach(function(sName) {
                    if (!sName) return;
                    if (filterSub && sName.indexOf(filterSub) === -1) return;

                    if (!counts[sName]) counts[sName] = { total: 0, byClass: {} };
                    counts[sName].total += 1;
                    counts[sName].byClass[clsKey] = (counts[sName].byClass[clsKey] || 0) + 1;
                });
            }
        });
    }

    const classLabel = (targetClass === "ALL") ? "全クラス" :
                       (targetClass === "ASSIGNED") ? "担当クラス" :
                       targetClass.replace("-", "年") + "組";
    const subLabel = filterSub ? "「" + filterSub + "」" : "全教科";
    document.getElementById("resT").innerText = "【コマ数集計】" + startStr + " 〜 " + endStr + "（" + classLabel + " / " + subLabel + "）";

    const sortedSubjects = Object.keys(counts).sort();
    if (sortedSubjects.length === 0) {
        document.getElementById("resC").innerHTML = "<p style='text-align:center; color:#777;'>指定された条件に一致する授業はありませんでした。</p>";
        document.getElementById("resB").style.display = "block";
        return;
    }

    let rows = "";
    sortedSubjects.forEach(function(sName) {
        const info = counts[sName];
        let detailText = "";
        if (targetClass === "ALL" || targetClass === "ASSIGNED") {
            detailText = Object.keys(info.byClass).sort().map(function(cKey) {
                return cKey + ":" + info.byClass[cKey] + "回";
            }).join("、");
        } else {
            detailText = classLabel + " の週間時間割より集計";
        }
        rows += tag("tr", "",
            tag("td", 'style="font-weight:bold;"', sName) +
            tag("td", 'style="text-align:center; font-size:15px; font-weight:bold; color:#16a085;"', info.total + " 回") +
            tag("td", 'style="font-size:11px; color:#555;"', detailText)
        );
    });

    const tableHtml = tag("div", 'class="table-wrap"',
        tag("table", 'border="1" style="width:100%; border-collapse:collapse;"',
            tag("thead", "", tag("tr", "", tag("th", "", "教科名") + tag("th", 'style="width:90px;"', "合計回数") + tag("th", "", "内訳"))) +
            tag("tbody", "", rows)
        )
    );

    document.getElementById("resC").innerHTML = tableHtml;
    document.getElementById("resB").style.display = "block";
}

function showSubjectList(grade) {
    const subjects = grade === "1" ? sub1 : grade === "2" ? sub2 : sub3;
    let listItems = "";
    subjects.forEach(function(subject, index) {
        listItems += tag("li", 'style="margin-bottom:5px;"', subject + " " + tag("button", 'class="btn" onclick="deleteSubject(\'' + grade + '\', ' + index + ')"', "削除"));
    });
    document.getElementById("subjectListArea").innerHTML =
        tag("h3", "", grade + "年の教科一覧") +
        tag("div", 'class="group"',
            tag("input", 'type="text" id="newSubjectName" placeholder="新しい教科名"'),
            tag("button", 'class="btn" onclick="addSubject(\'' + grade + '\')"', "追加")
        ) + tag("ul", "", listItems);
}

function deleteSubject(grade, index) {
    const subjects = grade === "1" ? sub1 : grade === "2" ? sub2 : sub3;
    const subject = subjects.at(index);
    for (const key in db) {
        if (key.indexOf(grade + "-") === 0) {
            for (let p = 1; p <= 7; p++) {
                for (let d = 0; d < 5; d++) {
                    const cellVal = db[key].at(p).at(d);
                    if (cellVal === subject || cellVal.split(" / ").indexOf(subject) !== -1) { alert("この教科は年間時間割で使用されているため削除できません。"); return; }
                }
            }
        }
    }
    if (!confirm("「" + subject + "」を削除しますか？")) return;
    subjects.splice(index, 1); saveData(); showSubjectList(grade);
}

function addSubject(grade) {
    const input = document.getElementById("newSubjectName");
    const name = normalizeSubjectName(input.value);
    if (!name) return alert("教科名を入力してください。");
    const subjects = grade === "1" ? sub1 : grade === "2" ? sub2 : sub3;
    if (subjects.indexOf(name) !== -1) return alert("その教科はすでに登録されています。");
    subjects.push(name); saveData(); showSubjectList(grade);
}

function srcSub(subjectName) {
    const rawQ = subjectName || document.getElementById("sIn").value.trim();
    if (!rawQ) return;
    const q = normalizeSubjectName(rawQ);
    let keywords = [q];
    let titleLabel = "「" + q + "」";
    if (q.indexOf("簿記") !== -1) { keywords = ["簿記", "財務会計", "原価計算"]; titleLabel = "「簿記（財務会計・原価計算含む）」"; }

    document.getElementById("resT").innerText = "【年間時間割】" + titleLabel + "の検索結果";
    let items = "", cnt = 0;
    Object.keys(db).forEach(function(k) {
        const parts = k.split("-"); const g = parts.at(0), c = parts.at(1);
        for (let p = 1; p <= 7; p++) {
            for (let d = 0; d < 5; d++) {
                const cellVal = db[k].at(p).at(d);
                let matched = false;
                keywords.forEach(function(kw) { if (cellVal.indexOf(kw) !== -1) matched = true; });
                if (matched) {
                    let tAlert = getTeacherAlertText(cellVal, g, c);
                    items += tag("li", "", tag("strong", "", g + "年 " + c + "組") + "：" + dText.at(d) + "曜 " + p + "限 (" + cellVal + ")" + tAlert);
                    cnt++;
                }
            }
        }
    });
    document.getElementById("resC").innerHTML = cnt ? tag("ul", 'style="line-height:1.8;"', items) : "該当する授業はありません";
    const resultPanel = document.getElementById("resB"); resultPanel.style.display = "block";
    requestAnimationFrame(function() { requestAnimationFrame(function() { const y = resultPanel.getBoundingClientRect().top + window.pageYOffset - 20; window.scrollTo({ top: y, behavior: "smooth" }); }); });
}

function srcTime() {
    const d = parseInt(document.getElementById("tD").value), p = parseInt(document.getElementById("tP").value);
    document.getElementById("resT").innerText = "【年間時間割】" + dText.at(d) + "曜日 " + p + "限の授業一覧";
    if (d !== 1 && p === 7) { document.getElementById("resC").innerHTML = "授業なし"; document.getElementById("resB").style.display = "block"; return; }
    let thead = tag("thead", "", tag("tr", "", tag("th","","学年")+tag("th","","A")+tag("th","","B")+tag("th","","C")+tag("th","","D")+tag("th","","E")+tag("th","","F")+tag("th","","G")+tag("th","","H")));
    let rows = "";
    ["1", "2", "3"].forEach(function(g) {
        let cells = tag("td", "", g + "年");
        ["A", "B", "C", "D", "E", "F", "G", "H"].forEach(function(c) {
            const s = db[g + "-" + c].at(p).at(d);
            let cls = getSubjectColorClass(s, false);
            let tAlert = getTeacherAlertText(s, g, c);
            cells += tag("td", 'class="' + cls + '"', s + tAlert);
        });
        rows += tag("tr", "", cells);
    });
    document.getElementById("resC").innerHTML = tag("div", 'class="table-wrap"', tag("table", "", thead + tag("tbody", "", rows)));
    document.getElementById("resB").style.display = "block";
}

function showHome() {
    document.querySelectorAll('.panel').forEach(p => { p.style.display = "none"; });
    document.getElementById("resB").style.display = "none";
    document.getElementById("homePage").style.display = "block";
    document.querySelector(".tabs").style.display = "none";
    curG = ""; curC = ""; document.getElementById("cGroup").style.display = "none";
    document.querySelectorAll('.btn').forEach(b => { b.classList.remove('active'); });
}
let openTeacherIndices = {};

function showTeacherManagement() {
    const list = document.getElementById("teacherList");
    if (!list) return;
    list.innerHTML = "";
    if (teachers.length === 0) { list.textContent = "登録されている教員はいません。"; return; }

    teachers.forEach(function(name, index) {
        const item = document.createElement("div");
        item.style.marginBottom = "8px";

        const teacherBtn = document.createElement("button");
        teacherBtn.className = "btn";
        const isOpen = !!openTeacherIndices[index];
        teacherBtn.textContent = (isOpen ? "▲ " : "▼ ") + name + " 先生（詳細・担当設定）";
        teacherBtn.onclick = function() { toggleTeacherDetails(index); };

        const details = document.createElement("div");
        details.id = "teacherDetails" + index;
        details.style.display = isOpen ? "block" : "none";
        details.style.padding = "10px";
        details.style.border = "1px solid #ddd";
        details.style.borderRadius = "6px";
        details.style.marginTop = "5px";

        const classLabel = document.createElement("label");
        classLabel.textContent = "担当クラス：";
        const classSelect = document.createElement("div");
        classSelect.id = "teacherClass" + index;
        classSelect.className = "teacher-class-grid";
        details.appendChild(classLabel);
        details.appendChild(classSelect);

        const homeroomLabel = document.createElement("p");
        homeroomLabel.textContent = "担任クラス：";
        const homeroomSelect = document.createElement("select");
        const noHomeroom = document.createElement("option");
        noHomeroom.value = "";
        noHomeroom.textContent = "なし";
        homeroomSelect.appendChild(noHomeroom);

        const assistantLabel = document.createElement("p");
        assistantLabel.textContent = "副担任クラス：";
        const assistantSelect = document.createElement("select");
        const noAssistant = document.createElement("option");
        noAssistant.value = "";
        noAssistant.textContent = "なし";
        assistantSelect.appendChild(noAssistant);

        for (let grade = 1; grade <= 3; grade++) {
            for (let classNum = 1; classNum <= 8; classNum++) {
                const className = grade + "-" + String.fromCharCode(64 + classNum);
                const homeroomOption = document.createElement("option");
                homeroomOption.value = className;
                homeroomOption.textContent = className;
                homeroomSelect.appendChild(homeroomOption);

                const assistantOption = document.createElement("option");
                assistantOption.value = className;
                assistantOption.textContent = className;
                assistantSelect.appendChild(assistantOption);
            }
        }

        const savedRole = teacherRoles.find(function(role) { return role.teacher === name; });
        if (savedRole) {
            homeroomSelect.value = savedRole.homeroom || "";
            assistantSelect.value = savedRole.assistant || "";
        }

        function saveTeacherRole() {
            let role = teacherRoles.find(function(r) { return r.teacher === name; });
            if (!role) {
                role = { teacher: name, homeroom: "", assistant: "" };
                teacherRoles.push(role);
            }
            role.homeroom = homeroomSelect.value;
            role.assistant = assistantSelect.value;
            saveData();
        }
        homeroomSelect.addEventListener("change", saveTeacherRole);
        assistantSelect.addEventListener("change", saveTeacherRole);
        details.appendChild(homeroomLabel);
        details.appendChild(homeroomSelect);
        details.appendChild(assistantLabel);
        details.appendChild(assistantSelect);

        for (let grade = 1; grade <= 3; grade++) {
            const gradeColumn = document.createElement("div");
            gradeColumn.className = "teacher-class-grade";
            const gradeTitle = document.createElement("h4");
            gradeTitle.textContent = grade + "年";
            gradeColumn.appendChild(gradeTitle);

            for (let c = 0; c < 8; c++) {
                const className = grade + "-" + "ABCDEFGH"[c];
                const label = document.createElement("label");
                label.style.marginRight = "8px";
                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.value = className;
                checkbox.checked = teacherAssignments.some(function(a) { return a.teacher === name && a.class === className; });

                checkbox.addEventListener("change", function() {
                    if (checkbox.checked) {
                        const exists = teacherAssignments.some(function(a) { return a.teacher === name && a.class === className; });
                        if (!exists) {
                            teacherAssignments.push({ teacher: name, class: className, subjects: [] });
                        }
                    } else {
                        teacherAssignments = teacherAssignments.filter(function(a) { return !(a.teacher === name && a.class === className); });
                    }
                    saveData();
                    showSubjects();
                });
                label.appendChild(checkbox);
                label.appendChild(document.createTextNode(" " + className));
                gradeColumn.appendChild(label);
            }
            classSelect.appendChild(gradeColumn);
        }

        const subjectArea = document.createElement("div");
        subjectArea.id = "teacherSubjects" + index;
        subjectArea.style.marginTop = "10px";
        details.appendChild(subjectArea);

        function showSubjects() {
            subjectArea.innerHTML = "";
            const selectedClasses = classSelect.querySelectorAll('input[type="checkbox"]:checked');
            selectedClasses.forEach(function(classCheckbox) {
                const className = classCheckbox.value;
                const grade = className.split("-")[0];
                const subjects = grade === "1" ? sub1 : grade === "2" ? sub2 : sub3;

                const title = document.createElement("p");
                title.style.fontWeight = "bold";
                title.textContent = className + " の担当教科：";
                subjectArea.appendChild(title);

                subjects.filter(function(subject) { return subject !== "総合的な探求の時間" && subject !== "LHR"; }).forEach(function(subject) {
                    const label = document.createElement("label");
                    const checkbox = document.createElement("input");
                    checkbox.type = "checkbox";
                    checkbox.value = subject;
                    checkbox.dataset.class = className;
                    const assignment = teacherAssignments.find(function(a) { return a.teacher === name && a.class === className; });
                    checkbox.checked = !!(assignment && Array.isArray(assignment.subjects) && assignment.subjects.includes(subject));

                    checkbox.addEventListener("change", function() {
                        let current = teacherAssignments.find(function(a) { return a.teacher === name && a.class === className; });
                        if (!current) {
                            current = { teacher: name, class: className, subjects: [] };
                            teacherAssignments.push(current);
                        }
                        if (!Array.isArray(current.subjects)) {
                            current.subjects = [];
                        }
                        if (checkbox.checked) {
                            if (!current.subjects.includes(subject)) {
                                current.subjects.push(subject);
                            }
                        } else {
                            current.subjects = current.subjects.filter(function(s) { return s !== subject; });
                        }
                        saveData();
                    });
                    label.appendChild(checkbox);
                    label.appendChild(document.createTextNode(" " + subject));
                    subjectArea.appendChild(label);
                    subjectArea.appendChild(document.createElement("br"));
                });
            });
        }
        showSubjects();

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "btn";
        deleteBtn.style.marginLeft = "8px";
        deleteBtn.style.background = "#e74c3c";
        deleteBtn.style.color = "white";
        deleteBtn.textContent = "削除";
        deleteBtn.onclick = function() { deleteTeacher(index); };

        item.appendChild(teacherBtn);
        item.appendChild(deleteBtn);
        item.appendChild(details);
        list.appendChild(item);
    });
}

function toggleTeacherDetails(index) {
    const details = document.getElementById("teacherDetails" + index);
    if (details) {
        const nextState = details.style.display === "none";
        details.style.display = nextState ? "block" : "none";
        openTeacherIndices[index] = nextState;
        const btn = details.parentNode.querySelector("button");
        if (btn && teachers[index]) {
            btn.textContent = (nextState ? "▲ " : "▼ ") + teachers[index] + " 先生（詳細・担当設定）";
        }
    }
}
function showHomeTeacherTripTable() {
    const filters = document.getElementById("homeTripFilters");
    const tableArea = document.getElementById("homeTripTable");
    if (!filters || !tableArea) return;

    filters.innerHTML = tag("div", 'class="group"',
        tag("label", "", "検索方法：") +
        tag("select", 'id="homeTripSearchType" onchange="updateHomeTeacherTripTable()"', tag("option", 'value="all"', "全教員") + tag("option", 'value="subject"', "教科から検索") + tag("option", 'value="grade"', "学年から検索")) +
        tag("select", 'id="homeTripSearchValue" onchange="updateHomeTeacherTripTable()"', tag("option", 'value=""', "選択してください"))
    );
    updateHomeTeacherTripTable();
}

function updateHomeTeacherTripTable() {
    const type = document.getElementById("homeTripSearchType").value;
    const valueSelect = document.getElementById("homeTripSearchValue");
    const tableArea = document.getElementById("homeTripTable");
    if (!valueSelect || !tableArea) return;

    let values = [];
    if (type === "subject") {
        const set = {}; teacherAssignments.forEach(function(a) { if (Array.isArray(a.subjects)) { a.subjects.forEach(function(sub) { set[sub] = true; }); } });
        values = Object.keys(set);
    } else if (type === "grade") { values = ["1年", "2年", "3年"]; }

    const oldValue = valueSelect.value; valueSelect.innerHTML = tag("option", 'value=""', "選択してください");
    values.forEach(function(val) { const opt = document.createElement("option"); opt.value = val; opt.textContent = val; valueSelect.appendChild(opt); });
    valueSelect.disabled = (type === "all");
    if (values.indexOf(oldValue) !== -1) { valueSelect.value = oldValue; }
    const selectedValue = valueSelect.value;

    const today = new Date(); const todayKey = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
    const oneMonthLater = new Date(today.getTime()); oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);
    const oneMonthKey = oneMonthLater.getFullYear() + "-" + String(oneMonthLater.getMonth() + 1).padStart(2, "0") + "-" + String(oneMonthLater.getDate()).padStart(2, "0");

    let rows = "";
    teachers.forEach(function(name) {
        const assignments = teacherAssignments.filter(function(a) { return a.teacher === name; });
        if (type === "subject" && selectedValue && !assignments.some(function(a) { return Array.isArray(a.subjects) && a.subjects.indexOf(selectedValue) !== -1; })) return;
        if (type === "grade" && selectedValue && !assignments.some(function(a) { return a.class && a.class.startsWith(selectedValue.charAt(0)); })) return;

        const subSet = {}; assignments.forEach(function(a) { if (Array.isArray(a.subjects)) { a.subjects.forEach(function(s) { subSet[s] = true; }); } });
        const subjects = Object.keys(subSet).join("、") || "未設定";
        const activeTrip = teacherTrips.find(function(t) { return t.teacher === name && t.start <= todayKey && t.end >= todayKey; });
        const upcomingTrip = teacherTrips.find(function(t) { return t.teacher === name && t.start > todayKey && t.start <= oneMonthKey; });

        let status = "在校", statusClass = "status-home";
        if (activeTrip) { status = "出張・お休み中"; statusClass = "status-away"; }
        else if (upcomingTrip) { status = "在校（出張予定あり）"; statusClass = "status-upcoming"; }

        rows += tag("tr", "", tag("td", "", name) + tag("td", "", subjects) + tag("td", 'class="' + statusClass + '"', status));
    });

    tableArea.innerHTML = rows ? tag("div", 'class="table-wrap"',
        tag("table", 'border="1" style="width:100%; border-collapse:collapse; table-layout:fixed;"',
            tag("colgroup", "", tag("col", 'style="width:20%;"') + tag("col", 'style="width:40%;"') + tag("col", 'style="width:40%;"')) +
            tag("thead", "", tag("tr", "", tag("th", "", "教員名") + tag("th", "", "教科") + tag("th", "", "状態"))) + tag("tbody", "", rows)
        )
    ) : "該当する教員はいません。";
}

function showTeacherTrip() {
    const list = document.getElementById("teacherTripList");
    if (!list) return;
    list.innerHTML = "";
    if (teachers.length === 0) { list.textContent = "登録されている教員はいません。"; return; }

    const canEditTrip = (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
    const tbody = document.createElement("tbody");

    teachers.forEach(function(name) {
        const tr = document.createElement("tr");
        const tdName = document.createElement("td"); tdName.textContent = name; tdName.style.padding = "10px"; tdName.style.borderBottom = "1px solid #ddd";
        const tdDate = document.createElement("td"); tdDate.textContent = ""; tdDate.style.padding = "10px"; tdDate.style.borderBottom = "1px solid #ddd";
        const dateCellContainer = document.createElement("div");

        const trips = teacherTrips.filter(function(t) { return t.teacher === name; });
        if (trips.length === 0) { dateCellContainer.textContent = "登録なし"; }
        else {
            trips.forEach(function(trip) {
                const div = document.createElement("div"); div.style.marginBottom = "5px"; div.innerHTML = "<span>" + trip.start + "</span>";
                if (canEditTrip) {
                    const delBtn = document.createElement("button"); delBtn.textContent = "削除"; delBtn.className = "btn"; delBtn.style.marginLeft = "8px";
                    delBtn.onclick = function() {
                        if (!confirm(name + " の出張日 " + trip.start + " を削除しますか？")) return;
                        teacherTrips = teacherTrips.filter(function(t) { return t !== trip; }); saveData(); showTeacherTrip();
                    };
                    div.appendChild(delBtn);
                }
                dateCellContainer.appendChild(div);
            });
        }
        tdDate.appendChild(dateCellContainer);

        const tdAction = document.createElement("td"); tdAction.style.padding = "10px"; tdAction.style.borderBottom = "1px solid #ddd";
        if (canEditTrip) {
            const dateInput = document.createElement("input"); dateInput.type = "date";
            const addBtn = document.createElement("button"); addBtn.textContent = "追加"; addBtn.className = "btn"; addBtn.style.marginLeft = "6px";
            addBtn.onclick = function() {
                if (!dateInput.value) return alert("出張日を選択してください。");
                teacherTrips.push({ teacher: name, start: dateInput.value, end: dateInput.value }); saveData(); showTeacherTrip();
            };
            tdAction.appendChild(dateInput); tdAction.appendChild(addBtn);
        }

        tr.appendChild(tdName); tr.appendChild(tdDate); tr.appendChild(tdAction); tbody.appendChild(tr);
    });

    const table = document.createElement("table"); table.style.width = "100%"; table.style.borderCollapse = "collapse";
    const thead = document.createElement("thead"); thead.innerHTML = tag("tr", "", tag("th", 'style="padding:10px; border-bottom:2px solid #ccc; text-align:left;"', "教員名") + tag("th", 'style="padding:10px; border-bottom:2px solid #ccc; text-align:left;"', "出張予定日") + tag("th", 'style="padding:10px; border-bottom:2px solid #ccc; text-align:left;"', "操作"));
    table.appendChild(thead); table.appendChild(tbody); list.appendChild(table);
}

function addTeacher() {
    const input = document.getElementById("newTeacherName"); if (!input) return;
    const name = input.value.trim();
    if (!name) return alert("教員名を入力してください。");
    if (teachers.includes(name)) return alert("この教員はすでに登録されています。");
    teachers.push(name); saveData(); input.value = ""; showTeacherManagement(); alert("教員を追加しました！");
}

function deleteTeacher(index) {
    const name = teachers[index]; if (!confirm(name + " を削除しますか？")) return;
    teachers.splice(index, 1);
    teacherTrips = teacherTrips.filter(function(t) { return t.teacher !== name; });
    teacherRoles = teacherRoles.filter(function(r) { return r.teacher !== name; });
    teacherAssignments = teacherAssignments.filter(function(a) { return a.teacher !== name; });
    saveData(); showTeacherManagement(); alert("教員を削除しました！");
}

function togglePassword() {
    const input = document.getElementById("passInput"); const icon = document.getElementById("passwordEyeIcon");
    if (!input || !icon) return;
    if (input.type === "password") { input.type = "text"; icon.innerHTML = '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>'; }
    else { input.type = "password"; icon.innerHTML = '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>'; }
}

function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    const isDark = document.body.classList.contains("dark-mode");
    localStorage.setItem("timetable_dark_mode", isDark ? "1" : "0");
    updateDarkModeButton();
}

function updateDarkModeButton() {
    const btn = document.getElementById("darkModeBtn");
    if (!btn) return;
    btn.innerText = document.body.classList.contains("dark-mode") ? "☀️ ライトモード" : "🌙 ダークモード";
}

function applyDarkMode() {
    const savedDark = localStorage.getItem("timetable_dark_mode");
    if (savedDark === "1") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }
    updateDarkModeButton();
}

window.onload = init;
function showSubjectCountTable(gradeStr, classStr) {
    const className = gradeStr + "-" + classStr;
    const currentDb = db[className];
    if (!currentDb) return "";

    const counts = {};
    for (let p = 1; p <= 7; p++) {
        for (let d = 0; d < 5; d++) {
            if (d !== 1 && p === 7) continue;
            const subject = currentDb.at(p).at(d);
            if (!subject) continue;

            const subs = subject.indexOf(" / ") !== -1 ? subject.split(" / ") : [subject];
            subs.forEach(function(s) {
                const name = s.trim();
                counts[name] = (counts[name] || 0) + 1;
            });
        }
    }

    let rows = "";
    Object.keys(counts).sort().forEach(function(name) {
        rows += tag("tr", "", tag("td", "", name) + tag("td", 'style="text-align:center; font-weight:bold;"', counts[name] + "回"));
    });

    return tag("div", 'class="subject-count-wrap" style="margin-top:20px; background:var(--card-bg, #fff); padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05);"',
        tag("h3", 'style="margin-top:0; border-bottom:2px solid #3498db; padding-bottom:5px;"', "週の授業回数一覧（目安）") +
        tag("table", 'style="width:100%; border-collapse:collapse; margin-top:10px;" border="1"',
            tag("thead", "", tag("tr", "", tag("th", "", "教科名") + tag("th", 'style="width:80px;"', "週コマ数"))) +
            tag("tbody", "", rows)
        )
    );
}

let submissionDb = JSON.parse(localStorage.getItem("timetable_submission_db") || "{}");

function saveSubmissionData() {
    localStorage.setItem("timetable_submission_db", JSON.stringify(submissionDb));
    saveData();
}

function addSubmission(gradeStr, classStr) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const className = gradeStr + "-" + classStr;
    const dEl = document.getElementById("newSubDate_" + className);
    const sEl = document.getElementById("newSubSub_" + className);
    const tEl = document.getElementById("newSubTitle_" + className);
    if (!dEl || !sEl || !tEl) return;

    const dateVal = dEl.value.trim();
    const subVal = sEl.value.trim();
    const titleVal = tEl.value.trim();
    if (!dateVal || !subVal || !titleVal) return alert("期限・教科・提出物名をすべて入力してください。");

    if (!submissionDb[className]) submissionDb[className] = [];
    submissionDb[className].push({ date: dateVal, subject: subVal, title: titleVal });
    recordHistory("【提出物登録】" + className + " " + dateVal + " " + subVal + ": " + titleVal);
    saveSubmissionData();

    const area = document.getElementById("subArea_" + className);
    if (area) area.outerHTML = showClassSubmissions(gradeStr, classStr);
}

function deleteSubmission(gradeStr, classStr, idx) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    const className = gradeStr + "-" + classStr;
    if (!submissionDb[className] || !submissionDb[className][idx]) return;
    const item = submissionDb[className][idx];
    if (!confirm("提出物「" + item.subject + " : " + item.title + "」を削除しますか？")) return;

    submissionDb[className].splice(idx, 1);
    recordHistory("【提出物削除】" + className + " " + item.subject + ": " + item.title);
    saveSubmissionData();

    const area = document.getElementById("subArea_" + className);
    if (area) area.outerHTML = showClassSubmissions(gradeStr, classStr);
}

function showClassSubmissions(gradeStr, classStr) {
    const className = gradeStr + "-" + classStr;
    const listId = "subList_" + className;
    const areaId = "subArea_" + className;

    if (!submissionDb[className]) submissionDb[className] = [];
    const list = submissionDb[className];
    const canEdit = (userRole === "教師" || userRole === "コード組" || userRole === "作成者");

    let items = "";
    if (list.length === 0) {
        items = tag("li", 'style="color:#7f8c8d; font-style:italic;"', "現在、提出物の予定はありません。");
    } else {
        list.forEach(function(item, idx) {
            let delBtn = canEdit ? tag("button", 'class="btn" style="padding:2px 6px; font-size:11px; background:#e74c3c; color:white; margin-left:10px;" onclick="deleteSubmission(\'' + gradeStr + '\',\'' + classStr + '\',' + idx + ')"', "削除") : "";
            items += tag("li", 'style="margin-bottom:8px; display:flex; justify-content:space-between; align-items:center; background:#f8f9fa; padding:8px; border-radius:4px; border-left:4px solid #e67e22;"',
                tag("div", "", tag("span", 'class="event-date-badge" style="background:#e67e22; color:white; padding:2px 6px; border-radius:3px; font-size:11px; margin-right:5px;"', item.date) + " " + tag("strong", "", item.subject) + " : " + item.title) + delBtn
            );
        });
    }

    let inputArea = "";
    if (canEdit) {
        inputArea = tag("div", 'style="margin-top:12px; display:flex; gap:5px; flex-wrap:wrap;"',
            tag("input", 'type="text" id="newSubDate_' + className + '" placeholder="期限 (例: 11/15)" style="width:90px; padding:5px;"') +
            tag("input", 'type="text" id="newSubSub_' + className + '" placeholder="教科" style="width:100px; padding:5px;"') +
            tag("input", 'type="text" id="newSubTitle_' + className + '" placeholder="提出物名 (例: ワークP.20)" style="flex:1; min-width:150px; padding:5px;"') +
            tag("button", 'class="btn" style="background:#e67e22; color:white; font-weight:bold;" onclick="addSubmission(\'' + gradeStr + '\',\'' + classStr + '\')"', "登録")
        );
    }

    return tag("div", 'id="' + areaId + '" class="submission-wrap" style="margin-top:20px; background:var(--card-bg, #fff); padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05);"',
        tag("h3", 'style="margin-top:0; border-bottom:2px solid #e67e22; padding-bottom:5px;"', "📅 クラス提出物・宿題一覧") +
        tag("ul", 'id="' + listId + '" style="list-style:none; padding:0; margin:10px 0 0 0;"', items) + inputArea
    );
}

function showClassChat(gradeStr, classStr) {
    const className = gradeStr + "-" + classStr;
    const isAllSchool = (gradeStr === "all" && classStr === "all");
    const displayTitle = isAllSchool ? "全校" : className;
    const studyLabelText = isAllSchool ? "📅 全クラスの自習通知一覧を表示する" : "📅 このクラスの自習通知一覧を表示する";
    let html = "";

    if (userRole === "教師" || userRole === "コード組" || userRole === "作成者") {
        html += tag("div", 'class="self-study-toggle-wrap" style="margin-top:15px; background:var(--card-bg, #fff); padding:12px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); border:1px solid #e67e22;"',
            tag("label", 'style="display:flex; align-items:center; gap:8px; font-weight:bold; cursor:pointer; color:#e67e22;"',
                tag("input", 'type="checkbox" id="toggleSelfStudy_' + className + '" onchange="toggleSelfStudyArea(\'' + className + '\')" checked') +
                studyLabelText
            ) +
            tag("div", 'id="selfStudyDisplay_' + className + '" style="display:flex; margin-top:10px; max-height:180px; overflow-y:auto; border:1px solid #ffd8b3; padding:10px; background:#fffbf7; border-radius:4px; flex-direction:column; gap:6px;"', "")
        );
    }

    if (userRole === "教師" || userRole === "コード組" || userRole === "作成者") {
        const tRoom = "teacher-" + className;
        html += tag("div", 'class="chat-wrap" style="margin-top:20px; background:var(--card-bg, #fff); padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); border: 1px solid #2980b9;"',
            tag("h3", 'style="margin-top:0; color:#2980b9; border-bottom:2px solid #2980b9; padding-bottom:5px;"', "🔒 先生専用連絡板 (" + displayTitle + ")") +
            tag("div", 'id="chatBox_' + tRoom + '" style="height:180px; overflow-y:auto; border:1px solid #eee; padding:10px; background:#f4f9fc; border-radius:4px; display:flex; flex-direction:column; gap:8px;"', "") +
            tag("div", 'style="margin-top:12px; display:flex; gap:5px;"',
                tag("input", 'type="text" id="chatInput_' + tRoom + '" placeholder="先生同士の連絡事項..." style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;" onkeydown="if(event.key===\'Enter\') sendChatMessage(\'' + gradeStr + '\',\'' + classStr + '\', \'teacher\')"') +
                tag("button", 'class="btn" style="background:#2980b9; color:white; font-weight:bold; padding:8px 15px; cursor:pointer;" onclick="sendChatMessage(\'' + gradeStr + '\',\'' + classStr + '\', \'teacher\')"', "送信")
            )
        );
    }

    if (userRole === "コード組" || userRole === "作成者") {
        const cRoom = "code-" + className;
        html += tag("div", 'class="chat-wrap" style="margin-top:20px; background:var(--card-bg, #fff); padding:15px; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.05); border: 1px solid #e74c3c;"',
            tag("h3", 'style="margin-top:0; color:#e74c3c; border-bottom:2px solid #e74c3c; padding-bottom:5px;"', "🛠️ コード組専用チャット (" + displayTitle + ")") +
            tag("div", 'id="chatBox_' + cRoom + '" style="height:180px; overflow-y:auto; border:1px solid #eee; padding:10px; background:#fdf5f5; border-radius:4px; display:flex; flex-direction:column; gap:8px;"', "") +
            tag("div", 'style="margin-top:12px; display:flex; gap:5px;"',
                tag("input", 'type="text" id="chatInput_' + cRoom + '" placeholder="システム・開発用メモ..." style="flex:1; padding:8px; border:1px solid #ddd; border-radius:4px;" onkeydown="if(event.key===\'Enter\') sendChatMessage(\'' + gradeStr + '\',\'' + classStr + '\', \'code\')"') +
                tag("button", 'class="btn" style="background:#e74c3c; color:white; font-weight:bold; padding:8px 15px; cursor:pointer;" onclick="sendChatMessage(\'' + gradeStr + '\',\'' + classStr + '\', \'code\')"', "送信")
            )
        );
    }

    return html;
}
function toggleSelfStudyArea(className) {
    const chk = document.getElementById("toggleSelfStudy_" + className);
    const displayArea = document.getElementById("selfStudyDisplay_" + className);
    if (chk && displayArea) {
        displayArea.style.display = chk.checked ? "flex" : "none";
    }
}

function sendChatMessage(g, c, type) {
    if (typeof firebase === "undefined") {
        alert("【エラー1】Firebaseが読み込めていません。");
        return;
    }

    const myFirebaseConfig = {
        apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
        authDomain: "://firebaseapp.com",
        databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
        projectId: "zikannwari-735b4",
        storageBucket: "zikannwari-735b4.firebasestorage.app",
        messagingSenderId: "742735766142",
        appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
        measurementId: "G-M0BRMJ3VDW"
    };

    if (!firebase.apps || firebase.apps.length === 0) {
        firebase.initializeApp(myFirebaseConfig);
    }

    const className = g + "-" + c;
    let roomKey = className;
    if (type === "teacher") roomKey = "teacher-" + className;
    if (type === "code") roomKey = "code-" + className;

    const input = document.getElementById("chatInput_" + roomKey);
    if (!input || !input.value.trim()) return;

    const textVal = input.value.trim();
    const now = new Date();
    const timeStr = String(now.getHours()).padStart(2, '0') + ":" + String(now.getMinutes()).padStart(2, '0');
    const senderName = currentUserName || userRole || "未ログイン";

    firebase.database().ref("timetable_chats/" + roomKey).push({
        sender: senderName,
        role: userRole || "",
        text: textVal,
        time: timeStr
    }).then(function() {
        input.value = "";
    }).catch(function(e) {
        alert("【エラー4】Firebaseへの書き込みが拒否されました:\n" + e.message);
    });
}

function deleteChatMessage(roomKey, firebaseKey) {
    if (!confirm("このメッセージを削除しますか？")) return;
    if (typeof firebase === "undefined" || !firebase.apps || firebase.apps.length === 0) return;
    firebase.database().ref("timetable_chats/" + roomKey + "/" + firebaseKey).remove();
}

function joinChatRoom(className) {
    if (typeof firebase === "undefined") {
        setTimeout(function() { joinChatRoom(className); }, 500);
        return;
    }
    if (!firebase.apps || firebase.apps.length === 0) {
        const cfg = {
            apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
            authDomain: "://firebaseapp.com",
            databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
            projectId: "zikannwari-735b4",
            storageBucket: "zikannwari-735b4.firebasestorage.app",
            messagingSenderId: "742735766142",
            appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
            measurementId: "G-M0BRMJ3VDW"
        };
        firebase.initializeApp(cfg);
    }

    const rooms = [className];
    if (userRole === "教師" || userRole === "コード組" || userRole === "作成者") rooms.push("teacher-" + className);
    if (userRole === "コード組" || userRole === "作成者") rooms.push("code-" + className);

    rooms.forEach(function(roomKey) {
        const roomRef = firebase.database().ref("timetable_chats/" + roomKey);
        roomRef.off();
        roomRef.limitToLast(50).on("value", function(snapshot) {
            const chatBox = document.getElementById("chatBox_" + roomKey);
            const selfStudyBox = document.getElementById("selfStudyDisplay_" + className);
            const data = snapshot.val();
            let chatHtml = "";
            let studyHtml = "";

            if (data) {
                Object.keys(data).forEach(function(key) {
                    const msg = data[key];
                    const myName = currentUserName || userRole;
                    const isMe = (msg.sender === myName);
                    const isSystem = (msg.sender === "【システム通知】");

                    let bg = isMe ? "#8de055" : "#ffffff";
                    let border = isMe ? "1px solid #75c93e" : "1px solid #dcdcdc";
                    let align = isMe ? "flex-end" : "flex-start";
                    let bubbleRadius = isMe ? "12px 12px 2px 12px" : "12px 12px 12px 2px";

                    if (isSystem) {
                        bg = "#fff3cd";
                        border = "1px solid #ffeeba";
                        align = "center";
                    }

                    if (isSystem && roomKey.indexOf("teacher-") === 0) {
                        const changeBtn = tag("button", 'class="btn" style="padding:2px 6px; font-size:11px; background:#e67e22; color:white; margin-left:10px; cursor:pointer;" onclick="changeSelfStudyTeacher(\'' + className + '\', \'' + key + '\')"', "監督変更");
                        studyHtml += tag("div", 'style="align-self:' + align + '; max-width:90%; background:' + bg + '; border:' + border + '; padding:6px 10px; border-radius:6px; font-size:13px; display:flex; align-items:center; justify-content:space-between; width:95%;"',
                            tag("div", "",
                                tag("small", 'style="color:#777; display:block; font-size:10px; margin-bottom:2px;"', msg.sender + " • " + msg.time) +
                                tag("span", 'style="font-weight:bold; color:#856404;"', msg.text)
                            ) + changeBtn
                        );
                    } else {
                        const senderLabel = isMe ? "自分" : msg.sender;
                        const canDelete = (isMe || userRole === "コード組" || userRole === "作成者") && (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
                        const delBtn = canDelete ? tag("button", 'onclick="deleteChatMessage(\'' + roomKey + '\', \'' + key + '\')" style="background:none; border:none; color:#888; font-size:11px; cursor:pointer; padding:0 4px;" title="削除"', "×") : "";

                        chatHtml += tag("div", 'style="align-self:' + align + '; max-width:75%; display:flex; flex-direction:column; align-items:' + align + ';"',
                            tag("small", 'style="color:#666; font-size:10px; margin-bottom:2px; padding:0 4px;"', senderLabel + " • " + msg.time + delBtn) +
                            tag("div", 'style="background:' + bg + '; border:' + border + '; padding:8px 12px; border-radius:' + bubbleRadius + '; font-size:13px; color:#222; word-break:break-word; text-align:left; box-shadow:0 1px 2px rgba(0,0,0,0.08);"', msg.text)
                        );
                    }
                });
            }

            if (chatBox) {
                chatBox.innerHTML = chatHtml || tag("div", 'style="color:#999; text-align:center; margin-top:15px; font-size:12px;"', "メッセージはありません。");
                chatBox.scrollTop = chatBox.scrollHeight;
            }
            if (selfStudyBox && roomKey.indexOf("teacher-") === 0 && className !== "all-all") {
                selfStudyBox.innerHTML = studyHtml || tag("div", 'style="color:#999; text-align:center; margin-top:10px; font-size:12px;"', "自習の予定はありません。");
                selfStudyBox.scrollTop = selfStudyBox.scrollHeight;
            }
        });
    });

    if (className === "all-all" && (userRole === "教師" || userRole === "コード組" || userRole === "作成者")) {
        const allChatsRef = firebase.database().ref("timetable_chats");
        allChatsRef.off();
        allChatsRef.on("value", function(snapshot) {
            const selfStudyBox = document.getElementById("selfStudyDisplay_all-all");
            if (!selfStudyBox) return;

            const allRooms = snapshot.val();
            let allStudyHtml = "";

            if (allRooms) {
                Object.keys(allRooms).sort().forEach(function(rKey) {
                    if (rKey.indexOf("teacher-") === 0 && rKey !== "teacher-all-all") {
                        const targetClass = rKey.replace("teacher-", "");
                        const msgs = allRooms[rKey];
                        if (msgs) {
                            Object.keys(msgs).forEach(function(mKey) {
                                const msg = msgs[mKey];
                                if (msg && msg.sender === "【システム通知】") {
                                    const changeBtn = tag("button", 'class="btn" style="padding:2px 6px; font-size:11px; background:#e67e22; color:white; margin-left:10px; cursor:pointer;" onclick="changeSelfStudyTeacher(\'' + targetClass + '\', \'' + mKey + '\')"', "監督変更");
                                    allStudyHtml += tag("div", 'style="align-self:center; max-width:95%; background:#fff3cd; border:1px solid #ffeeba; padding:6px 10px; border-radius:6px; font-size:13px; display:flex; align-items:center; justify-content:space-between; width:95%;"',
                                        tag("div", "",
                                            tag("small", 'style="color:#777; display:block; font-size:10px; margin-bottom:2px;"', "【" + targetClass + "】" + msg.sender + " • " + msg.time) +
                                            tag("span", 'style="font-weight:bold; color:#856404;"', msg.text)
                                        ) + changeBtn
                                    );
                                }
                            });
                        }
                    }
                });
            }

            selfStudyBox.innerHTML = allStudyHtml || tag("div", 'style="color:#999; text-align:center; margin-top:10px; font-size:12px;"', "現在、全校で自習の予定はありません。");
            selfStudyBox.scrollTop = selfStudyBox.scrollHeight;
        });
    }
}
function changeSelfStudyTeacher(className, firebaseKey) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    if (typeof firebase === "undefined" || !firebase.apps || firebase.apps.length === 0) return;

    const roomKey = "teacher-" + className;
    const codeRoomKey = "code-" + className;

    firebase.database().ref("timetable_chats/" + roomKey + "/" + firebaseKey).once("value", function(snapshot) {
        const msgData = snapshot.val();
        if (!msgData) return;

        const currentText = msgData.text;
        let baseText = currentText;
        if (currentText.indexOf("自習") !== -1) {
            baseText = currentText.substring(0, currentText.indexOf("自習") + 2);
        }

        let teacherOptions = "";
        if (typeof teachers !== "undefined" && teachers.length > 0) {
            teachers.forEach(function(t) {
                teacherOptions += tag("option", 'value="' + t + '"', t + "先生");
            });
        }
        teacherOptions += tag("option", 'value="自習監督なし"', "自習監督なし");

        const editModal = document.createElement("div");
        editModal.id = "editSelfStudyModal";
        editModal.style = "position:fixed; top:35%; left:50%; transform:translate(-50%, -50%); background:#fff; border:2px solid #2980b9; padding:20px; border-radius:8px; box-shadow:0 4px 15px rgba(0,0,0,0.2); z-index:10000; width:280px; text-align:center;";

        editModal.innerHTML =
            tag("p", 'style="margin-top:0; font-weight:bold; color:#2980b9;"', "自習監督の変更") +
            tag("p", 'style="font-size:12px; color:#555;"', "現在の通知:" + LT + "br" + GT + currentText) +
            tag("select", 'id="newStudyTeacherSelect" style="width:100%; padding:8px; margin-bottom:15px; border-radius:4px; border:1px solid #ddd;"', teacherOptions) +
            tag("div", 'style="display:flex; gap:10px; justify-content:center;"',
                tag("button", 'class="btn" id="btnCancelEditStudy" style="background:#7f8c8d; color:#fff; padding:6px 12px;"', "キャンセル") +
                tag("button", 'class="btn" id="btnConfirmEditStudy" style="background:#2980b9; color:#fff; padding:6px 12px; font-weight:bold;"', "変更を保存")
            );
        document.body.appendChild(editModal);

        document.getElementById("btnCancelEditStudy").onclick = function() {
            document.body.removeChild(editModal);
        };

        document.getElementById("btnConfirmEditStudy").onclick = function() {
            const chosen = document.getElementById("newStudyTeacherSelect").value;
            const tName = chosen === "自習監督なし" ? "自習監督なし" : chosen + "先生";
            const newFullMessage = baseText + " " + tName;

            firebase.database().ref("timetable_chats/" + roomKey + "/" + firebaseKey).update({
                text: newFullMessage
            });

            firebase.database().ref("timetable_chats/" + codeRoomKey).once("value", function(codeSnapshot) {
                const codeData = codeSnapshot.val();
                if (codeData) {
                    Object.keys(codeData).forEach(function(cKey) {
                        if (codeData[cKey].time === msgData.time && codeData[cKey].text.indexOf(baseText) === 0) {
                            firebase.database().ref("timetable_chats/" + codeRoomKey + "/" + cKey).update({
                                text: newFullMessage
                            });
                        }
                    });
                }
            });
            document.body.removeChild(editModal);
        };
    });
}

function startRealtimeTimetableSync() {
    if (typeof firebase === "undefined") {
        setTimeout(startRealtimeTimetableSync, 500);
        return;
    }
    if (!firebase.apps || firebase.apps.length === 0) {
        const cfg = {
            apiKey: "AIzaSyDCeNdpAkKXPD71IDNJaBjfeJLx8cMr4Ok",
            authDomain: "://firebaseapp.com",
            databaseURL: ["https://zikannwari-735b4-", "default-rtdb.", "firebaseio.com"].join(""),
            projectId: "zikannwari-735b4",
            storageBucket: "zikannwari-735b4.firebasestorage.app",
            messagingSenderId: "742735766142",
            appId: "1:742735766142:web:a5a4133e8246a11335ee2f",
            measurementId: "G-M0BRMJ3VDW"
        };
        firebase.initializeApp(cfg);
    }

    firebase.database().ref("timetable_shared_data").on("value", function(snapshot) {
        const remote = snapshot.val();
        if (!remote) return;
        if (remote.db) db = remote.db;
        weeklyDb = remote.weeklyDb || {};
        if (remote.annualEvents) annualEvents = remote.annualEvents;
        if (remote.lastResetWeekKey) lastResetWeekKey = remote.lastResetWeekKey;
        changeHistory = remote.changeHistory || [];
        if (remote.subjects) {
            sub1 = remote.subjects.sub1 || sub1;
            sub2 = remote.subjects.sub2 || sub2;
            sub3 = remote.subjects.sub3 || sub3;
        }
        teachers = remote.teachers || [];
        teacherTrips = remote.teacherTrips || [];
        teacherAssignments = remote.teacherAssignments || [];
        teacherRoles = remote.teacherRoles || [];
        customAccounts = remote.customAccounts || [];
        if (remote.submissionDb !== undefined) {
            submissionDb = remote.submissionDb;
            localStorage.setItem("timetable_submission_db", JSON.stringify(submissionDb));
        }
        if (remote.posDb !== undefined) {
            posDb = remote.posDb;
        }
        if (remote.libraryDb !== undefined) {
            libraryDb = remote.libraryDb;
        }

        localStorage.setItem(STORAGE_KEY, JSON.stringify(remote));

        const weeklyPanel = document.getElementById("panelWeekly");
        if (weeklyPanel && weeklyPanel.style.display === "block" && curWeeklyG && curWeeklyC) {
            selWeeklyC(curWeeklyC, null);
        }
        const gcPanel = document.getElementById("panelGC");
        const editGcPanel = document.getElementById("panelEditGC");
        if (((gcPanel && gcPanel.style.display === "block") || (editGcPanel && editGcPanel.style.display === "block")) && curG && curC) {
            const isEdit = (editGcPanel && editGcPanel.style.display === "block") && (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
            renderAnnualTable(isEdit);
        }
        const historyPanel = document.getElementById("panelHistory");
        if (historyPanel && historyPanel.style.display === "block") {
            showHistory();
        }
        const eventsPanel = document.getElementById("panelEvents");
        if (eventsPanel && eventsPanel.style.display === "block") {
            showEvents();
        }
        const teacherMgmtPanel = document.getElementById("panelTeacherManagement");
        if (teacherMgmtPanel && teacherMgmtPanel.style.display === "block") {
            showTeacherManagement();
        }
        const teacherTripPanel = document.getElementById("panelTeacherTrip");
        if (teacherTripPanel && teacherTripPanel.style.display === "block") {
            showTeacherTrip();
        }
        const homeTripPanel = document.getElementById("panelHomeTeacherTrip");
        if (homeTripPanel && homeTripPanel.style.display === "block") {
            updateHomeTeacherTripTable();
        }
        const posPanel = document.getElementById("panelPos");
        if (posPanel && posPanel.style.display === "block") {
            renderPosScreen();
        }
        const libPanel = document.getElementById("panelLibrary");
        if (libPanel && libPanel.style.display === "block") {
            renderLibraryScreen();
        }
        const gsPanel = document.getElementById("panelGlobalSearch");
        if (gsPanel && gsPanel.style.display === "block") {
            runGlobalSearch();
        }
    });
}

function selAllSchool(btn) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    curG = "all";
    curC = "all";
    document.getElementById("cGroup").style.display = "none";

    document.getElementById("resT").innerText = "【全校連絡・チャット】";
    document.getElementById("resC").innerHTML = showClassChat("all", "all");
    joinChatRoom("all-all");
    document.getElementById("resB").style.display = "block";
}

function selWeeklyAll(btn) {
    if (userRole !== "教師" && userRole !== "コード組" && userRole !== "作成者") return;
    Array.from(btn.parentNode.children).forEach(function(b) { b.classList.remove('active'); });
    btn.classList.add('active');
    curWeeklyG = "all";
    curWeeklyC = "all";
    document.getElementById("weeklyCGroup").style.display = "none";

    document.getElementById("resT").innerText = "【全校連絡・チャット】";
    document.getElementById("resC").innerHTML = showClassChat("all", "all");
    joinChatRoom("all-all");
    document.getElementById("resB").style.display = "block";
}
let posCart = {};
let posCheckoutDone = false;

function resetPosCart() {
    posCart = {};
    posCheckoutDone = false;
}

function shiftPosDate(offsetDays) {
    const dInput = document.getElementById("posTargetDate");
    if (!dInput) return;
    let base = offsetDays === 0 ? new Date() : new Date((dInput.value || new Date().toISOString().slice(0, 10)) + "T00:00:00");
    if (offsetDays !== 0) base.setDate(base.getDate() + offsetDays);
    dInput.value = base.getFullYear() + "-" + String(base.getMonth() + 1).padStart(2, '0') + "-" + String(base.getDate()).padStart(2, '0');
    resetPosCart();
    renderPosScreen();
}

function selectPosDateDirect(dateStr) {
    const dInput = document.getElementById("posTargetDate");
    if (dInput) {
        dInput.value = dateStr;
        resetPosCart();
        renderPosScreen();
    }
}

function canEditPos() {
    return (userRole === "購買" || userRole === "コード組" || userRole === "作成者");
}

function renderPosScreen() {
    const dInput = document.getElementById("posTargetDate");
    const area = document.getElementById("posRegisterArea");
    const weekTabs = document.getElementById("posWeekTabs");
    const addArea = document.getElementById("posItemAddArea");
    if (!dInput || !area) return;

    const editable = canEditPos();
    if (addArea) {
        addArea.style.display = editable ? "block" : "none";
    }

    const dateStr = dInput.value;
    if (!dateStr) return;

    const baseDate = new Date(dateStr + "T00:00:00");
    const dayOfWeek = baseDate.getDay();
    const diffToMon = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(baseDate);
    monday.setDate(diffToMon);

    const wDays = ["月", "火", "水", "木", "金", "土", "日"];
    let tabsHtml = "";
    for (let i = 0; i < 7; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        const ymd = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0');
        const activeCls = (ymd === dateStr) ? " active" : "";
        tabsHtml += tag("button", 'class="btn' + activeCls + '" style="padding:5px 9px; font-size:12px;" onclick="selectPosDateDirect(\'' + ymd + '\')"', (d.getMonth() + 1) + "/" + d.getDate() + "(" + wDays[i] + ")");
    }
    if (weekTabs) weekTabs.innerHTML = tabsHtml;

    const items = posDb[dateStr] || [];
    const parts = dateStr.split("-");
    const jpDate = parts + "年" + parseInt(parts, 10) + "月" + parseInt(parts, 10) + "日";

    let dailyTotalSales = 0;
    let dailyTotalSoldCount = 0;
    let cardsHtml = "";

    if (items.length === 0) {
        const emptyMsg = editable
            ? jpDate + " の商品はまだ登録されていません。<br>上のフォームから「商品名」「金額」「在庫」を追加してください。"
            : jpDate + " の商品・売上データはありません。（閲覧専用）";
        cardsHtml = tag("p", 'style="text-align:center; color:#7f8c8d; padding:20px 0;"', emptyMsg);
    } else {
        items.forEach(function(item, idx) {
            const stock = (item.stock !== undefined) ? item.stock : 99;
            const inCart = posCart[idx] || 0;
            const remaining = stock - inCart;
            const isSoldOut = (stock <= 0);

            dailyTotalSales += item.price * (item.count || 0);
            dailyTotalSoldCount += (item.count || 0);

            const imgHtml = item.image
                ? '<img src="' + item.image + '" style="width:100%; height:95px; object-fit:cover; border-radius:6px; margin-bottom:6px; border:1px solid #eee;">'
                : '<div style="width:100%; height:70px; background:#f0f3f5; border-radius:6px; margin-bottom:6px; display:flex; align-items:center; justify-content:center; color:#95a5a6; font-size:12px;">📷 画像なし</div>';

            const stockBadge = isSoldOut
                ? tag("span", 'style="background:#e74c3c; color:white; padding:2px 8px; border-radius:4px; font-size:11px; font-weight:bold;"', "🚫 売り切れ")
                : tag("span", 'style="background:#e8f5e9; color:#2e7d32; padding:2px 8px; border-radius:4px; font-size:11px; font-weight:bold;"', "在庫: " + remaining + "個" + (item.sharedId ? " 🔄共有" : ""));

            const cartBadge = inCart > 0
                ? tag("div", 'style="background:#f39c12; color:white; font-weight:bold; font-size:12px; padding:2px 6px; border-radius:4px; margin-top:4px;"', "レジ選択中: " + inCart + "点")
                : "";

            const adminBtns = editable
                ? tag("div", 'style="display:flex; gap:4px; margin-top:8px; justify-content:center;"',
                    tag("button", 'class="btn" style="background:#3498db; color:white; font-size:11px; padding:3px 6px;" onclick="event.stopPropagation(); restockPosItem(\'' + dateStr + '\', ' + idx + ')"', "＋在庫補充") +
                    tag("button", 'class="btn" style="background:#e74c3c; color:white; font-size:11px; padding:3px 6px;" onclick="event.stopPropagation(); deletePosItem(\'' + dateStr + '\', ' + idx + ')"', "削除")
                  )
                : "";

            const cardOpacity = isSoldOut ? "opacity:0.65; background:#fdf2f2; border-color:#e74c3c;" : (inCart > 0 ? "border:2px solid #f39c12; background:#fffdf5;" : "border:1px solid #ddd; background:#fff;");
            const clickAction = (editable && !isSoldOut && !posCheckoutDone) ? 'onclick="addToPosCart(' + idx + ')" style="cursor:pointer; ' + cardOpacity + ' padding:10px; border-radius:8px; text-align:center; box-shadow:0 2px 4px rgba(0,0,0,0.05);"' : 'style="' + cardOpacity + ' padding:10px; border-radius:8px; text-align:center;"';

            cardsHtml += '<div ' + clickAction + '>' +
                imgHtml +
                tag("div", 'style="font-weight:bold; font-size:15px; margin-bottom:2px;"', item.name) +
                tag("div", 'style="color:#d35400; font-weight:bold; font-size:14px; margin-bottom:4px;"', item.price.toLocaleString() + "円") +
                stockBadge +
                cartBadge +
                tag("div", 'style="font-size:11px; color:#777; margin-top:4px;"', "本日売上: " + (item.count || 0) + "個") +
                adminBtns +
            '</div>';
        });
    }

    let registerBoxHtml = "";
    if (editable && items.length > 0) {
        let cartTotal = 0;
        let cartItemsList = "";
        Object.keys(posCart).forEach(function(k) {
            const qty = posCart[k];
            const itm = items[k];
            if (itm && qty > 0) {
                const sub = itm.price * qty;
                cartTotal += sub;
                cartItemsList += tag("div", 'style="display:flex; justify-content:space-between; align-items:center; padding:4px 0; border-bottom:1px dashed #eee; font-size:13px;"',
                    tag("span", "", itm.name + " × " + qty) +
                    tag("div", 'style="display:flex; align-items:center; gap:6px;"',
                        tag("strong", "", sub.toLocaleString() + "円") +
                        (!posCheckoutDone ? tag("button", 'class="btn" style="padding:1px 6px; font-size:11px;" onclick="removeFromPosCart(' + k + ')"', "－1") : "")
                    )
                );
            }
        });

        if (!posCheckoutDone) {
            registerBoxHtml = tag("div", 'style="background:#fff; border:2px solid #e67e22; border-radius:8px; padding:12px; margin-bottom:14px;"',
                tag("div", 'style="font-weight:bold; color:#e67e22; margin-bottom:6px;"', "🧾 レジ打ち込み中（上の商品ボタンを押して追加）") +
                (cartItemsList || tag("div", 'style="color:#999; font-size:12px; padding:6px 0;"', "商品が選択されていません")) +
                tag("div", 'style="display:flex; justify-content:space-between; align-items:center; margin-top:10px; padding-top:8px; border-top:2px solid #eee;"',
                    tag("span", 'style="font-weight:bold;"', "現在の小計：" + cartTotal.toLocaleString() + " 円") +
                    tag("div", 'style="display:flex; gap:6px;"',
                        tag("button", 'class="btn" style="background:#95a5a6; color:white;" onclick="resetPosCart(); renderPosScreen()"', "クリア") +
                        tag("button", 'class="btn" style="background:#e67e22; color:white; font-weight:bold; padding:8px 18px; font-size:15px;" onclick="checkoutPosCart()"', "会計")
                    )
                )
            );
        } else {
            registerBoxHtml = tag("div", 'style="background:#fff8e1; border:3px solid #d35400; border-radius:8px; padding:16px; margin-bottom:14px; text-align:center;"',
                tag("div", 'style="font-size:14px; font-weight:bold; color:#d35400;"', "💰 お会計合計金額") +
                tag("div", 'style="font-size:32px; font-weight:bold; color:#c0392b; margin:8px 0;"', cartTotal.toLocaleString() + " 円") +
                tag("div", 'style="text-align:left; background:#fff; padding:8px; border-radius:6px; margin-bottom:12px;"', cartItemsList) +
                tag("div", 'style="display:flex; gap:10px; justify-content:center;"',
                    tag("button", 'class="btn" style="background:#7f8c8d; color:white; padding:8px 14px;" onclick="posCheckoutDone=false; renderPosScreen()"', "戻る（修正）") +
                    tag("button", 'class="btn" style="background:#27ae60; color:white; font-weight:bold; padding:10px 24px; font-size:16px;" onclick="finishPosCheckout()"', "✅ 終了（在庫を減らして完了）")
                )
            );
        }
    }

    const summaryHtml = tag("div", 'class="pos-summary-box"',
        tag("div", 'style="font-size:13px; color:#555;"', jpDate + " の確定売上合計（計 " + dailyTotalSoldCount + " 点）") +
        tag("div", 'style="font-size:22px; font-weight:bold; color:#2c3e50; margin-top:2px;"', dailyTotalSales.toLocaleString() + " 円")
    );

    const gridHtml = items.length > 0
        ? '<div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(145px, 1fr)); gap:10px; margin-top:10px;">' + cardsHtml + '</div>'
        : cardsHtml;

    area.innerHTML = registerBoxHtml + gridHtml + tag("div", 'style="margin-top:16px;"', summaryHtml);
}
function addToPosCart(idx) {
    if (!canEditPos() || posCheckoutDone) return;
    const dateStr = document.getElementById("posTargetDate")?.value;
    const item = posDb[dateStr]?.[idx];
    if (!item) return;

    const stock = (item.stock !== undefined) ? item.stock : 99;
    const currentInCart = posCart[idx] || 0;
    if (currentInCart >= stock) {
        alert("「" + item.name + "」の在庫がありません（売り切れ）。");
        return;
    }
    posCart[idx] = currentInCart + 1;
    renderPosScreen();
}

function removeFromPosCart(idx) {
    if (!posCart[idx]) return;
    posCart[idx]--;
    if (posCart[idx] <= 0) delete posCart[idx];
    renderPosScreen();
}

function checkoutPosCart() {
    const hasItems = Object.keys(posCart).some(function(k) { return posCart[k] > 0; });
    if (!hasItems) {
        alert("会計する商品ボタンを押してください。");
        return;
    }
    posCheckoutDone = true;
    renderPosScreen();
}

function finishPosCheckout() {
    if (!canEditPos()) return;
    const dateStr = document.getElementById("posTargetDate")?.value;
    const items = posDb[dateStr];
    if (!items) return;

    Object.keys(posCart).forEach(function(k) {
        const qty = posCart[k];
        const itm = items[k];
        if (itm && qty > 0) {
            itm.count = (itm.count || 0) + qty;
            const currentStock = (itm.stock !== undefined) ? itm.stock : 99;
            const newStock = Math.max(0, currentStock - qty);
            itm.stock = newStock;

            if (itm.sharedId) {
                Object.keys(posDb).forEach(function(dKey) {
                    (posDb[dKey] || []).forEach(function(otherItem) {
                        if (otherItem.sharedId === itm.sharedId) {
                            otherItem.stock = newStock;
                        }
                    });
                });
            }
        }
    });

    resetPosCart();
    saveData();
    renderPosScreen();
}

function restockPosItem(dateStr, idx) {
    if (!canEditPos()) return;
    const itm = posDb[dateStr]?.[idx];
    if (!itm) return;

    const addStr = prompt("「" + itm.name + "」に追加する在庫数を入力してください（現在の在庫: " + (itm.stock ?? 0) + "個）：", "10");
    if (addStr === null) return;
    const addNum = parseInt(addStr, 10);
    if (isNaN(addNum)) return alert("正しい数値を入力してください。");

    const newStock = Math.max(0, (itm.stock ?? 0) + addNum);
    itm.stock = newStock;

    if (itm.sharedId) {
        Object.keys(posDb).forEach(function(dKey) {
            (posDb[dKey] || []).forEach(function(otherItem) {
                if (otherItem.sharedId === itm.sharedId) {
                    otherItem.stock = newStock;
                }
            });
        });
    }

    saveData();
    renderPosScreen();
}

function getWeekDateList(dateStr, includeWeekend) {
    const baseDate = new Date(dateStr + "T00:00:00");
    const dayOfWeek = baseDate.getDay();
    const diffToMon = baseDate.getDate() - dayOfWeek + (dayOfWeek === 0 ? -6 : 1);
    const monday = new Date(baseDate);
    monday.setDate(diffToMon);

    const daysCount = includeWeekend ? 7 : 5;
    const list = [];
    for (let i = 0; i < daysCount; i++) {
        const d = new Date(monday);
        d.setDate(monday.getDate() + i);
        list.push(d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, '0') + "-" + String(d.getDate()).padStart(2, '0'));
    }
    return list;
}

function compressPosImage(file, callback) {
    if (!file) {
        callback("");
        return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
        const img = new Image();
        img.onload = function() {
            const canvas = document.createElement("canvas");
            const maxW = 240;
            const scale = Math.min(1, maxW / img.width);
            canvas.width = img.width * scale;
            canvas.height = img.height * scale;
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            callback(canvas.toDataURL("image/jpeg", 0.7));
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}

function addPosItem() {
    if (!canEditPos()) return alert("商品の追加は「購買」または「コード組」以上のみ実行できます。");
    const dInput = document.getElementById("posTargetDate");
    const nameInput = document.getElementById("posNewName");
    const priceInput = document.getElementById("posNewPrice");
    const stockInput = document.getElementById("posNewStock");
    const imgInput = document.getElementById("posNewImage");
    const sharedChk = document.getElementById("posNewSharedStock");
    const modeSelect = document.getElementById("posAddTargetMode");
    if (!dInput || !nameInput || !priceInput) return;

    const dateStr = dInput.value;
    const name = nameInput.value.trim();
    const price = parseInt(priceInput.value, 10);
    const stock = stockInput && stockInput.value !== "" ? parseInt(stockInput.value, 10) : 10;
    const isShared = sharedChk ? sharedChk.checked : false;
    const mode = modeSelect ? modeSelect.value : "single";

    if (!dateStr) return alert("対象日を選択してください。");
    if (!name) return alert("商品名を入力してください。");
    if (isNaN(price) || price < 0) return alert("正しい金額（円）を入力してください。");
    if (isNaN(stock) || stock < 0) return alert("正しい在庫数を入力してください。");

    const file = (imgInput && imgInput.files && imgInput.files.length > 0) ? imgInput.files[0] : null;

    compressPosImage(file, function(base64Img) {
        let targetDates = [dateStr];
        if (mode === "week_mon_fri") {
            targetDates = getWeekDateList(dateStr, false);
        } else if (mode === "week_mon_sun") {
            targetDates = getWeekDateList(dateStr, true);
        }

        const sharedId = isShared ? ("SH_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6)) : "";

        targetDates.forEach(function(ymd) {
            if (!posDb[ymd]) posDb[ymd] = [];
            posDb[ymd].push({
                name: name,
                price: price,
                stock: stock,
                count: 0,
                image: base64Img,
                sharedId: sharedId
            });
        });

        nameInput.value = "";
        priceInput.value = "";
        if (stockInput) stockInput.value = "";
        if (imgInput) imgInput.value = "";
        saveData();
        renderPosScreen();

        if (targetDates.length > 1) {
            alert("「" + name + "（" + price + "円 / 在庫" + stock + "個）」を " + targetDates.length + "日分に一括追加しました！");
        }
    });
}

function copyPosItemsFromDate() {
    if (!canEditPos()) return;
    const targetInput = document.getElementById("posTargetDate");
    const srcInput = document.getElementById("posCopySourceDate");
    if (!targetInput || !srcInput) return;

    const targetDate = targetInput.value;
    const srcDate = srcInput.value;
    if (!targetDate) return alert("コピー先の対象日を選択してください。");
    if (!srcDate) return alert("コピー元の日付を選択してください。");
    if (targetDate === srcDate) return alert("コピー元とコピー先が同じ日付です。");

    executePosCopy(srcDate, targetDate);
}

function copyPosItemsFromPrevDay() {
    if (!canEditPos()) return;
    const targetInput = document.getElementById("posTargetDate");
    if (!targetInput || !targetInput.value) return alert("対象日を選択してください。");

    const targetDate = targetInput.value;
    const prev = new Date(targetDate + "T00:00:00");
    prev.setDate(prev.getDate() - 1);
    const srcDate = prev.getFullYear() + "-" + String(prev.getMonth() + 1).padStart(2, '0') + "-" + String(prev.getDate()).padStart(2, '0');

    executePosCopy(srcDate, targetDate);
}

function executePosCopy(srcDate, targetDate) {
    const srcItems = posDb[srcDate];
    if (!srcItems || srcItems.length === 0) {
        return alert(srcDate + " にはコピーできる商品が登録されていません。");
    }

    if (!posDb[targetDate]) posDb[targetDate] = [];
    let addedCount = 0;

    srcItems.forEach(function(item) {
        const alreadyExists = posDb[targetDate].some(function(existing) {
            return existing.name === item.name && existing.price === item.price;
        });
        if (!alreadyExists) {
            posDb[targetDate].push({
                name: item.name,
                price: item.price,
                stock: item.stock !== undefined ? item.stock : 10,
                count: 0,
                image: item.image || "",
                sharedId: item.sharedId || ""
            });
            addedCount++;
        }
    });

    if (addedCount === 0) {
        return alert(srcDate + " の商品はすでにすべて登録されています。");
    }

    saveData();
    renderPosScreen();
    alert(srcDate + " から " + addedCount + " 件の商品をコピーしました。");
}

function deletePosItem(dateStr, idx) {
    if (!canEditPos()) return;
    if (!posDb[dateStr] || !posDb[dateStr][idx]) return;
    if (!confirm("「" + posDb[dateStr][idx].name + "」を削除しますか？")) return;
    posDb[dateStr].splice(idx, 1);
    resetPosCart();
    saveData();
    renderPosScreen();
}
function initDefaultLibrary() {
    if (libraryDb.length > 0) return;
    libraryDb = [
        { id: "B001", title: "日商簿記3級 テキスト＆問題集", author: "商業教育出版", category: "商業・資格", status: "available", borrower: "", dueDate: "" },
        { id: "B002", title: "こころ", author: "夏目漱石", category: "日本文学", status: "borrowed", borrower: "2-A 生徒", dueDate: "2026-11-27" },
        { id: "B003", title: "ビジネス・マネジメント入門", author: "山田太郎", category: "ビジネス", status: "available", borrower: "", dueDate: "" },
        { id: "B004", title: "情報処理技術者試験 合格教本", author: "技術評論社", category: "情報", status: "borrowed", borrower: "3-C 生徒", dueDate: "2026-11-25" }
    ];
}

function canEditLibrary() {
    return (userRole === "教師" || userRole === "コード組" || userRole === "作成者");
}

function renderLibraryScreen() {
    const listArea = document.getElementById("libListArea");
    const addArea = document.getElementById("libAddArea");
    if (!listArea) return;

    const editable = canEditLibrary();
    if (addArea) addArea.style.display = editable ? "block" : "none";

    const keyword = (document.getElementById("libSearchInput")?.value || "").trim().toLowerCase();
    const filterStatus = document.getElementById("libStatusFilter")?.value || "all";

    const filtered = libraryDb.filter(function(book) {
        if (filterStatus !== "all" && book.status !== filterStatus) return false;
        if (keyword) {
            const target = (book.title + " " + book.author + " " + book.category).toLowerCase();
            if (target.indexOf(keyword) === -1) return false;
        }
        return true;
    });

    const totalCount = libraryDb.length;
    const borrowedCount = libraryDb.filter(function(b) { return b.status === "borrowed"; }).length;
    const availableCount = totalCount - borrowedCount;

    let summaryHtml = tag("div", 'style="display:flex; gap:10px; justify-content:center; margin-bottom:12px; font-size:13px; flex-wrap:wrap;"',
        tag("span", 'style="padding:4px 10px; background:#eef6fc; border-radius:12px; font-weight:bold; color:#2980b9;"', "全蔵書: " + totalCount + "冊") +
        tag("span", 'style="padding:4px 10px; background:#e8f5e9; border-radius:12px; font-weight:bold; color:#2e7d32;"', "🟢 貸出可能: " + availableCount + "冊") +
        tag("span", 'style="padding:4px 10px; background:#fdecea; border-radius:12px; font-weight:bold; color:#c62828;"', "🔴 貸出中: " + borrowedCount + "冊")
    );

    if (filtered.length === 0) {
        listArea.innerHTML = summaryHtml + tag("p", 'style="text-align:center; color:#7f8c8d; padding:20px 0;"', "条件に一致する本が見つかりませんでした。");
        return;
    }

    let rowsHtml = "";
    filtered.forEach(function(book) {
        const realIdx = libraryDb.indexOf(book);
        const isBorrowed = (book.status === "borrowed");

        const statusBadge = isBorrowed
            ? tag("span", 'class="lib-badge borrowed"', "🔴 貸出中" + (book.dueDate ? "（返却予定: " + book.dueDate + "）" : ""))
            : tag("span", 'class="lib-badge available"', "🟢 貸出可能");

        const borrowerInfo = (isBorrowed && editable && book.borrower)
            ? tag("div", 'style="font-size:11px; color:#666; margin-top:3px;"', "貸出先: " + book.borrower)
            : "";

        let actionBtns = "";
        if (editable) {
            const toggleBtn = isBorrowed
                ? tag("button", 'class="btn" style="background:#27ae60; color:white; font-size:12px; font-weight:bold;" onclick="toggleBookLoan(' + realIdx + ')"', "返却処理")
                : tag("button", 'class="btn" style="background:#e67e22; color:white; font-size:12px; font-weight:bold;" onclick="toggleBookLoan(' + realIdx + ')"', "貸出にする");
            const delBtn = tag("button", 'class="btn" style="background:#e74c3c; color:white; font-size:11px; padding:4px 7px; margin-left:4px;" onclick="deleteLibraryBook(' + realIdx + ')"', "削除");
            actionBtns = tag("div", 'style="display:flex; align-items:center; gap:4px;"', toggleBtn + delBtn);
        }

        rowsHtml += tag("div", 'class="lib-book-row"',
            tag("div", 'style="flex:1; min-width:180px;"',
                tag("div", 'style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;"',
                    tag("strong", 'style="font-size:15px;"', book.title) +
                    (book.category ? tag("span", 'style="font-size:11px; background:#eee; color:#555; padding:2px 6px; border-radius:4px;"', book.category) : "")
                ) +
                tag("div", 'style="font-size:12px; color:#666; margin-top:3px;"', "著者: " + (book.author || "不明"))
            ) +
            tag("div", 'style="display:flex; align-items:center; gap:10px; flex-wrap:wrap;"',
                tag("div", 'style="text-align:right;"', statusBadge + borrowerInfo) +
                actionBtns
            )
        );
    });

    listArea.innerHTML = summaryHtml + tag("div", 'style="display:flex; flex-direction:column; gap:8px;"', rowsHtml);
}

function addLibraryBook() {
    if (!canEditLibrary()) return;
    const titleEl = document.getElementById("libNewTitle");
    const authorEl = document.getElementById("libNewAuthor");
    const catEl = document.getElementById("libNewCategory");
    if (!titleEl) return;

    const title = titleEl.value.trim();
    const author = authorEl ? authorEl.value.trim() : "";
    const category = catEl ? catEl.value.trim() : "";

    if (!title) return alert("本のタイトルを入力してください。");

    libraryDb.unshift({
        id: "B" + Date.now(),
        title: title,
        author: author,
        category: category,
        status: "available",
        borrower: "",
        dueDate: ""
    });

    titleEl.value = "";
    if (authorEl) authorEl.value = "";
    if (catEl) catEl.value = "";
    saveData();
    renderLibraryScreen();
}

function toggleBookLoan(idx) {
    if (!canEditLibrary() || !libraryDb[idx]) return;
    const book = libraryDb[idx];

    if (book.status === "available") {
        const borrower = prompt("貸出先（例: 2-A 山田）を入力してください（空欄でも可）：", "");
        if (borrower === null) return;

        const defaultDue = new Date();
        defaultDue.setDate(defaultDue.getDate() + 7);
        const dueStr = defaultDue.getFullYear() + "-" + String(defaultDue.getMonth() + 1).padStart(2, '0') + "-" + String(defaultDue.getDate()).padStart(2, '0');
        const dueDate = prompt("返却予定日を入力してください：", dueStr);
        if (dueDate === null) return;

        book.status = "borrowed";
        book.borrower = borrower.trim();
        book.dueDate = dueDate.trim();
    } else {
        if (!confirm("「" + book.title + "」を返却済みに戻しますか？")) return;
        book.status = "available";
        book.borrower = "";
        book.dueDate = "";
    }

    saveData();
    renderLibraryScreen();
}

function deleteLibraryBook(idx) {
    if (!canEditLibrary() || !libraryDb[idx]) return;
    if (!confirm("「" + libraryDb[idx].title + "」を蔵書一覧から削除しますか？")) return;
    libraryDb.splice(idx, 1);
    saveData();
    renderLibraryScreen();
}

function openQuickSearch() {
    const q = document.getElementById("homeQuickSearchInput")?.value || "";
    openM("panelGlobalSearch");
    const gsInput = document.getElementById("globalSearchInput");
    if (gsInput) {
        gsInput.value = q;
        runGlobalSearch();
    }
}

function runGlobalSearch() {
    const area = document.getElementById("globalSearchResultArea");
    const inp = document.getElementById("globalSearchInput");
    if (!area || !inp) return;

    const rawQ = inp.value.trim();
    if (!rawQ) {
        area.innerHTML = tag("p", 'style="text-align:center; color:#7f8c8d; padding:20px 0;"', "上の検索欄にキーワードを入力すると、時間割・図書室・POS商品・行事・教員を横断検索します。");
        return;
    }

    const qLower = rawQ.toLowerCase();
    const normSub = normalizeSubjectName(rawQ);
    const useTimetable = document.getElementById("gsChkTimetable")?.checked;
    const useLibrary = document.getElementById("gsChkLibrary")?.checked;
    const usePos = document.getElementById("gsChkPos")?.checked;
    const useEvent = document.getElementById("gsChkEvent")?.checked;
    const useTeacher = document.getElementById("gsChkTeacher")?.checked;

    let html = "";
    let totalHits = 0;

    if (useTimetable) {
        let ttItems = "";
        let ttCount = 0;
        Object.keys(db).sort().forEach(function(k) {
            const parts = k.split("-");
        const g = parts.at(0), c = parts.at(1);            for (let p = 1; p <= 7; p++) {
                for (let d = 0; d < 5; d++) {
                    const cellVal = db[k].at(p).at(d) || "";
                    if (cellVal && (cellVal.toLowerCase().indexOf(qLower) !== -1 || cellVal.indexOf(normSub) !== -1)) {
                        const tAlert = getTeacherAlertText(cellVal, g, c);
                        ttItems += tag("li", 'style="margin-bottom:4px;"', tag("strong", "", g + "年" + c + "組") + " " + dText.at(d) + "曜" + p + "限：" + cellVal + tAlert);
                        ttCount++;
                    }
                }
            }
        });
        if (ttCount > 0) {
            totalHits += ttCount;
            html += tag("div", 'class="gs-section"',
                tag("h3", 'style="text-align:left; color:#2980b9; border-bottom:1px solid #2980b9; padding-bottom:4px;"', "📘 年間時間割（" + ttCount + "件）") +
                tag("ul", 'style="padding-left:20px; font-size:13px; line-height:1.6;"', ttItems)
            );
        }
    }

    if (useLibrary && Array.isArray(libraryDb)) {
        const matchedBooks = libraryDb.filter(function(b) {
            return (b.title + " " + b.author + " " + b.category).toLowerCase().indexOf(qLower) !== -1;
        });
        if (matchedBooks.length > 0) {
            totalHits += matchedBooks.length;
            let libItems = "";
            matchedBooks.forEach(function(b) {
                const badge = b.status === "borrowed"
                    ? tag("span", 'class="lib-badge borrowed" style="margin-left:6px;"', "🔴 貸出中" + (b.dueDate ? "（〜" + b.dueDate + "）" : ""))
                    : tag("span", 'class="lib-badge available" style="margin-left:6px;"', "🟢 貸出可能");
                libItems += tag("li", 'style="margin-bottom:6px;"', tag("strong", "", b.title) + "（" + (b.author || "著者不明") + "）" + badge);
            });
            html += tag("div", 'class="gs-section"',
                tag("h3", 'style="text-align:left; color:#16a085; border-bottom:1px solid #16a085; padding-bottom:4px;"', "📚 図書室（" + matchedBooks.length + "件）") +
                tag("ul", 'style="padding-left:20px; font-size:13px; line-height:1.6;"', libItems)
            );
        }
    }

    if (usePos && posDb) {
        let posItems = "";
        let posCount = 0;
        Object.keys(posDb).sort().reverse().forEach(function(dateStr) {
            const list = posDb[dateStr] || [];
            list.forEach(function(item) {
                if (item.name.toLowerCase().indexOf(qLower) !== -1) {
                    posItems += tag("li", 'style="margin-bottom:4px;"', tag("strong", "", dateStr) + "：" + item.name + "（" + item.price.toLocaleString() + "円 / 売上 " + item.count + "個）");
                    posCount++;
                }
            });
        });
        if (posCount > 0) {
            totalHits += posCount;
            html += tag("div", 'class="gs-section"',
                tag("h3", 'style="text-align:left; color:#e67e22; border-bottom:1px solid #e67e22; padding-bottom:4px;"', "🛒 POS商品（" + posCount + "件）") +
                tag("ul", 'style="padding-left:20px; font-size:13px; line-height:1.6;"', posItems)
            );
        }
    }

    if (useEvent && Array.isArray(annualEvents)) {
        const matchedEv = annualEvents.filter(function(ev) {
            return (ev.date + " " + ev.title).toLowerCase().indexOf(qLower) !== -1;
        });
        if (matchedEv.length > 0) {
            totalHits += matchedEv.length;
            let evItems = "";
            matchedEv.forEach(function(ev) {
                evItems += tag("li", 'style="margin-bottom:4px;"', tag("span", 'class="event-date-badge"', ev.date) + " " + tag("strong", "", ev.title));
            });
            html += tag("div", 'class="gs-section"',
                tag("h3", 'style="text-align:left; color:#8e44ad; border-bottom:1px solid #8e44ad; padding-bottom:4px;"', "🗓️ 年間行事予定（" + matchedEv.length + "件）") +
                tag("ul", 'style="padding-left:20px; font-size:13px; line-height:1.6;"', evItems)
            );
        }
    }

    if (useTeacher && Array.isArray(teachers)) {
        const today = new Date();
        const todayKey = today.getFullYear() + "-" + String(today.getMonth() + 1).padStart(2, "0") + "-" + String(today.getDate()).padStart(2, "0");
        const matchedTeachers = teachers.filter(function(tName) {
            if (tName.toLowerCase().indexOf(qLower) !== -1) return true;
            const assigns = teacherAssignments.filter(function(a) { return a.teacher === tName; });
            return assigns.some(function(a) {
                return Array.isArray(a.subjects) && a.subjects.some(function(s) { return s.toLowerCase().indexOf(qLower) !== -1; });
            });
        });
        if (matchedTeachers.length > 0) {
            totalHits += matchedTeachers.length;
            let tItems = "";
            matchedTeachers.forEach(function(tName) {
                const isAway = teacherTrips.some(function(t) { return t.teacher === tName && t.start <= todayKey && t.end >= todayKey; });
                const statusText = isAway ? "【🔴 本日出張・お休み】" : "【🟢 在校】";
                tItems += tag("li", 'style="margin-bottom:4px;"', tag("strong", "", tName + " 先生") + " " + statusText);
            });
            html += tag("div", 'class="gs-section"',
                tag("h3", 'style="text-align:left; color:#2c3e50; border-bottom:1px solid #2c3e50; padding-bottom:4px;"', "🧑‍🏫 教員（" + matchedTeachers.length + "件）") +
                tag("ul", 'style="padding-left:20px; font-size:13px; line-height:1.6;"', tItems)
            );
        }
    }

    if (totalHits === 0) {
        area.innerHTML = tag("p", 'style="text-align:center; color:#7f8c8d; padding:20px 0;"', "「" + rawQ + "」に一致するデータは見つかりませんでした。");
    } else {
        area.innerHTML = tag("p", 'style="font-size:12px; color:#555; margin-bottom:10px;"', "「" + rawQ + "」の検索結果：合計 " + totalHits + " 件") + html;
    }
}
const BOKI_QUESTIONS = {
    zensho3: [
        { type: "yomi", word: "現金過不足", answer: "げんきんかぶそく", hint: "帳簿残高と実際有高のズレ（ひらがな）" },
        { type: "yomi", word: "売掛金", answer: "うりかけきん", hint: "商品を掛けで売り上げたときの債権（ひらがな）" },
        { type: "yomi", word: "貸倒引当金", answer: "かしだおれひきあてきん", hint: "将来の回収不能に備える引当金（ひらがな）" },
        { type: "yomi", word: "減価償却費", answer: "げんかしょうきゃくひ", hint: "固定資産の価値の減少分を費用化（ひらがな）" },
        { type: "yomi", word: "繰越利益剰余金", answer: "くりこしりえきじょうよきん", hint: "過去の利益の蓄積を表す純資産（ひらがな）" },
        { type: "yomi", word: "当座借越", answer: "とうざかりこし", hint: "当座預金残高を超えて引き出した状態（ひらがな）" },
        { type: "num", word: "現金100円を当座預金に預け入れた。現金の減少額は？", answer: "100", unit: "円", hint: "数字のみ入力" },
        { type: "num", word: "売掛金 50,000円 に 2% の貸倒引当金を設定。繰入額は？", answer: "1000", unit: "円", hint: "50,000 × 0.02（数字のみ）" },
        { type: "num", word: "取得原価 100,000円・残存価額 10%・耐用年数 9年（定額法）の1年分の減価償却費は？", answer: "10000", unit: "円", hint: "(100,000 - 10,000) ÷ 9" },
        { type: "num", word: "商品 30,000円 を仕入れ、うち 10,000円 は現金、残額は掛けとした。買掛金はいくら？", answer: "20000", unit: "円", hint: "30,000 - 10,000" },
        { type: "num", word: "期首商品 5,000円・当期仕入 40,000円・期末商品 8,000円 のとき、売上原価は？", answer: "37000", unit: "円", hint: "期首 ＋ 仕入 － 期末" },
        { type: "num", word: "年利率 3% で 200,000円 を 6か月間 貸し付けたときの受取利息は？", answer: "3000", unit: "円", hint: "200,000 × 3% × 6/12" }
    ],
    zensho2: [
        { type: "yomi", word: "有価証券評価損", answer: "ゆうかしょうけんひょうかそん", hint: "期末の時価評価で帳簿価額より下がった損失（ひらがな）" },
        { type: "yomi", word: "未払法人税等", answer: "みばらいほうじんぜいとう", hint: "決算で確定した法人税などの未納額（ひらがな）" },
        { type: "yomi", word: "仕入割引", answer: "しいれわりびき", hint: "買掛金を期日前に支払って受ける免除（ひらがな）" },
        { type: "yomi", word: "製造間接費", answer: "せいぞうかんせつひ", hint: "特定の製品に直接跡付けできない原価（ひらがな）" },
        { type: "yomi", word: "仕掛品", answer: "しかかりひん", hint: "期末時点で製造途中の製品（ひらがな）" },
        { type: "yomi", word: "建設仮勘定", answer: "けんせつかりかんじょう", hint: "完成前の建物などに支払った手付金等（ひらがな）" },
        { type: "num", word: "額面 100,000円 の社債を @98円 で購入したときの取得原価は？", answer: "98000", unit: "円", hint: "100,000 ÷ 100 × 98" },
        { type: "num", word: "帳簿価額 80,000円 の備品を 65,000円 で売却したときの固定資産売却損は？", answer: "15000", unit: "円", hint: "80,000 - 65,000" },
        { type: "num", word: "直接材料費 40,000円・直接労務費 30,000円・製造間接費 20,000円 のとき、当期総製造費用は？", answer: "90000", unit: "円", hint: "3つの原価要素の合計" },
        { type: "num", word: "予定配賦率 500円/時間、実際直接作業時間 120時間 のとき、製造間接費予定配賦額は？", answer: "60000", unit: "円", hint: "500 × 120" },
        { type: "num", word: "1株 5,000円 で 200株 を発行し、全額払込みを受けた。資本金増加額（原則）は？", answer: "1000000", unit: "円", hint: "5,000 × 200" },
        { type: "num", word: "期首仕掛品 10,000円・当期総製造費用 80,000円・期末仕掛品 15,000円 のとき、完成品製造原価は？", answer: "75000", unit: "円", hint: "10,000 + 80,000 - 15,000" }
    ],
    zensho1: [
        { type: "yomi", word: "退職給付引当金", answer: "たいしょくきゅうふひきあてきん", hint: "従業員の将来の退職金に備える負債（ひらがな）" },
        { type: "yomi", word: "繰延税金資産", answer: "くりのべぜいきんしさん", hint: "税効果会計で将来の税金減額効果を表す資産（ひらがな）" },
        { type: "yomi", word: "のれん償却", answer: "のれんしょうきゃく", hint: "企業買収時の超過収益力の規則的償却（ひらがな）" },
        { type: "yomi", word: "操業度差異", answer: "そうぎょうどさい", hint: "基準操業度と実際操業度の差から生じる差異（ひらがな）" },
        { type: "yomi", word: "損益分岐点売上高", answer: "そんえきぶんきてんうりあげだか", hint: "営業利益がゼロになる売上高（ひらがな）" },
        { type: "yomi", word: "自己株式処分差益", answer: "じこかぶしきしょぶんさえき", hint: "金庫株を帳簿価額より高く処分した差額（ひらがな）" },
        { type: "num", word: "固定費 60,000円・変動費率 40% のとき、損益分岐点売上高はいくら？", answer: "100000", unit: "円", hint: "60,000 ÷ (1 - 0.4)" },
        { type: "num", word: "買収価額 500,000円、被買収企業の純資産時価 420,000円 のとき、「のれん」はいくら？", answer: "80000", unit: "円", hint: "500,000 - 420,000" },
        { type: "num", word: "その他有価証券（取得原価 100,000円・期末時価 110,000円）、法定実効税率 30% のとき、繰延税金負債は？", answer: "3000", unit: "円", hint: "評価差額 10,000 × 30%" },
        { type: "num", word: "標準価格 400円、実際価格 420円、実際消費量 50kg のとき、価格差異（不利差異）はいくら？", answer: "1000", unit: "円", hint: "(420 - 400) × 50" },
        { type: "num", word: "売上高 200,000円、変動費 120,000円 のとき、限界利益率は（％）？", answer: "40", unit: "%", hint: "限界利益 80,000 ÷ 200,000 × 100" },
        { type: "num", word: "20年均等償却する「のれん」80,000円 の1年あたりの償却額は？", answer: "4000", unit: "円", hint: "80,000 ÷ 20" }
    ],
    nissho3: [
        { type: "yomi", word: "法定福利費", answer: "ほうていふくりひ", hint: "社会保険料の会社負担分（ひらがな）" },
        { type: "yomi", word: "租税公課", answer: "そぜいこうか", hint: "固定資産税や収入印紙などの費用勘定（ひらがな）" },
        { type: "yomi", word: "電子記録債権", answer: "でんしきろくさいけん", hint: "でんさいネット等で発生する金銭債権（ひらがな）" },
        { type: "yomi", word: "クレジット売掛金", answer: "くれじっとうりかけきん", hint: "カード決済で売り上げたときの信販会社への債権（ひらがな）" },
        { type: "yomi", word: "減価償却累計額", answer: "げんかしょうきゃくるいけいがく", hint: "間接法でこれまでの償却額を蓄積する評価勘定（ひらがな）" },
        { type: "yomi", word: "利益準備金", answer: "りえきじゅんびきん", hint: "会社法で積立が義務付けられている剰余金（ひらがな）" },
        { type: "num", word: "税込 11,000円 の商品を仕入れた（消費税率 10%・税抜方式）。仮払消費税は？", answer: "1000", unit: "円", hint: "11,000 ÷ 1.1 × 0.1" },
        { type: "num", word: "クレジット払いで商品 50,000円 を販売（手数料 4% は販売時認識）。クレジット売掛金は？", answer: "48000", unit: "円", hint: "50,000 - (50,000 × 4%)" },
        { type: "num", word: "給料支給総額 300,000円 から源泉所得税 12,000円 と社会保険料 43,000円 を控除。手取支給額は？", answer: "245000", unit: "円", hint: "300,000 - 12,000 - 43,000" },
        { type: "num", word: "株主総会で配当金 100,000円 の支払いを決議。会社法規定の利益準備金積立額（原則 1/10）は？", answer: "10000", unit: "円", hint: "100,000 × 1/10" },
        { type: "num", word: "決算整理前残高：仮受消費税 85,000円、仮払消費税 62,000円。未払消費税はいくら？", answer: "23000", unit: "円", hint: "85,000 - 62,000" },
        { type: "num", word: "期末に郵便切手 800円 と収入印紙 1,200円 が未使用で残っていた。貯蔵品に振り替える金額は？", answer: "2000", unit: "円", hint: "800 + 1,200" }
    ],
    nissho2: [
        { type: "yomi", word: "圧縮記帳", answer: "あっしゅくきちょう", hint: "国庫補助金等で取得した固定資産の簿価減額処理（ひらがな）" },
        { type: "yomi", word: "役務収益", answer: "えきむしゅうえき", hint: "サービス業における売上にあたる収益勘定（ひらがな）" },
        { type: "yomi", word: "償却原価法", answer: "しょうきゃくげんかほう", hint: "債券の取得価額と額面金額の差額を期間配分する方法（ひらがな）" },
        { type: "yomi", word: "為替差損益", answer: "かわせさそんえき", hint: "為替レートの変動によって生じる損益（ひらがな）" },
        { type: "yomi", word: "非支配株主持分", answer: "ひしはいかぶぬしもちぶん", hint: "連結子会社の純資産のうち親会社以外の株主の持分（ひらがな）" },
        { type: "yomi", word: "直接原価計算", answer: "ちょくせつげんかけいさん", hint: "変動費のみを製品原価に算入する原価計算方式（ひらがな）" },
        { type: "num", word: "取得原価 200,000円 の備品を200%定率法（耐用年数 5年・償却率 40%）で償却。1年目の償却費は？", answer: "80000", unit: "円", hint: "200,000 × 40%" },
        { type: "num", word: "1,000ドル の商品を掛けで輸出（取引時 1ドル=145円、決済時 1ドル=150円）。為替差益は？", answer: "5000", unit: "円", hint: "(150 - 145) × 1,000" },
        { type: "num", word: "親会社が子会社株式の 80% を取得。子会社の期末純資産が 300,000円 のとき、非支配株主持分は？", answer: "60000", unit: "円", hint: "300,000 × 20%" },
        { type: "num", word: "親会社から子会社へ原価 40,000円 の商品を 50,000円 で販売し、全額子会社に期末在庫として残っている。消去すべき未実現利益は？", answer: "10000", unit: "円", hint: "50,000 - 40,000" },
        { type: "num", word: "国庫補助金 300,000円 と自己資金 700,000円 で機械を取得し、直接減額方式で圧縮記帳した。圧縮後の機械の帳簿価額は？", answer: "700000", unit: "円", hint: "1,000,000 - 300,000" },
        { type: "num", word: "額面 100,000円 の満期保有目的債券（期間 5年）を 95,000円 で取得。定額法による1年あたりの償却原価法加算額は？", answer: "1000", unit: "円", hint: "(100,000 - 95,000) ÷ 5" }
    ],
    nissho1: [
        { type: "yomi", word: "資産除去債務", answer: "しさんじょきょさいむ", hint: "有形固定資産の解体・原状回復の法的義務（ひらがな）" },
        { type: "yomi", word: "減損損失", answer: "げんそんそんしつ", hint: "収益性の低下により投資額の回収が見込めない損失（ひらがな）" },
        { type: "yomi", word: "正味売却価額", answer: "しょうみばいきゃくかがく", hint: "時価から処分費用見込額を差し引いた金額（ひらがな）" },
        { type: "yomi", word: "組替調整額", answer: "くみかえちょうせいがく", hint: "リサイクリングにより当期純利益に含められた金額（ひらがな）" },
        { type: "yomi", word: "遡及適用", answer: "そきゅうてきよう", hint: "会計方針の変更を過去の財務諸表に遡って適用すること（ひらがな）" },
        { type: "yomi", word: "連産品", answer: "れんさんぴん", hint: "同一工程・同一原料から必然的に生産される異種製品（ひらがな）" },
        { type: "num", word: "帳簿価額 500,000円 の固定資産について、割引前将来CF合計 450,000円、使用価値 380,000円、正味売却価額 400,000円 のとき、減損損失は？", answer: "100000", unit: "円", hint: "帳簿価額 500,000 - 回収可能価額(高い方 400,000)" },
        { type: "num", word: "2年後に除去費用 10,816円 が見込まれる資産（割引率 4%）。取得時の資産除去債務の計上額は？", answer: "10000", unit: "円", hint: "10,816 ÷ (1.04 × 1.04)" },
        { type: "num", word: "当期純利益 120,000円、その他有価証券評価差額金（当期発生額）+15,000円 のとき、包括利益は？", answer: "135000", unit: "円", hint: "120,000 + 15,000" },
        { type: "num", word: "連結子会社ののれん 100,000円（10年償却）が 3年経過した時点での未償却残高は？", answer: "70000", unit: "円", hint: "100,000 - (10,000 × 3)" },
        { type: "num", word: "連産品A（売価 60,000円・個別加工費 10,000円）と連産品B（売価 40,000円・個別加工費 15,000円）の連結原価 30,000円 をNRV基準で按分。Aの連結原価負担額は？", answer: "20000", unit: "円", hint: "NRV比 50,000 : 25,000 = 2 : 1" },
        { type: "num", word: "新株予約権 5,000円 が権利行使されず失効した。新株予約権戻入益はいくら？", answer: "5000", unit: "円", hint: "失効した新株予約権の帳簿価額全額" }
    ]
};

const BOKI_LEVEL_NAMES = {
    zensho3: "全商簿記 3級",
    zensho2: "全商簿記 2級",
    zensho1: "全商簿記 1級",
    nissho3: "日商簿記 3級",
    nissho2: "日商簿記 2級",
    nissho1: "日商簿記 1級"
};

let bokiState = {
    level: "",
    list: [],
    index: 0,
    score: 0,
    timeLeft: 20,
    timerId: null
};

function resetBokiGameUI() {
    if (bokiState.timerId) clearInterval(bokiState.timerId);
    const sel = document.getElementById("bokiGameSelectArea");
    const play = document.getElementById("bokiGamePlayArea");
    if (sel) sel.style.display = "block";
    if (play) play.style.display = "none";
}

function startBokiGame(levelKey) {
    const pool = BOKI_QUESTIONS[levelKey];
    if (!pool || pool.length === 0) return;

    bokiState.level = levelKey;
    bokiState.list = shuf(pool).slice(0, 10);
    bokiState.index = 0;
    bokiState.score = 0;

    document.getElementById("bokiGameSelectArea").style.display = "none";
    document.getElementById("bokiGamePlayArea").style.display = "block";
    renderBokiQuestion();
}

function renderBokiQuestion() {
    if (bokiState.timerId) clearInterval(bokiState.timerId);
    const play = document.getElementById("bokiGamePlayArea");
    if (!play) return;

    if (bokiState.index >= bokiState.list.length) {
        renderBokiResult();
        return;
    }

    const q = bokiState.list[bokiState.index];
    const isNum = (q.type === "num");
    bokiState.timeLeft = isNum ? 25 : 15;

    const typeBadge = isNum
        ? tag("span", 'style="background:#2980b9; color:#fff; padding:2px 8px; border-radius:4px; font-size:11px; margin-bottom:6px; display:inline-block;"', "🔢 計算・数字問題")
        : tag("span", 'style="background:#e67e22; color:#fff; padding:2px 8px; border-radius:4px; font-size:11px; margin-bottom:6px; display:inline-block;"', "📖 用語・読み問題");

    const wordHtml = isNum
        ? tag("div", 'style="font-size:18px; font-weight:bold; line-height:1.5; color:#2c3e50; background:#fff; border-radius:6px; margin:8px 0; padding:10px;"', q.word)
        : tag("div", 'class="boki-kanji-word"', q.word);

    const placeholderText = isNum
        ? "数字を入力（例: 10000）"
        : "ひらがなで読みを入力（Enterで回答）";

    const inputTypeAttr = isNum ? 'type="text" inputmode="numeric"' : 'type="text"';

    play.innerHTML =
        tag("div", 'style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;"',
            tag("span", 'style="font-weight:bold; color:#e67e22;"', BOKI_LEVEL_NAMES[bokiState.level] + "（第 " + (bokiState.index + 1) + " / " + bokiState.list.length + " 問）") +
            tag("span", 'id="bokiTimerBadge" style="background:#2c3e50; color:#fff; padding:4px 10px; border-radius:12px; font-weight:bold;"', "⏱️ 残り " + bokiState.timeLeft + " 秒")
        ) +
        tag("div", 'class="boki-stage-box"',
            typeBadge +
            tag("div", 'style="font-size:12px; color:#ccc; margin-bottom:6px;"', "💡 ヒント：" + q.hint) +
            wordHtml +
            tag("div", 'id="bokiFeedbackMsg" style="min-height:24px; margin-top:10px; font-weight:bold; font-size:15px;"', "")
        ) +
        tag("div", 'style="display:flex; gap:6px; margin-top:12px; align-items:center;"',
            tag("input", inputTypeAttr + ' id="bokiAnswerInput" placeholder="' + placeholderText + '" onkeydown="if(event.key===\'Enter\') checkBokiAnswer()" style="flex:1; padding:10px; font-size:16px; border:2px solid #e67e22; border-radius:6px;"') +
            (isNum && q.unit ? tag("span", 'style="font-weight:bold; font-size:16px;"', q.unit) : "") +
            tag("button", 'class="btn" style="background:#e67e22; color:white; font-weight:bold; padding:10px 18px; font-size:15px;" onclick="checkBokiAnswer()"', "GO!")
        ) +
        tag("div", 'style="display:flex; justify-content:space-between; margin-top:12px;"',
            tag("button", 'class="btn" style="font-size:12px;" onclick="resetBokiGameUI()"', "← 級選択に戻る") +
            tag("button", 'class="btn" style="font-size:12px; background:#7f8c8d; color:white;" onclick="skipBokiQuestion()"', "パス（答えを見る）")
        );

    const inp = document.getElementById("bokiAnswerInput");
    if (inp) inp.focus();

    bokiState.timerId = setInterval(function() {
        bokiState.timeLeft--;
        const badge = document.getElementById("bokiTimerBadge");
        if (badge) {
            badge.innerText = "⏱️ 残り " + bokiState.timeLeft + " 秒";
            if (bokiState.timeLeft <= 5) badge.style.background = "#e74c3c";
        }
        if (bokiState.timeLeft <= 0) {
            clearInterval(bokiState.timerId);
            handleBokiTimeUp();
        }
    }, 1000);
}

function normalizeBokiInput(str, isNum) {
    if (isNum) {
        return str.replace(/[０-９]/g, function(s) {
            return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
        }).replace(/[,，\s円%％]/g, "");
    } else {
        return str.replace(/[\u30a1-\u30f6]/g, function(match) {
            return String.fromCharCode(match.charCodeAt(0) - 0x60);
        }).replace(/\s/g, "");
    }
}

function formatBokiAnswerDisplay(q) {
    if (q.type === "num") {
        return Number(q.answer).toLocaleString() + (q.unit || "");
    }
    return q.answer;
}

function checkBokiAnswer() {
    const inp = document.getElementById("bokiAnswerInput");
    const fb = document.getElementById("bokiFeedbackMsg");
    if (!inp || !fb) return;

    const q = bokiState.list[bokiState.index];
    const isNum = (q.type === "num");
    const userAns = normalizeBokiInput(inp.value.trim(), isNum);
    if (!userAns) return;

    if (userAns === q.answer) {
        clearInterval(bokiState.timerId);
        bokiState.score++;
        fb.style.color = "#2ecc71";
        fb.innerText = "⭕ 正解！（" + formatBokiAnswerDisplay(q) + "）";
        inp.disabled = true;
        setTimeout(function() {
            bokiState.index++;
            renderBokiQuestion();
        }, 750);
    } else {
        fb.style.color = "#ff7675";
        fb.innerText = "❌ 違います！もう一度！";
        inp.value = "";
        inp.focus();
    }
}

function skipBokiQuestion() {
    clearInterval(bokiState.timerId);
    const q = bokiState.list[bokiState.index];
    const fb = document.getElementById("bokiFeedbackMsg");
    const inp = document.getElementById("bokiAnswerInput");
    if (inp) inp.disabled = true;
    if (fb) {
        fb.style.color = "#f1c40f";
        fb.innerText = "答え：【 " + formatBokiAnswerDisplay(q) + " 】";
    }
    setTimeout(function() {
        bokiState.index++;
        renderBokiQuestion();
    }, 1300);
}

function handleBokiTimeUp() {
    const q = bokiState.list[bokiState.index];
    const fb = document.getElementById("bokiFeedbackMsg");
    const inp = document.getElementById("bokiAnswerInput");
    if (inp) inp.disabled = true;
    if (fb) {
        fb.style.color = "#ff7675";
        fb.innerText = "⌛ 時間切れ！ 正解は【 " + formatBokiAnswerDisplay(q) + " 】";
    }
    setTimeout(function() {
        bokiState.index++;
        renderBokiQuestion();
    }, 1500);
}

function renderBokiResult() {
    const play = document.getElementById("bokiGamePlayArea");
    if (!play) return;

    const total = bokiState.list.length;
    const score = bokiState.score;
    const rank = score === total ? "👑 簿記マスター（全問正解！）" :
                 score >= 8 ? "🎉 合格圏内（素晴らしい！）" :
                 score >= 5 ? "👍 あと少し！（復習しよう）" : "📖 基礎から再挑戦！";

    play.innerHTML =
        tag("div", 'style="text-align:center; padding:20px; background:#fff8e1; border:2px solid #f39c12; border-radius:8px;"',
            tag("h3", 'style="margin-top:0; color:#d35400;"', BOKI_LEVEL_NAMES[bokiState.level] + " 結果発表") +
            tag("div", 'style="font-size:32px; font-weight:bold; color:#e67e22; margin:10px 0;"', score + " / " + total + " 問正解") +
            tag("div", 'style="font-size:16px; font-weight:bold; color:#2c3e50; margin-bottom:16px;"', rank) +
            tag("div", 'style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;"',
                tag("button", 'class="btn" style="background:#e67e22; color:white; font-weight:bold; padding:10px 16px;" onclick="startBokiGame(\'' + bokiState.level + '\')"', "🔄 同じ級にもう一度挑戦") +
                tag("button", 'class="btn" style="background:#34495e; color:white; padding:10px 16px;" onclick="resetBokiGameUI()"', "級選択に戻る")
            )
        );
}
const INFO_QUESTIONS = {
    info3: [
        { type: "yomi", word: "主記憶装置", answer: "しゅきおくそうち", hint: "CPUが直接読み書きするメモリなどの装置（ひらがな）" },
        { type: "yomi", word: "補助記憶装置", answer: "ほじょきおくそうち", hint: "SSDやHDDなどデータを長期保存する装置（ひらがな）" },
        { type: "yomi", word: "演算装置", answer: "えんざんそうち", hint: "CPU内で四則演算や論理演算を行う装置（ひらがな）" },
        { type: "yomi", word: "制御装置", answer: "せいぎょそうち", hint: "プログラムの命令を取り出し各装置に指示を出す装置（ひらがな）" },
        { type: "yomi", word: "拡張子", answer: "かくちょうし", hint: "ファイル名の末尾につく種類を表す文字列（ひらがな）" },
        { type: "yomi", word: "著作権", answer: "ちょさくけん", hint: "プログラムや文章・音楽などの作成者を保護する権利（ひらがな）" },
        { type: "num", word: "2進数の「1010」を10進数に変換すると？", answer: "10", unit: "", hint: "8 + 0 + 2 + 0" },
        { type: "num", word: "10進数の「13」を2進数4桁で表すと？", answer: "1101", unit: "", hint: "8 + 4 + 0 + 1" },
        { type: "num", word: "1バイト（Byte）は何ビット（bit）？", answer: "8", unit: "ビット", hint: "基本の情報量単位" },
        { type: "num", word: "4ビットで表現できる情報（状態）は何通り？", answer: "16", unit: "通り", hint: "2の4乗" },
        { type: "num", word: "2MB（メガバイト）は何KB（キロバイト）？（1MB=1,000KB換算）", answer: "2000", unit: "KB", hint: "2 × 1000" },
        { type: "num", word: "2進数の足し算「101 + 011」を2進数で答えると？", answer: "1000", unit: "", hint: "10進数では 5 + 3 = 8" }
    ],
    info2: [
        { type: "yomi", word: "絶対参照", answer: "ぜったいさんしょう", hint: "数式をコピーしてもセル番地を固定する指定（ひらがな）" },
        { type: "yomi", word: "相対参照", answer: "そうたいさんしょう", hint: "コピー先に合わせてセル番地が自動変化する指定（ひらがな）" },
        { type: "yomi", word: "排他的論理和", answer: "はいたてきろんりわ", hint: "2つの入力が異なるときだけ1になる論理演算（ひらがな）" },
        { type: "yomi", word: "不正アクセス禁止法", answer: "ふせいあくせすきんしほう", hint: "他人のID・パスワードの無断使用などを禁じる法律（ひらがな）" },
        { type: "yomi", word: "改ざん", answer: "かいざん", hint: "データの内容を許可なく書き換える行為（ひらがな）" },
        { type: "yomi", word: "圧縮", answer: "あっしゅく", hint: "ファイルのデータ容量を小さくすること（ひらがな）" },
        { type: "num", word: "16進数の「1F」を10進数に変換すると？", answer: "31", unit: "", hint: "16 × 1 + 15" },
        { type: "num", word: "2進数の「11011010」を16進数2桁で表すと？（英字は大文字）", answer: "DA", unit: "", hint: "1101(13=D) と 1010(10=A)" },
        { type: "num", word: "縦300px × 横400px の画像（1画素あたり24ビット＝3バイト）のデータ量は？（KB単位・1KB=1,000B換算）", answer: "360", unit: "KB", hint: "300 × 400 × 3 ÷ 1000" },
        { type: "num", word: "400KBのファイルを実効速度 100KB/秒 の回線で転送するのにかかる時間は？", answer: "4", unit: "秒", hint: "400 ÷ 100" },
        { type: "num", word: "8進数の「25」を10進数に変換すると？", answer: "21", unit: "", hint: "8 × 2 + 5" },
        { type: "num", word: "表計算の関数「=ROUND(123.456, 1)」の計算結果は？", answer: "123.5", unit: "", hint: "小数第1位まで残して四捨五入" }
    ],
    info1: [
        { type: "yomi", word: "正規化", answer: "せいきか", hint: "データベースの重複をなくし整合性を保つ設計手法（ひらがな）" },
        { type: "yomi", word: "主キー", answer: "しゅきー", hint: "テーブル内のレコードを一意に識別する項目（ひらがな）" },
        { type: "yomi", word: "外部キー", answer: "がいぶきー", hint: "他のテーブルの主キーを参照する項目（ひらがな）" },
        { type: "yomi", word: "公開鍵暗号方式", answer: "こうかいかぎあんごうほうしき", hint: "暗号化と復号に異なる鍵ペアを使う方式（ひらがな）" },
        { type: "yomi", word: "電子署名", answer: "でんししょめい", hint: "データの作成者証明と改ざん検知を行う技術（ひらがな）" },
        { type: "yomi", word: "排他制御", answer: "はいたせいぎょ", hint: "複数人が同時に同じデータを更新しないようロックする仕組み（ひらがな）" },
        { type: "num", word: "2の補数表現（8ビット）で 10進数の「-5」を表す2進数8桁は？", answer: "11111011", unit: "", hint: "00000101 をビット反転して +1" },
        { type: "num", word: "稼働率 0.9 の装置を2台【直列】に接続したシステム全体の稼働率は？", answer: "0.81", unit: "", hint: "0.9 × 0.9" },
        { type: "num", word: "稼働率 0.8 の装置を2台【並列】に接続したシステム全体の稼働率は？", answer: "0.96", unit: "", hint: "1 - (1 - 0.8) × (1 - 0.8)" },
        { type: "num", word: "整列済みの 1,000件 のデータから二分探索法で目的のデータを探すときの最大比較回数は？", answer: "10", unit: "回", hint: "2の10乗 = 1024" },
        { type: "num", word: "平均故障間隔（MTBF）が 90時間、平均修理時間（MTTR）が 10時間 のとき、稼働率は？", answer: "0.9", unit: "", hint: "90 ÷ (90 + 10)" },
        { type: "num", word: "IPv4アドレスは何ビットで構成されている？", answer: "32", unit: "ビット", hint: "8ビット × 4オクテット" }
    ]
};

const INFO_LEVEL_NAMES = {
    info3: "全商情報処理検定 3級",
    info2: "全商情報処理検定 2級",
    info1: "全商情報処理検定 1級"
};

let infoState = {
    level: "",
    list: [],
    index: 0,
    score: 0,
    timeLeft: 20,
    timerId: null
};

function resetInfoGameUI() {
    if (infoState.timerId) clearInterval(infoState.timerId);
    const sel = document.getElementById("infoGameSelectArea");
    const play = document.getElementById("infoGamePlayArea");
    if (sel) sel.style.display = "block";
    if (play) play.style.display = "none";
}

function startInfoGame(levelKey) {
    const pool = INFO_QUESTIONS[levelKey];
    if (!pool || pool.length === 0) return;

    infoState.level = levelKey;
    infoState.list = shuf(pool).slice(0, 10);
    infoState.index = 0;
    infoState.score = 0;

    document.getElementById("infoGameSelectArea").style.display = "none";
    document.getElementById("infoGamePlayArea").style.display = "block";
    renderInfoQuestion();
}

function renderInfoQuestion() {
    if (infoState.timerId) clearInterval(infoState.timerId);
    const play = document.getElementById("infoGamePlayArea");
    if (!play) return;

    if (infoState.index >= infoState.list.length) {
        renderInfoResult();
        return;
    }

    const q = infoState.list[infoState.index];
    const isNum = (q.type === "num");
    infoState.timeLeft = isNum ? 25 : 15;

    const typeBadge = isNum
        ? tag("span", 'style="background:#2980b9; color:#fff; padding:2px 8px; border-radius:4px; font-size:11px; margin-bottom:6px; display:inline-block;"', "🔢 計算・変換問題")
        : tag("span", 'style="background:#16a085; color:#fff; padding:2px 8px; border-radius:4px; font-size:11px; margin-bottom:6px; display:inline-block;"', "📖 情報用語・読み問題");

    const wordHtml = isNum
        ? tag("div", 'style="font-size:18px; font-weight:bold; line-height:1.5; color:#2c3e50; background:#fff; border-radius:6px; margin:8px 0; padding:10px;"', q.word)
        : tag("div", 'class="boki-kanji-word"', q.word);

    const placeholderText = isNum
        ? "答えを入力（例: 1010 / DA / 0.81）"
        : "ひらがなで読みを入力（Enterで回答）";

    play.innerHTML =
        tag("div", 'style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;"',
            tag("span", 'style="font-weight:bold; color:#16a085;"', INFO_LEVEL_NAMES[infoState.level] + "（第 " + (infoState.index + 1) + " / " + infoState.list.length + " 問）") +
            tag("span", 'id="infoTimerBadge" style="background:#2c3e50; color:#fff; padding:4px 10px; border-radius:12px; font-weight:bold;"', "⏱️ 残り " + infoState.timeLeft + " 秒")
        ) +
        tag("div", 'class="boki-stage-box"',
            typeBadge +
            tag("div", 'style="font-size:12px; color:#ccc; margin-bottom:6px;"', "💡 ヒント：" + q.hint) +
            wordHtml +
            tag("div", 'id="infoFeedbackMsg" style="min-height:24px; margin-top:10px; font-weight:bold; font-size:15px;"', "")
        ) +
        tag("div", 'style="display:flex; gap:6px; margin-top:12px; align-items:center;"',
            tag("input", 'type="text" id="infoAnswerInput" placeholder="' + placeholderText + '" onkeydown="if(event.key===\'Enter\') checkInfoAnswer()" style="flex:1; padding:10px; font-size:16px; border:2px solid #16a085; border-radius:6px;"') +
            (isNum && q.unit ? tag("span", 'style="font-weight:bold; font-size:16px;"', q.unit) : "") +
            tag("button", 'class="btn" style="background:#16a085; color:white; font-weight:bold; padding:10px 18px; font-size:15px;" onclick="checkInfoAnswer()"', "GO!")
        ) +
        tag("div", 'style="display:flex; justify-content:space-between; margin-top:12px;"',
            tag("button", 'class="btn" style="font-size:12px;" onclick="resetInfoGameUI()"', "← 級選択に戻る") +
            tag("button", 'class="btn" style="font-size:12px; background:#7f8c8d; color:white;" onclick="skipInfoQuestion()"', "パス（答えを見る）")
        );

    const inp = document.getElementById("infoAnswerInput");
    if (inp) inp.focus();

    infoState.timerId = setInterval(function() {
        infoState.timeLeft--;
        const badge = document.getElementById("infoTimerBadge");
        if (badge) {
            badge.innerText = "⏱️ 残り " + infoState.timeLeft + " 秒";
            if (infoState.timeLeft <= 5) badge.style.background = "#e74c3c";
        }
        if (infoState.timeLeft <= 0) {
            clearInterval(infoState.timerId);
            handleInfoTimeUp();
        }
    }, 1000);
}

function normalizeInfoInput(str, isNum) {
    if (isNum) {
        return str.replace(/[０-９Ａ-Ｚａ-ｚ．]/g, function(s) {
            return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
        }).toUpperCase().replace(/[,，\sビット通りKB秒]/g, "");
    } else {
        return str.replace(/[\u30a1-\u30f6]/g, function(match) {
            return String.fromCharCode(match.charCodeAt(0) - 0x60);
        }).replace(/\s/g, "");
    }
}

function checkInfoAnswer() {
    const inp = document.getElementById("infoAnswerInput");
    const fb = document.getElementById("infoFeedbackMsg");
    if (!inp || !fb) return;

    const q = infoState.list[infoState.index];
    const isNum = (q.type === "num");
    const userAns = normalizeInfoInput(inp.value.trim(), isNum);
    if (!userAns) return;

    if (userAns === q.answer) {
        clearInterval(infoState.timerId);
        infoState.score++;
        fb.style.color = "#2ecc71";
        fb.innerText = "⭕ 正解！（" + q.answer + (q.unit || "") + "）";
        inp.disabled = true;
        setTimeout(function() {
            infoState.index++;
            renderInfoQuestion();
        }, 750);
    } else {
        fb.style.color = "#ff7675";
        fb.innerText = "❌ 違います！もう一度！";
        inp.value = "";
        inp.focus();
    }
}

function skipInfoQuestion() {
    clearInterval(infoState.timerId);
    const q = infoState.list[infoState.index];
    const fb = document.getElementById("infoFeedbackMsg");
    const inp = document.getElementById("infoAnswerInput");
    if (inp) inp.disabled = true;
    if (fb) {
        fb.style.color = "#f1c40f";
        fb.innerText = "答え：【 " + q.answer + (q.unit || "") + " 】";
    }
    setTimeout(function() {
        infoState.index++;
        renderInfoQuestion();
    }, 1300);
}

function handleInfoTimeUp() {
    const q = infoState.list[infoState.index];
    const fb = document.getElementById("infoFeedbackMsg");
    const inp = document.getElementById("infoAnswerInput");
    if (inp) inp.disabled = true;
    if (fb) {
        fb.style.color = "#ff7675";
        fb.innerText = "⌛ 時間切れ！ 正解は【 " + q.answer + (q.unit || "") + " 】";
    }
    setTimeout(function() {
        infoState.index++;
        renderInfoQuestion();
    }, 1500);
}

function renderInfoResult() {
    const play = document.getElementById("infoGamePlayArea");
    if (!play) return;

    const total = infoState.list.length;
    const score = infoState.score;
    const rank = score === total ? "👑 情報処理マスター（全問正解！）" :
                 score >= 8 ? "🎉 合格圏内（素晴らしい！）" :
                 score >= 5 ? "👍 あと少し！（復習しよう）" : "📖 基礎から再挑戦！";

    play.innerHTML =
        tag("div", 'style="text-align:center; padding:20px; background:#e8f8f5; border:2px solid #1abc9c; border-radius:8px;"',
            tag("h3", 'style="margin-top:0; color:#0e6251;"', INFO_LEVEL_NAMES[infoState.level] + " 結果発表") +
            tag("div", 'style="font-size:32px; font-weight:bold; color:#16a085; margin:10px 0;"', score + " / " + total + " 問正解") +
            tag("div", 'style="font-size:16px; font-weight:bold; color:#2c3e50; margin-bottom:16px;"', rank) +
            tag("div", 'style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;"',
                tag("button", 'class="btn" style="background:#16a085; color:white; font-weight:bold; padding:10px 16px;" onclick="startInfoGame(\'' + infoState.level + '\')"', "🔄 同じ級にもう一度挑戦") +
                tag("button", 'class="btn" style="background:#34495e; color:white; padding:10px 16px;" onclick="resetInfoGameUI()"', "級選択に戻る")
            )
        );
}
