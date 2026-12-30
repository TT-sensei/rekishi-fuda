(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../node_modules/eventemitter3/index.js
  var require_eventemitter3 = __commonJS({
    "../node_modules/eventemitter3/index.js"(exports, module) {
      "use strict";
      var has = Object.prototype.hasOwnProperty;
      var prefix = "~";
      function Events() {
      }
      if (Object.create) {
        Events.prototype = /* @__PURE__ */ Object.create(null);
        if (!new Events().__proto__) prefix = false;
      }
      function EE(fn, context3, once) {
        this.fn = fn;
        this.context = context3;
        this.once = once || false;
      }
      function addListener(emitter, event, fn, context3, once) {
        if (typeof fn !== "function") {
          throw new TypeError("The listener must be a function");
        }
        var listener = new EE(fn, context3 || emitter, once), evt = prefix ? prefix + event : event;
        if (!emitter._events[evt]) emitter._events[evt] = listener, emitter._eventsCount++;
        else if (!emitter._events[evt].fn) emitter._events[evt].push(listener);
        else emitter._events[evt] = [emitter._events[evt], listener];
        return emitter;
      }
      function clearEvent(emitter, evt) {
        if (--emitter._eventsCount === 0) emitter._events = new Events();
        else delete emitter._events[evt];
      }
      function EventEmitter2() {
        this._events = new Events();
        this._eventsCount = 0;
      }
      EventEmitter2.prototype.eventNames = function eventNames() {
        var names = [], events, name;
        if (this._eventsCount === 0) return names;
        for (name in events = this._events) {
          if (has.call(events, name)) names.push(prefix ? name.slice(1) : name);
        }
        if (Object.getOwnPropertySymbols) {
          return names.concat(Object.getOwnPropertySymbols(events));
        }
        return names;
      };
      EventEmitter2.prototype.listeners = function listeners(event) {
        var evt = prefix ? prefix + event : event, handlers = this._events[evt];
        if (!handlers) return [];
        if (handlers.fn) return [handlers.fn];
        for (var i = 0, l = handlers.length, ee = new Array(l); i < l; i++) {
          ee[i] = handlers[i].fn;
        }
        return ee;
      };
      EventEmitter2.prototype.listenerCount = function listenerCount(event) {
        var evt = prefix ? prefix + event : event, listeners = this._events[evt];
        if (!listeners) return 0;
        if (listeners.fn) return 1;
        return listeners.length;
      };
      EventEmitter2.prototype.emit = function emit(event, a1, a2, a3, a4, a5) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return false;
        var listeners = this._events[evt], len = arguments.length, args, i;
        if (listeners.fn) {
          if (listeners.once) this.removeListener(event, listeners.fn, void 0, true);
          switch (len) {
            case 1:
              return listeners.fn.call(listeners.context), true;
            case 2:
              return listeners.fn.call(listeners.context, a1), true;
            case 3:
              return listeners.fn.call(listeners.context, a1, a2), true;
            case 4:
              return listeners.fn.call(listeners.context, a1, a2, a3), true;
            case 5:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4), true;
            case 6:
              return listeners.fn.call(listeners.context, a1, a2, a3, a4, a5), true;
          }
          for (i = 1, args = new Array(len - 1); i < len; i++) {
            args[i - 1] = arguments[i];
          }
          listeners.fn.apply(listeners.context, args);
        } else {
          var length = listeners.length, j;
          for (i = 0; i < length; i++) {
            if (listeners[i].once) this.removeListener(event, listeners[i].fn, void 0, true);
            switch (len) {
              case 1:
                listeners[i].fn.call(listeners[i].context);
                break;
              case 2:
                listeners[i].fn.call(listeners[i].context, a1);
                break;
              case 3:
                listeners[i].fn.call(listeners[i].context, a1, a2);
                break;
              case 4:
                listeners[i].fn.call(listeners[i].context, a1, a2, a3);
                break;
              default:
                if (!args) for (j = 1, args = new Array(len - 1); j < len; j++) {
                  args[j - 1] = arguments[j];
                }
                listeners[i].fn.apply(listeners[i].context, args);
            }
          }
        }
        return true;
      };
      EventEmitter2.prototype.on = function on(event, fn, context3) {
        return addListener(this, event, fn, context3, false);
      };
      EventEmitter2.prototype.once = function once(event, fn, context3) {
        return addListener(this, event, fn, context3, true);
      };
      EventEmitter2.prototype.removeListener = function removeListener(event, fn, context3, once) {
        var evt = prefix ? prefix + event : event;
        if (!this._events[evt]) return this;
        if (!fn) {
          clearEvent(this, evt);
          return this;
        }
        var listeners = this._events[evt];
        if (listeners.fn) {
          if (listeners.fn === fn && (!once || listeners.once) && (!context3 || listeners.context === context3)) {
            clearEvent(this, evt);
          }
        } else {
          for (var i = 0, events = [], length = listeners.length; i < length; i++) {
            if (listeners[i].fn !== fn || once && !listeners[i].once || context3 && listeners[i].context !== context3) {
              events.push(listeners[i]);
            }
          }
          if (events.length) this._events[evt] = events.length === 1 ? events[0] : events;
          else clearEvent(this, evt);
        }
        return this;
      };
      EventEmitter2.prototype.removeAllListeners = function removeAllListeners(event) {
        var evt;
        if (event) {
          evt = prefix ? prefix + event : event;
          if (this._events[evt]) clearEvent(this, evt);
        } else {
          this._events = new Events();
          this._eventsCount = 0;
        }
        return this;
      };
      EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
      EventEmitter2.prototype.addListener = EventEmitter2.prototype.on;
      EventEmitter2.prefixed = prefix;
      EventEmitter2.EventEmitter = EventEmitter2;
      if ("undefined" !== typeof module) {
        module.exports = EventEmitter2;
      }
    }
  });

  // src/data/cardsExpansion.ts
  var EXPANSION_FIGURES = [
    // --- 古墳 (2人) ---
    {
      id: "fig_nintoku",
      name: "仁徳天皇",
      reading: "にんとくてんのう",
      kind: "figure",
      era: "ancient",
      curriculumTier: "extension",
      linkedIds: ["rel_daisenkofun", "rel_haniwa", "rel_magatama", "rel_tekken", "fig_wakatakeru", "fig_himiko"],
      imagePath: "assets/cards/fig_nintoku.png",
      learningAxis: "大仙古墳・前方後円墳・ヤマト王権",
      description: "古墳時代の大王（天皇）として伝えられ、大阪府堺市の巨大な前方後円墳「大仙古墳（仁徳天皇陵古墳）」の被葬者とされる人物。"
    },
    {
      id: "fig_wakatakeru",
      name: "ワカタケル大王",
      reading: "わかたけるおおきみ",
      kind: "figure",
      era: "ancient",
      curriculumTier: "extension",
      linkedIds: ["rel_tekken", "rel_daisenkofun", "rel_haniwa", "rel_kinin", "fig_nintoku", "fig_himiko"],
      imagePath: "assets/cards/fig_wakatakeru.png",
      learningAxis: "稲荷山古墳・鉄剣・大和政権",
      description: "埼玉県・稲荷山古墳や熊本県・江田船山古墳から出土した鉄剣・鉄刀に名が刻まれた5世紀の大王（雄略天皇とされる）。大和政権の広がりを示す。"
    },
    // --- 平安 (2人) ---
    {
      id: "fig_michizane",
      name: "菅原道真",
      reading: "すがわらのみちざね",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "extension",
      linkedIds: ["rel_kentoshi", "rel_tenman", "rel_heiankyo", "rel_kanamoji", "fig_michinaga", "fig_murasaki"],
      imagePath: "assets/cards/fig_michizane.png",
      learningAxis: "遣唐使の停止・天神信仰・国風文化",
      description: "すぐれた学者・政治家として宇多天皇に重用され、894年に遣唐使の停止を提案。のちに大宰府へ左遷されたが、現在は「学問の神様」として親しまれる。"
    },
    {
      id: "fig_yoshiie",
      name: "源義家",
      reading: "みなもとのよしいえ",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "extension",
      linkedIds: ["rel_yoshiie_war", "rel_bushi_rise", "rel_heiankyo", "rel_samuraidokoro", "fig_kiyomori", "fig_yoritomo"],
      imagePath: "assets/cards/fig_yoshiie.png",
      learningAxis: "前九年の役・後三年の役・武士の成長",
      description: "「八幡太郎」と呼ばれ、東北地方の前九年・後三年の役で活躍した源氏の棟梁。東国の武士たちと強い結びつきを築き、武士の台頭を象徴した。"
    },
    // --- 鎌倉・室町 (6人) ---
    {
      id: "fig_masako",
      name: "北条政子",
      reading: "ほうじょうまさこ",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_jokyu", "rel_kamakurabakufu", "rel_gokenin", "rel_shugojito", "fig_yoritomo", "fig_tokimune"],
      imagePath: "assets/cards/fig_masako.png",
      learningAxis: "承久の乱・尼将軍・御家人",
      description: "源頼朝の妻であり、夫の死後は「尼将軍」と呼ばれて幕府を支えた女性。承久の乱では御家人たちに頼朝の恩を説く名演説で団結を導いた。"
    },
    {
      id: "fig_unkei",
      name: "運慶",
      reading: "うんけい",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_kongorikishi", "rel_todaiji", "rel_daibutsu", "rel_kamakurabakufu", "fig_shomu", "fig_yoritomo"],
      imagePath: "assets/cards/fig_unkei.png",
      learningAxis: "金剛力士像・東大寺南大門・鎌倉彫刻",
      description: "鎌倉時代を代表する仏師。快慶らとともに東大寺南大門の力強く写実的な「金剛力士像」を彫り上げ、武士の時代らしい鎌倉文化を象徴した。"
    },
    {
      id: "fig_shinran",
      name: "親鸞",
      reading: "しんらん",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_jodoshinshu", "rel_kamakurabakufu", "rel_nichirenshu", "rel_kairitsu", "fig_nichiren"],
      imagePath: "assets/cards/fig_shinran.png",
      learningAxis: "浄土真宗・浄土思想・鎌倉仏教",
      description: "師・法然の教えをさらに深め、悪人こそ阿弥陀仏に救われるという「悪人正機」を説いた僧。民衆に広く受け入れられた浄土真宗の開祖。"
    },
    {
      id: "fig_nichiren",
      name: "日蓮",
      reading: "にちれん",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_nichirenshu", "rel_jodoshinshu", "rel_genko", "rel_kamakurabakufu", "fig_shinran", "fig_tokimune"],
      imagePath: "assets/cards/fig_nichiren.png",
      learningAxis: "日蓮宗・法華経・立正安国論",
      description: "「南無妙法蓮華経」の題目を唱えることで救われると説き、日蓮宗を開いた僧。『立正安国論』を幕府に差し出し、国難への備えを訴えた。"
    },
    {
      id: "fig_takauji",
      name: "足利尊氏",
      reading: "あしかがたかうじ",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_muromachibakufu", "rel_kamakurabakufu", "rel_shugojito", "rel_onin", "fig_yoshimitsu", "fig_yoshimasa"],
      imagePath: "assets/cards/fig_takauji.png",
      learningAxis: "室町幕府・南北朝時代",
      description: "鎌倉幕府の滅亡と建武の新政ののち、京都に室町幕府を開いた初代将軍。ここから約240年続く室町時代の歴史が始まった。"
    },
    {
      id: "fig_zeami",
      name: "世阿弥",
      reading: "ぜあみ",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "extension",
      linkedIds: ["rel_noh", "rel_kitayama", "rel_kinkaku", "rel_muromachibakufu", "fig_yoshimitsu", "fig_yoshimasa"],
      imagePath: "assets/cards/fig_zeami.png",
      learningAxis: "能・風姿花伝・観阿弥",
      description: "父・観阿弥とともに足利義満の保護を受けて「能」を芸術として大成した室町時代の演劇家。芸の奥義をまとめた『風姿花伝』を著した。"
    },
    // --- 安土桃山・江戸 (6人) ---
    {
      id: "fig_mitsuhide",
      name: "明智光秀",
      reading: "あけちみつひで",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_honnoji", "rel_azuchijo", "rel_teppo", "rel_osakajo", "fig_nobunaga", "fig_hideyoshi"],
      imagePath: "assets/cards/fig_mitsuhide.png",
      learningAxis: "本能寺の変・織田信長",
      description: "織田信長の重臣として活躍したが、1582年に「本能寺の変」を起こして信長を討った武将。直後の山崎の戦いで豊臣秀吉に敗れた。"
    },
    {
      id: "fig_yoshimune",
      name: "徳川吉宗",
      reading: "とくがわよしむね",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_kyoho", "rel_meyasubako", "rel_edobakufu", "rel_rangaku", "fig_ieyasu", "fig_tanuma", "fig_sadanobu"],
      imagePath: "assets/cards/fig_yoshimune.png",
      learningAxis: "享保の改革・目安箱・公事方御定書",
      description: "江戸幕府8代将軍。「享保の改革」で幕府財政を立て直し、庶民の声を聞く「目安箱」の設置や、蘭学発展につながる洋書輸入の緩和を行った。"
    },
    {
      id: "fig_tanuma",
      name: "田沼意次",
      reading: "たぬまおきつぐ",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_kabunakama", "rel_edobakufu", "rel_rangaku", "rel_kansei", "fig_yoshimune", "fig_sadanobu", "fig_genpaku"],
      imagePath: "assets/cards/fig_tanuma.png",
      learningAxis: "商業政策・株仲間",
      description: "米中心の財政から商業を重視する政策へ転換した老中。商人の組合「株仲間」を公認して税収を増やし、長崎貿易の拡大や蝦夷地調査も進めた。"
    },
    {
      id: "fig_sadanobu",
      name: "松平定信",
      reading: "まつだいらさだのぶ",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_kansei", "rel_kyoho", "rel_edobakufu", "rel_kabunakama", "fig_yoshimune", "fig_tanuma"],
      imagePath: "assets/cards/fig_sadanobu.png",
      learningAxis: "寛政の改革・寛政異学の禁",
      description: "徳川吉宗の孫にあたる老中。飢饉や物価高に対処するため「寛政の改革」を進め、飢饉に備える囲米や武士の借金を救う棄捐令を出した。"
    },
    {
      id: "fig_basho",
      name: "松尾芭蕉",
      reading: "まつおばしょう",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_okunohosomichi", "rel_haiku", "rel_tabigasa", "rel_edobakufu", "fig_chikamatsu", "fig_hiroshige", "fig_hokusai"],
      imagePath: "assets/cards/fig_basho.png",
      learningAxis: "奥の細道・俳諧・元禄文化",
      description: "元禄文化を代表する俳人。旅笠をかぶって東北・北陸を巡った紀行文『奥の細道』を著し、俳諧・俳句の芸術性を大きく高めた。"
    },
    {
      id: "fig_hokusai",
      name: "葛飾北斎",
      reading: "かつしかほくさい",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "extension",
      linkedIds: ["rel_fugaku", "rel_ukiyoe", "rel_tokaido53", "rel_edobakufu", "fig_hiroshige", "fig_basho"],
      imagePath: "assets/cards/fig_hokusai.png",
      learningAxis: "富嶽三十六景・浮世絵",
      description: "90歳近くまで描き続けた江戸の浮世絵師。大胆な構図と鮮やかな青（ベロ藍）で描いた『富嶽三十六景』は、世界中の芸術家にも影響を与えた。"
    },
    // --- 幕末・明治 (2人) ---
    {
      id: "fig_ryoma",
      name: "坂本龍馬",
      reading: "さかもとりょうま",
      kind: "figure",
      era: "meiji",
      curriculumTier: "extension",
      linkedIds: ["rel_saccho", "rel_taisei", "rel_kameyama", "rel_kaikoku", "fig_saigo", "fig_kido", "fig_katsu", "fig_perry"],
      imagePath: "assets/cards/fig_ryoma.png",
      learningAxis: "薩長同盟・大政奉還・亀山社中",
      description: "亀山社中（のちの海援隊）を率いて海運や貿易を行い、対立していた薩摩藩と長州藩の薩長同盟を仲介。大政奉還など新しい国づくりを構想した。"
    },
    {
      id: "fig_shibusawa",
      name: "渋沢栄一",
      reading: "しぶさわえいいち",
      kind: "figure",
      era: "meiji",
      curriculumTier: "extension",
      linkedIds: ["rel_daiichi_bank", "rel_shokusan", "rel_bunmei", "rel_iwakura", "fig_okubo", "fig_fukuzawa"],
      imagePath: "assets/cards/fig_shibusawa.png",
      learningAxis: "第一国立銀行・近代産業・日本資本主義の父",
      description: "日本初の銀行「第一国立銀行」をはじめ生涯に約500もの企業や学校の設立に関わり、日本の近代産業と経済の土台を築いた実業家。"
    }
  ];
  var EXPANSION_RELATED = [
    // --- 古代 (+5) ---
    {
      id: "rel_kinin",
      name: "金印・邪馬台国",
      reading: "きんいん・やまたいこく",
      kind: "related",
      era: "ancient",
      category: "tool",
      linkedIds: ["fig_himiko", "fig_wakatakeru"],
      imagePath: "assets/cards/rel_kinin.png",
      learningAxis: "中国との外交・漢委奴国王の金印",
      description: "福岡県志賀島で発見された「漢委奴国王」の金印は後漢から奴国の王へ贈られたもの。卑弥呼も後に魏から「親魏倭王」の金印を贈られたと伝わる。"
    },
    {
      id: "rel_daisenkofun",
      name: "大仙古墳（前方後円墳）",
      reading: "だいせんこふん",
      kind: "related",
      era: "ancient",
      category: "heritage",
      linkedIds: ["fig_nintoku", "fig_wakatakeru"],
      imagePath: "assets/cards/rel_daisenkofun.png",
      learningAxis: "古墳時代・日本最大の前方後円墳",
      description: "大阪府堺市にある全長約486mの巨大な前方後円墳。仁徳天皇陵古墳として伝わり、百舌鳥・古市古墳群の一つとして世界遺産に登録されている。"
    },
    {
      id: "rel_haniwa",
      name: "埴輪",
      reading: "はにわ",
      kind: "related",
      era: "ancient",
      category: "tool",
      linkedIds: ["fig_nintoku", "fig_wakatakeru"],
      imagePath: "assets/cards/rel_haniwa.png",
      learningAxis: "古墳文化・当時の暮らしを伝える素焼き像",
      description: "古墳のまわりに並べられた素焼きの土器や人形。武人・馬・家・農民などの姿から、古墳時代の暮らしや服装を知る重要な手がかりになる。"
    },
    {
      id: "rel_tekken",
      name: "稲荷山古墳・鉄剣",
      reading: "いなりやまこふん・てっけん",
      kind: "related",
      era: "ancient",
      category: "tool",
      linkedIds: ["fig_wakatakeru", "fig_nintoku"],
      imagePath: "assets/cards/rel_tekken.png",
      learningAxis: "ワカタケル大王・大和政権の広がり",
      description: "埼玉県の稲荷山古墳から出土した鉄剣。金象嵌の115文字に「ワカタケル大王」の名が刻まれ、大和政権の力が関東まで及んでいた証拠となった。"
    },
    {
      id: "rel_jinshin",
      name: "壬申の乱",
      reading: "じんしんのらん",
      kind: "related",
      era: "ancient",
      category: "event",
      linkedIds: ["fig_nakanooe"],
      imagePath: "assets/cards/rel_jinshin.png",
      learningAxis: "672年・古代最大の内乱",
      description: "天智天皇（中大兄皇子）の死後、跡継ぎをめぐって大海人皇子（天武天皇）と大友皇子が争った内乱。これを機に天皇中心の律令国家が整った。"
    },
    // --- 奈良・平安 (+10) ---
    {
      id: "rel_taihoritsuryo",
      name: "大宝律令",
      reading: "たいほうりつりょう",
      kind: "related",
      era: "nara_heian",
      category: "politics",
      linkedIds: ["fig_kamatari", "fig_nakanooe"],
      imagePath: "assets/cards/rel_taihoritsuryo.png",
      learningAxis: "701年・律令国家の完成",
      description: "中臣鎌足の子・藤原不比等らが701年に完成させた本格的な法典。刑罰の「律」と政治のきまりの「令」により、律令政治が確立した。"
    },
    {
      id: "rel_heijokyo",
      name: "平城京",
      reading: "へいじょうきょう",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_shomu", "fig_gyoki", "fig_ganjin"],
      imagePath: "assets/cards/rel_heijokyo.png",
      learningAxis: "710年遷都・奈良時代の都",
      description: "710年に唐の長安を手本に造られた奈良の都。朱雀大路や大極殿を中心に整然と区画され、東大寺や唐招提寺など天平文化が花開いた。"
    },
    {
      id: "rel_kojiki",
      name: "古事記",
      reading: "こじき",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_norinaga", "fig_shomu"],
      imagePath: "assets/cards/rel_kojiki.png",
      learningAxis: "712年・日本最古の歴史書（奈良→江戸国学）",
      description: "712年に完成した現存する日本最古の歴史書。日本の神話や古代の伝承を記し、のちに江戸時代の本居宣長が『古事記伝』で徹底研究した。"
    },
    {
      id: "rel_heiankyo",
      name: "平安京",
      reading: "へいあんきょう",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_michinaga", "fig_michizane", "fig_yoshiie"],
      imagePath: "assets/cards/rel_heiankyo.png",
      learningAxis: "794年遷都・千年続く京都の礎",
      description: "794年に桓武天皇が開いた都（現在の京都市）。長く日本の中心となり、平安貴族の政治と華やかな国風文化の舞台となった。"
    },
    {
      id: "rel_kentoshi",
      name: "遣唐使（と停止）",
      reading: "けんとうし",
      kind: "related",
      era: "nara_heian",
      category: "diplomacy",
      linkedIds: ["fig_michizane", "fig_ganjin"],
      imagePath: "assets/cards/rel_kentoshi.png",
      learningAxis: "894年停止・国風文化への転換点",
      description: "唐の進んだ文化を学ぶため派遣された使節。894年に菅原道真の提案で停止されたことが、日本独自の「国風文化」が育つ大きなきっかけになった。"
    },
    {
      id: "rel_tenman",
      name: "太宰府天満宮・天神信仰",
      reading: "だざいふてんまんぐう・てんじんしんこう",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_michizane"],
      imagePath: "assets/cards/rel_tenman.png",
      learningAxis: "菅原道真をまつる学問の社",
      description: "大宰府へ左遷された菅原道真をまつる神社。道真の優れた漢詩や学識にちなみ、今も「学問の神様」として多くの人々が訪れる。"
    },
    {
      id: "rel_yoshiie_war",
      name: "前九年・後三年の役",
      reading: "ぜんくねん・ごさんねんのえき",
      kind: "related",
      era: "nara_heian",
      category: "event",
      linkedIds: ["fig_yoshiie", "fig_kiyomori"],
      imagePath: "assets/cards/rel_yoshiie_war.png",
      learningAxis: "東北の戦乱と源氏の成長",
      description: "11世紀後半に東北地方で起きた二つの大きな戦い。源義家が東国の武士たちを率いて活躍し、源氏が武家の棟梁として信頼を集めた。"
    },
    {
      id: "rel_bushi_rise",
      name: "武士の成長",
      reading: "ぶしのせいちょう",
      kind: "related",
      era: "nara_heian",
      category: "event",
      linkedIds: ["fig_yoshiie", "fig_kiyomori", "fig_yoritomo", "fig_yoshitsune"],
      imagePath: "assets/cards/rel_bushi_rise.png",
      learningAxis: "貴族の世から武士の世へ",
      description: "地方の土地を守るため武装した人々が武士団を結成。源義家の活躍を経て力を蓄え、平清盛や源頼朝の時代には政治の主役へと躍り出た。"
    },
    {
      id: "rel_itsukushima",
      name: "厳島神社・日宋貿易",
      reading: "いつくしまじんじゃ・にっそうぼうえき",
      kind: "related",
      era: "nara_heian",
      category: "diplomacy",
      linkedIds: ["fig_kiyomori"],
      imagePath: "assets/cards/rel_itsukushima.png",
      learningAxis: "瀬戸内海航路と宋との貿易",
      description: "平清盛が厚く信仰し、寝殿造の様式で海上に造営した社殿。瀬戸内海の航路を整備し、中国の宋との日宋貿易で莫大な富を築いた。"
    },
    {
      id: "rel_genpei",
      name: "源平合戦・壇ノ浦の戦い",
      reading: "げんぺいがっせん・だんのうらのたたかい",
      kind: "related",
      era: "nara_heian",
      category: "event",
      linkedIds: ["fig_yoshitsune", "fig_yoritomo", "fig_kiyomori"],
      imagePath: "assets/cards/rel_genpei.png",
      learningAxis: "1185年・平氏滅亡と鎌倉幕府への道",
      description: "源氏と平氏が激突した大合戦。源義経の活躍により1185年の壇ノ浦の戦いで平氏が滅び、源頼朝による鎌倉幕府の時代が本格化した。"
    },
    {
      id: "rel_benkei",
      name: "武蔵坊弁慶・一ノ谷",
      reading: "むさしぼうべんけい・いちのたに",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_yoshitsune"],
      imagePath: "assets/cards/rel_benkei.png",
      learningAxis: "源義経の忠臣と伝承文学",
      description: "京都の五条大橋で源義経と出会い、一ノ谷の戦いなど生涯忠義を尽くしたと語り継がれる僧兵・弁慶。能や歌舞伎など日本文化の定番となった。"
    },
    // --- 鎌倉・室町 (+8) ---
    {
      id: "rel_jokyu",
      name: "承久の乱",
      reading: "じょうきゅうのらん",
      kind: "related",
      era: "kamakura_muromachi",
      category: "event",
      linkedIds: ["fig_masako", "fig_yoritomo"],
      imagePath: "assets/cards/rel_jokyu.png",
      learningAxis: "1221年・朝廷に対する幕府の優位確立",
      description: "後鳥羽上皇が鎌倉幕府を倒そうと挙兵した戦い。北条政子の演説で団結した御家人たちが圧勝し、幕府は京都に六波羅探題を置いて支配を固めた。"
    },
    {
      id: "rel_kongorikishi",
      name: "金剛力士像・東大寺南大門",
      reading: "こんごうりきしぞう・とうだいじなんだいもん",
      kind: "related",
      era: "kamakura_muromachi",
      category: "heritage",
      linkedIds: ["fig_unkei", "fig_shomu"],
      imagePath: "assets/cards/rel_kongorikishi.png",
      learningAxis: "鎌倉文化の象徴・力強い写実彫刻",
      description: "戦乱で焼失した東大寺の再建に際し、運慶・快慶らがわずか約2か月で彫り上げた巨大な木造像。筋肉の躍動感が鎌倉文化の特色をよく表す。"
    },
    {
      id: "rel_jodoshinshu",
      name: "浄土真宗（浄土思想）",
      reading: "じょうどしんしゅう",
      kind: "related",
      era: "kamakura_muromachi",
      category: "thought",
      linkedIds: ["fig_shinran", "fig_nichiren"],
      imagePath: "assets/cards/rel_jodoshinshu.png",
      learningAxis: "武士や民衆に広がった新しい仏教",
      description: "親鸞が開いた浄土真宗をはじめ、難しい修行ではなく「念仏」や「題目」で誰もが救われると説き、武士や庶民に広く浸透した鎌倉仏教。"
    },
    {
      id: "rel_nichirenshu",
      name: "日蓮宗・法華経",
      reading: "にちれんしゅう・ほけきょう",
      kind: "related",
      era: "kamakura_muromachi",
      category: "thought",
      linkedIds: ["fig_nichiren", "fig_shinran"],
      imagePath: "assets/cards/rel_nichirenshu.png",
      learningAxis: "法華経の教えと立正安国論",
      description: "日蓮が『法華経』を重んじ、正しい仏教を広めることで国が安定すると説いた『立正安国論』と日蓮宗の教え。元寇の不安の中で多くの信徒を集めた。"
    },
    {
      id: "rel_muromachibakufu",
      name: "室町幕府",
      reading: "むろまちばくふ",
      kind: "related",
      era: "kamakura_muromachi",
      category: "politics",
      linkedIds: ["fig_takauji", "fig_yoshimitsu", "fig_yoshimasa", "fig_zeami"],
      imagePath: "assets/cards/rel_muromachibakufu.png",
      learningAxis: "京都に置かれた武家政権",
      description: "足利尊氏が開き、3代・義満が全盛期を築いた京都の武家政権。公家文化と武家文化が混ざり合い、豊かな室町文化が花開いた。"
    },
    {
      id: "rel_ginkaku",
      name: "銀閣・東山文化（書院造）",
      reading: "ぎんかく・ひがしやまぶんか",
      kind: "related",
      era: "kamakura_muromachi",
      category: "heritage",
      linkedIds: ["fig_yoshimasa", "fig_sesshu"],
      imagePath: "assets/cards/rel_ginkaku.png",
      learningAxis: "わび・さびと現代の和室のルーツ",
      description: "足利義政が京都・東山に建てた慈照寺銀閣と、簡素で落ち着いた美を尊ぶ東山文化。畳・ふすま・床の間などの書院造は今の和室につながっている。"
    },
    {
      id: "rel_onin",
      name: "応仁の乱",
      reading: "おうにんのらん",
      kind: "related",
      era: "kamakura_muromachi",
      category: "event",
      linkedIds: ["fig_yoshimasa", "fig_takauji"],
      imagePath: "assets/cards/rel_onin.png",
      learningAxis: "1467年・戦国時代への幕開け",
      description: "足利義政の跡継ぎ争いなどから京都を中心に11年間続いた大乱。室町幕府の力が衰え、下克上の戦国時代へと移り変わる転換点となった。"
    },
    {
      id: "rel_noh",
      name: "能・風姿花伝",
      reading: "のう・ふうしかでん",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_zeami", "fig_yoshimitsu", "fig_yoshimasa"],
      imagePath: "assets/cards/rel_noh.png",
      learningAxis: "室町時代に大成された伝統芸能",
      description: "観阿弥・世阿弥の親子が足利義満の保護のもと大成した仮面劇「能」と、世阿弥の芸道論『風姿花伝』。ユネスコ無形文化遺産にも登録されている。"
    },
    // --- 戦国・江戸 (+11) ---
    {
      id: "rel_nanban",
      name: "南蛮貿易・キリスト教",
      reading: "なんばんぼうえき・きりすときょう",
      kind: "related",
      era: "sengoku_edo",
      category: "diplomacy",
      linkedIds: ["fig_xavier", "fig_nobunaga"],
      imagePath: "assets/cards/rel_nanban.png",
      learningAxis: "16世紀・ヨーロッパとの初めての交流",
      description: "ポルトガルやスペインとの南蛮貿易とともに、フランシスコ・ザビエルが伝えたキリスト教。活版印刷や世界地図など西洋の文化も伝わった。"
    },
    {
      id: "rel_honnoji",
      name: "本能寺の変",
      reading: "ほんのうじのへん",
      kind: "related",
      era: "sengoku_edo",
      category: "event",
      linkedIds: ["fig_mitsuhide", "fig_nobunaga", "fig_hideyoshi"],
      imagePath: "assets/cards/rel_honnoji.png",
      learningAxis: "1582年・天下統一の行方を変えた事件",
      description: "1582年、明智光秀が京都の本能寺に滞在中の織田信長を急襲した歴史的大事件。直後に中国大返しで駆けつけた豊臣秀吉が光秀を破った。"
    },
    {
      id: "rel_joruri",
      name: "人形浄瑠璃・歌舞伎",
      reading: "にんぎょうじょうるり・かぶき",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_chikamatsu", "fig_basho"],
      imagePath: "assets/cards/rel_joruri.png",
      learningAxis: "元禄文化・町人を楽しませた舞台芸術",
      description: "三味線と語りに合わせて人形を操る人形浄瑠璃や歌舞伎。近松門左衛門の『曽根崎心中』などの名作が、大坂や江戸の町人に大流行した。"
    },
    {
      id: "rel_kyoho",
      name: "享保の改革",
      reading: "きょうほうのかいかく",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_yoshimune", "fig_sadanobu", "fig_ieyasu"],
      imagePath: "assets/cards/rel_kyoho.png",
      learningAxis: "江戸時代三大改革の幕開け",
      description: "8代将軍・徳川吉宗が行った財政再建策。新田開発・倹約令・公事方御定書の制定などを進め、のちの寛政・天保の改革の手本となった。"
    },
    {
      id: "rel_meyasubako",
      name: "目安箱",
      reading: "めやすばこ",
      kind: "related",
      era: "sengoku_edo",
      category: "tool",
      linkedIds: ["fig_yoshimune"],
      imagePath: "assets/cards/rel_meyasubako.png",
      learningAxis: "庶民の声を政治に生かす投書箱",
      description: "徳川吉宗が江戸の評定所前に設けた意見箱。町人らの提案から、貧しい人々を無料で治療する「小石川養生所」や町火消しが誕生した。"
    },
    {
      id: "rel_kabunakama",
      name: "株仲間・商業政策",
      reading: "かぶなかま・しょうぎょうせいさく",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_tanuma", "fig_yoshimune", "fig_sadanobu"],
      imagePath: "assets/cards/rel_kabunakama.png",
      learningAxis: "商人の力を生かした江戸の経済改革",
      description: "老中・田沼意次が商工業者の同業組合「株仲間」を公認し、営業税を納めさせた商業重視の政策。江戸の貨幣経済が大きく発展した。"
    },
    {
      id: "rel_kansei",
      name: "寛政の改革",
      reading: "かんせいのかいかく",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_sadanobu", "fig_tanuma", "fig_yoshimune"],
      imagePath: "assets/cards/rel_kansei.png",
      learningAxis: "田沼時代の反動・倹約と飢饉対策",
      description: "松平定信が享保の改革を手本に進めた改革。飢饉に備える囲米や寛政異学の禁、武士の借金を救う棄捐令などを実施した。"
    },
    {
      id: "rel_kokugaku",
      name: "国学・古事記伝",
      reading: "こくがく・こじきでん",
      kind: "related",
      era: "sengoku_edo",
      category: "thought",
      linkedIds: ["fig_norinaga", "fig_murasaki"],
      imagePath: "assets/cards/rel_kokugaku.png",
      learningAxis: "日本古来の心を探る江戸の学問",
      description: "本居宣長が大成した「国学」と、35年かけて著した大著『古事記伝』。中国の儒学にとらわれず、日本古典のありのままの心を読み解いた。"
    },
    {
      id: "rel_ukiyoe",
      name: "浮世絵",
      reading: "うきよえ",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_hiroshige", "fig_hokusai", "fig_chikamatsu"],
      imagePath: "assets/cards/rel_ukiyoe.png",
      learningAxis: "江戸の町人文化・木版画アート",
      description: "絵師・彫師・摺師の分業で生まれた色鮮やかな木版画。葛飾北斎や歌川広重の風景画は江戸で大流行し、西洋の印象派画家にも影響を与えた。"
    },
    {
      id: "rel_fugaku",
      name: "富嶽三十六景",
      reading: "ふがくさんじゅうろっけい",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_hokusai", "fig_hiroshige"],
      imagePath: "assets/cards/rel_fugaku.png",
      learningAxis: "化政文化・世界を魅了した富士山",
      description: "葛飾北斎が各地から見た富士山を描いた浮世絵連作。『神奈川沖浪裏』や『凱風快晴（赤富士）』は世界中で愛される傑作。"
    },
    {
      id: "rel_tokaido53",
      name: "東海道五十三次",
      reading: "とうかいどうごじゅうさんつぎ",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_hiroshige", "fig_hokusai", "fig_basho"],
      imagePath: "assets/cards/rel_tokaido53.png",
      learningAxis: "街道の旅情を描く浮世絵の名作",
      description: "歌川広重が江戸・日本橋から京都・三条大橋までの53の宿場を描いた風景画シリーズ。江戸時代の人々の旅への憧れをかき立てた。"
    },
    // --- 開国・明治 (+12) ---
    {
      id: "rel_muketsu",
      name: "江戸城無血開城・咸臨丸",
      reading: "えどじょうむけつかいじょう・かんりんまる",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_katsu", "fig_saigo", "fig_fukuzawa"],
      imagePath: "assets/cards/rel_muketsu.png",
      learningAxis: "1868年・話し合いで江戸を救う",
      description: "勝海舟と西郷隆盛の会談によって江戸城が戦いなく明け渡された歴史的出来事。勝海舟と福沢諭吉は幕末に咸臨丸で渡米した縁もある。"
    },
    {
      id: "rel_gokajo",
      name: "五箇条の御誓文",
      reading: "ごかじょうのごせいもん",
      kind: "related",
      era: "meiji",
      category: "politics",
      linkedIds: ["fig_kido", "fig_meiji", "fig_itagaki"],
      imagePath: "assets/cards/rel_gokajo.png",
      learningAxis: "1868年・明治新政府の基本方針",
      description: "木戸孝允らが起草し、明治天皇が示した新政府の5つの基本方針。「広く会議を興し万機公論に決すべし」と新しい国づくりを宣言した。"
    },
    {
      id: "rel_haihan",
      name: "廃藩置県",
      reading: "はいはんちけん",
      kind: "related",
      era: "meiji",
      category: "politics",
      linkedIds: ["fig_okubo", "fig_kido", "fig_saigo"],
      imagePath: "assets/cards/rel_haihan.png",
      learningAxis: "1871年・全国を中央政府が統一支配",
      description: "江戸時代から続いた藩を廃止して県を置き、政府から知事を派遣した大改革。大久保利通・木戸孝允・西郷隆盛らが協力して断行した。"
    },
    {
      id: "rel_meijiishin",
      name: "明治維新",
      reading: "めいじいしん",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_saigo", "fig_okubo", "fig_kido", "fig_meiji", "fig_ryoma", "fig_togo"],
      imagePath: "assets/cards/rel_meijiishin.png",
      learningAxis: "1868年・近代日本への大転換",
      description: "王政復古の大号令から五箇条の御誓文、廃藩置県へと続いた一連の大改革。武士の身分制が終わり、近代国家・日本が誕生した。"
    },
    {
      id: "rel_seinan",
      name: "西南戦争",
      reading: "せいなんせんそう",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_saigo", "fig_okubo"],
      imagePath: "assets/cards/rel_seinan.png",
      learningAxis: "1877年・日本最後の士族反乱",
      description: "不平士族に推された西郷隆盛と、大久保利通ら明治政府軍が九州で戦った日本最大・最後の内戦。以降、言論で政治を動かす時代へ移った。"
    },
    {
      id: "rel_shokusan",
      name: "殖産興業・富岡製糸場",
      reading: "しょくさんこうぎょう・とみおかせいしじょう",
      kind: "related",
      era: "meiji",
      category: "heritage",
      linkedIds: ["fig_okubo", "fig_shibusawa"],
      imagePath: "assets/cards/rel_shokusan.png",
      learningAxis: "近代産業の育成と世界遺産",
      description: "大久保利通らが中心となって進めた近代産業育成政策。渋沢栄一も設立に関わった官営模範工場「富岡製糸場」は高品質な生糸輸出を支えた。"
    },
    {
      id: "rel_iwakura",
      name: "岩倉使節団",
      reading: "いわくらしせつだん",
      kind: "related",
      era: "meiji",
      category: "diplomacy",
      linkedIds: ["fig_okubo", "fig_ito", "fig_mutsu", "fig_shibusawa"],
      imagePath: "assets/cards/rel_iwakura.png",
      learningAxis: "1871年・欧米の制度と産業を視察",
      description: "岩倉具視を大使、大久保利通・木戸孝允・伊藤博文らを副使として欧米を約2年視察した使節団。不平等条約の改正交渉と近代化の学びが目的だった。"
    },
    {
      id: "rel_minken",
      name: "自由民権運動",
      reading: "じゆうみんけんうんどう",
      kind: "related",
      era: "meiji",
      category: "politics",
      linkedIds: ["fig_itagaki", "fig_okuma", "fig_ito"],
      imagePath: "assets/cards/rel_minken.png",
      learningAxis: "国会開設と国民の権利を求める運動",
      description: "板垣退助の自由党や大隈重信の立憲改進党を中心に、憲法の制定と国民が選ぶ国会の開設を求めた全国的な政治運動。"
    },
    {
      id: "rel_treaty_rev",
      name: "条約改正・不平等条約",
      reading: "じょうやくかいせい・ふびょうどうじょうやく",
      kind: "related",
      era: "meiji",
      category: "diplomacy",
      linkedIds: ["fig_mutsu", "fig_komura"],
      imagePath: "assets/cards/rel_treaty_rev.png",
      learningAxis: "領事裁判権の撤廃と関税自主権の回復",
      description: "幕末に結んだ不平等条約を対等にする明治外交の悲願。陸奥宗光が領事裁判権を撤廃し、小村寿太郎が関税自主権を回復して達成した。"
    },
    {
      id: "rel_nichiro",
      name: "日露戦争・日本海海戦",
      reading: "にちろせんそう・にほんかいかいせん",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_togo", "fig_komura"],
      imagePath: "assets/cards/rel_nichiro.png",
      learningAxis: "1904〜1905年・東郷平八郎の連合艦隊",
      description: "満州や朝鮮半島の権益をめぐり日本とロシアが戦った戦争。東郷平八郎率いる連合艦隊が日本海海戦で勝利し、アメリカの仲介で講和へ進んだ。"
    },
    {
      id: "rel_portsmouth",
      name: "ポーツマス条約",
      reading: "ぽーつますじょうやく",
      kind: "related",
      era: "meiji",
      category: "diplomacy",
      linkedIds: ["fig_komura", "fig_togo", "fig_mutsu"],
      imagePath: "assets/cards/rel_portsmouth.png",
      learningAxis: "1905年・日露戦争の講和条約",
      description: "アメリカ大統領の仲介で小村寿太郎らが結んだ日露戦争の講和条約。日本は南樺太の領有などを得て、国際社会での地位を大きく高めた。"
    },
    {
      id: "rel_daiichi_bank",
      name: "第一国立銀行・近代産業",
      reading: "だいいちこくりつぎんこう・きんだいさんぎょう",
      kind: "related",
      era: "meiji",
      category: "heritage",
      linkedIds: ["fig_shibusawa", "fig_okubo"],
      imagePath: "assets/cards/rel_daiichi_bank.png",
      learningAxis: "渋沢栄一・株式会社と銀行の誕生",
      description: "1873年に渋沢栄一らが設立した日本初の銀行。株式会社の仕組みを広め、鉄道・紡績・製紙など日本の近代産業を支える原動力となった。"
    },
    {
      id: "rel_saikingaku",
      name: "細菌学・黄熱病研究",
      reading: "さいきんがく・おうねつびょうけんきゅう",
      kind: "related",
      era: "meiji",
      category: "thought",
      linkedIds: ["fig_noguchi", "fig_genpaku"],
      imagePath: "assets/cards/rel_saikingaku.png",
      learningAxis: "蘭学から世界の近代医学へ",
      description: "野口英世が感染症の原因究明に取り組んだ細菌学と黄熱病研究。江戸の杉田玄白が開いた西洋医学の道は、やがて世界で活躍する医学者へとつながった。"
    }
  ];
  var EXTRA_BASE_LINKS = {
    fig_shomu: ["rel_heijokyo", "rel_kojiki"],
    fig_ganjin: ["rel_kentoshi", "rel_heijokyo"],
    fig_murasaki: ["rel_kokugaku"],
    fig_michinaga: ["rel_heiankyo"],
    fig_yoritomo: ["rel_genpei", "rel_bushi_rise", "rel_jokyu", "fig_yoshiie"],
    fig_yoshimitsu: ["rel_muromachibakufu", "rel_noh"],
    fig_yoshimasa: ["rel_noh"],
    fig_sesshu: ["rel_ginkaku"],
    fig_nobunaga: ["rel_honnoji", "rel_nanban"],
    fig_hideyoshi: ["rel_honnoji"],
    fig_ieyasu: ["rel_kyoho"],
    fig_hiroshige: ["rel_fugaku"],
    fig_genpaku: ["rel_saikingaku"],
    fig_saigo: ["rel_haihan"],
    fig_okubo: ["rel_seinan", "rel_daiichi_bank"],
    fig_ito: ["rel_minken", "rel_meijiishin"],
    fig_fukuzawa: ["rel_meijikenpo"]
  };

  // src/data/themes.ts
  var HISTORICAL_THEMES = [
    {
      id: "theme_yayoi_kofun",
      name: "弥生・古墳と大和政権",
      eraHint: "古代",
      description: "邪馬台国から大きな古墳がつくられた大和政権の時代にかけての、日本の国のはじまりに関するテーマ。",
      cardIds: [
        "fig_himiko",
        "fig_nintoku",
        "fig_wakatakeru",
        "rel_gishiwajinden",
        "rel_kinin",
        "rel_dokyo",
        "rel_magatama",
        "rel_daisenkofun",
        "rel_haniwa",
        "rel_tekken",
        "rel_kojiki"
      ]
    },
    {
      id: "theme_asuka_state",
      name: "飛鳥の政治と国づくり",
      eraHint: "古代",
      description: "聖徳太子の改革から大化の改新、大宝律令へとつながる、天皇を中心とした国づくりの流れ。",
      cardIds: [
        "fig_shotoku",
        "fig_imoko",
        "fig_nakanooe",
        "fig_kamatari",
        "rel_kani12",
        "rel_kenpo17",
        "rel_horyuji",
        "rel_kenzuishi",
        "rel_taika",
        "rel_kamatari",
        "rel_kochikomin",
        "rel_jinshin",
        "rel_taihoritsuryo"
      ]
    },
    {
      id: "theme_nara_buddhism",
      name: "奈良の仏教と国づくり",
      eraHint: "奈良・平安",
      description: "平城京を中心に、仏教の力で国を安定させようとした奈良時代の政治・建築・人々のくらし。",
      cardIds: [
        "fig_shomu",
        "fig_gyoki",
        "fig_ganjin",
        "rel_todaiji",
        "rel_daibutsu",
        "rel_kokubunji",
        "rel_tameike",
        "rel_hashi",
        "rel_toshodaiji",
        "rel_kairitsu",
        "rel_ganjinzo",
        "rel_heijokyo",
        "rel_kojiki",
        "rel_taihoritsuryo"
      ]
    },
    {
      id: "theme_continental_exchange",
      name: "大陸との交流（遣隋使・遣唐使）",
      eraHint: "古代〜室町",
      description: "海をわたって中国（隋・唐・明）の進んだ文化や仏教を取り入れ、日本の文化へ発展させた交流の歴史。",
      cardIds: [
        "fig_shotoku",
        "fig_imoko",
        "fig_ganjin",
        "fig_michizane",
        "fig_sesshu",
        "rel_kenzuishi",
        "rel_kentoshi",
        "rel_horyuji",
        "rel_heijokyo",
        "rel_toshodaiji",
        "rel_kairitsu",
        "rel_kanamoji",
        "rel_nichimin"
      ]
    },
    {
      id: "theme_heian_aristocracy",
      name: "平安京と藤原氏の政治",
      eraHint: "奈良・平安",
      description: "平安京での貴族の政治と、藤原氏による摂関政治の繁栄、宮廷社会に関するテーマ。",
      cardIds: [
        "fig_michinaga",
        "fig_michizane",
        "fig_kamatari",
        "fig_murasaki",
        "fig_seishonagon",
        "rel_heiankyo",
        "rel_sekkan",
        "rel_konoyoba",
        "rel_heiankyutei",
        "rel_junihitoe",
        "rel_tenman",
        "rel_kamatari"
      ]
    },
    {
      id: "theme_kokufu_culture",
      name: "国風文化と平安文学",
      eraHint: "奈良・平安",
      description: "かな文字が生まれ、日本の自然や季節、人々の気持ちを描いた平安時代の豊かな文化。",
      cardIds: [
        "fig_murasaki",
        "fig_seishonagon",
        "fig_michinaga",
        "fig_michizane",
        "rel_genji",
        "rel_makura",
        "rel_kanamoji",
        "rel_junihitoe",
        "rel_okashi",
        "rel_heiankyutei",
        "rel_heiankyo",
        "rel_kentoshi",
        "rel_tenman"
      ]
    },
    {
      id: "theme_bushi_genpei",
      name: "武士の成長と源平合戦",
      eraHint: "平安末〜鎌倉",
      description: "貴族の世から武士が力を伸ばし、平氏と源氏が天下を争って鎌倉幕府へ至る大きな転換点。",
      cardIds: [
        "fig_yoshiie",
        "fig_kiyomori",
        "fig_yoritomo",
        "fig_yoshitsune",
        "fig_masako",
        "rel_yoshiie_war",
        "rel_bushi_rise",
        "rel_itsukushima",
        "rel_genpei",
        "rel_benkei",
        "rel_kamakurabakufu",
        "rel_shugojito"
      ]
    },
    {
      id: "theme_kamakura_bakufu",
      name: "鎌倉幕府のしくみ",
      eraHint: "鎌倉・室町",
      description: "源頼朝が開いたはじめての武家政権・鎌倉幕府と、御家人・守護・地頭・執権政治のしくみ。",
      cardIds: [
        "fig_yoritomo",
        "fig_masako",
        "fig_yoshitsune",
        "fig_tokimune",
        "rel_kamakurabakufu",
        "rel_gokenin",
        "rel_shugojito",
        "rel_samuraidokoro",
        "rel_jokyu",
        "rel_genpei",
        "rel_genko",
        "rel_bushi_rise"
      ]
    },
    {
      id: "theme_genko_defense",
      name: "元寇と鎌倉の防衛",
      eraHint: "鎌倉・室町",
      description: "大陸の元の大軍が二度も日本に押し寄せた元寇と、九州を守り抜いた武士たちの戦いと社会への影響。",
      cardIds: [
        "fig_tokimune",
        "fig_nichiren",
        "rel_genko",
        "rel_mokoemaki",
        "rel_borui",
        "rel_kamakurabakufu",
        "rel_gokenin",
        "rel_shugojito",
        "rel_samuraidokoro",
        "rel_nichirenshu"
      ]
    },
    {
      id: "theme_kamakura_culture",
      name: "鎌倉文化と鎌倉仏教",
      eraHint: "鎌倉・室町",
      description: "武士や庶民にもわかりやすい新しい仏教や、東大寺再建とともに生まれた力強く写実的な鎌倉時代の文化。",
      cardIds: [
        "fig_unkei",
        "fig_shinran",
        "fig_nichiren",
        "rel_kongorikishi",
        "rel_todaiji",
        "rel_daibutsu",
        "rel_jodoshinshu",
        "rel_nichirenshu",
        "rel_mokoemaki",
        "rel_bushi_rise",
        "rel_kamakurabakufu"
      ]
    },
    {
      id: "theme_muromachi_bakufu",
      name: "室町幕府と日明貿易",
      eraHint: "鎌倉・室町",
      description: "京都に置かれた室町幕府の歩みと、明との勘合貿易、そして戦国時代へつながる応仁の乱。",
      cardIds: [
        "fig_takauji",
        "fig_yoshimitsu",
        "fig_yoshimasa",
        "fig_sesshu",
        "rel_muromachibakufu",
        "rel_kango",
        "rel_nichimin",
        "rel_onin",
        "rel_kinkaku",
        "rel_ginkaku",
        "rel_shugojito",
        "rel_heiankyo"
      ]
    },
    {
      id: "theme_muromachi_culture",
      name: "室町文化（北山・東山文化）",
      eraHint: "鎌倉・室町",
      description: "金閣・銀閣、能や水墨画など、今の日本のくらしにも受け継がれる室町時代の美意識と芸術。",
      cardIds: [
        "fig_yoshimitsu",
        "fig_yoshimasa",
        "fig_zeami",
        "fig_sesshu",
        "rel_kinkaku",
        "rel_kitayama",
        "rel_ginkaku",
        "rel_noh",
        "rel_suibokuga",
        "rel_amanohashidate",
        "rel_sansuiga",
        "rel_muromachibakufu"
      ]
    },
    {
      id: "theme_sengoku_nanban",
      name: "戦国時代と南蛮文化",
      eraHint: "戦国・江戸",
      description: "鉄砲やキリスト教が伝わり、ヨーロッパとの南蛮貿易が戦国大名の戦いや町を変えた時代。",
      cardIds: [
        "fig_xavier",
        "fig_nobunaga",
        "fig_mitsuhide",
        "fig_hideyoshi",
        "rel_nanban",
        "rel_teppo",
        "rel_nagashino",
        "rel_azuchijo",
        "rel_rakuichi",
        "rel_honnoji",
        "rel_osakajo",
        "rel_sakoku"
      ]
    },
    {
      id: "theme_unification",
      name: "織田・豊臣の天下統一",
      eraHint: "戦国・江戸",
      description: "長い戦国の世を終わらせ、全国をひとつにまとめていった織田信長と豊臣秀吉の政治と戦い。",
      cardIds: [
        "fig_nobunaga",
        "fig_mitsuhide",
        "fig_hideyoshi",
        "fig_ieyasu",
        "rel_azuchijo",
        "rel_rakuichi",
        "rel_nagashino",
        "rel_honnoji",
        "rel_osakajo",
        "rel_kenchi",
        "rel_katanagari",
        "rel_sekigahara"
      ]
    },
    {
      id: "theme_edo_foundation",
      name: "江戸幕府の成立",
      eraHint: "戦国・江戸",
      description: "関ヶ原の戦いから江戸幕府が開かれ、参勤交代や鎖国などで約260年つづく支配体制が整った流れ。",
      cardIds: [
        "fig_ieyasu",
        "fig_iemitsu",
        "rel_sekigahara",
        "rel_edobakufu",
        "rel_toshogu",
        "rel_sankin",
        "rel_sakoku",
        "rel_goningumi",
        "rel_osakajo",
        "rel_nanban",
        "rel_tokaido53",
        "rel_taisei"
      ]
    },
    {
      id: "theme_edo_reforms",
      name: "江戸幕府の改革と経済",
      eraHint: "戦国・江戸",
      description: "財政を立て直すために行われた享保・寛政の改革や、商業を活かそうとした田沼の政治と江戸の経済。",
      cardIds: [
        "fig_yoshimune",
        "fig_tanuma",
        "fig_sadanobu",
        "rel_kyoho",
        "rel_meyasubako",
        "rel_kabunakama",
        "rel_kansei",
        "rel_edobakufu",
        "rel_rangaku",
        "rel_goningumi",
        "rel_sankin",
        "rel_sakoku"
      ]
    },
    {
      id: "theme_genroku_kasei",
      name: "江戸の町人文化（元禄・化政）",
      eraHint: "戦国・江戸",
      description: "平和な江戸時代に上方や江戸の町人が楽しんだ、俳諧・人形浄瑠璃・浮世絵・街道の旅などの文化。",
      cardIds: [
        "fig_chikamatsu",
        "fig_basho",
        "fig_hokusai",
        "fig_hiroshige",
        "rel_joruri",
        "rel_okunohosomichi",
        "rel_haiku",
        "rel_tabigasa",
        "rel_ukiyoe",
        "rel_fugaku",
        "rel_tokaido53"
      ]
    },
    {
      id: "theme_edo_learning",
      name: "江戸時代の学問と測量",
      eraHint: "戦国・江戸",
      description: "西洋の医学を学ぶ蘭学、日本の古典を調べる国学、全国を歩いて地図をつくる測量など多彩な学問。",
      cardIds: [
        "fig_genpaku",
        "fig_norinaga",
        "fig_ino",
        "fig_yoshimune",
        "rel_kaitai",
        "rel_ryotaku",
        "rel_rangaku",
        "rel_kokugaku",
        "rel_kojiki",
        "rel_kanamoji",
        "rel_inozu",
        "rel_sokuryo"
      ]
    },
    {
      id: "theme_kaikoku",
      name: "黒船来航と開国",
      eraHint: "開国・明治",
      description: "ペリーの黒船来航をきっかけに鎖国が終わり、日本が外国と条約を結んで世界へ開かれた出来事。",
      cardIds: [
        "fig_perry",
        "fig_katsu",
        "fig_ryoma",
        "fig_fukuzawa",
        "rel_kurofune",
        "rel_washin",
        "rel_kaikoku",
        "rel_sakoku",
        "rel_kameyama",
        "rel_muketsu",
        "rel_rangaku",
        "rel_treaty_rev",
        "rel_edobakufu"
      ]
    },
    {
      id: "theme_meiji_restoration",
      name: "幕末・明治維新",
      eraHint: "開国・明治",
      description: "江戸幕府が終わり、新しい明治政府のもとで近代国家づくりが始まった大転換の時代。",
      cardIds: [
        "fig_ryoma",
        "fig_saigo",
        "fig_okubo",
        "fig_kido",
        "fig_katsu",
        "fig_meiji",
        "rel_saccho",
        "rel_kameyama",
        "rel_taisei",
        "rel_muketsu",
        "rel_gokajo",
        "rel_haihan",
        "rel_meijiishin",
        "rel_seinan",
        "rel_bunmei"
      ]
    },
    {
      id: "theme_meiji_constitution",
      name: "自由民権と立憲国家",
      eraHint: "開国・明治",
      description: "国民の参加する国会を求める自由民権運動から、内閣制度・大日本帝国憲法の制定と国会開設への道。",
      cardIds: [
        "fig_itagaki",
        "fig_okuma",
        "fig_ito",
        "fig_meiji",
        "fig_fukuzawa",
        "fig_kido",
        "rel_minken",
        "rel_kokkai",
        "rel_meijikenpo",
        "rel_naikaku",
        "rel_gokajo",
        "rel_taisei"
      ]
    },
    {
      id: "theme_bunmei_industry",
      name: "文明開化と近代産業",
      eraHint: "開国・明治",
      description: "欧米のくらしや学問を取り入れた文明開化と、銀行や工場を育てた殖産興業のあゆみ。",
      cardIds: [
        "fig_fukuzawa",
        "fig_okubo",
        "fig_shibusawa",
        "fig_meiji",
        "fig_okuma",
        "fig_ito",
        "rel_bunmei",
        "rel_gakumon",
        "rel_shokusan",
        "rel_iwakura",
        "rel_daiichi_bank",
        "rel_meijiishin",
        "rel_haihan",
        "rel_rangaku"
      ]
    },
    {
      id: "theme_meiji_diplomacy",
      name: "条約改正と国際社会",
      eraHint: "開国・明治",
      description: "不平等条約の改正をめざした明治の外交と、岩倉使節団から日露戦争・講和会議へと続く国際関係。",
      cardIds: [
        "fig_mutsu",
        "fig_komura",
        "fig_togo",
        "fig_okubo",
        "fig_kido",
        "fig_ito",
        "fig_perry",
        "rel_treaty_rev",
        "rel_nichiro",
        "rel_portsmouth",
        "rel_washin",
        "rel_iwakura",
        "rel_kaikoku"
      ]
    },
    {
      id: "theme_science_medicine",
      name: "医学と科学の挑戦",
      eraHint: "江戸〜明治",
      description: "人の命や世界を正しく理解しようと、実験・観察・測量に挑み続けた科学者たちの系譜。",
      cardIds: [
        "fig_genpaku",
        "fig_ino",
        "fig_noguchi",
        "fig_yoshimune",
        "rel_kaitai",
        "rel_ryotaku",
        "rel_rangaku",
        "rel_sokuryo",
        "rel_inozu",
        "rel_saikingaku",
        "rel_bunmei",
        "rel_gakumon"
      ]
    },
    {
      id: "theme_architecture_heritage",
      name: "歴史を伝える名建築・遺産",
      eraHint: "古代〜江戸",
      description: "それぞれの時代の技術や願いを今に伝える、日本を代表する都・寺院・神社・城郭などの建造物。",
      cardIds: [
        "rel_daisenkofun",
        "rel_horyuji",
        "rel_heijokyo",
        "rel_todaiji",
        "rel_daibutsu",
        "rel_kokubunji",
        "rel_toshodaiji",
        "rel_heiankyo",
        "rel_itsukushima",
        "rel_kongorikishi",
        "rel_kinkaku",
        "rel_ginkaku",
        "rel_azuchijo",
        "rel_osakajo",
        "rel_toshogu"
      ]
    },
    {
      id: "theme_laws_governance",
      name: "日本の法と政治のしくみ",
      eraHint: "古代〜明治",
      description: "時代ごとに国を治めるために整えられた憲法・律令・幕府の制度などの政治のルール。",
      cardIds: [
        "rel_kenpo17",
        "rel_kani12",
        "rel_taihoritsuryo",
        "rel_kochikomin",
        "rel_sekkan",
        "rel_gokenin",
        "rel_shugojito",
        "rel_kenchi",
        "rel_katanagari",
        "rel_sankin",
        "rel_goningumi",
        "rel_gokajo",
        "rel_haihan",
        "rel_meijikenpo",
        "rel_naikaku",
        "rel_kokkai"
      ]
    },
    // === 新規追加テーマ（時代や分野をこえて発見する6つの歴史テーマ） ===
    {
      id: "theme_sea_diplomacy",
      name: "海と外交・貿易の歴史",
      eraHint: "古代〜明治",
      description: "遣隋使・遣唐使から日宋・日明・南蛮貿易、鎖国と開国、岩倉使節団へ。海をこえて世界と向き合った外交と貿易の歩み。",
      cardIds: [
        "fig_imoko",
        "fig_kiyomori",
        "fig_yoshimitsu",
        "fig_xavier",
        "fig_perry",
        "fig_katsu",
        "rel_kenzuishi",
        "rel_kentoshi",
        "rel_itsukushima",
        "rel_kango",
        "rel_nanban",
        "rel_sakoku",
        "rel_kurofune",
        "rel_iwakura"
      ]
    },
    {
      id: "theme_castles_sengoku",
      name: "城と戦国の知恵",
      eraHint: "戦国〜江戸",
      description: "安土城や大阪城の築城、鉄砲の活用、楽市・楽座や検地・刀狩など、戦国の世を終わらせて新しい秩序を築いた城と政治の知恵。",
      cardIds: [
        "fig_nobunaga",
        "fig_hideyoshi",
        "fig_ieyasu",
        "fig_mitsuhide",
        "rel_azuchijo",
        "rel_osakajo",
        "rel_rakuichi",
        "rel_teppo",
        "rel_nagashino",
        "rel_kenchi",
        "rel_katanagari",
        "rel_sekigahara"
      ]
    },
    {
      id: "theme_books_knowledge",
      name: "書物と学び・出版の広がり",
      eraHint: "古代〜明治",
      description: "魏志倭人伝や古事記、平安文学、解体新書・国学から学問のすゝめまで。文字と書物が知恵と文化を次の時代へ伝えた歴史。",
      cardIds: [
        "fig_murasaki",
        "fig_seishonagon",
        "fig_michizane",
        "fig_norinaga",
        "fig_genpaku",
        "fig_fukuzawa",
        "rel_gishiwajinden",
        "rel_kojiki",
        "rel_genji",
        "rel_makura",
        "rel_kanamoji",
        "rel_kaitai",
        "rel_kokugaku",
        "rel_gakumon"
      ]
    },
    {
      id: "theme_women_history",
      name: "女性の活躍と宮廷文化",
      eraHint: "古代〜鎌倉",
      description: "邪馬台国の女王・卑弥呼、平安文学を花開かせた紫式部・清少納言、尼将軍として幕府を支えた北条政子など、時代を動かした女性の活躍。",
      cardIds: [
        "fig_himiko",
        "fig_murasaki",
        "fig_seishonagon",
        "fig_masako",
        "rel_gishiwajinden",
        "rel_genji",
        "rel_makura",
        "rel_kanamoji",
        "rel_junihitoe",
        "rel_okashi",
        "rel_jokyu"
      ]
    },
    {
      id: "theme_travel_roads_maps",
      name: "旅と街道・日本地図の芽生え",
      eraHint: "戦国・江戸",
      description: "参勤交代で整えられた街道を舞台に、松尾芭蕉の紀行、歌川広重・葛飾北斎の風景画、伊能忠敬の全国測量へと広がった旅と地理の文化。",
      cardIds: [
        "fig_basho",
        "fig_hiroshige",
        "fig_hokusai",
        "fig_ino",
        "fig_iemitsu",
        "rel_sankin",
        "rel_okunohosomichi",
        "rel_tabigasa",
        "rel_tokaido53",
        "rel_fugaku",
        "rel_inozu",
        "rel_sokuryo"
      ]
    },
    {
      id: "theme_faith_temples",
      name: "祈りと社寺・仏教のあゆみ",
      eraHint: "古代〜鎌倉",
      description: "法隆寺や東大寺・唐招提寺の建立から太宰府天満宮・厳島神社、鎌倉新仏教まで、時代ごとの祈りと信仰をかたちにした社寺と教え。",
      cardIds: [
        "fig_shotoku",
        "fig_shomu",
        "fig_gyoki",
        "fig_ganjin",
        "fig_shinran",
        "fig_nichiren",
        "rel_horyuji",
        "rel_todaiji",
        "rel_toshodaiji",
        "rel_tenman",
        "rel_itsukushima",
        "rel_jodoshinshu",
        "rel_nichirenshu"
      ]
    }
  ];
  var SPECIAL_CONNECTION_COMBOS = [
    {
      id: "kenzuishi_kentoshi",
      name: "遣隋使・遣唐使のバトン",
      eraHint: "古代〜平安",
      points: 14,
      groupALabel: "飛鳥の遣隋使",
      groupAIds: ["fig_shotoku", "fig_imoko", "rel_kenzuishi"],
      groupBLabel: "奈良・平安の遣唐使",
      groupBIds: ["fig_ganjin", "fig_michizane", "rel_kentoshi"],
      description: "飛鳥時代の遣隋使から奈良・平安時代の遣唐使（そして停止）へ。海をわたって大陸の制度や仏教を学び、やがて国風文化へつないだ外交のバトン。",
      causalityNote: "遣隋使と遣唐使は別々の時代の派遣ですが、大陸の進んだ文化を取り入れ国づくりに活かした連続した外交の流れで結ばれています。"
    },
    {
      id: "todaiji_rebirth",
      name: "東大寺と奈良・鎌倉の再建",
      eraHint: "奈良〜鎌倉",
      points: 14,
      groupALabel: "奈良の創建",
      groupAIds: ["fig_shomu", "fig_gyoki", "rel_todaiji", "rel_daibutsu"],
      groupBLabel: "鎌倉の再建",
      groupBIds: ["fig_unkei", "rel_kongorikishi"],
      description: "奈良時代に聖武天皇と行基らが造立した東大寺・大仏が、戦乱ののちに鎌倉時代の仏師・運慶らの金剛力士像とともに力強くよみがえった時代をこえる縁。",
      causalityNote: "奈良時代の創建と鎌倉時代の再建は400年以上離れていますが、東大寺の再建事業を通じて史実として直接つながっています。"
    },
    {
      id: "heian_women_classics",
      name: "平安文学から江戸の国学へ",
      eraHint: "平安〜江戸",
      points: 14,
      groupALabel: "平安の女流文学",
      groupAIds: ["fig_murasaki", "fig_seishonagon", "rel_genji", "rel_makura"],
      groupBLabel: "江戸の国学研究",
      groupBIds: ["fig_norinaga", "rel_kokugaku"],
      description: "紫式部の『源氏物語』や清少納言の『枕草子』に息づく平安のことばと美意識を、約700年後の江戸時代に本居宣長が国学として読み解いた文学の連鎖。",
      causalityNote: "平安の女房たちと本居宣長は時代が異なりますが、古典作品の研究（『源氏物語』の「もののあはれ」など）を通じて学問的につながっています。"
    },
    {
      id: "bushi_power_shift",
      name: "貴族から武士の世へ・政権の転換",
      eraHint: "平安末〜鎌倉",
      points: 14,
      groupALabel: "武士の台頭と平氏",
      groupAIds: ["fig_yoshiie", "fig_kiyomori", "rel_bushi_rise", "rel_itsukushima"],
      groupBLabel: "鎌倉幕府の確立",
      groupBIds: ["fig_yoritomo", "fig_masako", "rel_kamakurabakufu", "rel_genpei"],
      description: "源義家や平清盛の時代に力を蓄えた武士が、源平合戦を経て源頼朝・北条政子の鎌倉幕府へと武家政権を確立した歴史の大転換。",
      causalityNote: "武士の台頭・平氏政権・源平合戦・鎌倉幕府の成立は、政治の中心が貴族から武士へ移り変わった一連の歴史の流れです。"
    },
    {
      id: "castle_unification",
      name: "城と天下の移り変わり",
      eraHint: "戦国〜江戸",
      points: 14,
      groupALabel: "信長の革新と安土城",
      groupAIds: ["fig_nobunaga", "rel_azuchijo", "rel_rakuichi", "rel_nagashino"],
      groupBLabel: "秀吉・家康の統一",
      groupBIds: ["fig_hideyoshi", "fig_ieyasu", "rel_osakajo", "rel_sekigahara"],
      description: "織田信長の安土城から豊臣秀吉の大阪城、そして徳川家康の関ヶ原・江戸幕府へ。城と新しい政治のしくみで全国統一が完成した流れ。",
      causalityNote: "信長・秀吉・家康はそれぞれ異なる政策を進めましたが、天下統一から江戸幕府の成立へと歴史のバトンを受け継ぎました。"
    },
    {
      id: "sea_knowledge_tech",
      name: "海を渡った知識と技術",
      eraHint: "戦国〜江戸",
      points: 14,
      groupALabel: "南蛮との出会い",
      groupAIds: ["fig_xavier", "rel_nanban", "rel_teppo"],
      groupBLabel: "蘭学と西洋科学",
      groupBIds: ["fig_genpaku", "rel_rangaku", "rel_kaitai", "rel_ryotaku"],
      description: "戦国時代の南蛮貿易で伝わった西洋の文物から、江戸時代にオランダ語を通じて学んだ蘭学・『解体新書』へ。海をこえて届いた知識の系譜。",
      causalityNote: "南蛮貿易と蘭学は鎖国をはさんで別の時代に広がりましたが、どちらも海をこえて西洋の知識・技術を学んだ交流の歴史です。"
    },
    {
      id: "books_chain",
      name: "書物から広がる知の連鎖",
      eraHint: "古代〜明治",
      points: 14,
      groupALabel: "古典・江戸の名著",
      groupAIds: ["rel_kojiki", "rel_genji", "rel_kaitai", "rel_okunohosomichi"],
      groupBLabel: "近代の学びへ",
      groupBIds: ["fig_fukuzawa", "rel_gakumon", "rel_bunmei"],
      description: "『古事記』『源氏物語』『解体新書』などの書物が時代をこえて読み継がれ、明治の『学問のすゝめ』や文明開化の学びへと広がった知の連鎖。",
      causalityNote: "それぞれの書物は異なる時代に書かれましたが、「文字と本によって知識や心を広める」という日本の学問文化の流れを共有しています。"
    },
    {
      id: "edo_travel_art",
      name: "街道の旅と風景の発見",
      eraHint: "戦国・江戸",
      points: 14,
      groupALabel: "旅と街道の文化",
      groupAIds: ["fig_basho", "rel_sankin", "rel_okunohosomichi", "rel_tabigasa"],
      groupBLabel: "風景画と全国測量",
      groupBIds: ["fig_hiroshige", "fig_hokusai", "fig_ino", "rel_tokaido53", "rel_fugaku", "rel_inozu"],
      description: "参勤交代で街道が整った江戸時代、松尾芭蕉の旅から、広重・北斎の浮世絵風景画、伊能忠敬の全国測量へと広がった「日本を見つめる目」。",
      causalityNote: "俳諧・浮世絵・測量は別々の分野ですが、江戸時代の平和と街道の整備を背景に生まれた旅と地理への関心が共通しています。"
    },
    {
      id: "bakumatsu_meiji_bridge",
      name: "幕末から明治への架け橋",
      eraHint: "開国・明治",
      points: 14,
      groupALabel: "開国と幕末の転換",
      groupAIds: ["fig_perry", "fig_katsu", "fig_ryoma", "rel_kurofune", "rel_taisei", "rel_muketsu"],
      groupBLabel: "明治新政府の出発",
      groupBIds: ["fig_saigo", "fig_okubo", "fig_kido", "fig_meiji", "rel_gokajo", "rel_haihan", "rel_meijiishin"],
      description: "黒船来航・大政奉還・江戸城無血開城を経て、五箇条の御誓文と廃藩置県で新しい明治の世が動き出した激動の架け橋。",
      causalityNote: "開国から大政奉還・無血開城・明治維新へと続く一連の出来事によって、江戸幕府から近代国家への移行が進みました。"
    },
    {
      id: "constitution_parliament",
      name: "民の声から憲法・国会へ",
      eraHint: "開国・明治",
      points: 14,
      groupALabel: "自由民権のうねり",
      groupAIds: ["fig_itagaki", "fig_okuma", "rel_minken", "rel_gokajo"],
      groupBLabel: "立憲国家の完成",
      groupBIds: ["fig_ito", "fig_meiji", "rel_meijikenpo", "rel_naikaku", "rel_kokkai"],
      description: "板垣退助・大隈重信らの自由民権運動が、伊藤博文らによる内閣制度・大日本帝国憲法・帝国議会の開設へと実を結んだ近代政治の歩み。",
      causalityNote: "政府側と民権派は対立する場面もありましたが、国民が政治に参加する憲法と国会のしくみづくりで深く関わっています。"
    },
    {
      id: "treaty_equality",
      name: "不平等条約から対等外交へ",
      eraHint: "開国・明治",
      points: 14,
      groupALabel: "開国と条約の始まり",
      groupAIds: ["fig_perry", "rel_washin", "rel_kaikoku", "rel_iwakura"],
      groupBLabel: "条約改正の達成",
      groupBIds: ["fig_mutsu", "fig_komura", "rel_treaty_rev", "rel_portsmouth"],
      description: "ペリー来航・日米和親条約に始まった不平等条約の課題を、岩倉使節団の交渉を経て陸奥宗光・小村寿太郎が改正へ導いた外交の軌跡。",
      causalityNote: "幕末の開国で生じた不平等条約の解消が明治外交の大きな目標となり、領事裁判権撤廃・関税自主権回復へとつながりました。"
    },
    {
      id: "science_to_world",
      name: "蘭学から世界の医学・科学へ",
      eraHint: "江戸〜明治",
      points: 14,
      groupALabel: "江戸の医学と測量",
      groupAIds: ["fig_genpaku", "fig_ino", "rel_kaitai", "rel_sokuryo", "rel_inozu"],
      groupBLabel: "世界へ挑む近代医学",
      groupBIds: ["fig_noguchi", "rel_saikingaku"],
      description: "杉田玄白の『解体新書』や伊能忠敬の精密な測量に芽生えた実証の精神が、明治の細菌学者・野口英世の世界的な医学研究へとつながった科学の系譜。",
      causalityNote: "江戸の蘭学・測量と明治の細菌学は時代が異なりますが、観察と実験で真実を確かめる近代科学の歩みとして結ばれています。"
    }
  ];
  var THEME_BY_ID = Object.fromEntries(
    HISTORICAL_THEMES.map((t) => [t.id, t])
  );
  var CARD_THEMES_MAP = {};
  for (const theme of HISTORICAL_THEMES) {
    for (const cid of theme.cardIds) {
      if (!CARD_THEMES_MAP[cid]) {
        CARD_THEMES_MAP[cid] = [];
      }
      if (!CARD_THEMES_MAP[cid].includes(theme.id)) {
        CARD_THEMES_MAP[cid].push(theme.id);
      }
    }
  }
  var CARD_COMBOS_MAP = {};
  for (const combo of SPECIAL_CONNECTION_COMBOS) {
    const allIds = Array.from(/* @__PURE__ */ new Set([...combo.groupAIds, ...combo.groupBIds]));
    for (const cid of allIds) {
      if (!CARD_COMBOS_MAP[cid]) {
        CARD_COMBOS_MAP[cid] = [];
      }
      CARD_COMBOS_MAP[cid].push(combo);
    }
  }
  function getCardThemes(cardId) {
    const ids = CARD_THEMES_MAP[cardId] ?? [];
    return ids.map((id) => THEME_BY_ID[id]).filter(Boolean);
  }
  function getCardSpecialCombos(cardId) {
    return CARD_COMBOS_MAP[cardId] ?? [];
  }
  function areInSameSpecialCombo(aId, bId) {
    if (aId === bId) return false;
    const combosA = CARD_COMBOS_MAP[aId];
    if (!combosA || combosA.length === 0) return false;
    return combosA.some(
      (combo) => combo.groupAIds.includes(aId) && combo.groupBIds.includes(bId) || combo.groupBIds.includes(aId) && combo.groupAIds.includes(bId)
    );
  }

  // src/data/cards.ts
  var ERAS = {
    ancient: {
      id: "ancient",
      order: 0,
      name: "古代の日本",
      shortName: "古代",
      color: "#c94c2c",
      accent: "#f5b971",
      badgeBg: "#7a2515"
    },
    nara_heian: {
      id: "nara_heian",
      order: 1,
      name: "奈良・平安",
      shortName: "奈良平安",
      color: "#8e3b8e",
      accent: "#e5a9e5",
      badgeBg: "#531f57"
    },
    kamakura_muromachi: {
      id: "kamakura_muromachi",
      order: 2,
      name: "鎌倉・室町",
      shortName: "鎌倉室町",
      color: "#2d6a4f",
      accent: "#95d5b2",
      badgeBg: "#1b4332"
    },
    sengoku_edo: {
      id: "sengoku_edo",
      order: 3,
      name: "戦国・江戸",
      shortName: "戦国江戸",
      color: "#b57b17",
      accent: "#ffd166",
      badgeBg: "#6b4508"
    },
    meiji: {
      id: "meiji",
      order: 4,
      name: "開国・明治",
      shortName: "開国明治",
      color: "#255c8a",
      accent: "#90cdf4",
      badgeBg: "#163856"
    }
  };
  var ERA_LIST = [
    ERAS.ancient,
    ERAS.nara_heian,
    ERAS.kamakura_muromachi,
    ERAS.sengoku_edo,
    ERAS.meiji
  ];
  var CURRICULUM_TIERS = {
    elementary: {
      id: "elementary",
      label: "小学校必須 (42人)",
      shortLabel: "小6必須",
      color: "#fff8e7",
      bg: "#b83227"
    },
    extension: {
      id: "extension",
      label: "発展・教科書 (18人)",
      shortLabel: "発展・中学",
      color: "#fff8e7",
      bg: "#2b5b84"
    }
  };
  var CATEGORIES = {
    event: { id: "event", name: "出来事", icon: "⚔️", color: "#c53030" },
    politics: { id: "politics", name: "政治・制度", icon: "⚖️", color: "#2f855a" },
    heritage: { id: "heritage", name: "建物・文化財", icon: "🏯", color: "#8d5524" },
    work: { id: "work", name: "書物・作品", icon: "📜", color: "#b83280" },
    tool: { id: "tool", name: "道具・技術", icon: "🏺", color: "#2b6cb0" },
    diplomacy: { id: "diplomacy", name: "貿易・外交", icon: "⛵", color: "#0f766e" },
    thought: { id: "thought", name: "学問・思想", icon: "📖", color: "#6b46c1" }
  };
  var CARD_ATTRIBUTES = {
    person: {
      id: "person",
      shortLabel: "人",
      name: "人物",
      detail: "歴史上の人物",
      color: "#fff9eb",
      bg: "#b45309",
      border: "#fde68a"
    },
    politics: {
      id: "politics",
      shortLabel: "政",
      name: "政治・制度",
      detail: "政治・制度・政策",
      color: "#f0fdf4",
      bg: "#166534",
      border: "#86efac"
    },
    culture: {
      id: "culture",
      shortLabel: "文",
      name: "文化・学問",
      detail: "文化・学問・建造物・道具",
      color: "#fff8ee",
      bg: "#6d2885",
      border: "#e5b8ff"
    },
    battle: {
      id: "battle",
      shortLabel: "戦",
      name: "戦争・事件",
      detail: "戦争・合戦・歴史的事件",
      color: "#fff5f5",
      bg: "#b42318",
      border: "#fca5a5"
    }
  };
  var RELATED_ATTRIBUTES = {
    culture: CARD_ATTRIBUTES.culture,
    battle: CARD_ATTRIBUTES.battle,
    politics: CARD_ATTRIBUTES.politics
  };
  var ELEMENTARY_FIGURES = [
    // --- 古代 (5人) ---
    {
      id: "fig_himiko",
      name: "卑弥呼",
      reading: "ひみこ",
      kind: "figure",
      era: "ancient",
      curriculumTier: "elementary",
      linkedIds: ["rel_kinin", "rel_gishiwajinden", "rel_dokyo", "rel_magatama", "fig_wakatakeru", "fig_nintoku"],
      imagePath: "assets/cards/fig_himiko.png",
      learningAxis: "邪馬台国・魏志倭人伝・金印",
      description: "弥生時代後期に邪馬台国を治めたとされる女王。中国の魏に使いを送り、親魏倭王の称号と銅鏡を贈られたと『魏志倭人伝』に記されている。"
    },
    {
      id: "fig_shotoku",
      name: "聖徳太子",
      reading: "しょうとくたいし",
      kind: "figure",
      era: "ancient",
      curriculumTier: "elementary",
      linkedIds: ["rel_kani12", "rel_kenpo17", "rel_horyuji", "rel_kenzuishi", "fig_imoko", "fig_nakanooe"],
      imagePath: "assets/cards/fig_shotoku.png",
      learningAxis: "冠位十二階・十七条の憲法・法隆寺",
      description: "推古天皇の摂政として政治を進めたとされる（厩戸王）。冠位十二階や十七条の憲法を定め、遣隋使を派遣して大陸の文化や仏教を取り入れたと伝わる。"
    },
    {
      id: "fig_imoko",
      name: "小野妹子",
      reading: "おののいもこ",
      kind: "figure",
      era: "ancient",
      curriculumTier: "elementary",
      linkedIds: ["rel_kenzuishi", "rel_horyuji", "rel_kani12", "rel_kenpo17", "fig_shotoku"],
      imagePath: "assets/cards/fig_imoko.png",
      learningAxis: "遣隋使・隋・対等な外交",
      description: "聖徳太子の命を受け、607年に遣隋使として中国の隋へ渡った外交官。対等な外交を目指し、大陸の進んだ文化や制度を日本へ伝える架け橋となった。"
    },
    {
      id: "fig_nakanooe",
      name: "中大兄皇子",
      reading: "なかのおおえのおうじ",
      kind: "figure",
      era: "ancient",
      curriculumTier: "elementary",
      linkedIds: ["rel_taika", "rel_kamatari", "rel_kochikomin", "rel_jinshin", "fig_kamatari", "fig_shotoku"],
      imagePath: "assets/cards/fig_nakanooe.png",
      learningAxis: "大化の改新・乙巳の変・天智天皇",
      description: "中臣鎌足と協力して蘇我氏を倒し、大化の改新を進めた皇子（のちの天智天皇）。公地公民の原則など、天皇中心の国づくりを進めた。"
    },
    {
      id: "fig_kamatari",
      name: "中臣鎌足",
      reading: "なかとみのかまたり",
      kind: "figure",
      era: "ancient",
      curriculumTier: "elementary",
      linkedIds: ["rel_taika", "rel_kamatari", "rel_kochikomin", "rel_taihoritsuryo", "fig_nakanooe", "fig_michinaga"],
      imagePath: "assets/cards/fig_kamatari.png",
      learningAxis: "大化の改新・藤原氏・藤原姓",
      description: "中大兄皇子とともに蘇我氏を倒し、大化の改新を支えた政治家。のちに天智天皇から「藤原」の姓を賜り、長く朝廷を支える藤原氏の祖となった。"
    },
    // --- 奈良・平安 (7人) ---
    {
      id: "fig_shomu",
      name: "聖武天皇",
      reading: "しょうむてんのう",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_todaiji", "rel_daibutsu", "rel_kokubunji", "rel_heijokyo", "fig_gyoki", "fig_ganjin", "fig_unkei"],
      imagePath: "assets/cards/fig_shomu.png",
      learningAxis: "東大寺・奈良の大仏・国分寺",
      description: "飢饉や疫病から国を安定させるため、仏教の力に頼って全国に国分寺・国分尼寺を建て、都の東大寺に奈良の大仏を造立した天皇。"
    },
    {
      id: "fig_gyoki",
      name: "行基",
      reading: "ぎょうき",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_todaiji", "rel_daibutsu", "rel_tameike", "rel_hashi", "fig_shomu"],
      imagePath: "assets/cards/fig_gyoki.png",
      learningAxis: "奈良の大仏・東大寺・民衆への布教",
      description: "人々に仏教を広めながら、ため池や橋づくりなど暮らしを支える社会事業を行った僧。聖武天皇に招かれ、奈良の大仏造立に力を尽くした。"
    },
    {
      id: "fig_ganjin",
      name: "鑑真",
      reading: "がんじん",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_toshodaiji", "rel_kairitsu", "rel_kentoshi", "rel_ganjinzo", "fig_shomu"],
      imagePath: "assets/cards/fig_ganjin.png",
      learningAxis: "唐招提寺・戒律・唐からの渡来",
      description: "正しい仏教の戒律を伝えるため、5度の失敗と失明という苦難を乗り越えて唐から来日した高僧。奈良に唐招提寺を建立した。"
    },
    {
      id: "fig_michinaga",
      name: "藤原道長",
      reading: "ふじわらのみちなが",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_sekkan", "rel_konoyoba", "rel_heiankyo", "rel_heiankyutei", "fig_kamatari", "fig_murasaki", "fig_michizane"],
      imagePath: "assets/cards/fig_michinaga.png",
      learningAxis: "摂関政治・藤原氏・この世をば",
      description: "娘たちを天皇のきさきにして摂関政治の絶頂期を築いた貴族。娘の彰子には紫式部が仕え、華やかな平安貴族文化が栄えた。"
    },
    {
      id: "fig_murasaki",
      name: "紫式部",
      reading: "むらさきしきぶ",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_genji", "rel_kanamoji", "rel_heiankyutei", "rel_junihitoe", "fig_michinaga", "fig_seishonagon", "fig_norinaga"],
      imagePath: "assets/cards/fig_murasaki.png",
      learningAxis: "源氏物語・平安時代の貴族・かな文字",
      description: "藤原道長の娘・彰子に仕えた女房で、かな文字を用いて長編物語『源氏物語』を著した。『紫式部日記』には当時の宮廷生活が記されている。"
    },
    {
      id: "fig_seishonagon",
      name: "清少納言",
      reading: "せいしょうなごん",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_makura", "rel_kanamoji", "rel_heiankyutei", "rel_okashi", "fig_murasaki"],
      imagePath: "assets/cards/fig_seishonagon.png",
      learningAxis: "枕草子・平安時代の貴族・かな文字",
      description: "一条天皇の皇后・定子に仕えた女房。四季の移ろいや宮廷の出来事を「をかし」の美意識でつづった随筆『枕草子』を著した。"
    },
    {
      id: "fig_kiyomori",
      name: "平清盛",
      reading: "たいらのきよもり",
      kind: "figure",
      era: "nara_heian",
      curriculumTier: "elementary",
      linkedIds: ["rel_itsukushima", "rel_bushi_rise", "rel_genpei", "rel_heiankyutei", "fig_yoshiie", "fig_yoritomo", "fig_yoshitsune"],
      imagePath: "assets/cards/fig_kiyomori.png",
      learningAxis: "平氏・日宋貿易・厳島神社",
      description: "武士として初めて太政大臣となり平氏政権を築いた人物。大輪田泊を整備して日宋貿易を盛んにし、海上に美しい厳島神社を造営した。"
    },
    // --- 鎌倉・室町 (6人) ---
    {
      id: "fig_yoritomo",
      name: "源頼朝",
      reading: "みなもとのよりとも",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_kamakurabakufu", "rel_gokenin", "rel_shugojito", "rel_samuraidokoro", "fig_yoshitsune", "fig_masako", "fig_tokimune", "fig_kiyomori"],
      imagePath: "assets/cards/fig_yoritomo.png",
      learningAxis: "鎌倉幕府・御恩と奉公・守護と地頭",
      description: "平氏を滅ぼして鎌倉に武家政権（鎌倉幕府）を開き、のちに征夷大将軍となった武将。侍所を置き、守護・地頭や御家人との主従関係を築いた。"
    },
    {
      id: "fig_yoshitsune",
      name: "源義経",
      reading: "みなもとのよしつね",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_genpei", "rel_benkei", "rel_kamakurabakufu", "rel_bushi_rise", "fig_yoritomo", "fig_kiyomori"],
      imagePath: "assets/cards/fig_yoshitsune.png",
      learningAxis: "壇ノ浦の戦い・一ノ谷の戦い・弁慶",
      description: "兄・源頼朝を助けて一ノ谷・屋島・壇ノ浦の戦いで平氏を破った天才武将。武蔵坊弁慶との物語や悲劇の最期で長く語り継がれている。"
    },
    {
      id: "fig_tokimune",
      name: "北条時宗",
      reading: "ほうじょうときむね",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_genko", "rel_mokoemaki", "rel_borui", "rel_kamakurabakufu", "fig_yoritomo", "fig_masako", "fig_nichiren"],
      imagePath: "assets/cards/fig_tokimune.png",
      learningAxis: "元寇・文永の役・弘安の役",
      description: "鎌倉幕府の執権として、二度にわたる元（モンゴル帝国）の襲来「元寇」に立ち向かい、博多湾の防塁築造などの防衛を指揮した。"
    },
    {
      id: "fig_yoshimitsu",
      name: "足利義満",
      reading: "あしかがよしみつ",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_kinkaku", "rel_kango", "rel_nichimin", "rel_kitayama", "fig_takauji", "fig_yoshimasa", "fig_sesshu", "fig_zeami"],
      imagePath: "assets/cards/fig_yoshimitsu.png",
      learningAxis: "金閣・勘合貿易・北山文化",
      description: "室町幕府の3代将軍。南北朝を統一し、勘合を用いた日明貿易で大きな利益を上げた。京都に金閣を建て、華やかな北山文化を育んだ。"
    },
    {
      id: "fig_yoshimasa",
      name: "足利義政",
      reading: "あしかがよしまさ",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_ginkaku", "rel_onin", "rel_muromachibakufu", "rel_suibokuga", "fig_yoshimitsu", "fig_sesshu", "fig_zeami"],
      imagePath: "assets/cards/fig_yoshimasa.png",
      learningAxis: "銀閣・東山文化・書院造",
      description: "室町幕府8代将軍。跡継ぎ争いから応仁の乱が起きた一方、京都の東山に銀閣を建て、わび・さびや書院造など現代にも通じる東山文化を育んだ。"
    },
    {
      id: "fig_sesshu",
      name: "雪舟",
      reading: "せっしゅう",
      kind: "figure",
      era: "kamakura_muromachi",
      curriculumTier: "elementary",
      linkedIds: ["rel_suibokuga", "rel_amanohashidate", "rel_sansuiga", "rel_nichimin", "fig_yoshimitsu", "fig_yoshimasa"],
      imagePath: "assets/cards/fig_sesshu.png",
      learningAxis: "水墨画・天橋立図・明への渡航",
      description: "遣明船（日明貿易の船）に乗って明へ渡り、本場の水墨画を学んだ画僧。日本独自の力強い山水画を大成し、『天橋立図』などを残した。"
    },
    // --- 戦国・江戸 (10人) ---
    {
      id: "fig_xavier",
      name: "フランシスコ・ザビエル",
      reading: "ふらんしすこ・ざびえる",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_nanban", "rel_teppo", "rel_sakoku", "rel_azuchijo", "fig_nobunaga"],
      imagePath: "assets/cards/fig_xavier.png",
      learningAxis: "キリスト教・鉄砲伝来・南蛮貿易",
      description: "1549年に鹿児島へ上陸し、日本に初めてキリスト教を伝えたイエズス会の宣教師。ヨーロッパの学問や文化を伝える南蛮貿易のきっかけにもなった。"
    },
    {
      id: "fig_nobunaga",
      name: "織田信長",
      reading: "おだのぶなが",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_azuchijo", "rel_rakuichi", "rel_teppo", "rel_nagashino", "fig_xavier", "fig_mitsuhide", "fig_hideyoshi", "fig_ieyasu"],
      imagePath: "assets/cards/fig_nobunaga.png",
      learningAxis: "安土城・楽市楽座・長篠の戦い",
      description: "長篠の戦いで鉄砲を巧みに活用し、天下統一へ大きく前進した戦国武将。楽市・楽座で商業を活性化させ、壮大な安土城を築いた。"
    },
    {
      id: "fig_hideyoshi",
      name: "豊臣秀吉",
      reading: "とよとみひでよし",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_osakajo", "rel_kenchi", "rel_katanagari", "rel_honnoji", "fig_nobunaga", "fig_mitsuhide", "fig_ieyasu"],
      imagePath: "assets/cards/fig_hideyoshi.png",
      learningAxis: "刀狩・太閤検地・大阪城",
      description: "織田信長のあとを継いで全国統一を成し遂げた武将。大阪城を築き、太閤検地と刀狩によって武士と農民の身分をはっきり分けた。"
    },
    {
      id: "fig_ieyasu",
      name: "徳川家康",
      reading: "とくがわいえやす",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_edobakufu", "rel_sekigahara", "rel_kyoho", "rel_toshogu", "fig_nobunaga", "fig_hideyoshi", "fig_iemitsu", "fig_yoshimune"],
      imagePath: "assets/cards/fig_ieyasu.png",
      learningAxis: "関ヶ原の戦い・江戸幕府・征夷大将軍",
      description: "関ヶ原の戦いに勝利して江戸幕府を開き、大坂の陣で豊臣氏を滅ぼして約260年続く泰平の世の礎を築いた初代将軍。"
    },
    {
      id: "fig_iemitsu",
      name: "徳川家光",
      reading: "とくがわいえみつ",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_sankin", "rel_sakoku", "rel_goningumi", "rel_toshogu", "fig_ieyasu", "fig_perry"],
      imagePath: "assets/cards/fig_iemitsu.png",
      learningAxis: "参勤交代・鎖国政策・江戸幕府の支配",
      description: "江戸幕府3代将軍。参勤交代の制度化や鎖国体制の完成によって幕府の支配を揺るぎないものにし、祖父・家康をまつる日光東照宮を大改築した。"
    },
    {
      id: "fig_chikamatsu",
      name: "近松門左衛門",
      reading: "ちかまつもんざえもん",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_joruri", "rel_edobakufu", "rel_haiku", "rel_ukiyoe", "fig_basho"],
      imagePath: "assets/cards/fig_chikamatsu.png",
      learningAxis: "人形浄瑠璃・曽根崎心中・元禄文化",
      description: "江戸時代の元禄文化を代表する脚本家。町人の恋や人情を描いた『曽根崎心中』など、人形浄瑠璃や歌舞伎の名作を数多く生み出した。"
    },
    {
      id: "fig_hiroshige",
      name: "歌川広重",
      reading: "うたがわひろしげ",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_tokaido53", "rel_ukiyoe", "rel_sankin", "rel_tabigasa", "fig_hokusai", "fig_basho"],
      imagePath: "assets/cards/fig_hiroshige.png",
      learningAxis: "東海道五十三次・浮世絵・江戸の旅",
      description: "雨・雪・夕暮れなど日本の四季の情緒を美しく描いた浮世絵師。江戸から京都までの宿場を描いた『東海道五十三次』で旅ブームを盛り上げた。"
    },
    {
      id: "fig_norinaga",
      name: "本居宣長",
      reading: "もとおりのりなが",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_kokugaku", "rel_kojiki", "rel_genji", "rel_edobakufu", "fig_genpaku", "fig_murasaki"],
      imagePath: "assets/cards/fig_norinaga.png",
      learningAxis: "国学・古事記伝・古事記",
      description: "日本の古典を実証的に研究する「国学」を大成した学者。35年かけて『古事記伝』を完成させ、『源氏物語』の美意識「もののあはれ」を解き明かした。"
    },
    {
      id: "fig_genpaku",
      name: "杉田玄白",
      reading: "すぎたげんぱく",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_kaitai", "rel_saikingaku", "rel_ryotaku", "rel_rangaku", "fig_norinaga", "fig_ino", "fig_tanuma", "fig_noguchi"],
      imagePath: "assets/cards/fig_genpaku.png",
      learningAxis: "解体新書・蘭学・前野良沢",
      description: "前野良沢らとともにオランダ語の医学書『ターヘル・アナトミア』を苦労して翻訳し、『解体新書』を出版。蘭学の発展のきっかけをつくった。"
    },
    {
      id: "fig_ino",
      name: "伊能忠敬",
      reading: "いのうただたか",
      kind: "figure",
      era: "sengoku_edo",
      curriculumTier: "elementary",
      linkedIds: ["rel_inozu", "rel_sokuryo", "rel_rangaku", "rel_tabigasa", "fig_genpaku", "fig_basho"],
      imagePath: "assets/cards/fig_ino.png",
      learningAxis: "伊能図・測量器具・日本全国の測量",
      description: "50歳を過ぎてから天文学・測量を学び、測量器具を携えて蝦夷地から日本全国を歩いて測量。驚くほど正確な日本地図「伊能図」のもとを作り上げた。"
    },
    // --- 幕末・明治 (14人) ---
    {
      id: "fig_perry",
      name: "ペリー",
      reading: "ぺりー",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_kurofune", "rel_washin", "rel_kaikoku", "rel_sakoku", "fig_katsu", "fig_ryoma"],
      imagePath: "assets/cards/fig_perry.png",
      learningAxis: "黒船・日米和親条約・開国",
      description: "1853年に蒸気軍艦「黒船」を率いて浦賀に来航したアメリカ東インド艦隊司令長官。翌年、日米和親条約を結び、日本の開国のきっかけとなった。"
    },
    {
      id: "fig_katsu",
      name: "勝海舟",
      reading: "かつかいしゅう",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_muketsu", "rel_kaikoku", "rel_edobakufu", "rel_taisei", "fig_saigo", "fig_ryoma", "fig_fukuzawa"],
      imagePath: "assets/cards/fig_katsu.png",
      learningAxis: "江戸城無血開城・咸臨丸・幕末の政治",
      description: "咸臨丸で太平洋を横断した幕末の海軍奉行。戊辰戦争の危機に際し、西郷隆盛と会談して「江戸城無血開城」を実現し、江戸の町を戦火から救った。"
    },
    {
      id: "fig_saigo",
      name: "西郷隆盛",
      reading: "さいごうたかもり",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_saccho", "rel_meijiishin", "rel_muketsu", "rel_seinan", "fig_katsu", "fig_okubo", "fig_kido", "fig_ryoma"],
      imagePath: "assets/cards/fig_saigo.png",
      learningAxis: "薩長同盟・明治維新・西南戦争",
      description: "薩摩藩の中心として薩長同盟・江戸城無血開城・明治維新を成し遂げた英雄。のちに政府の方針と対立し、最後の内戦「西南戦争」で命を落とした。"
    },
    {
      id: "fig_okubo",
      name: "大久保利通",
      reading: "おおくぼとしみち",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_haihan", "rel_shokusan", "rel_iwakura", "rel_meijiishin", "fig_saigo", "fig_kido", "fig_ito", "fig_shibusawa"],
      imagePath: "assets/cards/fig_okubo.png",
      learningAxis: "廃藩置県・殖産興業・岩倉使節団",
      description: "明治政府の中心として廃藩置県を断行し、岩倉使節団で欧米を視察。富岡製糸場など近代産業を育てる「殖産興業」を力強く進めた。"
    },
    {
      id: "fig_kido",
      name: "木戸孝允",
      reading: "きどたかよし",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_saccho", "rel_gokajo", "rel_haihan", "rel_meijiishin", "fig_saigo", "fig_okubo", "fig_ryoma", "fig_meiji"],
      imagePath: "assets/cards/fig_kido.png",
      learningAxis: "薩長同盟・五箇条の御誓文・明治維新",
      description: "長州藩の中心（桂小五郎）として薩長同盟を結び、明治維新を推進。新政府の方針「五箇条の御誓文」の起草や版籍奉還・廃藩置県に尽くした。"
    },
    {
      id: "fig_meiji",
      name: "明治天皇",
      reading: "めいじてんのう",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_meijiishin", "rel_gokajo", "rel_meijikenpo", "rel_bunmei", "fig_kido", "fig_ito", "fig_saigo", "fig_togo"],
      imagePath: "assets/cards/fig_meiji.png",
      learningAxis: "大日本帝国憲法・明治維新・文明開化",
      description: "江戸から東京へ都を移し、五箇条の御誓文・大日本帝国憲法の発布など、日本の近代化と文明開化の時代を象徴した明治時代の天皇。"
    },
    {
      id: "fig_fukuzawa",
      name: "福沢諭吉",
      reading: "ふくざわゆきち",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_gakumon", "rel_bunmei", "rel_rangaku", "rel_muketsu", "fig_ito", "fig_okuma", "fig_katsu", "fig_noguchi"],
      imagePath: "assets/cards/fig_fukuzawa.png",
      learningAxis: "学問のすゝめ・慶應義塾・文明開化",
      description: "蘭学や英学を学び、慶應義塾を創設した思想家・教育者。『学問のすゝめ』で人々の平等と学びの大切さを説き、文明開化をけん引した。"
    },
    {
      id: "fig_okuma",
      name: "大隈重信",
      reading: "おおくましげのぶ",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_minken", "rel_kokkai", "rel_naikaku", "rel_bunmei", "fig_itagaki", "fig_ito", "fig_fukuzawa"],
      imagePath: "assets/cards/fig_okuma.png",
      learningAxis: "早稲田大学・立憲改進党・内閣制度",
      description: "早い時期の国会開設を訴えて立憲改進党を結成し、のちに内閣総理大臣も務めた政治家。東京専門学校（現在の早稲田大学）を創立した。"
    },
    {
      id: "fig_itagaki",
      name: "板垣退助",
      reading: "いたがきたいすけ",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_minken", "rel_kokkai", "rel_meijikenpo", "rel_gokajo", "fig_okuma", "fig_ito"],
      imagePath: "assets/cards/fig_itagaki.png",
      learningAxis: "自由民権運動・国会開設運動・自由党",
      description: "民撰議院設立建白書を提出し、国民が参加する国会開設を求める「自由民権運動」を広げた政治家。日本初の本格的な政党「自由党」を結成した。"
    },
    {
      id: "fig_ito",
      name: "伊藤博文",
      reading: "いとうひろぶみ",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_meijikenpo", "rel_naikaku", "rel_kokkai", "rel_iwakura", "fig_meiji", "fig_okubo", "fig_okuma", "fig_itagaki", "fig_fukuzawa"],
      imagePath: "assets/cards/fig_ito.png",
      learningAxis: "初代内閣総理大臣・大日本帝国憲法・帝国議会",
      description: "欧米の憲法を調査したのち、内閣制度を創設して日本の初代内閣総理大臣となった政治家。大日本帝国憲法の制定と国会開設を中心となって進めた。"
    },
    {
      id: "fig_mutsu",
      name: "陸奥宗光",
      reading: "むつむねみつ",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_treaty_rev", "rel_portsmouth", "rel_meijikenpo", "rel_iwakura", "fig_komura", "fig_ito"],
      imagePath: "assets/cards/fig_mutsu.png",
      learningAxis: "不平等条約・領事裁判権・日英通商航海条約",
      description: "明治政府の外務大臣として粘り強い外交交渉を進め、1894年にイギリスと日英通商航海条約を結んで「領事裁判権」の撤廃に成功した外交官。"
    },
    {
      id: "fig_togo",
      name: "東郷平八郎",
      reading: "とうごうへいはちろう",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_nichiro", "rel_portsmouth", "rel_kurofune", "rel_meijiishin", "fig_komura", "fig_meiji"],
      imagePath: "assets/cards/fig_togo.png",
      learningAxis: "日露戦争・日本海海戦・連合艦隊",
      description: "日露戦争で連合艦隊司令長官を務め、1905年の日本海海戦でロシアのバルチック艦隊を破った海軍軍人。講和への大きな転機となった。"
    },
    {
      id: "fig_komura",
      name: "小村寿太郎",
      reading: "こむらじゅたろう",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_portsmouth", "rel_treaty_rev", "rel_nichiro", "rel_naikaku", "fig_mutsu", "fig_togo"],
      imagePath: "assets/cards/fig_komura.png",
      learningAxis: "ポーツマス条約・関税自主権・条約改正",
      description: "日露戦争後のポーツマス条約で全権として講和を結び、1911年には念願の「関税自主権」を回復して不平等条約の改正を成し遂げた外交官。"
    },
    {
      id: "fig_noguchi",
      name: "野口英世",
      reading: "のぐちひでよ",
      kind: "figure",
      era: "meiji",
      curriculumTier: "elementary",
      linkedIds: ["rel_saikingaku", "rel_bunmei", "rel_gakumon", "rel_kaitai", "fig_genpaku", "fig_fukuzawa"],
      imagePath: "assets/cards/fig_noguchi.png",
      learningAxis: "細菌学・黄熱病研究・医学研究",
      description: "幼い頃の左手のやけどを乗り越えて医学を志し、アメリカやアフリカで感染症・黄熱病の研究に命を捧げた世界的細菌学者。"
    }
  ];
  var BASE_RELATED_CARDS = [
    // --- 古代 ---
    {
      id: "rel_dokyo",
      name: "銅鏡",
      reading: "どうきょう",
      kind: "related",
      era: "ancient",
      category: "tool",
      linkedIds: ["fig_himiko", "fig_nintoku"],
      imagePath: "assets/cards/rel_dokyo.png",
      learningAxis: "弥生時代・魏との交流",
      description: "青銅で造られた鏡。『魏志倭人伝』には、魏の皇帝から卑弥呼へ100枚の銅鏡が贈られたと記されている。"
    },
    {
      id: "rel_magatama",
      name: "勾玉",
      reading: "まがたま",
      kind: "related",
      era: "ancient",
      category: "tool",
      linkedIds: ["fig_himiko", "fig_nintoku"],
      imagePath: "assets/cards/rel_magatama.png",
      learningAxis: "弥生・古墳時代の装身具",
      description: "ヒスイなどを曲玉形に磨いた古代の装身具。弥生・古墳時代の祭りや王の権威を示す重要資料として各地から出土している。"
    },
    {
      id: "rel_gishiwajinden",
      name: "魏志倭人伝",
      reading: "ぎしわじんでん",
      kind: "related",
      era: "ancient",
      category: "work",
      linkedIds: ["fig_himiko"],
      imagePath: "assets/cards/rel_gishiwajinden.png",
      learningAxis: "中国の歴史書・邪馬台国",
      description: "中国の歴史書『三国志』の一部。当時の日本（倭）の暮らしや、邪馬台国の女王・卑弥呼の様子が記録されている。"
    },
    {
      id: "rel_horyuji",
      name: "法隆寺",
      reading: "ほうりゅうじ",
      kind: "related",
      era: "ancient",
      category: "heritage",
      linkedIds: ["fig_shotoku", "fig_imoko"],
      imagePath: "assets/cards/rel_horyuji.png",
      learningAxis: "飛鳥文化・世界最古級の木造建築",
      description: "聖徳太子ゆかりの寺院として奈良県斑鳩に建てられた。現存する世界最古級の木造建築群として世界遺産に登録されている。"
    },
    {
      id: "rel_kenpo17",
      name: "十七条の憲法",
      reading: "じゅうしちじょうのけんぽう",
      kind: "related",
      era: "ancient",
      category: "politics",
      linkedIds: ["fig_shotoku", "fig_imoko"],
      imagePath: "assets/cards/rel_kenpo17.png",
      learningAxis: "飛鳥時代・役人の心構え",
      description: "604年に聖徳太子が定めたとされる役人の心得。「和を以て貴しとなす」など、天皇中心の協調ある政治を目指した。"
    },
    {
      id: "rel_kani12",
      name: "冠位十二階",
      reading: "かんいじゅうにかい",
      kind: "related",
      era: "ancient",
      category: "politics",
      linkedIds: ["fig_shotoku", "fig_imoko"],
      imagePath: "assets/cards/rel_kani12.png",
      learningAxis: "能力重視の人材登用",
      description: "家柄だけでなく個人の才能や功績によって12段階の位を与え、冠の色で区別した制度。天皇中心の政治の土台となった。"
    },
    {
      id: "rel_kenzuishi",
      name: "遣隋使",
      reading: "けんずいし",
      kind: "related",
      era: "ancient",
      category: "diplomacy",
      linkedIds: ["fig_shotoku", "fig_imoko"],
      imagePath: "assets/cards/rel_kenzuishi.png",
      learningAxis: "大陸との外交・小野妹子",
      description: "中国の隋と対等な外交を結び、進んだ政治制度や仏教文化を学ぶために小野妹子らを派遣した使節団。"
    },
    {
      id: "rel_taika",
      name: "大化の改新",
      reading: "たいかのかいしん",
      kind: "related",
      era: "ancient",
      category: "event",
      linkedIds: ["fig_nakanooe", "fig_kamatari"],
      imagePath: "assets/cards/rel_taika.png",
      learningAxis: "645年・政治改革",
      description: "645年に中大兄皇子と中臣鎌足が蘇我入鹿を倒したことをきっかけに始まった、天皇中心の律令国家づくりへの大改革。"
    },
    {
      id: "rel_kamatari",
      name: "乙巳の変・藤原姓",
      reading: "いっしのへん・ふじわらせい",
      kind: "related",
      era: "ancient",
      category: "event",
      linkedIds: ["fig_nakanooe", "fig_kamatari", "fig_michinaga"],
      imagePath: "assets/cards/rel_kamatari.png",
      learningAxis: "改革の協力者・藤原氏の祖",
      description: "中大兄皇子と中臣鎌足が蘇我氏を倒した乙巳の変の盟約。鎌足はのちに「藤原」の姓を賜り、藤原氏の祖となった。"
    },
    {
      id: "rel_kochikomin",
      name: "公地公民",
      reading: "こうちこうみん",
      kind: "related",
      era: "ancient",
      category: "politics",
      linkedIds: ["fig_nakanooe", "fig_kamatari"],
      imagePath: "assets/cards/rel_kochikomin.png",
      learningAxis: "土地と人々の国家支配",
      description: "豪族が私有していた土地と人々をすべて国家のものとし、戸籍を作って口分田を分け与える律令国家の基本原則。"
    },
    // --- 奈良・平安 ---
    {
      id: "rel_todaiji",
      name: "東大寺",
      reading: "とうだいじ",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_shomu", "fig_gyoki", "fig_unkei"],
      imagePath: "assets/cards/rel_todaiji.png",
      learningAxis: "天平文化・聖武天皇と行基の共通遺産",
      description: "聖武天皇が全国の国分寺の中心として平城京に建てた大寺院。行基も民衆の協力を集めて大仏造立を支え、のちに運慶らが南大門の仁王像を彫った。"
    },
    {
      id: "rel_daibutsu",
      name: "奈良の大仏",
      reading: "ならのだいぶつ",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_shomu", "fig_gyoki", "fig_unkei"],
      imagePath: "assets/cards/rel_daibutsu.png",
      learningAxis: "国家の安定・大仏造立",
      description: "東大寺に安置された高さ約15メートルの金銅盧舎那仏。聖武天皇の発願のもと、行基らの協力によって全国から多くの人々が関わった。"
    },
    {
      id: "rel_kokubunji",
      name: "国分寺・国分尼寺",
      reading: "こくぶんじ・こくぶんにじ",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_shomu"],
      imagePath: "assets/cards/rel_kokubunji.png",
      learningAxis: "鎮護国家の仏教政策",
      description: "仏教の力で国を守るため、聖武天皇が全国の国ごとに建立を命じた官立の寺院と尼寺。"
    },
    {
      id: "rel_tameike",
      name: "ため池",
      reading: "ためいけ",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_gyoki"],
      imagePath: "assets/cards/rel_tameike.png",
      learningAxis: "行基の社会事業・農業振興",
      description: "干ばつから農地を守るため、行基が民衆とともに各地に築いた農業用の貯水池。暮らしを豊かにする土木事業の象徴。"
    },
    {
      id: "rel_hashi",
      name: "橋",
      reading: "はし",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_gyoki"],
      imagePath: "assets/cards/rel_hashi.png",
      learningAxis: "行基の交通整備",
      description: "川を渡る人々の安全と往来のために行基が架けた橋。山崎橋をはじめ多くの橋や宿舎（布施屋）が整備された。"
    },
    {
      id: "rel_toshodaiji",
      name: "唐招提寺",
      reading: "とうしょうだいじ",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_ganjin"],
      imagePath: "assets/cards/rel_toshodaiji.png",
      learningAxis: "天平文化・鑑真が建立した寺",
      description: "来日した鑑真が、仏教の戒律を学ぶ道場として奈良に建立した寺院。金堂は天平時代の建築美を今に伝える。"
    },
    {
      id: "rel_kairitsu",
      name: "仏教の戒律",
      reading: "ぶっきょうのかいりつ",
      kind: "related",
      era: "nara_heian",
      category: "thought",
      linkedIds: ["fig_ganjin", "fig_shinran"],
      imagePath: "assets/cards/rel_kairitsu.png",
      learningAxis: "正式な僧になるための決まり",
      description: "仏教の修行者が守るべき規律。鑑真は東大寺に戒壇を設け、日本に正しい授戒の制度を確立した。"
    },
    {
      id: "rel_ganjinzo",
      name: "鑑真和上坐像",
      reading: "がんじんわじょうざぞう",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_ganjin"],
      imagePath: "assets/cards/rel_ganjinzo.png",
      learningAxis: "脱活乾漆造・日本最古の肖像彫刻",
      description: "失明しながらも来日を果たした鑑真の穏やかな姿を、弟子たちが写し取った国宝の坐像。苦難を乗り越えた信念を今に伝える。"
    },
    {
      id: "rel_sekkan",
      name: "摂関政治",
      reading: "せっかんせいじ",
      kind: "related",
      era: "nara_heian",
      category: "politics",
      linkedIds: ["fig_michinaga", "fig_kamatari"],
      imagePath: "assets/cards/rel_sekkan.png",
      learningAxis: "藤原氏の権力基盤",
      description: "天皇が幼いときは摂政、成人後は関白として政務を補佐し、藤原氏が朝廷の実権を握った平安時代中期の政治のしくみ。"
    },
    {
      id: "rel_konoyoba",
      name: "この世をば",
      reading: "このよをば",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_michinaga"],
      imagePath: "assets/cards/rel_konoyoba.png",
      learningAxis: "望月の歌・藤原氏の栄華",
      description: "「この世をば わが世とぞ思ふ 望月の…」と藤原道長が詠んだ有名な和歌。満月のように欠けることのない繁栄を表している。"
    },
    {
      id: "rel_heiankyutei",
      name: "平安時代の貴族・宮廷",
      reading: "へいあんじだいのきぞく・きゅうてい",
      kind: "related",
      era: "nara_heian",
      category: "heritage",
      linkedIds: ["fig_michinaga", "fig_murasaki", "fig_seishonagon", "fig_kiyomori"],
      imagePath: "assets/cards/rel_heiankyutei.png",
      learningAxis: "国風文化の舞台・宮廷サロン",
      description: "天皇や后、女房たちが教養と美意識を競い合った華やかな宮廷空間。紫式部と清少納言もそれぞれの后のもとで活躍した。"
    },
    {
      id: "rel_genji",
      name: "源氏物語",
      reading: "げんじものがたり",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_murasaki", "fig_norinaga"],
      imagePath: "assets/cards/rel_genji.png",
      learningAxis: "国風文化・世界最古級の長編小説",
      description: "紫式部が全54帖にわたって描いた長編物語。光源氏をはじめとする貴族たちの人間模様や心の機微が繊細につづられている。"
    },
    {
      id: "rel_kanamoji",
      name: "かな文字",
      reading: "かなもじ",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_murasaki", "fig_seishonagon", "fig_michizane"],
      imagePath: "assets/cards/rel_kanamoji.png",
      learningAxis: "日本独自の文字・国風文化",
      description: "漢字をもとに日本で生み出されたひらがな・カタカナ。日本語の繊細な感情を表現できるようになり、物語や和歌が大きく花開いた。"
    },
    {
      id: "rel_junihitoe",
      name: "十二単（平安の装束）",
      reading: "じゅうにひとえ",
      kind: "related",
      era: "nara_heian",
      category: "tool",
      linkedIds: ["fig_murasaki"],
      imagePath: "assets/cards/rel_junihitoe.png",
      learningAxis: "十二単・季節の色彩美",
      description: "季節に合わせて絹の衣を重ね、色の組み合わせ（襲の色目）を楽しんだ女房装束（十二単）。国風文化の美意識を象徴する。"
    },
    {
      id: "rel_makura",
      name: "枕草子",
      reading: "まくらのそうし",
      kind: "related",
      era: "nara_heian",
      category: "work",
      linkedIds: ["fig_seishonagon"],
      imagePath: "assets/cards/rel_makura.png",
      learningAxis: "日本三大随筆・春はあけぼの",
      description: "清少納言が鋭い観察眼で四季の美しさや日常の面白さを書いた随筆。「春はあけぼの」の書き出しで広く親しまれている。"
    },
    {
      id: "rel_okashi",
      name: "をかし（国風の美意識）",
      reading: "をかし",
      kind: "related",
      era: "nara_heian",
      category: "thought",
      linkedIds: ["fig_seishonagon"],
      imagePath: "assets/cards/rel_okashi.png",
      learningAxis: "知的で軽やかな美意識",
      description: "『枕草子』を貫く「趣がある・気が利いている・明るい美しさ」を表す言葉。『源氏物語』の「もののあはれ」とよく対比される。"
    },
    // --- 鎌倉・室町 ---
    {
      id: "rel_kamakurabakufu",
      name: "鎌倉幕府",
      reading: "かまくらばくふ",
      kind: "related",
      era: "kamakura_muromachi",
      category: "politics",
      linkedIds: ["fig_yoritomo", "fig_yoshitsune", "fig_tokimune", "fig_masako", "fig_unkei", "fig_shinran", "fig_nichiren", "fig_takauji"],
      imagePath: "assets/cards/rel_kamakurabakufu.png",
      learningAxis: "日本初の武家政権",
      description: "源頼朝が三方を山、一方を海に囲まれた鎌倉に開いた武士の政権。のちに北条氏が執権として政治を支え、元寇から国を守った。"
    },
    {
      id: "rel_gokenin",
      name: "御恩と奉公（御家人）",
      reading: "ごおんとほうこう",
      kind: "related",
      era: "kamakura_muromachi",
      category: "politics",
      linkedIds: ["fig_yoritomo", "fig_masako", "fig_tokimune"],
      imagePath: "assets/cards/rel_gokenin.png",
      learningAxis: "御恩と奉公・封建制度",
      description: "将軍から領地を保障される「御恩」を受ける代わりに、戦いや警備で「奉公」する主従関係を結んだ鎌倉幕府の武士たち。"
    },
    {
      id: "rel_shugojito",
      name: "守護と地頭",
      reading: "しゅごとじとう",
      kind: "related",
      era: "kamakura_muromachi",
      category: "politics",
      linkedIds: ["fig_yoritomo", "fig_masako", "fig_takauji"],
      imagePath: "assets/cards/rel_shugojito.png",
      learningAxis: "全国支配の役職",
      description: "国ごとの治安維持を担う「守護」と、荘園や公領の年貢徴収・管理を担う「地頭」。頼朝が全国に配置し、武士の支配を広げた。"
    },
    {
      id: "rel_samuraidokoro",
      name: "侍所",
      reading: "さむらいどころ",
      kind: "related",
      era: "kamakura_muromachi",
      category: "heritage",
      linkedIds: ["fig_yoritomo", "fig_yoshiie"],
      imagePath: "assets/cards/rel_samuraidokoro.png",
      learningAxis: "鎌倉幕府の軍事・警察機構",
      description: "源頼朝が御家人を統率し、戦時の指揮や治安維持を行うために設けた鎌倉幕府の中枢機関。政所・問注所と並ぶ重要機構。"
    },
    {
      id: "rel_genko",
      name: "元寇（文永・弘安の役）",
      reading: "げんこう",
      kind: "related",
      era: "kamakura_muromachi",
      category: "event",
      linkedIds: ["fig_tokimune", "fig_nichiren"],
      imagePath: "assets/cards/rel_genko.png",
      learningAxis: "文永の役・弘安の役",
      description: "1274年と1281年に元（モンゴル帝国）と高麗の連合軍が九州北部へ攻め寄せた出来事。執権・北条時宗のもと御家人らが防戦した。"
    },
    {
      id: "rel_mokoemaki",
      name: "蒙古襲来絵詞",
      reading: "もうこしゅうらいえことば",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_tokimune"],
      imagePath: "assets/cards/rel_mokoemaki.png",
      learningAxis: "元寇を伝える歴史絵巻",
      description: "元寇で戦った御家人・竹崎季長が自らの活躍と恩賞を願って描かせた絵巻。集団戦法や火薬兵器「てつはう」の様子がわかる。"
    },
    {
      id: "rel_borui",
      name: "博多湾の防塁",
      reading: "はかたわんのぼうるい",
      kind: "related",
      era: "kamakura_muromachi",
      category: "heritage",
      linkedIds: ["fig_tokimune"],
      imagePath: "assets/cards/rel_borui.png",
      learningAxis: "二度目の襲来に備えた石垣",
      description: "文永の役のあと、北条時宗の命で九州の御家人らが博多湾沿岸約20kmに築いた石の防壁。弘安の役で元軍の上陸を阻んだ。"
    },
    {
      id: "rel_kinkaku",
      name: "金閣",
      reading: "きんかく",
      kind: "related",
      era: "kamakura_muromachi",
      category: "heritage",
      linkedIds: ["fig_yoshimitsu", "fig_zeami"],
      imagePath: "assets/cards/rel_kinkaku.png",
      learningAxis: "北山文化の象徴・鹿苑寺",
      description: "足利義満が京都の北山に建てた金箔張りの舎利殿。寝殿造・武家造・禅宗様の様式が融合した北山文化の代表建築。"
    },
    {
      id: "rel_kango",
      name: "勘合貿易（勘合）",
      reading: "かんごうぼうえき",
      kind: "related",
      era: "kamakura_muromachi",
      category: "diplomacy",
      linkedIds: ["fig_yoshimitsu"],
      imagePath: "assets/cards/rel_kango.png",
      learningAxis: "正式な貿易船の証明書",
      description: "海賊（倭寇）と正式な貿易船を見分けるため、明と室町幕府が割り印として用いた証明書。これを用いた貿易を勘合貿易と呼ぶ。"
    },
    {
      id: "rel_nichimin",
      name: "日明貿易",
      reading: "にちみんぼうえき",
      kind: "related",
      era: "kamakura_muromachi",
      category: "diplomacy",
      linkedIds: ["fig_yoshimitsu", "fig_sesshu"],
      imagePath: "assets/cards/rel_nichimin.png",
      learningAxis: "室町幕府の財政と大陸交流",
      description: "足利義満が始めた明との貿易。日本から刀や銅を輸出し、明から銅銭や生糸を輸入した。雪舟もこの遣明船で明へ渡った。"
    },
    {
      id: "rel_kitayama",
      name: "北山文化",
      reading: "きたやまぶんか",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_yoshimitsu", "fig_zeami"],
      imagePath: "assets/cards/rel_kitayama.png",
      learningAxis: "公家と武家の文化の融合",
      description: "足利義満の時代に栄えた、華やかな公家文化と力強い武家・禅宗文化が融合した文化。世阿弥による能もこの時期に大成された。"
    },
    {
      id: "rel_suibokuga",
      name: "水墨画",
      reading: "すいぼくが",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_sesshu", "fig_yoshimasa"],
      imagePath: "assets/cards/rel_suibokuga.png",
      learningAxis: "墨の濃淡で描く禅の美",
      description: "色彩を使わず墨の濃淡や筆の勢いだけで自然の奥行きを表現する絵画。室町時代に禅宗とともに広まり、雪舟が日本独自の画風を確立した。"
    },
    {
      id: "rel_amanohashidate",
      name: "天橋立図",
      reading: "あまのはしだてず",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_sesshu"],
      imagePath: "assets/cards/rel_amanohashidate.png",
      learningAxis: "雪舟の代表作・実景描写",
      description: "雪舟が晩年に丹後の名勝・天橋立を高い視点から写実的に描いた国宝の水墨画。中国の模倣を超えた日本の風景画の到達点。"
    },
    {
      id: "rel_sansuiga",
      name: "山水画",
      reading: "さんすいが",
      kind: "related",
      era: "kamakura_muromachi",
      category: "work",
      linkedIds: ["fig_sesshu"],
      imagePath: "assets/cards/rel_sansuiga.png",
      learningAxis: "雄大な山と水の表現",
      description: "山や川、霧に包まれた自然を雄大に描く絵画様式。雪舟は明で本場の山水画を学び、『四季山水図』などの傑作を残した。"
    },
    // --- 戦国・安土桃山・江戸 ---
    {
      id: "rel_azuchijo",
      name: "安土城",
      reading: "あづちじょう",
      kind: "related",
      era: "sengoku_edo",
      category: "heritage",
      linkedIds: ["fig_nobunaga", "fig_mitsuhide", "fig_xavier"],
      imagePath: "assets/cards/rel_azuchijo.png",
      learningAxis: "本格的な天守を備えた城",
      description: "織田信長が琵琶湖畔に築いた絢爛豪華な城。高層の天守閣と城下町を整備し、のちの日本の城づくりの手本となった。"
    },
    {
      id: "rel_rakuichi",
      name: "楽市・楽座",
      reading: "らくいち・らくざ",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_nobunaga"],
      imagePath: "assets/cards/rel_rakuichi.png",
      learningAxis: "自由な商業の促進",
      description: "商人の独占組織「座」を廃止し、市場の税を免除して誰でも自由に商売できるようにした経済政策。城下町の発展を促した。"
    },
    {
      id: "rel_teppo",
      name: "鉄砲伝来",
      reading: "てっぽうでんらい",
      kind: "related",
      era: "sengoku_edo",
      category: "tool",
      linkedIds: ["fig_nobunaga", "fig_xavier", "fig_mitsuhide"],
      imagePath: "assets/cards/rel_teppo.png",
      learningAxis: "種子島伝来・戦術の革新",
      description: "1543年に種子島へ伝わった火縄銃。織田信長らが大量生産して集団戦術に取り入れ、戦国時代の戦い方を一変させた。"
    },
    {
      id: "rel_nagashino",
      name: "長篠の戦い",
      reading: "ながしののたたかい",
      kind: "related",
      era: "sengoku_edo",
      category: "event",
      linkedIds: ["fig_nobunaga", "fig_ieyasu"],
      imagePath: "assets/cards/rel_nagashino.png",
      learningAxis: "1575年・馬防柵と鉄砲隊",
      description: "織田信長・徳川家康の連合軍が、馬防柵と大量の鉄砲を活かして武田勝頼の騎馬軍団を破った歴史的な合戦。"
    },
    {
      id: "rel_osakajo",
      name: "大阪城",
      reading: "おおさかじょう",
      kind: "related",
      era: "sengoku_edo",
      category: "heritage",
      linkedIds: ["fig_hideyoshi", "fig_mitsuhide"],
      imagePath: "assets/cards/rel_osakajo.png",
      learningAxis: "天下統一の拠点・桃山文化",
      description: "豊臣秀吉が天下統一の象徴として築いた巨大な城。金箔瓦や壮大な石垣が、豪壮華麗な安土桃山文化を物語る。"
    },
    {
      id: "rel_kenchi",
      name: "太閤検地",
      reading: "たいこうけんち",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_hideyoshi"],
      imagePath: "assets/cards/rel_kenchi.png",
      learningAxis: "全国統一のものさし・石高制",
      description: "豊臣秀吉が全国共通のものさしと枡（京枡）で田畑の面積と収穫量（石高）を調べ、年貢を納める農民を確定させた政策。"
    },
    {
      id: "rel_katanagari",
      name: "刀狩",
      reading: "かたながり",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_hideyoshi"],
      imagePath: "assets/cards/rel_katanagari.png",
      learningAxis: "兵農分離・一揆の防止",
      description: "農民から刀や槍などの武器を取り上げ、農業に専念させた政策。太閤検地とともに武士と農民の身分を分ける「兵農分離」を進めた。"
    },
    {
      id: "rel_edobakufu",
      name: "江戸幕府",
      reading: "えどばくふ",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_ieyasu", "fig_iemitsu", "fig_yoshimune", "fig_tanuma", "fig_sadanobu", "fig_chikamatsu", "fig_basho", "fig_norinaga", "fig_hokusai", "fig_katsu"],
      imagePath: "assets/cards/rel_edobakufu.png",
      learningAxis: "260年続いた武家政権",
      description: "1603年に徳川家康が開き、徳川家光らが制度を整えた幕府。幕藩体制によって長い平和と豊かな町人文化が育まれた。"
    },
    {
      id: "rel_sekigahara",
      name: "関ヶ原の戦い",
      reading: "せきがはらのたたかい",
      kind: "related",
      era: "sengoku_edo",
      category: "event",
      linkedIds: ["fig_ieyasu"],
      imagePath: "assets/cards/rel_sekigahara.png",
      learningAxis: "1600年・天下分け目の合戦",
      description: "1600年に徳川家康の東軍と石田三成の西軍が激突した大合戦。家康の勝利によって徳川政権への道が確定した。"
    },
    {
      id: "rel_toshogu",
      name: "日光東照宮",
      reading: "にっこうとうしょうぐう",
      kind: "related",
      era: "sengoku_edo",
      category: "heritage",
      linkedIds: ["fig_ieyasu", "fig_iemitsu"],
      imagePath: "assets/cards/rel_toshogu.png",
      learningAxis: "家康をまつる社・家光による大改築",
      description: "徳川家康を神としてまつる神社。3代将軍・家光によって陽明門などの壮麗な建築へ大改築され、江戸幕府の威光を示した。"
    },
    {
      id: "rel_sankin",
      name: "参勤交代",
      reading: "さんきんこうたい",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_iemitsu", "fig_hiroshige"],
      imagePath: "assets/cards/rel_sankin.png",
      learningAxis: "大名統制と街道・宿場の発展",
      description: "徳川家光が武家諸法度で定めた制度。全国の大名に1年おきに江戸と領地を往復させ、財力を抑える一方、街道や江戸の町が栄えた。"
    },
    {
      id: "rel_sakoku",
      name: "鎖国政策",
      reading: "さこくせいさく",
      kind: "related",
      era: "sengoku_edo",
      category: "diplomacy",
      linkedIds: ["fig_iemitsu", "fig_perry", "fig_xavier"],
      imagePath: "assets/cards/rel_sakoku.png",
      learningAxis: "長崎・出島を通じた限定的外交",
      description: "徳川家光の時代に完成した対外統制策。キリスト教を禁じ、貿易をオランダ・中国などに限定した。のちにペリーの来航で転換期を迎える。"
    },
    {
      id: "rel_goningumi",
      name: "五人組",
      reading: "ごにんぐみ",
      kind: "related",
      era: "sengoku_edo",
      category: "politics",
      linkedIds: ["fig_iemitsu"],
      imagePath: "assets/cards/rel_goningumi.png",
      learningAxis: "江戸幕府の村・町支配のしくみ",
      description: "近隣の5軒ほどを組にして年貢の納入や治安維持に連帯責任を持たせた仕組み。江戸幕府全体で整えられた村や町の支配制度。"
    },
    {
      id: "rel_okunohosomichi",
      name: "奥の細道",
      reading: "おくのほそみち",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_basho"],
      imagePath: "assets/cards/rel_okunohosomichi.png",
      learningAxis: "元禄文化・紀行文学の傑作",
      description: "松尾芭蕉が江戸から東北・北陸を経て大垣まで約2400kmを歩いた旅の記録。「月日は百代の過客にして」の名文と数々の名句を収める。"
    },
    {
      id: "rel_haiku",
      name: "俳諧・俳句",
      reading: "はいかい・はいく",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_basho", "fig_chikamatsu"],
      imagePath: "assets/cards/rel_haiku.png",
      learningAxis: "五・七・五の定型詩と季語",
      description: "季語を入れ五・七・五の17音で自然や心情を詠む短い詩。松尾芭蕉は発句（のちの俳句）を芸術性の高い文学へと高めた。"
    },
    {
      id: "rel_tabigasa",
      name: "旅笠・江戸の旅",
      reading: "たびがさ・えどのたび",
      kind: "related",
      era: "sengoku_edo",
      category: "tool",
      linkedIds: ["fig_basho", "fig_ino", "fig_hiroshige"],
      imagePath: "assets/cards/rel_tabigasa.png",
      learningAxis: "江戸の街道を歩く旅の道具",
      description: "日差しや雨風を防ぐ菅笠・竹笠。松尾芭蕉の句作の旅や、伊能忠敬の全国測量の旅など、自分の足で日本を歩いた人々の象徴。"
    },
    {
      id: "rel_kaitai",
      name: "解体新書",
      reading: "かいたいしんしょ",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_genpaku", "fig_noguchi"],
      imagePath: "assets/cards/rel_kaitai.png",
      learningAxis: "日本初の本格的な西洋医学翻訳書",
      description: "杉田玄白・前野良沢らが1774年に出版した解剖学の翻訳書。日本の医学と西洋科学への関心を大きく広げた。"
    },
    {
      id: "rel_ryotaku",
      name: "前野良沢との翻訳",
      reading: "まえのりょうたくとのほんやく",
      kind: "related",
      era: "sengoku_edo",
      category: "event",
      linkedIds: ["fig_genpaku"],
      imagePath: "assets/cards/rel_ryotaku.png",
      learningAxis: "蘭学翻訳を導いた盟友の記録",
      description: "オランダ語の知識を活かして『ターヘル・アナトミア』の解読を中心的に担った蘭学者・前野良沢。杉田玄白らと『解体新書』を成し遂げた。"
    },
    {
      id: "rel_rangaku",
      name: "蘭学",
      reading: "らんがく",
      kind: "related",
      era: "sengoku_edo",
      category: "thought",
      linkedIds: ["fig_genpaku", "fig_ino", "fig_yoshimune", "fig_tanuma", "fig_fukuzawa"],
      imagePath: "assets/cards/rel_rangaku.png",
      learningAxis: "オランダ語を通じた西洋科学の学び",
      description: "鎖国下の日本で、長崎から入ったオランダ語の書物を通じて医学・天文学・測量術などを学んだ学問。近代化への土台となった。"
    },
    {
      id: "rel_inozu",
      name: "伊能図",
      reading: "いのうず",
      kind: "related",
      era: "sengoku_edo",
      category: "work",
      linkedIds: ["fig_ino"],
      imagePath: "assets/cards/rel_inozu.png",
      learningAxis: "大日本沿海輿地全図",
      description: "伊能忠敬と測量隊が17年かけて全国を歩き、現代の地図と比べても驚くほど正確に描き上げた日本地図。"
    },
    {
      id: "rel_sokuryo",
      name: "測量器具",
      reading: "そくりょうきぐ",
      kind: "related",
      era: "sengoku_edo",
      category: "tool",
      linkedIds: ["fig_ino"],
      imagePath: "assets/cards/rel_sokuryo.png",
      learningAxis: "象限儀・方位磁針・間縄",
      description: "星の高さから緯度を測る象限儀や方位磁針、距離を測る鉄鎖など。伊能忠敬は歩測と精密な測量器具を組み合わせて日本地図を完成させた。"
    },
    // --- 開国・明治 ---
    {
      id: "rel_kurofune",
      name: "黒船",
      reading: "くろふね",
      kind: "related",
      era: "meiji",
      category: "tool",
      linkedIds: ["fig_perry", "fig_togo"],
      imagePath: "assets/cards/rel_kurofune.png",
      learningAxis: "蒸気機関を備えた外国の軍艦",
      description: "ペリーが率いて浦賀沖に現れた黒い船体の蒸気軍艦。風向きに関係なく進む圧倒的な技術力が、江戸幕府と人々に大きな衝撃を与えた。"
    },
    {
      id: "rel_washin",
      name: "日米和親条約",
      reading: "にちべいわしんじょうやく",
      kind: "related",
      era: "meiji",
      category: "diplomacy",
      linkedIds: ["fig_perry"],
      imagePath: "assets/cards/rel_washin.png",
      learningAxis: "1854年・下田と函館の開港",
      description: "1854年に日本とアメリカが結んだ条約。下田・函館の2港を開いて薪や水を供給することを約し、200年以上続いた鎖国が終わった。"
    },
    {
      id: "rel_kaikoku",
      name: "開国・浦賀来航",
      reading: "かいこく・うらがらいこう",
      kind: "related",
      era: "meiji",
      category: "diplomacy",
      linkedIds: ["fig_perry", "fig_ryoma", "fig_katsu"],
      imagePath: "assets/cards/rel_kaikoku.png",
      learningAxis: "世界との交流の始まり",
      description: "ペリーの浦賀来航をきっかけに日本が外国へ門戸を開いた転換点。ここから幕末の激動と明治維新への大きな流れが生まれた。"
    },
    {
      id: "rel_saccho",
      name: "薩長同盟",
      reading: "さっちょうどうめい",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_saigo", "fig_kido", "fig_ryoma"],
      imagePath: "assets/cards/rel_saccho.png",
      learningAxis: "1866年・薩摩と長州の協力",
      description: "坂本龍馬の仲介により、薩摩藩の西郷隆盛と長州藩の木戸孝允が結んだ同盟。倒幕運動と明治維新への大きな原動力となった。"
    },
    {
      id: "rel_kameyama",
      name: "亀山社中・海援隊",
      reading: "かめやましゃちゅう・かいえんたい",
      kind: "related",
      era: "meiji",
      category: "tool",
      linkedIds: ["fig_ryoma"],
      imagePath: "assets/cards/rel_kameyama.png",
      learningAxis: "日本初の商社とも呼ばれる海運組織",
      description: "坂本龍馬が長崎で設立した海運・貿易結社「亀山社中」と、のちの「海援隊」。武器や物資の輸送を通じて薩長同盟を実務面で支えた。"
    },
    {
      id: "rel_taisei",
      name: "大政奉還",
      reading: "たいせいほうかん",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_ryoma", "fig_katsu"],
      imagePath: "assets/cards/rel_taisei.png",
      learningAxis: "1867年・江戸幕府の終焉",
      description: "1867年、15代将軍・徳川慶喜が政権を朝廷へ返上した出来事。坂本龍馬の構想も影響し、武家政権の時代が幕を閉じた。"
    },
    {
      id: "rel_meijikenpo",
      name: "大日本帝国憲法",
      reading: "だいにっぽんていこくけんぽう",
      kind: "related",
      era: "meiji",
      category: "politics",
      linkedIds: ["fig_ito", "fig_meiji", "fig_itagaki", "fig_mutsu"],
      imagePath: "assets/cards/rel_meijikenpo.png",
      learningAxis: "1889年発布・東アジア初の近代憲法",
      description: "伊藤博文を中心に起草され、1889年に明治天皇から発布された日本初の近代憲法。議会や裁判所のしくみを定め、近代国家の枠組みを整えた。"
    },
    {
      id: "rel_naikaku",
      name: "内閣制度・初代総理",
      reading: "ないかくせいど・しょだいそうり",
      kind: "related",
      era: "meiji",
      category: "politics",
      linkedIds: ["fig_ito", "fig_okuma", "fig_komura"],
      imagePath: "assets/cards/rel_naikaku.png",
      learningAxis: "1885年・近代行政のしくみ",
      description: "1885年に創設された近代的な政治制度。伊藤博文が初代内閣総理大臣に就任し、のちに大隈重信も総理大臣を務めた。"
    },
    {
      id: "rel_kokkai",
      name: "国会開設・帝国議会",
      reading: "こっかいかいせつ・ていこくぎかい",
      kind: "related",
      era: "meiji",
      category: "event",
      linkedIds: ["fig_ito", "fig_okuma", "fig_itagaki"],
      imagePath: "assets/cards/rel_kokkai.png",
      learningAxis: "1890年・帝国議会の始まり",
      description: "大日本帝国憲法のもと、1890年に第1回帝国議会が開かれた出来事。選挙で選ばれた議員が国の予算や法律を議論する時代が始まった。"
    },
    {
      id: "rel_gakumon",
      name: "学問のすゝめ・慶應義塾",
      reading: "がくもんのすすめ・けいおうぎじゅく",
      kind: "related",
      era: "meiji",
      category: "thought",
      linkedIds: ["fig_fukuzawa", "fig_noguchi"],
      imagePath: "assets/cards/rel_gakumon.png",
      learningAxis: "天は人の上に人を造らず",
      description: "福沢諭吉が「人は生まれながらに平等であり、学ぶことで道が開ける」と説いた大ベストセラー。慶應義塾での教育とともに近代日本の学びを広げた。"
    },
    {
      id: "rel_bunmei",
      name: "文明開化",
      reading: "ぶんめいかいか",
      kind: "related",
      era: "meiji",
      category: "heritage",
      linkedIds: ["fig_meiji", "fig_fukuzawa", "fig_okuma", "fig_shibusawa", "fig_noguchi"],
      imagePath: "assets/cards/rel_bunmei.png",
      learningAxis: "西洋の文化と新しい暮らし",
      description: "明治時代にレンガ造りの洋館、ガス灯、鉄道、洋装など西洋の生活文化が広まった動き。福沢諭吉らの啓蒙や近代産業の発展が後押しした。"
    }
  ];
  var RELATED_CARD_ATTRIBUTES = {
    // --- 古代 ---
    rel_dokyo: "culture",
    rel_magatama: "culture",
    rel_gishiwajinden: "culture",
    rel_horyuji: "culture",
    rel_kenpo17: "politics",
    rel_kani12: "politics",
    rel_kenzuishi: "politics",
    rel_taika: "politics",
    rel_kamatari: "politics",
    rel_kochikomin: "politics",
    rel_kinin: "politics",
    rel_daisenkofun: "culture",
    rel_haniwa: "culture",
    rel_tekken: "battle",
    rel_jinshin: "battle",
    // --- 奈良・平安 ---
    rel_todaiji: "culture",
    rel_daibutsu: "culture",
    rel_kokubunji: "culture",
    rel_tameike: "politics",
    rel_hashi: "politics",
    rel_toshodaiji: "culture",
    rel_kairitsu: "culture",
    rel_ganjinzo: "culture",
    rel_sekkan: "politics",
    rel_konoyoba: "culture",
    rel_heiankyutei: "culture",
    rel_genji: "culture",
    rel_kanamoji: "culture",
    rel_junihitoe: "culture",
    rel_makura: "culture",
    rel_okashi: "culture",
    rel_taihoritsuryo: "politics",
    rel_heijokyo: "culture",
    rel_kojiki: "culture",
    rel_heiankyo: "culture",
    rel_kentoshi: "politics",
    rel_tenman: "culture",
    rel_yoshiie_war: "battle",
    rel_bushi_rise: "battle",
    rel_itsukushima: "culture",
    rel_genpei: "battle",
    rel_benkei: "battle",
    // --- 鎌倉・室町 ---
    rel_kamakurabakufu: "politics",
    rel_gokenin: "politics",
    rel_shugojito: "politics",
    rel_samuraidokoro: "battle",
    rel_genko: "battle",
    rel_mokoemaki: "battle",
    rel_borui: "battle",
    rel_kinkaku: "culture",
    rel_kango: "politics",
    rel_nichimin: "politics",
    rel_kitayama: "culture",
    rel_suibokuga: "culture",
    rel_amanohashidate: "culture",
    rel_sansuiga: "culture",
    rel_jokyu: "battle",
    rel_kongorikishi: "culture",
    rel_jodoshinshu: "culture",
    rel_nichirenshu: "culture",
    rel_muromachibakufu: "politics",
    rel_ginkaku: "culture",
    rel_onin: "battle",
    rel_noh: "culture",
    // --- 戦国・江戸 ---
    rel_azuchijo: "battle",
    rel_rakuichi: "politics",
    rel_teppo: "battle",
    rel_nagashino: "battle",
    rel_osakajo: "battle",
    rel_kenchi: "politics",
    rel_katanagari: "battle",
    rel_edobakufu: "politics",
    rel_sekigahara: "battle",
    rel_toshogu: "culture",
    rel_sankin: "politics",
    rel_sakoku: "politics",
    rel_goningumi: "politics",
    rel_okunohosomichi: "culture",
    rel_haiku: "culture",
    rel_tabigasa: "culture",
    rel_kaitai: "culture",
    rel_ryotaku: "culture",
    rel_rangaku: "culture",
    rel_inozu: "culture",
    rel_sokuryo: "culture",
    rel_nanban: "politics",
    rel_honnoji: "battle",
    rel_joruri: "culture",
    rel_kyoho: "politics",
    rel_meyasubako: "politics",
    rel_kabunakama: "politics",
    rel_kansei: "politics",
    rel_kokugaku: "culture",
    rel_ukiyoe: "culture",
    rel_fugaku: "culture",
    rel_tokaido53: "culture",
    // --- 開国・明治 ---
    rel_kurofune: "battle",
    rel_washin: "politics",
    rel_kaikoku: "politics",
    rel_saccho: "politics",
    rel_kameyama: "politics",
    rel_taisei: "politics",
    rel_meijikenpo: "politics",
    rel_naikaku: "politics",
    rel_kokkai: "politics",
    rel_gakumon: "culture",
    rel_bunmei: "culture",
    rel_muketsu: "politics",
    rel_gokajo: "politics",
    rel_haihan: "politics",
    rel_meijiishin: "politics",
    rel_seinan: "battle",
    rel_shokusan: "politics",
    rel_iwakura: "politics",
    rel_minken: "politics",
    rel_treaty_rev: "politics",
    rel_nichiro: "battle",
    rel_portsmouth: "politics",
    rel_daiichi_bank: "politics",
    rel_saikingaku: "culture"
  };
  function inferFallbackAttribute(card) {
    if (card.category === "politics" || card.category === "diplomacy") return "politics";
    if (card.category === "event") return "battle";
    return "culture";
  }
  function attachCardMetadata(card) {
    const attribute = card.kind === "figure" ? "person" : card.attribute ?? RELATED_CARD_ATTRIBUTES[card.id] ?? inferFallbackAttribute(card);
    const themes = CARD_THEMES_MAP[card.id] ?? [];
    return { ...card, attribute, themes };
  }
  var CROSS_ERA_HUB_LINKS = {
    // 弥生・古墳〜飛鳥
    rel_gishiwajinden: ["rel_kinin", "rel_dokyo"],
    rel_haniwa: ["rel_daisenkofun"],
    rel_horyuji: ["rel_kenzuishi"],
    rel_kenzuishi: ["rel_kentoshi"],
    rel_kenpo17: ["rel_kani12"],
    rel_taika: ["rel_kamatari", "rel_kochikomin", "rel_taihoritsuryo"],
    rel_taihoritsuryo: ["rel_heijokyo", "rel_kochikomin"],
    // 奈良・平安ハブ（東大寺・かな文字・古事記など）
    rel_todaiji: ["fig_shomu", "fig_gyoki", "fig_unkei", "rel_daibutsu", "rel_kongorikishi", "rel_kokubunji"],
    rel_daibutsu: ["rel_todaiji", "rel_kongorikishi"],
    rel_kokubunji: ["rel_todaiji", "rel_heijokyo"],
    rel_toshodaiji: ["rel_kairitsu", "rel_ganjinzo"],
    rel_kanamoji: ["fig_murasaki", "fig_seishonagon", "fig_michizane", "rel_genji", "rel_makura", "rel_kentoshi"],
    rel_genji: ["rel_kokugaku"],
    rel_konoyoba: ["rel_sekkan", "rel_heiankyutei"],
    rel_makura: ["rel_okashi", "rel_kanamoji"],
    rel_tenman: ["rel_kentoshi"],
    rel_kojiki: ["rel_kokugaku", "fig_norinaga"],
    // 鎌倉・室町ハブ（鎌倉幕府・元寇・室町幕府）
    rel_kamakurabakufu: ["fig_yoritomo", "fig_masako", "fig_tokimune", "rel_gokenin", "rel_shugojito", "rel_samuraidokoro", "rel_jokyu", "rel_genko"],
    rel_mokoemaki: ["rel_genko", "rel_borui"],
    rel_kongorikishi: ["rel_todaiji", "fig_unkei"],
    rel_kango: ["rel_nichimin", "rel_muromachibakufu"],
    rel_ginkaku: ["rel_onin", "rel_muromachibakufu"],
    rel_kinkaku: ["rel_kitayama", "rel_muromachibakufu"],
    // 戦国・江戸ハブ（蘭学・江戸幕府・改革・町人文化）
    rel_azuchijo: ["rel_osakajo"],
    rel_rakuichi: ["rel_azuchijo"],
    rel_teppo: ["rel_nagashino", "rel_nanban"],
    rel_kenchi: ["rel_katanagari", "rel_osakajo"],
    rel_sekigahara: ["rel_edobakufu", "rel_osakajo"],
    rel_goningumi: ["rel_edobakufu"],
    rel_sankin: ["rel_edobakufu", "rel_tokaido53"],
    rel_okunohosomichi: ["rel_haiku", "rel_tabigasa"],
    rel_ukiyoe: ["rel_fugaku", "rel_tokaido53"],
    rel_meyasubako: ["rel_kyoho", "rel_edobakufu"],
    rel_kabunakama: ["rel_kansei"],
    rel_ryotaku: ["rel_kaitai", "rel_rangaku"],
    rel_rangaku: ["fig_genpaku", "fig_yoshimune", "fig_fukuzawa", "rel_kaitai", "rel_ryotaku", "rel_sakoku", "rel_bunmei", "rel_sokuryo"],
    rel_inozu: ["rel_sokuryo"],
    // 開国・明治ハブ（薩長同盟・大政奉還・文明開化・条約改正）
    rel_washin: ["rel_kurofune", "rel_kaikoku", "rel_sakoku", "rel_treaty_rev", "rel_iwakura"],
    rel_kameyama: ["rel_saccho", "fig_ryoma"],
    rel_saccho: ["fig_ryoma", "fig_saigo", "fig_kido", "fig_okubo", "rel_kameyama", "rel_taisei", "rel_meijiishin"],
    rel_taisei: ["fig_ryoma", "fig_katsu", "fig_meiji", "rel_edobakufu", "rel_saccho", "rel_muketsu", "rel_meijiishin"],
    rel_gokajo: ["rel_minken"],
    rel_bunmei: ["fig_meiji", "fig_fukuzawa", "fig_okuma", "fig_shibusawa", "fig_okubo", "rel_gakumon", "rel_shokusan", "rel_iwakura", "rel_meijiishin", "rel_rangaku"],
    rel_iwakura: ["rel_treaty_rev", "rel_shokusan", "rel_bunmei"],
    rel_minken: ["rel_kokkai", "rel_meijikenpo"],
    rel_nichiro: ["rel_portsmouth"]
  };
  function mergeExtraLinks(card) {
    const extras = EXTRA_BASE_LINKS[card.id] ?? [];
    const hubExtras = CROSS_ERA_HUB_LINKS[card.id] ?? [];
    if (extras.length === 0 && hubExtras.length === 0) return card;
    const merged = Array.from(/* @__PURE__ */ new Set([...card.linkedIds, ...extras, ...hubExtras]));
    return { ...card, linkedIds: merged };
  }
  var elementaryFigures = ELEMENTARY_FIGURES.map(mergeExtraLinks).map(attachCardMetadata);
  var expansionFigures = EXPANSION_FIGURES.map(mergeExtraLinks).map(attachCardMetadata);
  var baseRelated = BASE_RELATED_CARDS.map(mergeExtraLinks).map(attachCardMetadata);
  var expansionRelated = EXPANSION_RELATED.map(mergeExtraLinks).map(attachCardMetadata);
  var CARD_MASTER = [
    ...elementaryFigures,
    ...expansionFigures,
    ...baseRelated,
    ...expansionRelated
  ];
  var CARD_BY_ID = Object.fromEntries(
    CARD_MASTER.map((c) => [c.id, c])
  );
  var CATALYSTS = [
    {
      id: "cat_ancient",
      name: "節目：大化の改新の波",
      era: "ancient",
      multiplier: 1.5,
      burstPoints: 120,
      subtitle: "古代の日本・時代ボーナス発動！",
      description: "クニから国家へ！古代の札を含むあがり得点が1.5倍になり、引いたプレイヤーに即時＋120点の歴史バースト！"
    },
    {
      id: "cat_heian",
      name: "節目：国風文化の開花",
      era: "nara_heian",
      multiplier: 1.5,
      burstPoints: 120,
      subtitle: "奈良・平安・時代ボーナス発動！",
      description: "天平の仏教と平安の文学が花開く！奈良・平安の札を含むあがり得点が1.5倍になり、即時＋120点バースト！"
    },
    {
      id: "cat_kamakura",
      name: "節目：武家政権の台頭",
      era: "kamakura_muromachi",
      multiplier: 1.5,
      burstPoints: 120,
      subtitle: "鎌倉・室町・時代ボーナス発動！",
      description: "武士の世と水墨の美が時代を動かす！鎌倉・室町の札を含むあがり得点が1.5倍になり、即時＋120点バースト！"
    },
    {
      id: "cat_edo",
      name: "節目：天下泰平と知の広がり",
      era: "sengoku_edo",
      multiplier: 1.5,
      burstPoints: 120,
      subtitle: "戦国・江戸・時代ボーナス発動！",
      description: "戦国統一から江戸の学問へ！戦国・江戸の札を含むあがり得点が1.5倍になり、即時＋120点バースト！"
    },
    {
      id: "cat_meiji",
      name: "節目：文明開化の嵐",
      era: "meiji",
      multiplier: 1.5,
      burstPoints: 150,
      subtitle: "開国・明治・大逆転ボーナス発動！",
      description: "新しい時代の夜明け！開国・明治の札を含むあがり得点が1.5倍になり、即時＋150点の大逆転バースト！"
    }
  ];
  var CATALYST_BY_ID = Object.fromEntries(
    CATALYSTS.map((c) => [c.id, c])
  );
  function areHistoricallyLinked(aId, bId) {
    if (aId === bId) return false;
    const a = CARD_BY_ID[aId];
    const b = CARD_BY_ID[bId];
    if (!a || !b) return false;
    return a.linkedIds.includes(bId) || b.linkedIds.includes(aId);
  }

  // src/storage.ts
  async function loadState(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return { ...fallback, ...JSON.parse(raw) };
    } catch {
      return fallback;
    }
  }
  async function saveState(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
    }
  }

  // src/data/collectionStore.ts
  var STORAGE_KEY = "rekishi_fuda_collection_v1";
  var CollectionStore = class {
    discovered = /* @__PURE__ */ new Set();
    hydrated = false;
    async hydrate() {
      if (this.hydrated) return;
      this.hydrated = true;
      try {
        const data = await loadState(STORAGE_KEY, { discoveredIds: [] });
        if (Array.isArray(data?.discoveredIds)) {
          for (const id of data.discoveredIds) {
            this.discovered.add(id);
          }
        }
      } catch {
      }
    }
    isDiscovered(cardId) {
      return this.discovered.has(cardId);
    }
    getCount() {
      return this.discovered.size;
    }
    getDiscoveredIds() {
      return Array.from(this.discovered);
    }
    /**
     * Marks cards as discovered. Returns the list of newly discovered card IDs (for first-time prompt).
     */
    recordObtained(cardIds) {
      const newlyDiscovered = [];
      for (const id of cardIds) {
        if (!this.discovered.has(id)) {
          this.discovered.add(id);
          newlyDiscovered.push(id);
        }
      }
      if (newlyDiscovered.length > 0) {
        void saveState(STORAGE_KEY, {
          discoveredIds: Array.from(this.discovered)
        });
      }
      return newlyDiscovered;
    }
  };

  // src/data/yaku.ts
  var THEME_YAKU_POINTS = {
    2: 12,
    3: 24,
    4: 40,
    5: 60
  };
  var DIRECT_LINK_PAIR_POINTS = 8;
  var DIRECT_LINK_STANDALONE_BASE = 10;
  function getCardAttribute(card) {
    if (card.attribute) return card.attribute;
    return card.kind === "figure" ? "person" : "culture";
  }
  function evaluateSelectedYaku(items) {
    if (items.length < 1 || items.length > 5) return null;
    const cards = items.map((it) => CARD_BY_ID[it.cardId]).filter((c) => Boolean(c));
    if (cards.length !== items.length) return null;
    const yakus = [];
    const byAttr = /* @__PURE__ */ new Map();
    for (const c of cards) {
      const attr = getCardAttribute(c);
      const list = byAttr.get(attr) ?? [];
      list.push(c);
      byAttr.set(attr, list);
    }
    const attrGroups = Array.from(byAttr.entries()).sort((a, b) => b[1].length - a[1].length);
    if (attrGroups.length >= 2 && attrGroups[0][1].length === 3 && attrGroups[1][1].length === 2) {
      const [attr3, list3] = attrGroups[0];
      const [attr2, list2] = attrGroups[1];
      const a3 = CARD_ATTRIBUTES[attr3];
      const a2 = CARD_ATTRIBUTES[attr2];
      yakus.push({
        id: "basic_full_house",
        kind: "basic",
        kindLabel: "基本の役",
        name: "フルハウス",
        points: 12,
        reason: `属性「${a3.shortLabel}（${a3.name}）」3枚と「${a2.shortLabel}（${a2.name}）」2枚の組み合わせ！`,
        cardIds: [...list3, ...list2].map((c) => c.id)
      });
    } else if (attrGroups.length >= 1 && attrGroups[0][1].length >= 4) {
      const [attr4, list4] = attrGroups[0];
      const a4 = CARD_ATTRIBUTES[attr4];
      yakus.push({
        id: "basic_quartet",
        kind: "basic",
        kindLabel: "基本の役",
        name: "カルテット",
        points: 9,
        reason: `同じ属性「${a4.shortLabel}（${a4.name}）」が${list4.length}枚そろった！`,
        cardIds: list4.slice(0, 4).map((c) => c.id)
      });
    } else if (attrGroups.length >= 1 && attrGroups[0][1].length === 3) {
      const [attr3, list3] = attrGroups[0];
      const a3 = CARD_ATTRIBUTES[attr3];
      yakus.push({
        id: "basic_trio",
        kind: "basic",
        kindLabel: "基本の役",
        name: "トリオ",
        points: 5,
        reason: `同じ属性「${a3.shortLabel}（${a3.name}）」が3枚そろった！`,
        cardIds: list3.map((c) => c.id)
      });
    }
    if (byAttr.has("person") && byAttr.has("politics") && byAttr.has("culture") && byAttr.has("battle")) {
      const picked = [
        byAttr.get("person")[0],
        byAttr.get("politics")[0],
        byAttr.get("culture")[0],
        byAttr.get("battle")[0]
      ];
      yakus.push({
        id: "basic_all_attributes",
        kind: "basic",
        kindLabel: "基本の役",
        name: "オール属性",
        points: 10,
        reason: "4つの属性「人・政・文・戦」がすべてそろったバランスのよい組み合わせ！",
        cardIds: picked.map((c) => c.id)
      });
    }
    const byEra = /* @__PURE__ */ new Map();
    for (const c of cards) {
      const list = byEra.get(c.era) ?? [];
      list.push(c);
      byEra.set(c.era, list);
    }
    const eraGroups = Array.from(byEra.entries()).sort((a, b) => b[1].length - a[1].length);
    if (eraGroups.length >= 1 && eraGroups[0][1].length >= 3) {
      const [eraId, list] = eraGroups[0];
      const eraInfo = ERAS[eraId];
      yakus.push({
        id: "basic_same_era",
        kind: "basic",
        kindLabel: "基本の役",
        name: "時代そろい",
        points: 6,
        reason: `同じ時代「${eraInfo.name}」の札が${list.length}枚そろった！`,
        cardIds: list.slice(0, 3).map((c) => c.id)
      });
    }
    const eraOrdersPresent = new Set(cards.map((c) => ERAS[c.era].order));
    for (let start = 0; start <= 2; start++) {
      if (eraOrdersPresent.has(start) && eraOrdersPresent.has(start + 1) && eraOrdersPresent.has(start + 2)) {
        const e0 = ERA_LIST[start];
        const e1 = ERA_LIST[start + 1];
        const e2 = ERA_LIST[start + 2];
        const c0 = cards.find((c) => c.era === e0.id);
        const c1 = cards.find((c) => c.era === e1.id);
        const c2 = cards.find((c) => c.era === e2.id);
        yakus.push({
          id: "basic_era_flow",
          kind: "basic",
          kindLabel: "基本の役",
          name: "時代の流れ",
          points: 8,
          reason: `古い時代から順に「${e0.shortName} → ${e1.shortName} → ${e2.shortName}」の3時代がつながった！`,
          cardIds: [c0.id, c1.id, c2.id]
        });
        break;
      }
    }
    const themeCandidates = [];
    for (const theme of HISTORICAL_THEMES) {
      const matched = cards.filter((c) => (CARD_THEMES_MAP[c.id] ?? []).includes(theme.id));
      if (matched.length >= 2) {
        const clampedCount = Math.min(5, matched.length);
        themeCandidates.push({
          themeId: theme.id,
          matchedCards: matched,
          points: THEME_YAKU_POINTS[clampedCount] ?? 5,
          themeSize: theme.cardIds.length
        });
      }
    }
    themeCandidates.sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.matchedCards.length !== a.matchedCards.length) {
        return b.matchedCards.length - a.matchedCards.length;
      }
      return a.themeSize - b.themeSize;
    });
    const usedCardIdsInThemes = /* @__PURE__ */ new Set();
    for (const cand of themeCandidates) {
      const available = cand.matchedCards.filter((c) => !usedCardIdsInThemes.has(c.id));
      if (available.length < 2) continue;
      const count = Math.min(5, available.length);
      const pts = THEME_YAKU_POINTS[count] ?? 5;
      const theme = THEME_BY_ID[cand.themeId];
      for (const c of available) usedCardIdsInThemes.add(c.id);
      const directPairs = [];
      let totalPairs = 0;
      for (let i = 0; i < available.length; i++) {
        for (let j = i + 1; j < available.length; j++) {
          totalPairs++;
          if (areHistoricallyLinked(available[i].id, available[j].id)) {
            directPairs.push(`${available[i].name} ↔ ${available[j].name}`);
          }
        }
      }
      const directLinkNote = directPairs.length > 0 ? `直接かかわりのある組み合わせ：${directPairs.slice(0, 3).join(" ／ ")}` : void 0;
      const causalityNote = directPairs.length === totalPairs && totalPairs > 0 ? `共通テーマ「${theme.name}」にくわえ、歴史上でも直接かかわりの深い札どうしです。` : directPairs.length > 0 ? `すべて共通テーマ「${theme.name}」の札です。直接かかわる札もふくまれますが、すべてが直接の原因と結果ではなく、同じ歴史の流れの中で生まれたつながりです。` : `共通テーマ「${theme.name}」にふくまれる札どうしです。直接の原因と結果ではなく、同じ時代や分野の歴史的な流れとして共通点があります。`;
      yakus.push({
        id: `theme_${theme.id}_${count}`,
        kind: "theme",
        kindLabel: "歴史テーマの役",
        name: `歴史のつながり${count}`,
        points: pts,
        reason: `共通テーマ「${theme.name}」の札が${count}枚そろった！（${available.map((c) => c.name).join("・")}）`,
        cardIds: available.map((c) => c.id),
        themeId: theme.id,
        themeName: theme.name,
        themeDescription: theme.description,
        directLinkNote,
        causalityNote
      });
    }
    const directLinkPairs = [];
    const directPairLabels = [];
    const directLinkedIds = /* @__PURE__ */ new Set();
    for (let i = 0; i < cards.length; i++) {
      for (let j = i + 1; j < cards.length; j++) {
        if (areHistoricallyLinked(cards[i].id, cards[j].id)) {
          directLinkPairs.push([cards[i].id, cards[j].id]);
          directPairLabels.push(`${cards[i].name} ↔ ${cards[j].name}`);
          directLinkedIds.add(cards[i].id);
          directLinkedIds.add(cards[j].id);
        }
      }
    }
    const hasThemeBeforeDirect = yakus.some((y) => y.kind === "theme");
    if (directLinkPairs.length > 0) {
      const cappedPairs = Math.min(4, directLinkPairs.length);
      const linkPoints = hasThemeBeforeDirect ? cappedPairs * DIRECT_LINK_PAIR_POINTS : DIRECT_LINK_STANDALONE_BASE + (cappedPairs - 1) * DIRECT_LINK_PAIR_POINTS;
      yakus.push({
        id: `direct_link_${cappedPairs}`,
        kind: "theme",
        kindLabel: "直接のつながり",
        name: cappedPairs === 1 ? "史実の直接リンク" : `史実の直接リンク×${cappedPairs}`,
        points: linkPoints,
        reason: `歴史上で直接かかわりのある組み合わせが${directLinkPairs.length}組つながった！（${directPairLabels.slice(0, 3).join(" ／ ")}）`,
        cardIds: Array.from(directLinkedIds),
        directLinkNote: directPairLabels.slice(0, 4).join(" ／ "),
        causalityNote: "人物とゆかりの出来事・建造物・作品など、歴史上で直接むすびついた強い縁のボーナスです！"
      });
    }
    const comboCandidates = [];
    for (const combo of SPECIAL_CONNECTION_COMBOS) {
      const matchedA = cards.filter((c) => combo.groupAIds.includes(c.id));
      const matchedB = cards.filter((c) => combo.groupBIds.includes(c.id));
      if (matchedA.length >= 1 && matchedB.length >= 1) {
        const seen = /* @__PURE__ */ new Set();
        const allMatched = [];
        for (const c of [...matchedA, ...matchedB]) {
          if (!seen.has(c.id)) {
            seen.add(c.id);
            allMatched.push(c);
          }
        }
        if (allMatched.length >= 2) {
          comboCandidates.push({ combo, matchedA, matchedB, allMatched });
        }
      }
    }
    comboCandidates.sort((a, b) => {
      if (b.allMatched.length !== a.allMatched.length) {
        return b.allMatched.length - a.allMatched.length;
      }
      return b.combo.points - a.combo.points;
    });
    const usedCardIdsInCombos = /* @__PURE__ */ new Set();
    for (const cand of comboCandidates) {
      const availA = cand.matchedA.filter((c) => !usedCardIdsInCombos.has(c.id));
      const availB = cand.matchedB.filter((c) => !usedCardIdsInCombos.has(c.id));
      if (availA.length < 1 || availB.length < 1) continue;
      const seen = /* @__PURE__ */ new Set();
      const availAll = [];
      for (const c of [...availA, ...availB]) {
        if (!seen.has(c.id)) {
          seen.add(c.id);
          availAll.push(c);
          usedCardIdsInCombos.add(c.id);
        }
      }
      if (availAll.length < 2) continue;
      const comboPts = cand.combo.points + (availAll.length >= 3 ? 4 : 0);
      yakus.push({
        id: `combo_${cand.combo.id}`,
        kind: "theme",
        kindLabel: "専用つながり",
        name: cand.combo.name,
        points: comboPts,
        reason: `【${cand.combo.groupALabel}】${availA.map((c) => c.name).join("・")} × 【${cand.combo.groupBLabel}】${availB.map((c) => c.name).join("・")} の専用歴史コンボが成立！`,
        cardIds: availAll.map((c) => c.id),
        themeDescription: cand.combo.description,
        causalityNote: cand.combo.causalityNote,
        isSpecialCombo: true
      });
    }
    if (yakus.length === 0) return null;
    yakus.sort((a, b) => {
      if (a.kind !== b.kind) return a.kind === "theme" ? -1 : 1;
      const rank = (y) => y.isSpecialCombo ? 3 : y.id.startsWith("theme_") ? 2 : y.id.startsWith("direct_link_") ? 1 : 0;
      const ra = rank(a);
      const rb = rank(b);
      if (ra !== rb) return rb - ra;
      return b.points - a.points;
    });
    const totalPoints = yakus.reduce((sum, y) => sum + y.points, 0);
    const connectionYakus = yakus.filter((y) => y.kind === "theme");
    const pureThemeYakus = yakus.filter((y) => y.id.startsWith("theme_"));
    const specialComboYakus = yakus.filter((y) => Boolean(y.isSpecialCombo));
    const maxThemeCount = pureThemeYakus.reduce((m, y) => Math.max(m, y.cardIds.length), 0);
    const primary = yakus[0];
    const primaryLabel = primary.isSpecialCombo ? `専用コンボ「${primary.name}」` : primary.themeName ? `${primary.name}「${primary.themeName}」` : primary.name;
    const primaryName = yakus.length === 1 ? primaryLabel : `${primaryLabel} ほか${yakus.length - 1}役`;
    const hasBasicYaku = yakus.some((y) => y.kind === "basic");
    const categoryLabel = specialComboYakus.length > 0 && hasBasicYaku ? "専用つながり＋基本コンボ" : specialComboYakus.length > 0 ? "専用つながりコンボ" : connectionYakus.length > 0 && hasBasicYaku ? "つながり＋基本コンボ" : directLinkPairs.length > 0 && pureThemeYakus.length > 0 ? "歴史のつながり＋直接リンク" : directLinkPairs.length > 0 ? "直接のつながり" : connectionYakus.length > 0 ? "歴史テーマの役" : "基本の役";
    const summaryReason = yakus.map((y) => `【${y.name} +${y.points}点】${y.reason}`).join(" ");
    return {
      cardIds: cards.map((c) => c.id),
      uids: items.map((it) => it.uid),
      yakus,
      totalPoints,
      primaryName,
      categoryLabel,
      reason: summaryReason,
      hasThemeYaku: connectionYakus.length > 0,
      maxThemeCount,
      directLinkCount: directLinkPairs.length,
      directLinkPairs,
      specialComboCount: specialComboYakus.length,
      specialComboNames: specialComboYakus.map((y) => y.name)
    };
  }
  function findBestPlayableYakus(hand, maxResults = 4) {
    const n = hand.length;
    if (n < 2) return [];
    const all = [];
    const choose = (start, targetLen, current) => {
      if (current.length === targetLen) {
        const evaluated = evaluateSelectedYaku(current);
        if (evaluated) all.push(evaluated);
        return;
      }
      const remainingNeeded = targetLen - current.length;
      for (let i = start; i <= n - remainingNeeded; i++) {
        current.push(hand[i]);
        choose(i + 1, targetLen, current);
        current.pop();
      }
    };
    for (let len = 2; len <= Math.min(5, n); len++) {
      choose(0, len, []);
    }
    all.sort((a, b) => {
      if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints;
      if (b.specialComboCount !== a.specialComboCount) return b.specialComboCount - a.specialComboCount;
      if (a.hasThemeYaku !== b.hasThemeYaku) return a.hasThemeYaku ? -1 : 1;
      if (b.directLinkCount !== a.directLinkCount) return b.directLinkCount - a.directLinkCount;
      if (b.maxThemeCount !== a.maxThemeCount) return b.maxThemeCount - a.maxThemeCount;
      if (a.cardIds.length !== b.cardIds.length) return a.cardIds.length - b.cardIds.length;
      return b.yakus.length - a.yakus.length;
    });
    const picked = [];
    const seenSig = /* @__PURE__ */ new Set();
    for (const cand of all) {
      const sig = `${cand.yakus.map((y) => y.id).sort().join("+")}_${cand.totalPoints}`;
      if (seenSig.has(sig)) continue;
      seenSig.add(sig);
      picked.push(cand);
      if (picked.length >= maxResults) break;
    }
    return picked;
  }
  function getConnectedUids(hand) {
    const connected = /* @__PURE__ */ new Set();
    for (let i = 0; i < hand.length; i++) {
      const themesA = CARD_THEMES_MAP[hand[i].cardId] ?? [];
      for (let j = i + 1; j < hand.length; j++) {
        const themesB = CARD_THEMES_MAP[hand[j].cardId] ?? [];
        const sharesTheme = themesA.some((t) => themesB.includes(t));
        if (sharesTheme || areHistoricallyLinked(hand[i].cardId, hand[j].cardId) || areInSameSpecialCombo(hand[i].cardId, hand[j].cardId)) {
          connected.add(hand[i].uid);
          connected.add(hand[j].uid);
        }
      }
    }
    return Array.from(connected);
  }

  // src/data/missions.ts
  var MISSION_STORAGE_KEY = "rekishi_fuda_missions_v1";
  var ALL_ERAS = [
    "ancient",
    "nara_heian",
    "kamakura_muromachi",
    "sengoku_edo",
    "meiji"
  ];
  function hasEraThemeConnection(ctx, eraId) {
    if (!ctx.yaku.hasThemeYaku) return false;
    return ctx.yaku.yakus.some((item) => {
      if (item.kind !== "theme") return false;
      return item.cardIds.some((id) => CARD_BY_ID[id]?.era === eraId);
    });
  }
  function hasCardInPlay(ctx, cardId) {
    return ctx.cards.some((c) => c.id === cardId);
  }
  var MATCH_MISSION_TEMPLATES = [
    // =========================================================
    // カテゴリ1: 時代・歴史テーマ系 (era_theme)
    // =========================================================
    {
      id: "mm_era_nara_heian_conn",
      title: "奈良・平安の縁",
      description: "奈良・平安の札を含む「歴史のつながり」役を1回出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 20,
      targetCount: 1,
      icon: "🏯",
      hintEraId: "nara_heian",
      checkProgress: (ctx) => hasEraThemeConnection(ctx, "nara_heian") ? 1 : 0
    },
    {
      id: "mm_era_kamakura_conn",
      title: "武士の世の縁",
      description: "鎌倉・室町の札を含む「歴史のつながり」役を1回出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 20,
      targetCount: 1,
      icon: "⚔️",
      hintEraId: "kamakura_muromachi",
      checkProgress: (ctx) => hasEraThemeConnection(ctx, "kamakura_muromachi") ? 1 : 0
    },
    {
      id: "mm_era_sengoku_edo_conn",
      title: "戦国・江戸の縁",
      description: "戦国・江戸の札を含む「歴史のつながり」役を1回出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 20,
      targetCount: 1,
      icon: "🏰",
      hintEraId: "sengoku_edo",
      checkProgress: (ctx) => hasEraThemeConnection(ctx, "sengoku_edo") ? 1 : 0
    },
    {
      id: "mm_era_meiji_conn",
      title: "維新・近代の縁",
      description: "開国・明治の札を含む「歴史のつながり」役を1回出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 20,
      targetCount: 1,
      icon: "🚢",
      hintEraId: "meiji",
      checkProgress: (ctx) => hasEraThemeConnection(ctx, "meiji") ? 1 : 0
    },
    {
      id: "mm_era_ancient_play",
      title: "古代のロマン",
      description: "古代（弥生〜飛鳥）の札を含む役を1回出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 15,
      targetCount: 1,
      icon: "🏺",
      hintEraId: "ancient",
      checkProgress: (ctx) => ctx.cards.some((c) => c.era === "ancient") ? 1 : 0
    },
    {
      id: "mm_theme_3cards",
      title: "歴史テーマ大連係",
      description: "同じ歴史テーマで3枚以上のつながり役を完成させる",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🔗",
      checkProgress: (ctx) => ctx.yaku.maxThemeCount >= 3 ? 1 : 0
    },
    {
      id: "mm_direct_link",
      title: "史実の直接リンク",
      description: "直接かかわりのある組み合わせ（史実リンク）で役を出す",
      category: "era_theme",
      categoryLabel: "時代・テーマ",
      bonusPoints: 20,
      targetCount: 1,
      icon: "✨",
      checkProgress: (ctx) => ctx.yaku.directLinkCount >= 1 ? 1 : 0
    },
    // =========================================================
    // カテゴリ2: 構成・戦術系 (structure)
    // =========================================================
    {
      id: "mm_figures_3",
      title: "英傑たちの競演",
      description: "人物カードを3枚以上含めて役を出す",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 20,
      targetCount: 1,
      icon: "👥",
      checkProgress: (ctx) => ctx.cards.filter((c) => c.kind === "figure").length >= 3 ? 1 : 0
    },
    {
      id: "mm_theme_twice",
      title: "歴史の語り部",
      description: "1試合中に「歴史のつながり」役を2回成立させる",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 25,
      targetCount: 2,
      icon: "📜",
      checkProgress: (ctx) => ctx.yaku.hasThemeYaku ? 1 : 0
    },
    {
      id: "mm_no_change",
      title: "不動の一手",
      description: "捨てないボーナス（ノーチェンジ）で役を1回出す",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 15,
      targetCount: 1,
      icon: "🎴",
      checkProgress: (ctx) => ctx.noChangeBonus > 0 ? 1 : 0
    },
    {
      id: "mm_all_attributes",
      title: "人・政・文・戦の調和",
      description: "4つの属性すべてをそろえて役（オール属性）を出す",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 25,
      targetCount: 1,
      icon: "⚖️",
      checkProgress: (ctx) => {
        const attrs = new Set(ctx.cards.map((c) => getCardAttribute(c)));
        return attrs.size >= 4 ? 1 : 0;
      }
    },
    {
      id: "mm_era_flow",
      title: "時代をつなぐ流れ",
      description: "連続する3時代をそろえる「時代の流れ」を1回成立させる",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 20,
      targetCount: 1,
      icon: "⏳",
      checkProgress: (ctx) => ctx.yaku.yakus.some((y) => y.id === "basic_era_flow") ? 1 : 0
    },
    {
      id: "mm_five_cards",
      title: "五札一体の大役",
      description: "札を5枚すべて使って役を成立させる",
      category: "structure",
      categoryLabel: "構成・戦術",
      bonusPoints: 20,
      targetCount: 1,
      icon: "🌟",
      checkProgress: (ctx) => ctx.cards.length >= 5 ? 1 : 0
    },
    // =========================================================
    // カテゴリ3: 特定人物ピックアップ系 (figure)
    // =========================================================
    {
      id: "mm_fig_nobunaga",
      title: "天下布武の覇気",
      description: "「織田信長」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🔥",
      hintCardId: "fig_nobunaga",
      hintEraId: "sengoku_edo",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_nobunaga") ? 1 : 0
    },
    {
      id: "mm_fig_murasaki",
      title: "平安文学の雅",
      description: "「紫式部」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🌸",
      hintCardId: "fig_murasaki",
      hintEraId: "nara_heian",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_murasaki") ? 1 : 0
    },
    {
      id: "mm_fig_ryoma",
      title: "夜明けの志士",
      description: "「坂本龍馬」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 30,
      targetCount: 1,
      icon: "🌊",
      hintCardId: "fig_ryoma",
      hintEraId: "meiji",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_ryoma") ? 1 : 0
    },
    {
      id: "mm_fig_shotoku",
      title: "和を以て貴しとなす",
      description: "「聖徳太子」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🏛️",
      hintCardId: "fig_shotoku",
      hintEraId: "ancient",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_shotoku") ? 1 : 0
    },
    {
      id: "mm_fig_yoritomo",
      title: "鎌倉開府の将",
      description: "「源頼朝」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🛡️",
      hintCardId: "fig_yoritomo",
      hintEraId: "kamakura_muromachi",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_yoritomo") ? 1 : 0
    },
    {
      id: "mm_fig_ieyasu",
      title: "太平の礎",
      description: "「徳川家康」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🏯",
      hintCardId: "fig_ieyasu",
      hintEraId: "sengoku_edo",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_ieyasu") ? 1 : 0
    },
    {
      id: "mm_fig_himiko",
      title: "邪馬台国の女王",
      description: "「卑弥呼」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "🪞",
      hintCardId: "fig_himiko",
      hintEraId: "ancient",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_himiko") ? 1 : 0
    },
    {
      id: "mm_fig_saigo",
      title: "敬天愛人の志",
      description: "「西郷隆盛」を含む役を1回出す",
      category: "figure",
      categoryLabel: "人物お題",
      bonusPoints: 25,
      targetCount: 1,
      icon: "⭐",
      hintCardId: "fig_saigo",
      hintEraId: "meiji",
      checkProgress: (ctx) => hasCardInPlay(ctx, "fig_saigo") ? 1 : 0
    }
  ];
  var MATCH_MISSION_BY_ID = Object.fromEntries(
    MATCH_MISSION_TEMPLATES.map((m) => [m.id, m])
  );
  function pickRandomOne(list) {
    if (list.length === 0) return null;
    return list[Math.floor(Math.random() * list.length)];
  }
  function selectMatchMissions() {
    const eraPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "era_theme");
    const structPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "structure");
    const figPool = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "figure");
    const picked = [];
    const p1 = pickRandomOne(eraPool);
    const p2 = pickRandomOne(structPool);
    const p3 = pickRandomOne(figPool);
    if (p1) picked.push(p1);
    if (p2) picked.push(p2);
    if (p3) picked.push(p3);
    return picked.map(({ checkProgress: _ignore, ...inst }) => inst);
  }
  var LONG_TERM_MISSIONS = [
    {
      id: "lt_theme_10",
      title: "歴史の語り部",
      description: "累計10回「歴史のつながり」役を成立させる",
      rewardTitle: "歴史の語り部",
      icon: "📜",
      target: 10,
      unit: "回"
    },
    {
      id: "lt_all_eras",
      title: "五時代制覇",
      description: "すべての時代（5時代）の人物カードで役を出す",
      rewardTitle: "五時代の証人",
      icon: "🕰️",
      target: 5,
      unit: "時代"
    },
    {
      id: "lt_no_change_5",
      title: "不動の勝負師",
      description: "捨てないボーナス（ノーチェンジ）を累計5回獲得する",
      rewardTitle: "不動の勝負師",
      icon: "🎴",
      target: 5,
      unit: "回"
    },
    {
      id: "lt_match_mission_5",
      title: "お題の達人",
      description: "対局内ミッションを累計5回達成する",
      rewardTitle: "お題の達人",
      icon: "🎯",
      target: 5,
      unit: "回"
    },
    {
      id: "lt_direct_link_5",
      title: "史実の結び手",
      description: "直接リンク（史実の縁）を含む役を累計5回成立させる",
      rewardTitle: "史実の結び手",
      icon: "🔗",
      target: 5,
      unit: "回"
    },
    {
      id: "lt_theme3_3",
      title: "大連係の策士",
      description: "同じ歴史テーマ3枚以上の役を累計3回成立させる",
      rewardTitle: "大連係の策士",
      icon: "✨",
      target: 3,
      unit: "回"
    },
    {
      id: "lt_wins_3",
      title: "歴史札の覇者",
      description: "対局で累計3回優勝する",
      rewardTitle: "歴史札の覇者",
      icon: "🏆",
      target: 3,
      unit: "勝"
    },
    {
      id: "lt_plays_5",
      title: "歴戦の歴史家",
      description: "対局を累計5回最後までプレイする",
      rewardTitle: "歴戦の歴史家",
      icon: "🎓",
      target: 5,
      unit: "戦"
    },
    {
      id: "lt_match_mission_15",
      title: "歴史ミッション名匠",
      description: "対局内ミッションを累計15回達成する",
      rewardTitle: "歴史名匠",
      icon: "👑",
      target: 15,
      unit: "回"
    },
    {
      id: "lt_theme_30",
      title: "時空の編纂者",
      description: "累計30回「歴史のつながり」役を成立させる",
      rewardTitle: "時空の編纂者",
      icon: "🌌",
      target: 30,
      unit: "回"
    }
  ];
  var LONG_TERM_MISSION_BY_ID = Object.fromEntries(
    LONG_TERM_MISSIONS.map((m) => [m.id, m])
  );
  var DEFAULT_STATS = {
    themeYakuCount: 0,
    playedFigureEras: [],
    noChangeBonusCount: 0,
    matchMissionsCompleted: 0,
    directLinkYakuCount: 0,
    theme3PlusCount: 0,
    matchesWon: 0,
    matchesLost: 0,
    matchesDrawn: 0,
    matchesPlayed: 0,
    highScore: 0,
    highScoreContext: "",
    bestSingleYakuPoints: 0,
    bestSingleYakuName: "",
    themeCounts: {},
    specialComboCounts: {},
    themeIdCounts: {},
    directLinkPairCounts: {},
    completedMatchMissionCounts: {},
    winsByDifficulty: {
      easy: 0,
      normal: 0,
      hard: 0
    }
  };
  function createDefaultStats() {
    return {
      ...DEFAULT_STATS,
      playedFigureEras: [],
      themeCounts: {},
      specialComboCounts: {},
      themeIdCounts: {},
      directLinkPairCounts: {},
      completedMatchMissionCounts: {},
      winsByDifficulty: { easy: 0, normal: 0, hard: 0 }
    };
  }
  function sanitizeCountMap(raw) {
    if (!raw || typeof raw !== "object") return {};
    const out = {};
    for (const [k, v] of Object.entries(raw)) {
      if (typeof k === "string" && Number.isFinite(v) && Number(v) > 0) {
        out[k] = Number(v);
      }
    }
    return out;
  }
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    stats: createDefaultStats(),
    unlockedLongTermIds: [],
    equippedTitleId: null
  };
  function getLongTermProgressValue(id, stats) {
    switch (id) {
      case "lt_theme_10":
      case "lt_theme_30":
        return stats.themeYakuCount;
      case "lt_all_eras":
        return stats.playedFigureEras.length;
      case "lt_no_change_5":
        return stats.noChangeBonusCount;
      case "lt_match_mission_5":
      case "lt_match_mission_15":
        return stats.matchMissionsCompleted;
      case "lt_direct_link_5":
        return stats.directLinkYakuCount;
      case "lt_theme3_3":
        return stats.theme3PlusCount;
      case "lt_wins_3":
        return stats.matchesWon;
      case "lt_plays_5":
        return stats.matchesPlayed;
      default:
        return 0;
    }
  }
  var MissionStore = class {
    data = {
      schemaVersion: 1,
      stats: createDefaultStats(),
      unlockedLongTermIds: [],
      equippedTitleId: null
    };
    hydrated = false;
    async hydrate() {
      if (this.hydrated) return;
      this.hydrated = true;
      try {
        const raw = await loadState(MISSION_STORAGE_KEY, DEFAULT_SAVE);
        if (raw && typeof raw === "object") {
          const rs = raw.stats && typeof raw.stats === "object" ? raw.stats : {};
          const eras = Array.isArray(rs.playedFigureEras) ? rs.playedFigureEras.filter((e) => ALL_ERAS.includes(e)) : [];
          const uniqueEras = Array.from(new Set(eras));
          const cleanThemeCounts = sanitizeCountMap(rs.themeCounts);
          const cleanSpecialComboCounts = sanitizeCountMap(rs.specialComboCounts);
          const cleanThemeIdCounts = sanitizeCountMap(rs.themeIdCounts);
          const cleanDirectLinkPairCounts = sanitizeCountMap(rs.directLinkPairCounts);
          const cleanMatchMissionCounts = sanitizeCountMap(rs.completedMatchMissionCounts);
          if (Object.keys(cleanThemeIdCounts).length === 0 && Object.keys(cleanThemeCounts).length > 0) {
            for (const theme of HISTORICAL_THEMES) {
              const cnt = cleanThemeCounts[theme.name];
              if (cnt && cnt > 0) {
                cleanThemeIdCounts[theme.id] = cnt;
              }
            }
          }
          const rawDiffWins = rs.winsByDifficulty && typeof rs.winsByDifficulty === "object" ? rs.winsByDifficulty : { easy: 0, normal: 0, hard: 0 };
          this.data = {
            schemaVersion: 1,
            stats: {
              themeYakuCount: Number.isFinite(rs.themeYakuCount) ? Number(rs.themeYakuCount) : 0,
              playedFigureEras: uniqueEras,
              noChangeBonusCount: Number.isFinite(rs.noChangeBonusCount) ? Number(rs.noChangeBonusCount) : 0,
              matchMissionsCompleted: Number.isFinite(rs.matchMissionsCompleted) ? Number(rs.matchMissionsCompleted) : 0,
              directLinkYakuCount: Number.isFinite(rs.directLinkYakuCount) ? Number(rs.directLinkYakuCount) : 0,
              theme3PlusCount: Number.isFinite(rs.theme3PlusCount) ? Number(rs.theme3PlusCount) : 0,
              matchesWon: Number.isFinite(rs.matchesWon) ? Number(rs.matchesWon) : 0,
              matchesLost: Number.isFinite(rs.matchesLost) ? Number(rs.matchesLost) : 0,
              matchesDrawn: Number.isFinite(rs.matchesDrawn) ? Number(rs.matchesDrawn) : 0,
              matchesPlayed: Number.isFinite(rs.matchesPlayed) ? Number(rs.matchesPlayed) : 0,
              highScore: Number.isFinite(rs.highScore) ? Number(rs.highScore) : 0,
              highScoreContext: typeof rs.highScoreContext === "string" ? rs.highScoreContext : "",
              bestSingleYakuPoints: Number.isFinite(rs.bestSingleYakuPoints) ? Number(rs.bestSingleYakuPoints) : 0,
              bestSingleYakuName: typeof rs.bestSingleYakuName === "string" ? rs.bestSingleYakuName : "",
              themeCounts: cleanThemeCounts,
              specialComboCounts: cleanSpecialComboCounts,
              themeIdCounts: cleanThemeIdCounts,
              directLinkPairCounts: cleanDirectLinkPairCounts,
              completedMatchMissionCounts: cleanMatchMissionCounts,
              winsByDifficulty: {
                easy: Number.isFinite(rawDiffWins.easy) ? Number(rawDiffWins.easy) : 0,
                normal: Number.isFinite(rawDiffWins.normal) ? Number(rawDiffWins.normal) : 0,
                hard: Number.isFinite(rawDiffWins.hard) ? Number(rawDiffWins.hard) : 0
              }
            },
            unlockedLongTermIds: Array.isArray(raw.unlockedLongTermIds) ? raw.unlockedLongTermIds.filter((id) => Boolean(LONG_TERM_MISSION_BY_ID[id])) : [],
            equippedTitleId: typeof raw.equippedTitleId === "string" && LONG_TERM_MISSION_BY_ID[raw.equippedTitleId] ? raw.equippedTitleId : null
          };
          this.evaluateUnlocks();
        }
      } catch {
      }
    }
    persist() {
      void saveState(MISSION_STORAGE_KEY, this.data);
    }
    evaluateUnlocks() {
      const newlyUnlocked = [];
      for (const def of LONG_TERM_MISSIONS) {
        if (this.data.unlockedLongTermIds.includes(def.id)) continue;
        const val = getLongTermProgressValue(def.id, this.data.stats);
        if (val >= def.target) {
          this.data.unlockedLongTermIds.push(def.id);
          newlyUnlocked.push(def.id);
          if (!this.data.equippedTitleId) {
            this.data.equippedTitleId = def.id;
          }
        }
      }
      return newlyUnlocked;
    }
    getStats() {
      return {
        ...this.data.stats,
        playedFigureEras: [...this.data.stats.playedFigureEras],
        themeCounts: { ...this.data.stats.themeCounts },
        specialComboCounts: { ...this.data.stats.specialComboCounts },
        themeIdCounts: { ...this.data.stats.themeIdCounts },
        directLinkPairCounts: { ...this.data.stats.directLinkPairCounts },
        completedMatchMissionCounts: { ...this.data.stats.completedMatchMissionCounts },
        winsByDifficulty: { ...this.data.stats.winsByDifficulty }
      };
    }
    getUnlockedIds() {
      return [...this.data.unlockedLongTermIds];
    }
    getUnlockedCount() {
      return this.data.unlockedLongTermIds.length;
    }
    isUnlocked(id) {
      return this.data.unlockedLongTermIds.includes(id);
    }
    getEquippedTitleId() {
      return this.data.equippedTitleId;
    }
    getEquippedTitleLabel() {
      if (!this.data.equippedTitleId) return null;
      return LONG_TERM_MISSION_BY_ID[this.data.equippedTitleId]?.rewardTitle ?? null;
    }
    equipTitle(id) {
      if (id !== null && !this.isUnlocked(id)) return;
      this.data.equippedTitleId = id;
      this.persist();
    }
    /**
     * 人間プレイヤーが役を成立させたときに累計実績・最大単発得点・歴史のつながり記録・お題達成を更新する。
     * 新規達成した長期ミッションID一覧を返す。
     */
    recordHumanYakuPlay(ctx, completedMatchMissionIds = [], scoredFinalPoints = 0) {
      if (ctx.yaku.hasThemeYaku) {
        this.data.stats.themeYakuCount += 1;
        for (const item of ctx.yaku.yakus) {
          if (item.kind === "theme" && item.themeName) {
            this.data.stats.themeCounts[item.themeName] = (this.data.stats.themeCounts[item.themeName] ?? 0) + 1;
          }
          if (item.kind === "theme" && item.themeId) {
            this.data.stats.themeIdCounts[item.themeId] = (this.data.stats.themeIdCounts[item.themeId] ?? 0) + 1;
          }
          if (item.isSpecialCombo && item.id.startsWith("combo_")) {
            const comboId = item.id.slice("combo_".length);
            this.data.stats.specialComboCounts[comboId] = (this.data.stats.specialComboCounts[comboId] ?? 0) + 1;
          }
        }
      }
      if (ctx.yaku.maxThemeCount >= 3) {
        this.data.stats.theme3PlusCount += 1;
      }
      if (ctx.yaku.directLinkCount >= 1) {
        this.data.stats.directLinkYakuCount += 1;
        for (const [idA, idB] of ctx.yaku.directLinkPairs) {
          const pairKey = idA < idB ? `${idA}|${idB}` : `${idB}|${idA}`;
          this.data.stats.directLinkPairCounts[pairKey] = (this.data.stats.directLinkPairCounts[pairKey] ?? 0) + 1;
        }
      }
      if (ctx.noChangeBonus > 0) {
        this.data.stats.noChangeBonusCount += 1;
      }
      if (completedMatchMissionIds.length > 0) {
        this.data.stats.matchMissionsCompleted += completedMatchMissionIds.length;
        for (const mid of completedMatchMissionIds) {
          this.data.stats.completedMatchMissionCounts[mid] = (this.data.stats.completedMatchMissionCounts[mid] ?? 0) + 1;
        }
      }
      const effectivePts = scoredFinalPoints > 0 ? scoredFinalPoints : ctx.yaku.totalPoints;
      if (effectivePts > this.data.stats.bestSingleYakuPoints) {
        this.data.stats.bestSingleYakuPoints = effectivePts;
        this.data.stats.bestSingleYakuName = ctx.yaku.primaryName;
      }
      for (const c of ctx.cards) {
        if (c.kind === "figure" && !this.data.stats.playedFigureEras.includes(c.era)) {
          this.data.stats.playedFigureEras.push(c.era);
        }
      }
      const newlyUnlocked = this.evaluateUnlocks();
      this.persist();
      return newlyUnlocked;
    }
    /**
     * 対局終了時にプレイ回数・勝敗・最高スコアを記録する。
     */
    recordMatchFinish(params) {
      const previousHighScore = this.data.stats.highScore;
      let isNewHighScore = false;
      this.data.stats.matchesPlayed += 1;
      if (params.outcome === "victory") {
        this.data.stats.matchesWon += 1;
        if (params.isVsAi && params.aiDifficulty) {
          this.data.stats.winsByDifficulty[params.aiDifficulty] += 1;
        }
      } else if (params.outcome === "draw") {
        this.data.stats.matchesDrawn += 1;
      } else {
        this.data.stats.matchesLost += 1;
      }
      if (params.humanScore > 0 && params.humanScore > previousHighScore) {
        this.data.stats.highScore = params.humanScore;
        this.data.stats.highScoreContext = params.contextLabel;
        isNewHighScore = true;
      }
      const newlyUnlocked = this.evaluateUnlocks();
      this.persist();
      return { newlyUnlocked, isNewHighScore, previousHighScore };
    }
  };

  // ../node_modules/eventemitter3/index.mjs
  var import_index = __toESM(require_eventemitter3(), 1);
  var eventemitter3_default = import_index.default;

  // src/data/studyDataExpansion.ts
  var EXPANSION_FIGURE_STUDY_PROFILES = {
    fig_nintoku: {
      eraDetail: "古墳時代（5世紀ごろ）",
      whoIsIt: "ヤマト王権の力が大きく広がった古墳時代の大王（天皇）と伝えられる人物です。巨大な前方後円墳「大仙古墳」の被葬者として知られています。",
      achievements: [
        "大阪府堺市にある日本最大級の前方後円墳「大仙古墳」と結びつけて伝えられる",
        "民家のかまどの煙が少ないのを見て税を免除したという逸話が『日本書紀』に記されている",
        "埴輪や鉄器・須恵器など、大陸の技術を取り入れた古墳文化の広がりの時代を象徴する"
      ],
      historyPoint: "大仙古墳は宮内庁によって仁徳天皇陵とされていますが、実際に誰が埋葬されているかは考古学的には確定していないため、現在では「大仙古墳（仁徳天皇陵古墳）」と併記して学びます。",
      rememberLine: "仁徳天皇の時代は古墳時代！巨大な大仙古墳と埴輪がヤマト王権の力を物語る！",
      discoveryQuestion: "大仙古墳のような巨大な古墳を造るには、どれほどの人の協力が必要だったのだろう？"
    },
    fig_imoko: {
      eraDetail: "飛鳥時代（7世紀初め）",
      whoIsIt: "聖徳太子に命じられて中国の「隋」へ渡り、日本の外交を切り開いた遣隋使の代表です。",
      achievements: [
        "607年に「遣隋使」として隋へ渡り、皇帝・煬帝へ国書を届けた",
        "「日出づる処の天子、書を日没する処の天子に致す」という対等な外交姿勢を示した",
        "留学生や学問僧とともに大陸の進んだ政治制度や仏教文化を日本へ持ち帰る道を開いた"
      ],
      historyPoint: "小野妹子が隋と対等な立場で交流しようとしたことで、日本は単なる属国ではなく独立した国として大陸の文化を学び、のちの大化の改新や律令国家づくりにつながりました。",
      rememberLine: "小野妹子は、聖徳太子の命で「遣隋使」として隋へ渡り、対等な外交を目指した！",
      discoveryQuestion: "小野妹子が荒波を越えてまで隋へ渡り、学びたかったものは何だろう？"
    },
    fig_kamatari: {
      eraDetail: "飛鳥時代（7世紀中ごろ）",
      whoIsIt: "中大兄皇子（天智天皇）と固い盟約を結び、大化の改新を成功へ導いた政治家です。のちの藤原氏の祖となりました。",
      achievements: [
        "中大兄皇子と協力して蘇我入鹿を倒し、「大化の改新」（645年）を進めた",
        "豪族の土地と人々を国のものとする「公地公民」など新しい国づくりを支えた",
        "亡くなる直前に天智天皇から「藤原」の姓を賜り、藤原氏の祖となった"
      ],
      historyPoint: "中臣鎌足の子の藤原不比等は大宝律令を完成させ、さらに子孫の藤原道長が摂関政治の頂点に立ちます。飛鳥から平安へと続く藤原氏の歴史の出発点です。",
      rememberLine: "中臣鎌足は、中大兄皇子と大化の改新を進め、藤原氏の祖となった！",
      discoveryQuestion: "中臣鎌足は、なぜ中大兄皇子と手を組んで政治の仕組みを変えようとしたのだろう？"
    },
    fig_tenmu: {
      eraDetail: "飛鳥時代（7世紀後半）",
      whoIsIt: "天智天皇（中大兄皇子）の弟で、壬申の乱に勝利して即位し、天皇中心の律令国家の基礎を固めた天皇です。",
      achievements: [
        "672年の古代最大の内乱「壬申の乱」に勝利して即位した",
        "律令の編さん（飛鳥浄御原令）を進め、天皇の権威を大きく高めた",
        "日本の歴史をまとめる『古事記』や『日本書紀』の編さんを命じた"
      ],
      historyPoint: "兄の天智天皇（中大兄皇子）が改革の口火を切り、弟の天武天皇と妻の持統天皇がその仕組みを全国に広げたことで、奈良時代の律令国家が完成に向かいました。",
      rememberLine: "天武天皇は、壬申の乱ののち律令国家の基礎を固め、『古事記』づくりを命じた！",
      discoveryQuestion: "天武天皇が国の法律だけでなく「歴史書」を作らせたのはなぜだろう？"
    },
    fig_fuhito: {
      eraDetail: "飛鳥時代末〜奈良時代初め（7世紀末〜8世紀初め）",
      whoIsIt: "中臣鎌足の子で、法律（律令）の整備と都づくりを主導した奈良時代初期の最重要政治家です。",
      achievements: [
        "701年に本格的な法典「大宝律令」の制定を中心となって進めた",
        "元明天皇を支え、710年の「平城京」遷都や「和同開珎」の発行に関わった",
        "娘を天皇のきさきにし、藤原氏が朝廷で力を持つ土台を築いた"
      ],
      historyPoint: "大宝律令によって、役人の仕組み・戸籍・租庸調という税の制度が整い、「日本」という国号や「天皇」という称号が正式に定着していきました。",
      rememberLine: "藤原不比等は、「大宝律令」を完成させ、奈良時代の律令政治の土台を築いた！",
      discoveryQuestion: "法律（大宝律令）を文章で細かく決めたことで、国の治め方はどう変わったのだろう？"
    },
    fig_genmei: {
      eraDetail: "奈良時代初め（8世紀初め）",
      whoIsIt: "都を奈良の平城京へ移し、国際色豊かな奈良時代の幕を開いた女帝です。",
      achievements: [
        "710年に唐の長安にならった新しい都「平城京」へ遷都した",
        "708年に日本を代表する古い貨幣「和同開珎」を発行させた",
        "712年に日本最古の歴史書『古事記』を完成させた"
      ],
      historyPoint: "天智天皇の娘であり、聖武天皇の祖母にあたる元明天皇のもとで、都・貨幣・歴史書という国家の柱が一気に整えられました。",
      rememberLine: "元明天皇は、710年に平城京へ遷都し、和同開珎や『古事記』を生み出した！",
      discoveryQuestion: "元明天皇は、なぜ唐の都・長安を手本にして平城京を造ったのだろう？"
    },
    fig_kanmu: {
      eraDetail: "平安時代初期（8世紀末〜9世紀初め）",
      whoIsIt: "奈良の寺院勢力から政治を切り離して立て直すため、京都に平安京を開いた天皇です。",
      achievements: [
        "794年に「平安京」へ都を移し、約400年続く平安時代を始めた",
        "東北地方へ坂上田村麻呂を征夷大将軍として派遣し、朝廷の支配を広げた",
        "農民の負担を軽くする政治改革を行い、空海や最澄ら新しい仏教を保護した"
      ],
      historyPoint: "平城京では東大寺などの大きな寺院が政治に強く関わるようになったため、桓武天皇は都を移して律令政治の立て直しを図りました。",
      rememberLine: "桓武天皇は、794年に平安京へ都を移し、平安時代の幕を開いた！",
      discoveryQuestion: "桓武天皇が奈良の平城京から京都の平安京へ都を移した理由は何だろう？"
    },
    fig_kukai: {
      eraDetail: "平安時代初期（9世紀前半）",
      whoIsIt: "遣唐使として唐で密教を学び、日本に真言宗を広めた高僧（弘法大師）です。書道や教育でも大きな足跡を残しました。",
      achievements: [
        "遣唐使として唐へ渡り、密教の奥義を学んで帰国した",
        "和歌山県の「高野山」に金剛峯寺を建て、「真言宗」を開いた",
        "身分を問わず学べる学校「綜芸種智院」を開き、ため池（満濃池）の改修も行った"
      ],
      historyPoint: "同じ時期に天台宗を開いた最澄とともに、山の中で厳しく修行する「平安仏教」を確立しました。かな文字や書道（三筆）など日本文化への影響も大きいです。",
      rememberLine: "空海は、唐で密教を学んで高野山に真言宗を開き、教育や土木にも尽くした！",
      discoveryQuestion: "空海が都の中ではなく、静かな高野山の山上に寺を開いたのはなぜだろう？"
    },
    fig_michizane: {
      eraDetail: "平安時代前期（9世紀後半〜10世紀初め）",
      whoIsIt: "優れた学識で宇多天皇に抜てきされた学者・政治家です。遣唐使の停止を提案し、のちに「学問の神様」として親しまれました。",
      achievements: [
        "唐の衰えや航海の危険を理由に、894年に「遣唐使の停止」を提案した",
        "藤原氏の勢力を抑えようとする宇多天皇のもとで右大臣にまで昇進した",
        "藤原時平との対立で九州の大宰府へ左遷され、のちに太宰府天満宮にまつられた"
      ],
      historyPoint: "遣唐使が停止されたことで唐の文化をそのまま真似る時代が終わり、かな文字・『源氏物語』・『枕草子』など日本独自の「国風文化」が大きく花開きました。",
      rememberLine: "菅原道真は、894年に遣唐使を停止し、国風文化への転換点を作った学問の神様！",
      discoveryQuestion: "遣唐使をやめたことが、どうして日本独自の「国風文化」につながったのだろう？"
    },
    fig_masakado: {
      eraDetail: "平安時代中期（10世紀前半）",
      whoIsIt: "関東地方で強い武力と影響力を持ち、朝廷に反旗を翻した初期の武士です。",
      achievements: [
        "関東で一族や地方の役人との争いから朝廷に反乱（承平・天慶の乱）を起こした",
        "一時的に関東一帯を制圧し、自ら「新皇」と名乗って朝廷を驚かせた",
        "地方で武士が治安や政治を動かす力が育っていることを全国に示した"
      ],
      historyPoint: "平将門の乱は地方の武士によって鎮圧されました。この出来事を通じて、朝廷自身も治安維持のために武士の力に頼るようになり、武士の地位が高まっていきました。",
      rememberLine: "平将門は、関東で反乱を起こし、地方における「武士の台頭」を象徴した！",
      discoveryQuestion: "平安時代の貴族たちが治めていた世の中で、なぜ「武士」が力を持つようになったのだろう？"
    },
    fig_kiyomori: {
      eraDetail: "平安時代末期（12世紀後半）",
      whoIsIt: "武士として初めて朝廷の最高位・太政大臣にのぼりつめ、平氏政権を築いた武将です。",
      achievements: [
        "保元・平治の乱で勝利し、武士として初めて太政大臣になって平氏政権を築いた",
        "大輪田泊（現在の神戸港）を整備し、中国の宋との「日宋貿易」で巨額の富を得た",
        "瀬戸内海の航海の安全を願い、海上に美しい「厳島神社」を造営した"
      ],
      historyPoint: "平清盛は武士でありながら娘を天皇のきさきにするなど貴族的なやり方で政治を行いました。その反省も踏まえ、次の源頼朝は京都から離れた鎌倉に武士独自の幕府を開きます。",
      rememberLine: "平清盛は、武士初の太政大臣となり、日宋貿易と厳島神社で平氏政権を栄えさせた！",
      discoveryQuestion: "平清盛の政治は、あとに続く源頼朝の鎌倉幕府とどんなところが違うのだろう？"
    },
    fig_yoshitsune: {
      eraDetail: "平安時代末期（12世紀後半）",
      whoIsIt: "兄・源頼朝の命令を受けて平氏と戦い、鮮やかな奇襲戦法で源平合戦を勝利へ導いた武将です。",
      achievements: [
        "一ノ谷・屋島・そして1185年の「壇ノ浦の戦い」で平氏を滅ぼした",
        "五条大橋での出会いなど、忠臣「武蔵坊弁慶」との物語が語り継がれている",
        "戦いののち兄・頼朝と対立し、東北の奥州平泉へ逃れて悲劇の最期を迎えた"
      ],
      historyPoint: "源義経は戦の天才でしたが、兄・頼朝の許可なく朝廷から位をもらったことなどから対立しました。頼朝は義経を捕らえる名目で全国に「守護・地頭」を置き、鎌倉幕府の支配を広げました。",
      rememberLine: "源義経は、壇ノ浦の戦いで平氏を破り、源平合戦の英雄として語り継がれる！",
      discoveryQuestion: "平氏を倒す大活躍をした源義経が、なぜ兄の源頼朝と対立してしまったのだろう？"
    },
    fig_masako: {
      eraDetail: "鎌倉時代前期（12世紀末〜13世紀初め）",
      whoIsIt: "源頼朝の妻であり、頼朝の死後は「尼将軍」と呼ばれて鎌倉幕府の危機を救った女性です。",
      achievements: [
        "源頼朝を支え、夫の死後は実家の北条氏とともに幕府の政治を守った",
        "1221年の「承久の乱」で、動揺する御家人たちに頼朝の恩を説く名演説を行った",
        "朝廷軍に圧勝したことで、鎌倉幕府の全国支配を揺るぎないものにした"
      ],
      historyPoint: "承久の乱の勝利によって、幕府は京都に「六波羅探題」を置き、朝廷の監視と西日本の統治を強化しました。北条氏による執権政治が確立する大きな節目です。",
      rememberLine: "北条政子は、尼将軍として御家人を団結させ、承久の乱から鎌倉幕府を守った！",
      discoveryQuestion: "承久の乱のとき、北条政子の言葉が多くの御家人たちの心を動かしたのはなぜだろう？"
    },
    fig_unkei: {
      eraDetail: "鎌倉時代前期（12世紀末〜13世紀初め）",
      whoIsIt: "力強く生き生きとした仏像を生み出し、鎌倉文化を代表する彫刻家（仏師）です。",
      achievements: [
        "快慶ら弟子たちと協力し、東大寺南大門の「金剛力士像」を彫り上げた",
        "複数の木材を組み合わせる「寄木造」と水晶をはめる「玉眼」で写実的な表現を極めた",
        "優雅な平安仏像とは異なる、武士の時代にふさわしい力強い鎌倉文化を象徴した"
      ],
      historyPoint: "奈良時代に聖武天皇が建てた東大寺は源平合戦で焼けましたが、鎌倉時代に再建され、運慶らの金剛力士像が南大門を守ることになりました。奈良と鎌倉が東大寺でつながります。",
      rememberLine: "運慶は、東大寺南大門の「金剛力士像」を彫り、力強い鎌倉文化を代表した！",
      discoveryQuestion: "運慶の彫った金剛力士像は、それまでの仏像と比べてどんなところが力強く見えるのだろう？"
    },
    fig_shinran: {
      eraDetail: "鎌倉時代前期（12世紀末〜13世紀中ごろ）",
      whoIsIt: "「南無阿弥陀仏」と念仏を唱えることで誰もが救われると説き、浄土真宗を開いた鎌倉仏教の僧です。",
      achievements: [
        "師・法然の浄土宗の教えを発展させ、「浄土真宗（一向宗）」を開いた",
        "自らを罪深い人間と自覚する者こそ救われるという「悪人正機」を説いた",
        "妻帯して人々と同じ暮らしを送り、弟子が教えをまとめた『歎異抄』が広く読まれた"
      ],
      historyPoint: "戦乱や災害が多かった鎌倉時代には、貴族だけでなく武士や農民にもわかりやすい「鎌倉仏教」が生まれました。浄土真宗はのちに全国へ広がり、民衆の大きな心の支えになりました。",
      rememberLine: "親鸞は、誰もが救われる「浄土真宗」を開き、鎌倉仏教を民衆へ広げた！",
      discoveryQuestion: "親鸞の教えが、それまでの難しい仏教よりも多くの農民や武士に広まったのはなぜだろう？"
    },
    fig_nichiren: {
      eraDetail: "鎌倉時代中期（13世紀後半）",
      whoIsIt: "『法華経』の教えを信じ、「南無妙法蓮華経」の題目を唱えることで人も国も救われると説いた日蓮宗の開祖です。",
      achievements: [
        "「南無妙法蓮華経」と唱える「日蓮宗（法華宗）」を開いた",
        "災害や飢饉の原因を論じ、外国からの襲来を警告した『立正安国論』を幕府に提出した",
        "佐渡への流罪などの苦難にも屈せず、東国の武士や町人に強い信念で教えを広めた"
      ],
      historyPoint: "日蓮が『立正安国論』で警告したのちに実際に「元寇」が起きたため、日蓮の教えは一層注目を集めました。親鸞とともに鎌倉新仏教を代表する人物です。",
      rememberLine: "日蓮は、日蓮宗を開き、『立正安国論』で鎌倉時代の社会に強く訴えかけた！",
      discoveryQuestion: "日蓮が『立正安国論』を書いてまで幕府に伝えたかった思いは何だろう？"
    },
    fig_takauji: {
      eraDetail: "南北朝・室町時代初期（14世紀前半）",
      whoIsIt: "鎌倉幕府の滅亡と建武の新政の混乱を経て、京都に室町幕府を開いた初代将軍です。",
      achievements: [
        "後醍醐天皇の倒幕運動に呼応して鎌倉幕府の滅亡に大きな役割を果たした",
        "建武の新政に不満を持つ武士たちの期待を受け、1338年に征夷大将軍となった",
        "京都に「室町幕府」を開き、約240年続く室町時代の幕を開けた"
      ],
      historyPoint: "足利尊氏が京都に北朝を立て、後醍醐天皇が吉野に南朝を立てたため、約60年間の南北朝の動乱が続きました。これを最終的に統一したのが孫の3代将軍・足利義満です。",
      rememberLine: "足利尊氏は、京都に「室町幕府」を開いた初代将軍！",
      discoveryQuestion: "足利尊氏は、なぜ源頼朝のように鎌倉ではなく「京都」に幕府を開いたのだろう？"
    },
    fig_yoshimasa: {
      eraDetail: "室町時代中期（15世紀後半）",
      whoIsIt: "室町幕府8代将軍です。政治では応仁の乱を招きましたが、現代の日本文化のルーツとなる東山文化を花開かせました。",
      achievements: [
        "京都の東山に「銀閣（慈照寺）」を建て、簡素で趣のある「東山文化」を育んだ",
        "畳・ふすま・床の間を備えた「書院造」や、茶の湯・生け花・枯山水が発展した",
        "跡継ぎ争いから1467年に「応仁の乱」が起き、戦国時代へと移るきっかけとなった"
      ],
      historyPoint: "祖父・足利義満の華やかな「金閣・北山文化」と、孫・足利義政の落ち着いた「銀閣・東山文化」を比べると、室町文化の奥深さがよくわかります。",
      rememberLine: "足利義政は、京都に「銀閣」を建て、今の和室につながる「東山文化」を育てた！",
      discoveryQuestion: "金箔の「金閣」と、落ち着いた木の「銀閣」には、どんな美意識の違いがあるのだろう？"
    },
    fig_ikkyu: {
      eraDetail: "室町時代（15世紀）",
      whoIsIt: "京都の大徳寺を再興した室町時代の高名な禅僧です。自由な発想とユーモアで「一休さん」のとんち話のモデルになりました。",
      achievements: [
        "権威や形式にとらわれず、庶民の中に入って禅の教えをわかりやすく伝えた",
        "応仁の乱で焼けた京都の「大徳寺」の再興に力を尽くした",
        "茶の湯の祖・村田珠光らと交流し、禅文化や東山文化の発展に大きな影響を与えた"
      ],
      historyPoint: "アニメや昔話の「一休さん」は江戸時代に作られたとんち話が多く含まれますが、実際の一休宗純も鋭い知恵とユーモアで時代を風刺した実在の禅僧でした。",
      rememberLine: "一休宗純は、室町時代の禅文化と庶民の知恵を象徴する名僧！",
      discoveryQuestion: "一休宗純のとんち話が、室町時代から現代まで何百年も愛され続けているのはなぜだろう？"
    },
    fig_shingen: {
      eraDetail: "戦国時代（16世紀中ごろ）",
      whoIsIt: "「風林火山」の旗のもと最強の騎馬軍団を率いた甲斐（山梨県）の戦国大名です。",
      achievements: [
        "越後の上杉謙信と信濃の「川中島の戦い」で5度にわたる名勝負を繰り広げた",
        "釜無川の洪水から領民を守る治水工事「信玄堤」を築いた",
        "分国法『甲州法度之次第』を定め、鉱山開発や領国経営でも優れた手腕を発揮した"
      ],
      historyPoint: "武田信玄は上洛の途中で病没し、跡を継いだ子の武田勝頼が1575年の「長篠の戦い」で織田信長・徳川家康の鉄砲隊に敗れました。戦国の戦術が変わる瞬間です。",
      rememberLine: "武田信玄は、川中島の戦いと治水工事「信玄堤」で知られる甲斐の名将！",
      discoveryQuestion: "戦国大名の武田信玄が、戦だけでなく「信玄堤」の治水工事に力を入れたのはなぜだろう？"
    },
    fig_kenshin: {
      eraDetail: "戦国時代（16世紀中ごろ）",
      whoIsIt: "「越後の龍」と恐れられた戦国時代屈指の戦上手で、義を重んじた越後（新潟県）の武将です。",
      achievements: [
        "ライバルの武田信玄と「川中島の戦い」で互角の激闘を繰り広げた",
        "毘沙門天を厚く信仰し、手取川の戦いなど生涯で極めて高い勝率を誇った",
        "日本海交易で越後の経済を潤し、塩に困った敵の武田領へ塩を送ったという逸話が伝わる"
      ],
      historyPoint: "「敵に塩を送る」の故事は後世に広まった逸話とされますが、上杉謙信が領土拡大だけでなく「義」を重んじる武将として人々に敬愛されていたことを物語っています。",
      rememberLine: "上杉謙信は、武田信玄と川中島で名勝負を繰り広げた「越後の龍」！",
      discoveryQuestion: "武田信玄と上杉謙信が、12年間も川中島で戦い続けたのはなぜだろう？"
    },
    fig_mitsuhide: {
      eraDetail: "安土桃山時代（16世紀後半）",
      whoIsIt: "織田信長の重臣として教養と築城技術に優れ、1582年の「本能寺の変」を起こした戦国武将です。",
      achievements: [
        "織田信長のもとで近江・坂本城や丹波の領国を巧みに治め、重臣として活躍した",
        "1582年6月、京都の「本能寺の変」で天下統一目前の織田信長を討った",
        "その直後、中国地方から驚異的な速さで戻った豊臣秀吉との「山崎の戦い」で敗れた"
      ],
      historyPoint: "明智光秀が本能寺の変を起こした本当の動機については、怨恨説・野望説・四国政策の対立などさまざまな説があり、現在も歴史研究の大きな謎とされています。",
      rememberLine: "明智光秀は、1582年の「本能寺の変」で織田信長を討ち、歴史を大きく動かした！",
      discoveryQuestion: "もし「本能寺の変」が起きなかったら、その後の日本の歴史はどう変わっていたのだろう？"
    },
    fig_masamune: {
      eraDetail: "戦国時代末〜江戸時代初期（16世紀末〜17世紀前半）",
      whoIsIt: "右目の失明を乗り越えて東北を制し、「独眼竜」と呼ばれた初代仙台藩主です。",
      achievements: [
        "若い頃から東北の戦国大名として頭角を現し、仙台城と城下町を築いた",
        "関ヶ原の戦いでは徳川家康に味方し、東北最大の62万石・仙台藩の基礎を固めた",
        "家臣・支倉常長をメキシコ・スペイン・ローマへ送る「慶長遣欧使節」を派遣した"
      ],
      historyPoint: "伊達政宗が慶長遣欧使節を送った1613年は、鎖国が完成する直前の時代でした。日本がヨーロッパと直接貿易しようとした壮大な挑戦として知られます。",
      rememberLine: "伊達政宗は、仙台藩を築き、支倉常長ら慶長遣欧使節を世界へ送った独眼竜！",
      discoveryQuestion: "伊達政宗は、なぜ太平洋を渡って遠いヨーロッパへ使節を送ろうとしたのだろう？"
    },
    fig_yoshimune: {
      eraDetail: "江戸時代中期（18世紀前半）",
      whoIsIt: "江戸幕府8代将軍です。傾きかけた幕府の財政を立て直す「享保の改革」を断行しました。",
      achievements: [
        "質素倹約や新田開発を進め、江戸三大改革の最初となる「享保の改革」を行った",
        "庶民の意見を集める「目安箱」を設け、小石川養生所や町火消しを作った",
        "裁判の基準「公事方御定書」を定め、キリスト教以外の洋書輸入を緩和した"
      ],
      historyPoint: "徳川吉宗が洋書輸入の制限をゆるめたことで、のちに杉田玄白らの「蘭学」が大きく発展する道が開かれました。家康・家光に続く江戸幕府の重要将軍です。",
      rememberLine: "徳川吉宗は、「享保の改革」と「目安箱」で幕府を立て直し、蘭学の道も開いた！",
      discoveryQuestion: "徳川吉宗が将軍自ら「目安箱」で庶民の意見を読んだのはなぜだろう？"
    },
    fig_tanuma: {
      eraDetail: "江戸時代中期（18世紀後半）",
      whoIsIt: "米の年貢だけに頼らず、商人の力を生かして幕府財政を立て直そうとした江戸時代の老中です。",
      achievements: [
        "商人の同業組合「株仲間」を公認し、営業税を取ることで新しい財源を作った",
        "長崎貿易を拡大し、蝦夷地（北海道）の開発調査や印旛沼の干拓を計画した",
        "自由な気風の中で『解体新書』の出版など蘭学や町人文化が大きく花開いた"
      ],
      historyPoint: "田沼意次の時代は賄賂（わいろ）の横行や天明の大飢饉などで批判も受けましたが、近年は商業経済の発展を見抜いた先駆的な改革者として再評価されています。",
      rememberLine: "田沼意次は、「株仲間」を公認して商業を重視する新しい経済政策を進めた！",
      discoveryQuestion: "田沼意次が米の年貢だけでなく「商人の力」に注目したのはなぜだろう？"
    },
    fig_sadanobu: {
      eraDetail: "江戸時代中期（18世紀末）",
      whoIsIt: "徳川吉宗の孫にあたる老中です。天明の大飢饉の混乱を収めるため「寛政の改革」を行いました。",
      achievements: [
        "祖父・吉宗の享保の改革を手本に、倹約を重んじる「寛政の改革」を進めた",
        "飢饉に備えて米を蓄える「囲米」や、武士の借金を帳消しにする「棄捐令」を実施した",
        "湯島聖堂で朱子学を重視し、風紀の引き締めや出版統制を行った"
      ],
      historyPoint: "あまりに厳しい倹約令と統制のため、「白河の清きに魚もすみかねて もとの濁りの田沼恋しき」と狂歌に詠まれましたが、飢饉対策の備蓄はのちの江戸を救いました。",
      rememberLine: "松平定信は、倹約と飢饉対策を中心とする「寛政の改革」を行った！",
      discoveryQuestion: "江戸時代の人々が、厳しい松平定信の改革に対して狂歌で皮肉を詠んだのはなぜだろう？"
    },
    fig_norinaga: {
      eraDetail: "江戸時代中期（18世紀後半）",
      whoIsIt: "伊勢・松阪で医師をしながら日本の古典を研究し、「国学」を大成した江戸時代の大学者です。",
      achievements: [
        "35年の歳月をかけて日本最古の歴史書を解説した大著『古事記伝』を完成させた",
        "『源氏物語』を研究し、日本人の繊細な感性を「もののあはれ」として解き明かした",
        "中国の儒学にとらわれず、日本古来の言葉や心を実証的に探る「国学」を確立した"
      ],
      historyPoint: "同じ江戸時代に西洋の学問を探求した杉田玄白らの「蘭学」と、日本の古典を探求した本居宣長の「国学」が並び立ち、江戸の学問を大きく広げました。",
      rememberLine: "本居宣長は、35年かけて『古事記伝』を書き上げ、「国学」を大成した！",
      discoveryQuestion: "本居宣長が35年もの長い年月をかけて『古事記』を読み解こうとした情熱の源は何だろう？"
    },
    fig_hokusai: {
      eraDetail: "江戸時代後期（18世紀末〜19世紀前半）",
      whoIsIt: "90歳近くまで絵を描き続け、世界に誇る浮世絵を生み出した江戸・化政文化の巨匠です。",
      achievements: [
        "『神奈川沖浪裏』や『凱風快晴（赤富士）』を含む名作『富嶽三十六景』を描いた",
        "ヨーロッパから伝わった鮮やかな青の顔料「ベロ藍」を巧みに取り入れた",
        "『北斎漫画』などの作品が19世紀ヨーロッパへ渡り、ゴッホやモネら印象派に影響を与えた"
      ],
      historyPoint: "浮世絵は絵師・彫師・摺師の分業で大量に印刷され、江戸の庶民がそば一杯ほどの値段で楽しめる身近なアートでした。歌川広重とともに風景画の黄金期を築きました。",
      rememberLine: "葛飾北斎は、『富嶽三十六景』で世界を驚かせた江戸・化政文化の浮世絵師！",
      discoveryQuestion: "葛飾北斎の『富嶽三十六景』が、海を越えて西洋の画家たちを驚かせたのはなぜだろう？"
    },
    fig_hiroshige: {
      eraDetail: "江戸時代後期（19世紀前半）",
      whoIsIt: "日本の四季や街道の風景を情感豊かに描いた、江戸・化政文化を代表する浮世絵師です。",
      achievements: [
        "江戸から京都までの宿場町を描いた大ヒット作『東海道五十三次』を発表した",
        "雨・雪・霧・夕焼けなど移り変わる自然と旅人の姿を詩情豊かに表現した",
        "『名所江戸百景』などを通じ、ゴッホが模写するほど海外でも高く評価された"
      ],
      historyPoint: "参勤交代で街道と宿場が整備され、平和な江戸時代に庶民の間で「旅」が大流行しました。広重の浮世絵は、現代の旅行ガイドブックのように人々を楽しませました。",
      rememberLine: "歌川広重は、『東海道五十三次』で江戸の旅情を描いた風景浮世絵の巨匠！",
      discoveryQuestion: "歌川広重の『東海道五十三次』が、江戸の町人たちに大人気となったのはなぜだろう？"
    },
    fig_yoshinobu: {
      eraDetail: "幕末（1860年代）",
      whoIsIt: "260年以上続いた江戸幕府の最後の15代将軍です。大政奉還を決断し、新しい時代への扉を開きました。",
      achievements: [
        "1867年に政権を朝廷へ返上する「大政奉還」を断行した",
        "坂本龍馬の構想も背景に、武力衝突を避けながら諸大名の会議による新体制を目指した",
        "鳥羽・伏見の戦いののち江戸へ戻り、江戸城無血開城につながる恭順を選んだ"
      ],
      historyPoint: "徳川慶喜は大政奉還によって将軍を辞めましたが、その直後に薩摩・長州らが「王政復古の大号令」を出し、明治新政府の誕生と戊辰戦争へと歴史が進みました。",
      rememberLine: "徳川慶喜は、15代将軍として「大政奉還」を行い、江戸幕府の幕を閉じた！",
      discoveryQuestion: "徳川慶喜が自ら政権を朝廷へ返す「大政奉還」を決断したのはなぜだろう？"
    },
    fig_saigo: {
      eraDetail: "幕末〜明治時代初期（1860〜1870年代）",
      whoIsIt: "薩摩藩の中心として明治維新を成し遂げ、のちに西南戦争で最期を迎えた幕末・明治の象徴的人物です。",
      achievements: [
        "坂本龍馬の仲介で長州藩と「薩長同盟」を結び、倒幕運動を導いた",
        "勝海舟との会談で「江戸城無血開城」を実現し、江戸の町を戦火から守った",
        "明治政府で廃藩置県などを進めたのち下野し、1877年の「西南戦争」で命を落とした"
      ],
      historyPoint: "明治維新をともに成し遂げた西郷隆盛と大久保利通は、武士の立場や朝鮮への対応をめぐって道を分かちました。時代の大きな変化が生んだ悲劇として学ばれます。",
      rememberLine: "西郷隆盛は、薩長同盟と江戸城無血開城で明治維新を導き、西南戦争で散った！",
      discoveryQuestion: "明治維新を一緒に成し遂げた西郷隆盛と大久保利通が、なぜ西南戦争で戦うことになったのだろう？"
    },
    fig_okubo: {
      eraDetail: "明治時代初期（1860〜1870年代）",
      whoIsIt: "西郷隆盛とともに明治維新を成し遂げ、明治政府の実務のトップとして日本の近代化を力強く進めた政治家です。",
      achievements: [
        "「岩倉使節団」の副使として欧米を視察し、西洋の近代産業をじかに学んだ",
        "富岡製糸場の運営や鉄道・工場の整備など「殖産興業」を強力に推し進めた",
        "内務卿として明治政府の土台を固め、西南戦争を鎮圧して近代国家の枠組みを守った"
      ],
      historyPoint: "大久保利通は西郷隆盛と対立したのちも日本の近代化を最優先に進めましたが、西南戦争の翌1878年に暗殺されました。その志は伊藤博文ら次世代へ引き継がれました。",
      rememberLine: "大久保利通は、岩倉使節団の経験を活かし、「殖産興業」で日本の近代化を進めた！",
      discoveryQuestion: "大久保利通が欧米を視察したあと、急いで「殖産興業」を進めたのはなぜだろう？"
    },
    fig_okuma: {
      eraDetail: "明治〜大正時代（19世紀後半〜20世紀初め）",
      whoIsIt: "早い国会開設と議会政治を訴えた政治家であり、早稲田大学の創立者としても知られる人物です。",
      achievements: [
        "自由民権運動の流れの中で「立憲改進党」を結成し、議会中心の政治を目指した",
        "1882年に東京専門学校（現在の「早稲田大学」）を創立し、多くの人材を育てた",
        "のちに内閣総理大臣を2度務め、日本初の政党内閣（隈板内閣）を率いた"
      ],
      historyPoint: "憲法と国会づくりを進めた伊藤博文や、慶應義塾を創った福沢諭吉と並び、政治と言論・教育の両面から近代日本の議会政治を育てた人物です。",
      rememberLine: "大隈重信は、立憲改進党と早稲田大学を創り、議会政治の発展に尽くした！",
      discoveryQuestion: "大隈重信が政治家でありながら大学（早稲田大学）を創設したのはなぜだろう？"
    },
    fig_soseki: {
      eraDetail: "明治〜大正時代（19世紀末〜20世紀初め）",
      whoIsIt: "急激に西洋化する明治の社会の中で、人々の悩みやユーモアを描き出した日本近代文学を代表する文豪です。",
      achievements: [
        "軽妙な風刺小説『吾輩は猫である』や青春小説『坊っちゃん』で大評判となった",
        "『三四郎』『こころ』など、近代人の心の葛藤を深く描く名作を残した",
        "正岡子規と親交を結び、俳句の世界でもすぐれた作品を残した"
      ],
      historyPoint: "夏目漱石は政府の留学生としてイギリスへ渡り、西洋と日本の文化の違いに深く悩んだ経験をもとに、近代化をただ真似るだけではない日本のあり方を作品で問い続けました。",
      rememberLine: "夏目漱石は、『吾輩は猫である』『坊っちゃん』などで明治の近代文学を代表した！",
      discoveryQuestion: "夏目漱石が猫の目線から人間を観察する『吾輩は猫である』を書いた面白さはどこにあるのだろう？"
    },
    fig_ichiyo: {
      eraDetail: "明治時代中期（19世紀末）",
      whoIsIt: "わずか24歳で亡くなるまでの短い期間に数々の名作を生み出し、日本初の職業女性作家の先駆となった人物です。",
      achievements: [
        "下町に暮らす子どもたちの心の揺れを描いた名作『たけくらべ』を著した",
        "明治社会の女性の苦しみや強さを描いた『にごりえ』『十三夜』を発表した",
        "紫式部ら平安の古典文学の教養を活かし、美しい文体で明治文壇に高く評価された"
      ],
      historyPoint: "樋口一葉は2004年から2024年まで五千円札の肖像にも選ばれました。古典の教養と鋭い観察眼で、明治の庶民の暮らしを今に伝えています。",
      rememberLine: "樋口一葉は、『たけくらべ』などの名作を残した明治を代表する女性作家！",
      discoveryQuestion: "樋口一葉の小説が、平安時代の古典文学ともつながっているのはどんなところだろう？"
    },
    fig_noguchi: {
      eraDetail: "明治〜大正時代（20世紀初め）",
      whoIsIt: "幼い頃の大やけどという逆境を乗り越え、世界中の感染症研究に挑んだ世界的細菌学者です。",
      achievements: [
        "福島県に生まれ、左手のやけどの手術をきっかけに医学の道を志した",
        "アメリカへ渡ってロックフェラー医学研究所で活躍し、病原体の研究で世界に名を知られた",
        "中南米やアフリカで「黄熱病」の研究に身を捧げ、現地で感染し51歳で亡くなった"
      ],
      historyPoint: "江戸時代に杉田玄白らが『解体新書』で開いた西洋医学の学びは、明治時代に野口英世のような世界最前線で活躍する日本人科学者へと花開きました。",
      rememberLine: "野口英世は、逆境を乗り越えて世界へ羽ばたき、黄熱病などの細菌学研究に尽くした！",
      discoveryQuestion: "野口英世は、なぜ危険を承知でアフリカまで黄熱病の研究に向かったのだろう？"
    },
    fig_xavier: {
      eraDetail: "戦国時代（16世紀中ごろ）",
      whoIsIt: "1549年に鹿児島へ上陸し、日本に初めてキリスト教を伝えたイエズス会の宣教師です。",
      achievements: [
        "1549年に鹿児島へ来航し、九州・山口・京都などでキリスト教を広めた",
        "ヨーロッパの進んだ知識や南蛮貿易を通じた西洋文化の伝来につながった",
        "日本人の勤勉さや礼儀正しさを高く評価し、ヨーロッパへ紹介した"
      ],
      historyPoint: "1543年の鉄砲伝来と1549年のキリスト教伝来は、日本がヨーロッパ世界と初めて直接出会った大きな節目です。のちに織田信長は南蛮貿易を保護しました。",
      rememberLine: "フランシスコ・ザビエルは、1549年に日本へキリスト教を伝えた宣教師！",
      discoveryQuestion: "ザビエルが伝えたキリスト教や西洋の文化を、戦国大名たちはなぜ歓迎したのだろう？"
    },
    fig_chikamatsu: {
      eraDetail: "江戸時代前期（17世紀後半〜18世紀初め）",
      whoIsIt: "江戸時代の元禄文化を代表する脚本家です。人形浄瑠璃や歌舞伎の名作を数多く書き上げました。",
      achievements: [
        "大坂の町人の恋や人情を描いた『曽根崎心中』などの世話物を大ヒットさせた",
        "人形浄瑠璃や歌舞伎の脚本を数多く手がけ、町人文化を大きく盛り上げた",
        "松尾芭蕉や井原西鶴と並び、京都・大坂（上方）を中心とする元禄文化を代表した"
      ],
      historyPoint: "平和な江戸時代に商業が栄えたことで、武士だけでなく町人たちも芝居や文学を楽しむ「元禄文化」が生まれました。",
      rememberLine: "近松門左衛門は、『曽根崎心中』など人形浄瑠璃・歌舞伎の脚本を書いた！",
      discoveryQuestion: "近松門左衛門の描いた町人の物語が、なぜ当時の人々に熱狂的に支持されたのだろう？"
    },
    fig_katsu: {
      eraDetail: "幕末（19世紀中ごろ）",
      whoIsIt: "幕府の海軍を率いて太平洋を横断し、幕末の動乱の中で江戸の町を戦火から救った政治家です。",
      achievements: [
        "1860年、軍艦「咸臨丸」の艦長として福沢諭吉らとともに太平洋を横断しアメリカへ渡った",
        "神戸海軍操練所を開き、坂本龍馬ら多くの若者に西洋の航海術や世界の情勢を教えた",
        "1868年に西郷隆盛と会談し、戦いなく江戸城を明け渡す「江戸城無血開城」を実現した"
      ],
      historyPoint: "幕府と新政府軍が江戸で総力戦になれば、百万都市・江戸が焼け野原になり外国の介入を招く恐れがありました。勝海舟と西郷隆盛の話し合いが日本の未来を守りました。",
      rememberLine: "勝海舟は、咸臨丸で渡米し、西郷隆盛との会談で江戸城無血開城を実現した！",
      discoveryQuestion: "勝海舟と西郷隆盛は、立場が違うのにどうやって話し合いで江戸城無血開城を実現できたのだろう？"
    },
    fig_kido: {
      eraDetail: "幕末〜明治時代初期（19世紀後半）",
      whoIsIt: "長州藩の中心（桂小五郎）として明治維新を導き、新政府の仕組みづくりを担った政治家です。",
      achievements: [
        "坂本龍馬の仲介のもと、西郷隆盛とともに「薩長同盟」を結び倒幕を進めた",
        "明治新政府の基本方針である「五箇条の御誓文」の起草に中心として関わった",
        "版籍奉還・廃藩置県を推進し、岩倉使節団の副使として欧米の憲法や教育を視察した"
      ],
      historyPoint: "西郷隆盛・大久保利通・木戸孝允の3人は「維新の三傑」と呼ばれ、江戸幕府の終わりから明治政府の誕生までを中心に支えました。",
      rememberLine: "木戸孝允は、薩長同盟を結び、五箇条の御誓文や廃藩置県で明治維新を進めた！",
      discoveryQuestion: "木戸孝允が「五箇条の御誓文」で新しい国のルールを広く宣言したのはなぜだろう？"
    },
    fig_meiji: {
      eraDetail: "明治時代（1868〜1912年）",
      whoIsIt: "日本の近代化と文明開化の時代を象徴した明治時代の天皇です。都を京都から東京へ移しました。",
      achievements: [
        "1868年に「五箇条の御誓文」を示し、新しい国づくりの方針を明らかにした",
        "江戸を東京と改めて都を移し、文明開化や学制・鉄道整備など近代化を進めた",
        "1889年に東アジア初の近代憲法「大日本帝国憲法」を発布した"
      ],
      historyPoint: "明治時代の約45年間で、日本は江戸時代の封建社会から憲法・国会・鉄道・近代産業を備えた近代国家へと大きく姿を変えました。",
      rememberLine: "明治天皇の時代に、明治維新・文明開化・大日本帝国憲法の発布が進んだ！",
      discoveryQuestion: "都を京都から東京へ移したことで、日本の政治や暮らしはどう変わったのだろう？"
    },
    fig_itagaki: {
      eraDetail: "明治時代（19世紀後半）",
      whoIsIt: "国民が選ぶ国会を開くよう訴え、「自由民権運動」を全国に広げた土佐（高知県）出身の政治家です。",
      achievements: [
        "1874年に「民撰議院設立建白書」を政府へ提出し、国会開設を求める運動を始めた",
        "言論の力で国民の権利を守る「自由民権運動」を広げ、1881年に「自由党」を結成した",
        "大隈重信らとともに、1890年の国会開設（帝国議会）への道を切り開いた"
      ],
      historyPoint: "西南戦争ののち、武力ではなく言論と運動で政治を変えようとする自由民権運動が高まり、政府も10年後の国会開設を約束するようになりました。",
      rememberLine: "板垣退助は、自由党を結成し、国会開設を求める「自由民権運動」を進めた！",
      discoveryQuestion: "板垣退助が「武力」ではなく「言論と国会」で政治を変えようとしたのはなぜだろう？"
    },
    fig_mutsu: {
      eraDetail: "明治時代中期（19世紀末）",
      whoIsIt: "明治政府の外務大臣として粘り強い外交を行い、不平等条約の改正に大きな突破口を開いた外交官です。",
      achievements: [
        "1894年、イギリスと「日英通商航海条約」を結び、領事裁判権の撤廃に成功した",
        "欧米諸国と対等な外交関係を築くため、憲法や法律の整備を背景に交渉を進めた",
        "日清戦争後の下関条約の交渉でも全権を務めた"
      ],
      historyPoint: "幕末に結んだ不平等条約には「領事裁判権」と「関税自主権がないこと」の2つの問題がありました。陸奥宗光が領事裁判権を撤廃し、のちに小村寿太郎が関税自主権を回復します。",
      rememberLine: "陸奥宗光は、日英通商航海条約を結び、領事裁判権の撤廃に成功した！",
      discoveryQuestion: "領事裁判権をなくすために、日本が先に憲法や法律を整える必要があったのはなぜだろう？"
    },
    fig_togo: {
      eraDetail: "明治時代後期（20世紀初め）",
      whoIsIt: "日露戦争で日本海軍の連合艦隊を指揮し、日本海海戦を勝利へ導いた海軍軍人です。",
      achievements: [
        "1904年に始まった「日露戦争」で連合艦隊司令長官として艦隊を率いた",
        "1905年の「日本海海戦」でロシアのバルチック艦隊を破り、戦争の行方を決めた",
        "戦艦三笠の艦上から指揮を執り、ポーツマス条約での講和につながる転機を作った"
      ],
      historyPoint: "日露戦争は日本の国力に大きな負担をかけ、多くの命が失われました。日本海海戦ののち、アメリカ大統領の仲介によって小村寿太郎らがポーツマス条約を結び戦争を終わらせました。",
      rememberLine: "東郷平八郎は、日露戦争の日本海海戦で連合艦隊を指揮した！",
      discoveryQuestion: "日露戦争のあと、日本がすぐにアメリカを通じて講和を求めたのはなぜだろう？"
    },
    fig_komura: {
      eraDetail: "明治時代後期（20世紀初め）",
      whoIsIt: "日露戦争後の講和交渉と、不平等条約の完全改正を成し遂げた明治時代を代表する外交官です。",
      achievements: [
        "1905年にアメリカのポーツマスで「ポーツマス条約」を結び、日露戦争を終結させた",
        "1911年にアメリカなどと新条約を結び、念願の「関税自主権」を回復した",
        "陸奥宗光の領事裁判権撤廃と合わせ、幕末以来の不平等条約の改正を完了させた"
      ],
      historyPoint: "ポーツマス条約では賠償金が得られなかったため国内から激しい批判も受けましたが、日本の財政限界を見据えて戦争を終わらせた苦渋の決断でした。",
      rememberLine: "小村寿太郎は、ポーツマス条約を結び、関税自主権を回復して条約改正を完了した！",
      discoveryQuestion: "関税自主権を回復できたことで、日本の産業や貿易はどう変わったのだろう？"
    },
    fig_wakatakeru: {
      eraDetail: "古墳時代（5世紀後半）",
      whoIsIt: "古墳時代に大和政権の力を関東から九州まで広げた大王（『日本書紀』の雄略天皇にあたるとされる）です。",
      achievements: [
        "埼玉県・稲荷山古墳の鉄剣と熊本県・江田船山古墳の鉄刀に「ワカタケル大王」の名が刻まれた",
        "近畿地方の大和政権が、各地の豪族を従えて広大な範囲を治めていた証拠を残した",
        "中国の南朝（宋）へ使いを送り、東アジアとの外交にも力を入れたとされる"
      ],
      historyPoint: "文字の記録がほとんどなかった5世紀の日本で、遠く離れた埼玉と熊本から同じ大王の名が刻まれた鉄剣が見つかったことは、大和政権の広がりを示す大発見です。",
      rememberLine: "ワカタケル大王は、稲荷山古墳の鉄剣に名が刻まれた古墳時代の大王！",
      discoveryQuestion: "埼玉と熊本の古墳から同じ「ワカタケル大王」の名が刻まれた剣が見つかったのはなぜだろう？"
    },
    fig_yoshiie: {
      eraDetail: "平安時代後期（11世紀後半）",
      whoIsIt: "「八幡太郎」と呼ばれ、東北地方の戦いで活躍して東国の武士たちから厚い信頼を集めた源氏の武将です。",
      achievements: [
        "父・源頼義とともに「前九年の役」を戦い、さらに「後三年の役」を鎮めた",
        "朝廷から恩賞が出なかった際、私財を投じて部下の武士たちに報い、強い主従関係を築いた",
        "源氏が「武家の棟梁」として東国に根を張り、のちの源頼朝につながる土台を作った"
      ],
      historyPoint: "源義家が東国の武士たちと結んだ厚い信頼関係は、約100年後に子孫の源頼朝が鎌倉幕府を開くときの大きな支えになりました。",
      rememberLine: "源義家は、前九年・後三年の役で活躍し、東国での武士の成長を導いた！",
      discoveryQuestion: "源義家が自分の財産を使ってまで部下に恩賞を与えたことで、武士同士の関係はどう変わったのだろう？"
    },
    fig_zeami: {
      eraDetail: "室町時代前期（14世紀末〜15世紀前半）",
      whoIsIt: "父・観阿弥とともに足利義満の保護を受け、日本の伝統芸能「能」を大成した室町時代の演劇家です。",
      achievements: [
        "猿楽に優雅な美しさ（幽玄）を取り入れ、芸術性の高い仮面劇「能」を完成させた",
        "能の演じ方や芸の心得をまとめた日本最古級の演劇論『風姿花伝』を著した",
        "金閣の北山文化を代表する芸能として、600年以上受け継がれる伝統を築いた"
      ],
      historyPoint: "『風姿花伝』に記された「初心忘るべからず」という言葉は、芸を極める姿勢を表す名言として現代でも広く使われています。",
      rememberLine: "世阿弥は、父・観阿弥と「能」を大成し、『風姿花伝』を著した！",
      discoveryQuestion: "600年以上前に世阿弥が大成した「能」が、今も世界で高く評価されているのはなぜだろう？"
    },
    fig_shibusawa: {
      eraDetail: "明治〜昭和初期（19世紀後半〜20世紀初め）",
      whoIsIt: "日本初の銀行「第一国立銀行」をはじめ約500の企業設立に関わり、「日本資本主義の父」と呼ばれる実業家です。",
      achievements: [
        "ヨーロッパ視察で学んだ株式会社の仕組みを取り入れ、1873年に「第一国立銀行」を設立した",
        "富岡製糸場・王子製紙・東京海上保険など、日本の近代産業を支える多くの企業を育てた",
        "利益だけでなく道徳を重んじる「論語と算盤」の考え方で、学校や福祉事業にも尽くした"
      ],
      historyPoint: "渋沢栄一は2024年から新一万円札の肖像にも選ばれました。大久保利通らの殖産興業と連携しながら、民間の力で日本の近代経済を大きく成長させました。",
      rememberLine: "渋沢栄一は、第一国立銀行を創り、多くの企業を育てた近代産業の父！",
      discoveryQuestion: "渋沢栄一が「お金もうけ（算盤）」だけでなく「道徳（論語）」も大切にしたのはなぜだろう？"
    }
  };
  var EXPANSION_RELATED_QUESTIONS = {
    rel_kinin: "福岡県志賀島で見つかった「金印」は、古代の日本と中国の関係について何を教えてくれるのだろう？",
    rel_daisenkofun: "大仙古墳が上から見ると鍵穴の形（前方後円墳）をしているのはなぜだろう？",
    rel_haniwa: "古墳のまわりに並べられた埴輪には、どんな願いが込められていたのだろう？",
    rel_tekken: "稲荷山古墳から出土した鉄剣の文字が、なぜ日本史の大発見になったのだろう？",
    rel_taihoritsuryo: "大宝律令ができたことで、日本の国づくりはどう進歩したのだろう？",
    rel_heijokyo: "奈良の都・平城京は、今の奈良の町とどんなところが似ているのだろう？",
    rel_kojiki: "奈良時代に書かれた『古事記』が、江戸時代の本居宣長とどうつながるのだろう？",
    rel_kentoshi: "菅原道真が遣唐使の停止を提案したことで、日本の文化はどう変わったのだろう？",
    rel_yoshiie_war: "前九年・後三年の役を通じて、なぜ源氏が武士たちのリーダーとして信頼されたのだろう？",
    rel_genpei: "源平合戦・壇ノ浦の戦いの勝利は、武士の時代にどんな変化をもたらしたのだろう？",
    rel_kongorikishi: "運慶らが彫った東大寺南大門の金剛力士像は、どんな工夫で迫力を出しているのだろう？",
    rel_jodoshinshu: "親鸞の浄土真宗をはじめとする鎌倉仏教は、なぜ庶民に広く受け入れられたのだろう？",
    rel_ginkaku: "足利義政の銀閣・東山文化は、現代の私たちの和室や暮らしとどうつながっているのだろう？",
    rel_noh: "室町時代に世阿弥が大成した「能」では、なぜ面（おもて）をつけて演じるのだろう？",
    rel_nanban: "南蛮貿易とキリスト教の伝来によって、日本の暮らしにはどんな新しいものが広まったのだろう？",
    rel_honnoji: "1582年の本能寺の変は、戦国時代の天下統一をどう動かしたのだろう？",
    rel_joruri: "人形浄瑠璃や歌舞伎が江戸・大坂の町人たちに大人気となった理由は何だろう？",
    rel_kyoho: "徳川吉宗の享保の改革は、のちの寛政の改革にどんな影響を与えたのだろう？",
    rel_ukiyoe: "江戸の浮世絵が、なぜ現代の世界中の人々からも高く評価されているのだろう？",
    rel_fugaku: "葛飾北斎の『富嶽三十六景』が世界中で愛されている理由は何だろう？",
    rel_muketsu: "江戸城無血開城によって、もし戦いが起きていたらどうなっていたのだろう？",
    rel_gokajo: "五箇条の御誓文は、江戸時代までの政治のやり方とどこが大きく違うのだろう？",
    rel_haihan: "廃藩置県で全国の「藩」を「県」に変えたことで、日本はどう変わったのだろう？",
    rel_meijiishin: "明治維新によって、江戸時代までの暮らしや身分はどう変わったのだろう？",
    rel_shokusan: "大久保利通や渋沢栄一が進めた殖産興業と富岡製糸場は、日本の近代化をどう支えたのだろう？",
    rel_treaty_rev: "陸奥宗光と小村寿太郎が長い年月をかけて「条約改正」を目指したのはなぜだろう？",
    rel_nichiro: "日露戦争の日本海海戦は、世界の国々にどんな影響を与えたのだろう？",
    rel_portsmouth: "ポーツマス条約を結ぶ際、小村寿太郎はどんな難しい判断を迫られたのだろう？",
    rel_daiichi_bank: "渋沢栄一が日本初の銀行「第一国立銀行」を創ったことで、人々のビジネスはどう変わったのだろう？",
    rel_saikingaku: "野口英世の細菌学研究は、江戸時代の杉田玄白の蘭学とどうつながっているのだろう？"
  };

  // src/data/studyData.ts
  var BASE_FIGURE_STUDY_PROFILES = {
    fig_himiko: {
      eraDetail: "弥生時代（3世紀ごろ）",
      whoIsIt: "多くのクニが争っていた弥生時代後期に、30あまりのクニをまとめた邪馬台国の女王です。祭祀や占いの力で人々を導いたと伝えられています。",
      achievements: [
        "中国の「魏」に使いを送り、皇帝から「親魏倭王」の称号と銅鏡を贈られた",
        "争いが続いていたクニグニをまとめ、邪馬台国を中心としたまとまりを築いた",
        "当時の日本（倭）の暮らしが中国の歴史書『魏志倭人伝』に記録された"
      ],
      historyPoint: "邪馬台国が九州にあったのか近畿（畿内）にあったのかは、現在も研究が続いており確定していません。また、志賀島で見つかった「漢委奴国王」の金印は卑弥呼より前の時代（奴国）のもので、勾玉も弥生時代の文化を示す重要資料としてあわせて学びます。",
      rememberLine: "邪馬台国の女王・卑弥呼は、魏と交流して『魏志倭人伝』に記された！",
      discoveryQuestion: "卑弥呼は、なぜ遠く離れた中国の「魏」へ使いを送ったのだろう？"
    },
    fig_shotoku: {
      eraDetail: "飛鳥時代（6世紀末〜7世紀初め）",
      whoIsIt: "推古天皇の摂政として政治を進めた皇族（厩戸王）です。大陸の進んだ制度や仏教を取り入れ、天皇を中心とする国づくりの土台を築いたとされます。",
      achievements: [
        "家柄だけでなく才能や功績で位を定める「冠位十二階」を定めたとされる",
        "役人の心構えを示した「十七条の憲法」を制定したと伝えられる",
        "小野妹子ら「遣隋使」を隋へ派遣し、法隆寺などの飛鳥文化を育んだ"
      ],
      historyPoint: "『日本書紀』に記された聖徳太子の事績（十七条の憲法や法隆寺建立の経緯など）には後世の伝承も含まれるとする研究もあり、現在では「厩戸王（聖徳太子）」として慎重に学ばれます。",
      rememberLine: "聖徳太子は、冠位十二階・十七条の憲法・遣隋使で飛鳥の国づくりを進めた！",
      discoveryQuestion: "聖徳太子が「冠位十二階」で家柄ではなく能力を重視したのはなぜだろう？"
    },
    fig_nakanooe: {
      eraDetail: "飛鳥時代（7世紀中ごろ）",
      whoIsIt: "のちに天智天皇となった皇子です。強い力を持っていた豪族・蘇我氏を倒し、天皇を中心とする律令国家づくりへの改革を推し進めました。",
      achievements: [
        "中臣鎌足らと協力して蘇我入鹿を倒し、「大化の改新」（645年）を始めた",
        "豪族の土地と人々を国家のものとする「公地公民」の考え方を進めた",
        "「白村江の戦い」の敗戦後、九州の防衛強化や戸籍づくりを進めた"
      ],
      historyPoint: "大化の改新で始まった改革は一度で完成したわけではなく、白村江の戦い（663年）の危機を経て、律令に基づく中央集権国家へと段階的に整えられていきました。",
      rememberLine: "中大兄皇子は、中臣鎌足と大化の改新を進め、天皇中心の国づくりを開いた！",
      discoveryQuestion: "中大兄皇子は、なぜ豪族の土地を国のものにする「公地公民」を目指したのだろう？"
    },
    fig_shomu: {
      eraDetail: "奈良時代（8世紀中ごろ）",
      whoIsIt: "疫病や飢饉、政治の混乱が続いた奈良時代に、仏教の力によって国を安定させようとした天皇です。",
      achievements: [
        "全国各地に「国分寺・国分尼寺」を建てるよう命じた",
        "都の平城京に「東大寺」を建て、「奈良の大仏」を造立した",
        "国際色豊かな宝物を納めた「正倉院」など、天平文化を花開かせた"
      ],
      historyPoint: "大仏造立には莫大な費用と人手が必要だったため、民衆から厚い信頼を得ていた僧・行基の協力を得て全国から支援を集めました。歴史テーマ「奈良の仏教と国づくり」でも二人は深くつながっています。",
      rememberLine: "聖武天皇は、仏教の力で国を守るため東大寺と奈良の大仏を造った！",
      discoveryQuestion: "聖武天皇は、なぜ大変な労力をかけて奈良の大仏を造ったのだろう？"
    },
    fig_gyoki: {
      eraDetail: "奈良時代（8世紀前半〜中ごろ）",
      whoIsIt: "寺の中だけでなく町や村に出て人々に仏教を説き、暮らしを助ける社会事業を行った僧です。",
      achievements: [
        "農業を支える「ため池」や、川を渡るための「橋」を各地に造った",
        "旅人が休める施設（布施屋）を整備し、民衆の生活を支えた",
        "聖武天皇に招かれ、東大寺の「奈良の大仏」造立に民衆の協力を集めた"
      ],
      historyPoint: "はじめは朝廷から布教を制限されていましたが、民衆の強い支持と土木事業の功績が認められ、のちに日本初の大僧正として大仏造立の責任者の一人となりました。",
      rememberLine: "行基は、ため池や橋づくりで人々を助け、奈良の大仏造立にも力を尽くした！",
      discoveryQuestion: "行基が聖武天皇から大仏造立の協力を求められたのはなぜだろう？"
    },
    fig_ganjin: {
      eraDetail: "奈良時代（8世紀中ごろ）",
      whoIsIt: "正しい仏教の決まり（戒律）を日本へ伝えるため、中国（唐）から命がけで海を渡ってきた高僧です。",
      achievements: [
        "5度の渡航失敗と失明の苦難を乗り越え、6度目の航海で来日を果たした",
        "正式な僧となるための決まり「戒律」を伝え、東大寺に戒壇を設けた",
        "奈良に「唐招提寺」を建立し、弟子たちによって「鑑真和上坐像」が造られた"
      ],
      historyPoint: "鑑真は仏教だけでなく、薬学・建築・彫刻など当時の最先端だった唐の文化も日本へもたらしました。国宝の「鑑真和上坐像」は、失明しても穏やかな表情を保つ姿を今に伝えています。",
      rememberLine: "鑑真は、苦難を乗り越えて来日し、戒律と唐招提寺を残した！",
      discoveryQuestion: "鑑真は、なぜ何度も失敗しながらも日本へ渡ろうとし続けたのだろう？"
    },
    fig_michinaga: {
      eraDetail: "平安時代中期（10世紀末〜11世紀初め）",
      whoIsIt: "藤原氏の全盛期を築いた平安時代の有力貴族です。朝廷の政治の実権を握り、華やかな貴族文化を花開かせました。",
      achievements: [
        "娘たちを天皇のきさきにし、「摂関政治」の絶頂期を築いた",
        "自らの栄華を満月にたとえた有名な和歌「この世をば…」を詠んだ",
        "娘・彰子に紫式部ら優れた女房を仕えさせ、平安宮廷の文化を育てた"
      ],
      historyPoint: "藤原氏が力を握れたのは、天皇の外祖父（母方の祖父）として幼い天皇を補佐する「摂政」や、成人後の「関白」を代々務めたためです。中大兄皇子と協力した中臣鎌足が藤原氏の祖にあたります。",
      rememberLine: "藤原道長は、摂関政治の頂点に立ち、平安貴族の文化を花開かせた！",
      discoveryQuestion: "藤原道長は、どうやって天皇のそばで強い政治の力を握ったのだろう？"
    },
    fig_murasaki: {
      eraDetail: "平安時代中期（11世紀初め）",
      whoIsIt: "藤原道長の娘・彰子に仕えた宮廷の女房で、日本文学を代表する長編物語を著した作家です。",
      achievements: [
        "日本独自の「かな文字」を用い、全54帖の『源氏物語』を著した",
        "宮廷の儀式や同時代の女房たちの様子を『紫式部日記』に記録した",
        "唐の文化を日本風に取り入れた「国風文化」の文学を代表する存在となった"
      ],
      historyPoint: "遣唐使の停止後、日本の気候や感性に合った「国風文化」が花開きました。かな文字の発達により、細やかな心の動き（もののあはれ）を日本語で豊かに表現できるようになりました。",
      rememberLine: "紫式部は、かな文字で『源氏物語』を書き、国風文化を代表した！",
      discoveryQuestion: "紫式部が漢字だけでなく「かな文字」で物語を書いたことで何が変わったのだろう？"
    },
    fig_seishonagon: {
      eraDetail: "平安時代中期（10世紀末〜11世紀初め）",
      whoIsIt: "一条天皇の皇后・定子に仕えた女房で、鋭い観察眼と機知に富んだ文章で知られる随筆家です。",
      achievements: [
        "「春はあけぼの」で有名な日本三大随筆のひとつ『枕草子』を著した",
        "日常の美しさや面白さを見出す「をかし」の美意識を表現した",
        "紫式部と並び、かな文字による平安宮廷文学の黄金期を築いた"
      ],
      historyPoint: "紫式部の『源氏物語』がしみじみとした感情「もののあはれ」を描くのに対し、清少納言の『枕草子』は明るく知的な美意識「をかし」が特徴です。二人は歴史テーマ「国風文化と平安文学」でつながります。",
      rememberLine: "清少納言は、「をかし」の美意識で随筆『枕草子』を著した！",
      discoveryQuestion: "『枕草子』の「をかし」は、『源氏物語』の雰囲気とどう違うのだろう？"
    },
    fig_yoritomo: {
      eraDetail: "平安時代末期〜鎌倉時代初め（12世紀末）",
      whoIsIt: "源平の合戦で平氏を滅ぼし、日本で初めて本格的な武士の政権（鎌倉幕府）を開いた武将です。",
      achievements: [
        "鎌倉に本拠を置き、御家人を統率する「侍所」などを整えて「鎌倉幕府」を開いた",
        "全国に「守護・地頭」を置き、土地と治安を管理する仕組みを作った",
        "将軍と「御家人」の間で「御恩と奉公」の主従関係を築いた"
      ],
      historyPoint: "鎌倉幕府の成立年は、守護・地頭の設置が認められた1185年とする見方と、頼朝が征夷大将軍に任じられた1192年とする見方などがあり、段階的に成立したと考えられています。",
      rememberLine: "源頼朝は、鎌倉幕府を開き、守護・地頭と御家人で武士の世を築いた！",
      discoveryQuestion: "源頼朝は、なぜ京都ではなく鎌倉に幕府を開いたのだろう？"
    },
    fig_tokimune: {
      eraDetail: "鎌倉時代後期（13世紀後半）",
      whoIsIt: "鎌倉幕府の8代執権（政治のリーダー）として、元（モンゴル帝国）の襲来から国を守った武将です。",
      achievements: [
        "文永の役（1274年）・弘安の役（1281年）の二度の「元寇」で防衛を指揮した",
        "九州の御家人に命じて「博多湾の防塁」を築き、元軍の上陸を阻んだ",
        "戦いの様子は御家人・竹崎季長の『蒙古襲来絵詞』に描かれて伝えられた"
      ],
      historyPoint: "元寇は退けましたが、新しい領地を得られなかったため御家人へ十分な恩賞を与えられず、御家人の暮らしが苦しくなって「御恩と奉公」の仕組みが揺らぎ始めました。",
      rememberLine: "北条時宗は、執権として博多湾の防塁を築き、二度の元寇から国を守った！",
      discoveryQuestion: "元寇のあと、勝ったはずの鎌倉幕府の力が弱まっていったのはなぜだろう？"
    },
    fig_yoshimitsu: {
      eraDetail: "室町時代前期（14世紀末〜15世紀初め）",
      whoIsIt: "室町幕府の3代将軍です。南北朝の争いを終わらせて幕府の全盛期を築き、貿易と文化を栄えさせました。",
      achievements: [
        "約60年続いた南北朝の対立を統一し、室町幕府の力を最も高めた",
        "「勘合」という証明書を用いた「日明貿易」を始め、大きな利益を得た",
        "京都に「金閣」を建て、公家と武家の文化が融合した「北山文化」を育んだ"
      ],
      historyPoint: "日明貿易で「勘合」が使われたのは、当時東アジアの海で活動していた海賊（倭寇）と正式な貿易船を見分けるためでした。この貿易船にはのちに画僧・雪舟も乗り込みました。",
      rememberLine: "足利義満は、日明貿易で栄え、金閣に象徴される北山文化を築いた！",
      discoveryQuestion: "足利義満が日明貿易で「勘合」という割り印を使ったのはなぜだろう？"
    },
    fig_sesshu: {
      eraDetail: "室町時代（15世紀後半）",
      whoIsIt: "室町時代に活躍した禅僧・画家です。墨の濃淡だけで自然を描く水墨画を、日本独自の芸術へと大成しました。",
      achievements: [
        "日明貿易の遣明船で中国（明）へ渡り、本場の水墨画と山水画を学んだ",
        "日本の実際の風景を力強く描いた国宝『天橋立図』を残した",
        "『四季山水図』などの名作により、室町文化を代表する画家となった"
      ],
      historyPoint: "雪舟は中国の画法をそのまま真似るのではなく、自分の目で見た日本の山や海を力強い輪郭線と余白で表現しました。足利義満が始めた日明貿易の交流が、雪舟の渡航にもつながっています。",
      rememberLine: "雪舟は、明で学んだ水墨画を大成し、『天橋立図』などの傑作を残した！",
      discoveryQuestion: "雪舟の描いた水墨画は、色を使わずにどうやって山や霧の奥行きを表したのだろう？"
    },
    fig_nobunaga: {
      eraDetail: "戦国・安土桃山時代（16世紀後半）",
      whoIsIt: "新しい発想と戦術で戦国時代の秩序を塗り替え、天下統一への道を大きく切り開いた武将です。",
      achievements: [
        "「長篠の戦い」で大量の「鉄砲」と馬防柵を活かし、戦術を大きく変えた",
        "自由な商売を認める「楽市・楽座」を進め、城下町の商業を活発にした",
        "本格的な天守を備えた豪華な「安土城」を琵琶湖畔に築いた"
      ],
      historyPoint: "織田信長は室町幕府を事実上終わらせ、天下統一目前の1582年に本能寺の変で倒れました。その後を豊臣秀吉、さらに徳川家康が継ぎ、戦国時代から江戸時代へと歴史がつながっていきます。",
      rememberLine: "織田信長は、鉄砲の活用と楽市・楽座で天下統一の道を切り開いた！",
      discoveryQuestion: "織田信長が「楽市・楽座」で商売の決まりを自由にした狙いは何だろう？"
    },
    fig_hideyoshi: {
      eraDetail: "安土桃山時代（16世紀末）",
      whoIsIt: "織田信長のあとを継ぎ、100年以上続いた戦国時代を終わらせて日本全国を統一した武将です。",
      achievements: [
        "全国共通の基準で土地と収穫量を調べる「太閤検地」を実施した",
        "農民から武器を取り上げる「刀狩」を行い、武士と農民の身分を分けた（兵農分離）",
        "天下統一の拠点「大阪城」を築いた一方、晩年には「朝鮮出兵」を行った"
      ],
      historyPoint: "太閤検地で田畑の面積と石高（米の収穫量）を確定し、刀狩で農民の一揆を防いだことで、のちの江戸時代にも続く「兵農分離」の社会構造が整いました。",
      rememberLine: "豊臣秀吉は、全国を統一し、太閤検地と刀狩で兵農分離を進めた！",
      discoveryQuestion: "豊臣秀吉が「太閤検地」と「刀狩」をセットで行ったのはなぜだろう？"
    },
    fig_ieyasu: {
      eraDetail: "安土桃山・江戸時代初め（17世紀初め）",
      whoIsIt: "戦国時代に終止符を打ち、約260年間も平和が続く江戸幕府を開いた初代将軍です。",
      achievements: [
        "1600年の「関ヶ原の戦い」に勝利し、全国の支配権を握った",
        "1603年に征夷大将軍となり、「江戸幕府」を開いた",
        "「大坂の陣」で豊臣氏を滅ぼし、戦乱のない世を実現した（死後は日光東照宮にまつられた）"
      ],
      historyPoint: "家康は全国の大名を親藩・譜代・外様に分けて配置し、武家諸法度の基礎を作るなど、長く安定した政治が続く仕組みを整えました。孫の徳川家光がこの体制をさらに完成させます。",
      rememberLine: "徳川家康は、関ヶ原の戦いに勝ち、約260年続く江戸幕府を開いた！",
      discoveryQuestion: "徳川家康が開いた江戸幕府は、なぜ260年以上も長く続いたのだろう？"
    },
    fig_iemitsu: {
      eraDetail: "江戸時代前期（17世紀前半）",
      whoIsIt: "江戸幕府の3代将軍です。祖父・家康が築いた幕府の仕組みを制度として完成させました。",
      achievements: [
        "全国の大名に江戸と領地を往復させる「参勤交代」を制度化した",
        "キリスト教を禁じ、貿易を長崎などに限る「鎖国政策」を完成させた",
        "祖父・家康をまつる「日光東照宮」を豪華な姿へと大改築した"
      ],
      historyPoint: "江戸幕府の支配を支えた「五人組」は、家光個人の思いつきではなく江戸幕府全体で整えられた村・町の連帯責任制度です。また、鎖国中も長崎・対馬・薩摩・松前の「4つの口」で対外交流は続いていました。",
      rememberLine: "徳川家光は、参勤交代と鎖国政策で江戸幕府の支配を完成させた！",
      discoveryQuestion: "徳川家光が全国の大名に「参勤交代」を義務づけたのはなぜだろう？"
    },
    fig_basho: {
      eraDetail: "江戸時代前期（17世紀後半）",
      whoIsIt: "江戸時代の元禄文化を代表する俳人です。旅笠をかぶって全国を歩き、自然や人生を五・七・五に詠みました。",
      achievements: [
        "東北・北陸を巡った紀行文の傑作『奥の細道』を著した",
        "ことば遊びの要素が強かった俳諧・発句（のちの「俳句」）を高い芸術へ高めた",
        "「古池や…」や「閑さや…」など、今も親しまれる数々の名句を残した"
      ],
      historyPoint: "江戸幕府による長い平和と、参勤交代などで整った街道・宿場の発展があったからこそ、松尾芭蕉のような旅の文学や町人中心の「元禄文化」が大きく栄えました。",
      rememberLine: "松尾芭蕉は、全国を旅して『奥の細道』を書き、俳句を芸術に高めた！",
      discoveryQuestion: "松尾芭蕉は、なぜ安全な江戸を離れて長い旅に出たのだろう？"
    },
    fig_genpaku: {
      eraDetail: "江戸時代中期（18世紀後半）",
      whoIsIt: "江戸時代にオランダ語の医学書を日本語へ翻訳し、西洋科学への道を開いた医師・蘭学者です。",
      achievements: [
        "「前野良沢」らと協力し、『ターヘル・アナトミア』を『解体新書』として出版した",
        "実際の解剖図の正確さを確かめ、実証的な科学の大切さを示した",
        "オランダ語を通して西洋の学問を学ぶ「蘭学」が広がるきっかけを作った"
      ],
      historyPoint: "翻訳の現場ではオランダ語に詳しかった前野良沢が中心的な役割を果たしました。歴史テーマ「江戸時代の学問と測量」や直接リンクで、玄白・前野良沢・解体新書は深くつながっています。",
      rememberLine: "杉田玄白は、前野良沢らと『解体新書』を翻訳し、蘭学を広げた！",
      discoveryQuestion: "辞書もほとんどない時代に、杉田玄白たちはどうやってオランダ語を訳したのだろう？"
    },
    fig_ino: {
      eraDetail: "江戸時代後期（19世紀初め）",
      whoIsIt: "50歳を過ぎてから天文学と測量を学び、日本中を自分の足で歩いて精密な日本地図を作り上げた測量家です。",
      achievements: [
        "象限儀などの「測量器具」を携え、蝦夷地から全国を歩いて測量した",
        "17年の歳月をかけて正確な日本地図「伊能図」（大日本沿海輿地全図）のもとを完成させた",
        "蘭学や天文学の知識を実地調査に活かし、日本の科学技術の高さを示した"
      ],
      historyPoint: "伊能忠敬は地図の完成を待たずに亡くなりましたが、弟子たちが作業を引き継いで1821年に完成させました。のちに外国船が来た際も、その正確さに西洋人が驚いたと伝えられます。",
      rememberLine: "伊能忠敬は、全国を歩いて測量し、精密な日本地図「伊能図」を作った！",
      discoveryQuestion: "伊能忠敬は、飛行機も衛星もない江戸時代にどうやって正確な日本地図を描けたのだろう？"
    },
    fig_perry: {
      eraDetail: "江戸時代末期・幕末（1853〜1854年）",
      whoIsIt: "アメリカ東インド艦隊を率いて日本へ来航し、長く続いた鎖国が終わるきっかけを作った海軍提督です。",
      achievements: [
        "1853年に蒸気軍艦「黒船」4隻を率いて浦賀沖へ来航し、開国を求めた",
        "翌1854年に江戸幕府と「日米和親条約」を結んだ",
        "下田・函館の2港が開かれ、日本が世界と再びつながる「開国」の転機となった"
      ],
      historyPoint: "日米和親条約は薪や水の供給などを定めた条約であり、本格的な貿易を始めたのは4年後（1858年）の日米修好通商条約です。黒船来航は、幕末の動乱と明治維新の出発点となりました。",
      rememberLine: "ペリーは、黒船で浦賀に来航し、日米和親条約で日本の開国を促した！",
      discoveryQuestion: "ペリーの乗ってきた「黒船」を見て、江戸幕府や人々が驚いたのはなぜだろう？"
    },
    fig_ryoma: {
      eraDetail: "幕末（1860年代）",
      whoIsIt: "土佐藩を離れて全国を駆け巡り、藩の枠を超えて新しい日本の姿を描いた幕末の志士です。",
      achievements: [
        "長崎で海運や貿易を行う「亀山社中（のちの海援隊）」を設立した",
        "対立していた薩摩藩と長州藩の「薩長同盟」（1866年）を仲介した",
        "幕府が政権を朝廷に返す「大政奉還」の実現に向けた構想を示した"
      ],
      historyPoint: "龍馬は武力衝突を避けながら新しい議会政治を作る構想（船中八策として知られる案など）を練りましたが、大政奉還の直後に京都で暗殺され、明治の世を見ることはできませんでした。",
      rememberLine: "坂本龍馬は、薩長同盟を仲介し、亀山社中や大政奉還で維新へ道を開いた！",
      discoveryQuestion: "坂本龍馬は、なぜ仲の悪かった薩摩藩と長州藩を結びつけようとしたのだろう？"
    },
    fig_ito: {
      eraDetail: "明治時代（19世紀後半）",
      whoIsIt: "明治政府の中心として欧米の制度を学び、日本の近代国家の仕組みと憲法を整えた政治家です。",
      achievements: [
        "1885年に「内閣制度」を創設し、日本の初代内閣総理大臣に就任した",
        "欧米の憲法を調査し、1889年発布の「大日本帝国憲法」の制定を主導した",
        "1890年の「国会開設」（第1回帝国議会）を実現し、立憲政治を始めた"
      ],
      historyPoint: "伊藤博文は明治初期の「岩倉使節団」にも副使として参加し、欧米の政治や産業を視察しました。その経験をもとに、内閣制度・憲法・国会という近代国家の柱を作り上げました。",
      rememberLine: "伊藤博文は、初代内閣総理大臣となり、大日本帝国憲法の制定を進めた！",
      discoveryQuestion: "明治政府が急いで「憲法」と「国会」を作ろうとしたのはなぜだろう？"
    },
    fig_fukuzawa: {
      eraDetail: "幕末〜明治時代（19世紀後半）",
      whoIsIt: "西洋の知識や新しい考え方をわかりやすく紹介し、教育と言論で日本の近代化を引っ張った思想家・教育者です。",
      achievements: [
        "「天は人の上に人を造らず」で始まる『学問のすゝめ』を著した",
        "近代日本を担う人材を育てるため「慶應義塾」を創設した",
        "蘭学や英学の学びを活かし、人々の平等と「文明開化」を広めた"
      ],
      historyPoint: "福沢諭吉は江戸幕府の遣米使節（咸臨丸）や遣欧使節に随行して欧米を視察しましたが、明治政府の「岩倉使節団」には参加していません。政府の役人にならず、民間の立場から教育と啓蒙に尽くしました。",
      rememberLine: "福沢諭吉は、『学問のすゝめ』と慶應義塾で、学びと平等の大切さを説いた！",
      discoveryQuestion: "福沢諭吉は、『学問のすゝめ』でなぜ「学ぶこと」が一番大切だと伝えたのだろう？"
    }
  };
  var FIGURE_STUDY_PROFILES = {
    ...BASE_FIGURE_STUDY_PROFILES,
    ...EXPANSION_FIGURE_STUDY_PROFILES
  };
  function getRelatedStudyProfile(cardId) {
    const card = CARD_BY_ID[cardId];
    if (!card) {
      return {
        rememberLine: "歴史のつながりを知ると、時代の流れが見えてくる！",
        discoveryQuestion: "この歴史資料は、どんな時代のどんな人物とつながっているのだろう？"
      };
    }
    const linkedFigures = card.linkedIds.map((id) => CARD_BY_ID[id]).filter((c) => c && c.kind === "figure").map((c) => c.name);
    const figText = linkedFigures.length > 0 ? linkedFigures.join("・") : ERAS[card.era].name;
    const catName = card.category ? CATEGORIES[card.category].name : "歴史資料";
    const customQuestions = {
      rel_todaiji: "東大寺は、聖武天皇だけでなく行基や運慶ともどのようにつながっているのだろう？",
      rel_daibutsu: "奈良の大仏を造るために、全国からどんな人々が協力したのだろう？",
      rel_kanamoji: "かな文字が生まれたことで、平安時代の文学はどう変わったのだろう？",
      rel_kamakurabakufu: "源頼朝が開いた鎌倉幕府は、北条政子や北条時宗の時代にどう受け継がれたのだろう？",
      rel_toshogu: "日光東照宮は、徳川家康と徳川家光の二人とどう関わっているのだろう？",
      rel_sakoku: "鎖国政策は、なぜ200年以上続いたあとに終わりを迎えたのだろう？",
      rel_magatama: "勾玉は卑弥呼の持ち物と決まっているわけではないのに、なぜ一緒に学ぶのだろう？",
      rel_ganjinzo: "鑑真和上坐像の穏やかな表情から、どんな思いが伝わってくるだろう？",
      rel_samuraidokoro: "鎌倉幕府の「侍所」は、武士たちの社会でどんな役割を果たしたのだろう？",
      rel_goningumi: "五人組は、江戸幕府が村や町を治めるためにどんな仕組みとして機能したのだろう？",
      rel_kaitai: "『解体新書』の出版は、江戸時代の学問にどんな変化をもたらしたのだろう？",
      ...EXPANSION_RELATED_QUESTIONS
    };
    return {
      rememberLine: `${card.name}（${catName}）は、${figText}の時代と「${card.learningAxis}」でつながる！`,
      discoveryQuestion: customQuestions[cardId] ?? `「${card.name}」は、${figText}の活躍や当時の暮らしとどのようにつながっているのだろう？`
    };
  }
  var DEFAULT_SUB_ERA_BY_ERA = {
    ancient: 2,
    nara_heian: 4,
    kamakura_muromachi: 6,
    sengoku_edo: 9,
    meiji: 11
  };
  function parseSubEraFromDetail(eraDetail, fallbackEra) {
    const s = eraDetail ?? "";
    if (s.includes("弥生")) return 0;
    if (s.includes("古墳")) return 1;
    if (s.includes("飛鳥")) return 2;
    if (s.includes("奈良")) return 3;
    if (s.includes("平安")) return 4;
    if (s.includes("鎌倉")) return 5;
    if (s.includes("南北朝") || s.includes("室町")) return 6;
    if (s.includes("幕末")) return 10;
    if (s.includes("明治")) return 11;
    if (s.includes("戦国")) return 7;
    if (s.includes("安土桃山")) return 8;
    if (s.includes("江戸")) return 9;
    return DEFAULT_SUB_ERA_BY_ERA[fallbackEra] ?? 99;
  }
  var CHRONO_RANK_CACHE = /* @__PURE__ */ new Map();
  function getCardChronologicalRank(cardId) {
    const cached = CHRONO_RANK_CACHE.get(cardId);
    if (cached !== void 0) return cached;
    const card = CARD_BY_ID[cardId];
    if (!card) return 9999;
    const eraOrder = ERAS[card.era]?.order ?? 9;
    let subEra = DEFAULT_SUB_ERA_BY_ERA[card.era] ?? 99;
    if (card.kind === "figure") {
      subEra = parseSubEraFromDetail(FIGURE_STUDY_PROFILES[card.id]?.eraDetail, card.era);
    } else {
      const sameEraLinkedSubs = [];
      const anyLinkedSubs = [];
      for (const lid of card.linkedIds) {
        const target = CARD_BY_ID[lid];
        if (!target || target.kind !== "figure") continue;
        const tSub = parseSubEraFromDetail(FIGURE_STUDY_PROFILES[target.id]?.eraDetail, target.era);
        anyLinkedSubs.push(tSub);
        if (target.era === card.era) {
          sameEraLinkedSubs.push(tSub);
        }
      }
      if (sameEraLinkedSubs.length > 0) {
        subEra = Math.min(...sameEraLinkedSubs);
      } else if (anyLinkedSubs.length > 0) {
        subEra = Math.min(...anyLinkedSubs);
      }
    }
    const rank = eraOrder * 20 + subEra;
    CHRONO_RANK_CACHE.set(cardId, rank);
    return rank;
  }

  // src/engine/gameEngine.ts
  var HAND_SIZE = 8;
  var DEFAULT_MAX_ROUNDS = 5;
  var DEFAULT_PLAYER_COUNT = 2;
  var DEFAULT_AI_DIFFICULTY = "normal";
  var MAX_EXCHANGE = 3;
  var MAX_PLAY_CARDS = 5;
  var NO_CHANGE_BONUS_POINTS = 8;
  var FINAL_ROUND_MULTIPLIER = 2;
  var AI_DIFFICULTY_PROFILES = {
    easy: {
      difficulty: "easy",
      label: "よわい",
      shortDesc: "基本役中心・初心者向け",
      name: "見習いAI",
      icon: "🌱",
      colorClass: "p2",
      personality: "sakura",
      tagline: "よわい・基本役中心"
    },
    normal: {
      difficulty: "normal",
      label: "普通",
      shortDesc: "ほどよい手応え",
      name: "歴史博士AI",
      icon: "🎓",
      colorClass: "p2",
      personality: "scholar",
      tagline: "普通・バランス型"
    },
    hard: {
      difficulty: "hard",
      label: "強い",
      shortDesc: "つながり＆大役ねらい",
      name: "軍師AI",
      icon: "⚔️",
      colorClass: "p2",
      personality: "musashi",
      tagline: "強い・大役ねらい"
    }
  };
  var CPU_PROFILES = [
    {
      name: "歴史博士AI",
      icon: "🎓",
      colorClass: "p2",
      personality: "scholar",
      tagline: "つながり重視"
    },
    {
      name: "さくらAI",
      icon: "🌸",
      colorClass: "p3",
      personality: "sakura",
      tagline: "ノーチェンジ派"
    },
    {
      name: "武蔵AI",
      icon: "⚔️",
      colorClass: "p4",
      personality: "musashi",
      tagline: "大役ねらい"
    }
  ];
  function normalizePlayerCount(value, mode) {
    if (mode === "vs_ai") return 2;
    if (value === 2 || value === 3 || value === 4) return value;
    return DEFAULT_PLAYER_COUNT;
  }
  function normalizeRoundCount(value) {
    if (value === 3 || value === 5 || value === 7) return value;
    return DEFAULT_MAX_ROUNDS;
  }
  function normalizeAiDifficulty(value) {
    if (value === "easy" || value === "normal" || value === "hard") return value;
    return DEFAULT_AI_DIFFICULTY;
  }
  function shuffle(arr) {
    const out = [...arr];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
  }
  var HistoricalCardEngine = class extends eventemitter3_default {
    screen = "title";
    mode = "vs_ai";
    playerCount = DEFAULT_PLAYER_COUNT;
    maxRounds = DEFAULT_MAX_ROUNDS;
    aiDifficulty = DEFAULT_AI_DIFFICULTY;
    missionsEnabled = true;
    matchMissions = [];
    lastMissionAwards = [];
    newlyUnlockedLongTermIds = [];
    isNewHighScore = false;
    previousHighScore = 0;
    missionStore;
    turnCount = 0;
    activePlayer = 0;
    phase = "exchange";
    deck = [];
    recyclePool = [];
    reshuffleCount = 0;
    players;
    selectedUids = [];
    focusedUid = null;
    lastDrawnUids = [];
    lastRefillCount = 0;
    noChangeBonusActive = false;
    recentYakus = [];
    scrollEvent = null;
    winnerIndex = -1;
    winnerIndices = [];
    lastSummarizedRound = 0;
    uidCounter = 1;
    aiTimer = null;
    paused = false;
    constructor(missionStore) {
      super();
      this.missionStore = missionStore ?? null;
      this.players = this.createFreshPlayers(this.mode, this.playerCount);
    }
    getMatchConfig() {
      return {
        mode: this.mode,
        playerCount: this.playerCount,
        maxRounds: this.maxRounds,
        aiDifficulty: this.aiDifficulty,
        missionsEnabled: this.missionsEnabled
      };
    }
    setMatchConfig(partial) {
      const nextMode = partial.mode ?? this.mode;
      const nextPlayerCount = normalizePlayerCount(
        partial.playerCount ?? this.playerCount,
        nextMode
      );
      const nextMaxRounds = normalizeRoundCount(partial.maxRounds ?? this.maxRounds);
      const nextAiDifficulty = normalizeAiDifficulty(partial.aiDifficulty ?? this.aiDifficulty);
      const nextMissionsEnabled = typeof partial.missionsEnabled === "boolean" ? partial.missionsEnabled : this.missionsEnabled;
      this.mode = nextMode;
      this.playerCount = nextPlayerCount;
      this.maxRounds = nextMaxRounds;
      this.aiDifficulty = nextAiDifficulty;
      this.missionsEnabled = nextMissionsEnabled;
      if (this.screen === "title") {
        this.players = this.createFreshPlayers(this.mode, this.playerCount);
        this.emitChange();
      }
    }
    createFreshPlayers(mode, count) {
      if (mode === "local2p") {
        const localPresets = [
          { name: "プレイヤー1", icon: "👤", colorClass: "p1" },
          { name: "プレイヤー2", icon: "👥", colorClass: "p2" },
          { name: "プレイヤー3", icon: "🌸", colorClass: "p3" },
          { name: "プレイヤー4", icon: "⚔️", colorClass: "p4" }
        ];
        const clamped = Math.max(2, Math.min(4, count));
        return localPresets.slice(0, clamped).map((preset, idx) => ({
          id: idx,
          name: preset.name,
          icon: preset.icon,
          colorClass: preset.colorClass,
          isAi: false,
          score: 0,
          hand: [],
          discards: [],
          roundsCompleted: 0,
          yakuCount: 0,
          scoredYakus: [],
          missionBonusTotal: 0,
          completedMissionIds: [],
          missionProgress: {}
        }));
      }
      const list = [
        {
          id: 0,
          name: "あなた",
          icon: "👤",
          colorClass: "p1",
          isAi: false,
          score: 0,
          hand: [],
          discards: [],
          roundsCompleted: 0,
          yakuCount: 0,
          scoredYakus: [],
          missionBonusTotal: 0,
          completedMissionIds: [],
          missionProgress: {}
        }
      ];
      const aiCount = Math.max(1, Math.min(3, count - 1));
      if (aiCount === 1) {
        const diffProfile = AI_DIFFICULTY_PROFILES[this.aiDifficulty];
        list.push({
          id: 1,
          name: diffProfile.name,
          icon: diffProfile.icon,
          colorClass: diffProfile.colorClass,
          isAi: true,
          aiPersonality: diffProfile.personality,
          aiTagline: diffProfile.tagline,
          score: 0,
          hand: [],
          discards: [],
          roundsCompleted: 0,
          yakuCount: 0,
          scoredYakus: [],
          missionBonusTotal: 0,
          completedMissionIds: [],
          missionProgress: {}
        });
        return list;
      }
      for (let i = 0; i < aiCount; i++) {
        const profile = CPU_PROFILES[i];
        list.push({
          id: i + 1,
          name: profile.name,
          icon: profile.icon,
          colorClass: profile.colorClass,
          isAi: true,
          aiPersonality: profile.personality,
          aiTagline: profile.tagline,
          score: 0,
          hand: [],
          discards: [],
          roundsCompleted: 0,
          yakuCount: 0,
          scoredYakus: [],
          missionBonusTotal: 0,
          completedMissionIds: [],
          missionProgress: {}
        });
      }
      return list;
    }
    nextUid(prefix) {
      return `${prefix}_${this.uidCounter++}`;
    }
    buildFullDeck() {
      return shuffle(CARD_MASTER).map((c) => ({
        type: "card",
        cardId: c.id,
        uid: this.nextUid("c")
      }));
    }
    drawFromDeck(count) {
      const drawn = [];
      for (let i = 0; i < count; i++) {
        if (this.deck.length === 0) {
          if (this.recyclePool.length > 0) {
            this.deck = shuffle(this.recyclePool).map((cardId) => ({
              type: "card",
              cardId,
              uid: this.nextUid("c")
            }));
            this.recyclePool = [];
            this.reshuffleCount += 1;
          } else {
            this.deck = this.buildFullDeck();
            this.reshuffleCount += 1;
          }
        }
        const next = this.deck.pop();
        if (!next) break;
        drawn.push({ uid: next.uid, cardId: next.cardId });
      }
      return drawn;
    }
    /**
     * Keep unused cards in the player's hand and draw only the missing cards
     * needed to refill up to HAND_SIZE (8).
     */
    refillHand(player) {
      const missing = Math.max(0, HAND_SIZE - player.hand.length);
      const drawn = missing > 0 ? this.drawFromDeck(missing) : [];
      if (drawn.length > 0) {
        player.hand.push(...drawn);
      }
      this.sortHand(player);
      return drawn;
    }
    startNewMatch(modeOrConfig, extraOptions) {
      this.clearAiTimer();
      if (typeof modeOrConfig === "string") {
        const nextMode = modeOrConfig;
        this.mode = nextMode;
        this.playerCount = normalizePlayerCount(
          extraOptions?.playerCount ?? this.playerCount,
          nextMode
        );
        this.maxRounds = normalizeRoundCount(extraOptions?.maxRounds ?? this.maxRounds);
        this.aiDifficulty = normalizeAiDifficulty(
          extraOptions?.aiDifficulty ?? this.aiDifficulty
        );
        if (typeof extraOptions?.missionsEnabled === "boolean") {
          this.missionsEnabled = extraOptions.missionsEnabled;
        }
      } else if (modeOrConfig && typeof modeOrConfig === "object") {
        const nextMode = modeOrConfig.mode ?? this.mode;
        this.mode = nextMode;
        this.playerCount = normalizePlayerCount(
          modeOrConfig.playerCount ?? this.playerCount,
          nextMode
        );
        this.maxRounds = normalizeRoundCount(modeOrConfig.maxRounds ?? this.maxRounds);
        this.aiDifficulty = normalizeAiDifficulty(
          modeOrConfig.aiDifficulty ?? this.aiDifficulty
        );
        if (typeof modeOrConfig.missionsEnabled === "boolean") {
          this.missionsEnabled = modeOrConfig.missionsEnabled;
        }
      } else {
        this.playerCount = normalizePlayerCount(this.playerCount, this.mode);
        this.maxRounds = normalizeRoundCount(this.maxRounds);
      }
      this.screen = "playing";
      this.winnerIndex = -1;
      this.winnerIndices = [];
      this.lastSummarizedRound = 0;
      this.players = this.createFreshPlayers(this.mode, this.playerCount);
      this.matchMissions = this.missionsEnabled ? selectMatchMissions() : [];
      this.lastMissionAwards = [];
      this.newlyUnlockedLongTermIds = [];
      this.isNewHighScore = false;
      this.previousHighScore = 0;
      this.recentYakus = [];
      this.recyclePool = [];
      this.reshuffleCount = 0;
      this.deck = this.buildFullDeck();
      this.turnCount = 1;
      this.activePlayer = 0;
      this.phase = "exchange";
      this.selectedUids = [];
      this.lastDrawnUids = [];
      this.lastRefillCount = 0;
      this.noChangeBonusActive = false;
      this.scrollEvent = null;
      for (const p of this.players) {
        this.refillHand(p);
      }
      this.focusedUid = this.players[0].hand[0]?.uid ?? null;
      this.emit("sfx", "turn");
      this.emitChange();
      this.maybeScheduleAi();
    }
    returnToTitle() {
      this.clearAiTimer();
      this.screen = "title";
      this.scrollEvent = null;
      this.lastSummarizedRound = 0;
      this.players = this.createFreshPlayers(this.mode, this.playerCount);
      this.emitChange();
    }
    setPaused(p) {
      this.paused = p;
      if (p) {
        this.clearAiTimer();
      } else {
        this.maybeScheduleAi(400);
      }
    }
    sortHand(player) {
      const attrOrder = {
        person: 0,
        politics: 1,
        culture: 2,
        battle: 3
      };
      player.hand.sort((a, b) => {
        const ca = CARD_BY_ID[a.cardId];
        const cb = CARD_BY_ID[b.cardId];
        if (!ca || !cb) return 0;
        const ra = getCardChronologicalRank(a.cardId);
        const rb = getCardChronologicalRank(b.cardId);
        if (ra !== rb) return ra - rb;
        const ka = ca.kind === "figure" ? 0 : 1;
        const kb = cb.kind === "figure" ? 0 : 1;
        if (ka !== kb) return ka - kb;
        const aa = attrOrder[getCardAttribute(ca)] ?? 9;
        const ab = attrOrder[getCardAttribute(cb)] ?? 9;
        if (aa !== ab) return aa - ab;
        const idCmp = ca.id.localeCompare(cb.id);
        if (idCmp !== 0) return idCmp;
        return a.uid.localeCompare(b.uid);
      });
    }
    sortActivePlayerHand() {
      const p = this.players[this.activePlayer];
      this.sortHand(p);
      this.emit("sfx", "select");
      this.emitChange();
    }
    /** Toggle card selection (up to 3 in exchange phase, up to 5 in make_yaku phase). */
    toggleSelectCard(uid) {
      if (this.screen !== "playing") return;
      if (this.phase !== "exchange" && this.phase !== "make_yaku") return;
      const p = this.players[this.activePlayer];
      if (p.isAi) return;
      if (!p.hand.some((c) => c.uid === uid)) return;
      this.focusedUid = uid;
      const maxSel = this.phase === "exchange" ? MAX_EXCHANGE : MAX_PLAY_CARDS;
      const existingIdx = this.selectedUids.indexOf(uid);
      if (existingIdx >= 0) {
        this.selectedUids.splice(existingIdx, 1);
      } else if (this.selectedUids.length < maxSel) {
        this.selectedUids.push(uid);
      } else {
        this.selectedUids.shift();
        this.selectedUids.push(uid);
      }
      this.emit("sfx", "select");
      this.emitChange();
    }
    selectCardUids(uids) {
      if (this.screen !== "playing") return;
      if (this.phase !== "exchange" && this.phase !== "make_yaku") return;
      const p = this.players[this.activePlayer];
      if (p.isAi) return;
      const maxSel = this.phase === "exchange" ? MAX_EXCHANGE : MAX_PLAY_CARDS;
      const valid = uids.filter((u) => p.hand.some((c) => c.uid === u)).slice(0, maxSel);
      this.selectedUids = valid;
      if (valid.length > 0) {
        this.focusedUid = valid[0];
      }
      this.emit("sfx", "select");
      this.emitChange();
    }
    clearSelection() {
      if (this.selectedUids.length === 0) return;
      this.selectedUids = [];
      this.emit("sfx", "select");
      this.emitChange();
    }
    /**
     * Step 1: Exchange 1 to 3 cards from the 8-card hand, draw same number of replacements,
     * then proceed to Step 2 (make_yaku).
     */
    exchangeCards(overrideUids) {
      if (this.screen !== "playing" || this.phase !== "exchange") return false;
      const player = this.players[this.activePlayer];
      const uidsToExchange = (overrideUids ?? this.selectedUids).slice(0, MAX_EXCHANGE);
      if (uidsToExchange.length === 0) {
        this.skipExchange();
        return true;
      }
      const uidSet = new Set(uidsToExchange);
      const removed = [];
      player.hand = player.hand.filter((c) => {
        if (uidSet.has(c.uid)) {
          removed.push(c);
          return false;
        }
        return true;
      });
      if (removed.length === 0) return false;
      player.discards.push(...removed);
      for (const r of removed) {
        this.recyclePool.push(r.cardId);
      }
      const replacements = this.drawFromDeck(removed.length);
      player.hand.push(...replacements);
      this.sortHand(player);
      this.selectedUids = [];
      this.lastDrawnUids = replacements.map((r) => r.uid);
      this.lastRefillCount = 0;
      this.noChangeBonusActive = false;
      this.focusedUid = replacements[0]?.uid ?? player.hand[0]?.uid ?? null;
      this.phase = "make_yaku";
      this.emit("sfx", "discard");
      this.emit("sfx", "draw");
      this.emitChange();
      this.maybeScheduleAi(this.getAiActionDelay());
      return true;
    }
    /** Step 1B: Skip exchanging (0 cards) to earn the No-Change Bonus (+8pt) and move directly to Step 2 (make_yaku). */
    skipExchange() {
      if (this.screen !== "playing" || this.phase !== "exchange") return;
      this.selectedUids = [];
      this.lastDrawnUids = [];
      this.lastRefillCount = 0;
      this.noChangeBonusActive = true;
      this.phase = "make_yaku";
      this.emit("sfx", "catalyst");
      this.emitChange();
      this.maybeScheduleAi(this.getAiActionDelay());
    }
    getAiActionDelay() {
      return this.players.length >= 3 ? 460 : 600;
    }
    getAiScrollDelay(hasThemeYaku) {
      if (this.players.length >= 3) {
        return hasThemeYaku ? 1750 : 1400;
      }
      return hasThemeYaku ? 2050 : 1650;
    }
    allPlayersFinished() {
      return this.players.every((p) => p.roundsCompleted >= this.maxRounds);
    }
    /**
     * Step 2A: Submit 1–5 selected cards from the 8-card hand to form yaku,
     * consume only those played cards (leaving unused cards in hand for the next round),
     * award points (including No-Change Bonus and Final Round 2x multiplier),
     * and display the Score & Learn parchment scroll.
     */
    playYaku(overrideUids) {
      if (this.screen !== "playing" || this.phase !== "make_yaku") return false;
      const player = this.players[this.activePlayer];
      const uidsToPlay = overrideUids ?? this.selectedUids;
      if (uidsToPlay.length < 1 || uidsToPlay.length > MAX_PLAY_CARDS) return false;
      const items = uidsToPlay.map((u) => player.hand.find((h) => h.uid === u)).filter((x) => Boolean(x));
      if (items.length !== uidsToPlay.length) return false;
      const yaku = evaluateSelectedYaku(items);
      if (!yaku) return false;
      const playedUidSet = new Set(items.map((item) => item.uid));
      const consumed = [];
      player.hand = player.hand.filter((c) => {
        if (playedUidSet.has(c.uid)) {
          consumed.push(c);
          return false;
        }
        return true;
      });
      this.sortHand(player);
      player.discards.push(...consumed);
      for (const c of consumed) {
        this.recyclePool.push(c.cardId);
      }
      const playingRound = player.roundsCompleted + 1;
      const isFinalRound = playingRound === this.maxRounds;
      const roundMultiplier = isFinalRound ? FINAL_ROUND_MULTIPLIER : 1;
      const basePoints = yaku.totalPoints;
      const noChangeBonus = this.noChangeBonusActive ? NO_CHANGE_BONUS_POINTS : 0;
      const playedCards = yaku.cardIds.map((id) => CARD_BY_ID[id]).filter((c) => Boolean(c));
      const yakuCtx = {
        yaku,
        cards: playedCards,
        noChangeBonus,
        round: playingRound
      };
      const missionAwards = [];
      let missionBonusPoints = 0;
      if (!player.isAi && this.missionsEnabled && this.matchMissions.length > 0) {
        for (const m of this.matchMissions) {
          if (player.completedMissionIds.includes(m.id)) continue;
          const tmpl = MATCH_MISSION_BY_ID[m.id];
          if (!tmpl) continue;
          const delta = tmpl.checkProgress(yakuCtx);
          if (delta > 0) {
            const prev = player.missionProgress[m.id] ?? 0;
            const next = Math.min(m.targetCount, prev + delta);
            player.missionProgress[m.id] = next;
            if (next >= m.targetCount) {
              player.completedMissionIds.push(m.id);
              missionBonusPoints += m.bonusPoints;
              player.missionBonusTotal += m.bonusPoints;
              missionAwards.push({
                missionId: m.id,
                title: m.title,
                description: m.description,
                bonusPoints: m.bonusPoints,
                icon: m.icon,
                playerId: player.id,
                playerName: player.name
              });
            }
          }
        }
      }
      this.lastMissionAwards = missionAwards;
      const finalPoints = (basePoints + noChangeBonus) * roundMultiplier + missionBonusPoints;
      if (!player.isAi && this.missionStore) {
        const unlockedNow = this.missionStore.recordHumanYakuPlay(
          yakuCtx,
          missionAwards.map((a) => a.missionId),
          finalPoints
        );
        for (const id of unlockedNow) {
          if (!this.newlyUnlockedLongTermIds.includes(id)) {
            this.newlyUnlockedLongTermIds.push(id);
          }
        }
      }
      player.score += finalPoints;
      player.yakuCount += yaku.yakus.length;
      player.roundsCompleted += 1;
      const record = {
        playerId: player.id,
        playerName: player.name,
        playerIcon: player.icon,
        name: yaku.primaryName,
        categoryLabel: yaku.categoryLabel,
        points: finalPoints,
        basePoints,
        noChangeBonus,
        roundMultiplier,
        missionBonus: missionBonusPoints > 0 ? missionBonusPoints : void 0,
        completedMissionTitles: missionAwards.length > 0 ? missionAwards.map((a) => a.title) : void 0,
        cardIds: yaku.cardIds,
        round: player.roundsCompleted,
        yakuNames: yaku.yakus.map((y) => y.name)
      };
      player.scoredYakus.push(record);
      this.recentYakus.push(record);
      this.selectedUids = [];
      this.lastDrawnUids = [];
      this.lastRefillCount = 0;
      this.noChangeBonusActive = false;
      this.focusedUid = player.hand[0]?.uid ?? null;
      const allFinished = this.allPlayersFinished();
      const directCount = yaku.directLinkCount;
      const hasSpecialCombo = yaku.specialComboCount > 0;
      const connectionTier = !yaku.hasThemeYaku ? "none" : hasSpecialCombo || yaku.maxThemeCount >= 3 || directCount >= 2 || finalPoints >= 30 ? "grand" : directCount > 0 ? "direct" : "theme";
      const specialBadge = missionAwards.length > 0 ? `🎯 歴史ミッション達成！「${missionAwards[0].title}」 +${missionBonusPoints}点 ✨` : hasSpecialCombo ? `✨ 専用つながり大発動！「${yaku.specialComboNames[0]}」 ✨` : connectionTier === "grand" && directCount > 0 ? `✨ 歴史のつながり大発動！ 史実リンク共鳴 ✨` : connectionTier === "grand" ? `✨ 歴史のつながり${yaku.maxThemeCount} 大発動！ ✨` : connectionTier === "direct" ? "✨ 歴史のつながり発動！ 史実の直接リンク ✨" : connectionTier === "theme" ? "✨ 歴史のつながり発動！ ✨" : isFinalRound ? `🔥 最終第${this.maxRounds}回戦・得点2倍フィニッシュ！ 🔥` : noChangeBonus > 0 ? `✨ 捨てないボーナス（+${noChangeBonus}点）達成！ ✨` : void 0;
      const isBigYaku = finalPoints >= 20 || connectionTier === "grand" || isFinalRound || missionAwards.length > 0;
      if (allFinished) {
        this.phase = "round_result";
        this.scrollEvent = {
          kind: "match_complete",
          title: `最終第${this.maxRounds}回戦 決着！ ${yaku.primaryName}`,
          subtitle: `全${this.maxRounds}回戦終了・最終戦 得点2倍で勝敗決定！`,
          playerName: `${player.icon} ${player.name}`,
          pointsGained: finalPoints,
          basePoints,
          noChangeBonus,
          roundMultiplier,
          missionBonusPoints: missionBonusPoints > 0 ? missionBonusPoints : void 0,
          missionAwards: missionAwards.length > 0 ? missionAwards : void 0,
          isFinalRound,
          description: yaku.reason,
          cardIds: yaku.cardIds,
          matchedYakus: yaku.yakus,
          isAiEvent: player.isAi,
          hasThemeYaku: yaku.hasThemeYaku,
          maxThemeCount: yaku.maxThemeCount,
          directLinkCount: directCount,
          directLinkPairs: yaku.directLinkPairs,
          specialComboNames: yaku.specialComboNames,
          connectionTier,
          specialBadge
        };
        this.emit("sfx", "paper");
        if (missionAwards.length > 0) {
          this.emit("sfx", "mission_clear");
        } else {
          this.emit(
            "sfx",
            connectionTier === "grand" ? "grand_connection" : yaku.hasThemeYaku ? "connection" : "round_result_final"
          );
        }
        this.emit(
          "burst",
          missionAwards.length > 0 || connectionTier === "grand" ? "grand_connection" : yaku.hasThemeYaku ? "connection" : "sakura"
        );
        this.emitChange();
        return true;
      }
      this.phase = "yaku_modal";
      this.scrollEvent = {
        kind: "yaku",
        title: yaku.primaryName,
        subtitle: isFinalRound ? `${player.icon} ${player.name} の最終第${player.roundsCompleted}回戦 役成立！（得点2倍）` : `${player.icon} ${player.name} の第${player.roundsCompleted}回戦 役成立！`,
        playerName: `${player.icon} ${player.name}`,
        pointsGained: finalPoints,
        basePoints,
        noChangeBonus,
        roundMultiplier,
        missionBonusPoints: missionBonusPoints > 0 ? missionBonusPoints : void 0,
        missionAwards: missionAwards.length > 0 ? missionAwards : void 0,
        isFinalRound,
        description: yaku.reason,
        cardIds: yaku.cardIds,
        matchedYakus: yaku.yakus,
        isAiEvent: player.isAi,
        hasThemeYaku: yaku.hasThemeYaku,
        maxThemeCount: yaku.maxThemeCount,
        directLinkCount: directCount,
        directLinkPairs: yaku.directLinkPairs,
        specialComboNames: yaku.specialComboNames,
        connectionTier,
        specialBadge
      };
      this.emit("sfx", "paper");
      if (missionAwards.length > 0) {
        this.emit("sfx", "mission_clear");
        this.emit("burst", "grand_connection");
      } else if (yaku.hasThemeYaku) {
        this.emit("sfx", connectionTier === "grand" ? "grand_connection" : "connection");
        this.emit("burst", connectionTier === "grand" ? "grand_connection" : "connection");
      } else {
        this.emit("sfx", isBigYaku ? "yaku" : "catalyst");
        this.emit("burst", isBigYaku ? "sakura" : "gold");
      }
      this.emitChange();
      if (player.isAi) {
        this.maybeScheduleAi(this.getAiScrollDelay(yaku.hasThemeYaku));
      }
      return true;
    }
    /** Step 2B: End this round with 0 points if no yaku is submitted. */
    passTurn() {
      if (this.screen !== "playing" || this.phase !== "make_yaku") return;
      const player = this.players[this.activePlayer];
      player.roundsCompleted += 1;
      this.selectedUids = [];
      this.lastDrawnUids = [];
      this.noChangeBonusActive = false;
      this.emit("sfx", "select");
      if (this.allPlayersFinished()) {
        this.handleMatchComplete();
        return;
      }
      this.advanceTurn();
    }
    advanceTurn() {
      if (this.allPlayersFinished()) {
        this.finishMatch();
        return;
      }
      const minCompleted = Math.min(...this.players.map((p2) => p2.roundsCompleted));
      if (minCompleted > this.lastSummarizedRound && minCompleted < this.maxRounds) {
        this.lastSummarizedRound = minCompleted;
        this.showRoundSummary(minCompleted);
        return;
      }
      const count = this.players.length;
      let nextPlayer = (this.activePlayer + 1) % count;
      for (let step = 0; step < count; step++) {
        if (this.players[nextPlayer].roundsCompleted < this.maxRounds) {
          break;
        }
        nextPlayer = (nextPlayer + 1) % count;
      }
      this.activePlayer = nextPlayer;
      this.turnCount++;
      this.selectedUids = [];
      this.noChangeBonusActive = false;
      const p = this.players[nextPlayer];
      const replenished = this.refillHand(p);
      this.lastRefillCount = p.roundsCompleted > 0 ? replenished.length : 0;
      this.lastDrawnUids = p.roundsCompleted > 0 ? replenished.map((c) => c.uid) : [];
      this.focusedUid = replenished[0]?.uid ?? p.hand[0]?.uid ?? null;
      if (this.mode === "local2p") {
        this.phase = "handoff";
        this.emit("sfx", "turn");
      } else {
        this.phase = "exchange";
        this.emit("sfx", replenished.length > 0 ? "draw" : "turn");
        this.maybeScheduleAi();
      }
      this.emitChange();
    }
    showRoundSummary(completedRound) {
      this.phase = "round_result";
      const nextRound = completedRound + 1;
      const isNextFinalRound = nextRound === this.maxRounds;
      const sorted = [...this.players].sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.yakuCount !== a.yakuCount) return b.yakuCount - a.yakuCount;
        return a.id - b.id;
      });
      const maxScore = Math.max(...sorted.map((p) => p.score));
      let lastScore = null;
      let rank = 1;
      const rankings = sorted.map((p, idx) => {
        if (lastScore !== null && p.score < lastScore) {
          rank = idx + 1;
        }
        lastScore = p.score;
        const roundRecs = p.scoredYakus.filter((rec) => rec.round === completedRound);
        const roundPoints = roundRecs.reduce((sum, rec) => sum + rec.points, 0);
        const roundMissionBonus = roundRecs.reduce((sum, rec) => sum + (rec.missionBonus ?? 0), 0);
        const roundYakuName = roundRecs.length > 0 ? roundRecs[roundRecs.length - 1].name : "役なし";
        return {
          playerId: p.id,
          name: p.name,
          icon: p.icon,
          colorClass: p.colorClass,
          score: p.score,
          roundPoints,
          roundMissionBonus: roundMissionBonus > 0 ? roundMissionBonus : void 0,
          missionBonusTotal: p.missionBonusTotal > 0 ? p.missionBonusTotal : void 0,
          roundYakuName,
          rank,
          isLeader: p.score === maxScore && maxScore > 0,
          isHuman: !p.isAi
        };
      });
      const leaders = rankings.filter((r) => r.rank === 1);
      const leaderText = maxScore === 0 ? "静かな立ち上がり！次の一手で差をつけよう" : leaders.length > 1 ? `同点首位：${leaders.map((l) => `${l.icon}${l.name}`).join("・")}（${maxScore}点）` : `首位：${leaders[0].icon} ${leaders[0].name}（${maxScore}点）`;
      this.scrollEvent = {
        kind: "round_summary",
        title: `第${completedRound}回戦 終局・途中集計`,
        subtitle: isNextFinalRound ? `次は最終第${this.maxRounds}回戦！全得点2倍の大勝負` : `全${this.maxRounds}回戦中 第${completedRound}回戦が終了しました`,
        playerName: leaderText,
        pointsGained: maxScore,
        isFinalRound: isNextFinalRound,
        description: isNextFinalRound ? `いよいよ最終第${this.maxRounds}回戦！すべての役と捨てないボーナスが2倍になり、一発逆転の好機です。` : `ここまでの合計得点と第${completedRound}回戦の獲得点を確認し、第${nextRound}回戦へ進みましょう。`,
        roundSummary: {
          completedRound,
          nextRound,
          maxRounds: this.maxRounds,
          isNextFinalRound,
          rankings
        }
      };
      this.emit("sfx", "paper");
      this.emit("sfx", isNextFinalRound ? "round_result_final" : "round_result");
      this.emit("burst", isNextFinalRound ? "grand_connection" : "sakura");
      this.emitChange();
    }
    /** Confirm privacy handoff curtain in local 2-player mode. */
    confirmHandoff() {
      if (this.screen !== "playing" || this.phase !== "handoff") return;
      this.phase = "exchange";
      this.emit("sfx", "select");
      this.emitChange();
    }
    handleMatchComplete() {
      this.phase = "round_result";
      const maxScore = Math.max(...this.players.map((p) => p.score));
      const leaders = this.players.filter((p) => p.score === maxScore);
      const leaderText = leaders.length > 1 ? "同点トップでフィニッシュ！" : `${leaders[0].icon} ${leaders[0].name} がトップ！`;
      this.scrollEvent = {
        kind: "match_complete",
        title: `全${this.maxRounds}回戦終了！ 対局フィニッシュ`,
        subtitle: leaderText,
        playerName: this.players.map((p) => `${p.name} ${p.score}点`).join(" ／ "),
        pointsGained: maxScore,
        isFinalRound: true,
        description: `全員が全${this.maxRounds}回戦を戦い抜きました！合計得点で最終順位が決まります。`
      };
      this.emit("sfx", "paper");
      this.emit("sfx", "round_result_final");
      this.emit("burst", "sakura");
      this.emitChange();
    }
    closeScrollEvent() {
      if (!this.scrollEvent) return;
      this.clearAiTimer();
      const kind = this.scrollEvent.kind;
      this.scrollEvent = null;
      if (kind === "yaku" || kind === "round_summary") {
        this.advanceTurn();
        return;
      }
      if (kind === "match_complete") {
        this.finishMatch();
      }
    }
    finishMatch() {
      this.screen = "gameover";
      const maxScore = Math.max(...this.players.map((p) => p.score));
      this.winnerIndices = this.players.filter((p) => p.score === maxScore).map((p) => p.id);
      this.winnerIndex = this.winnerIndices.length === 1 ? this.winnerIndices[0] : -1;
      const isDraw = this.winnerIndices.length > 1;
      const humanWon = this.mode === "vs_ai" ? !isDraw && this.winnerIndices.includes(0) : !isDraw;
      const outcome = isDraw ? "draw" : humanWon ? "victory" : "defeat";
      const humanBestScore = this.mode === "vs_ai" ? this.players[0]?.score ?? 0 : Math.max(...this.players.map((p) => p.score));
      const diffLabel = AI_DIFFICULTY_PROFILES[this.aiDifficulty].label;
      const contextLabel = this.mode === "vs_ai" ? `AI対戦（${diffLabel}）・${this.maxRounds}回戦` : `ローカル${this.playerCount}人・${this.maxRounds}回戦`;
      if (this.missionStore) {
        const res = this.missionStore.recordMatchFinish({
          outcome,
          humanScore: humanBestScore,
          contextLabel,
          aiDifficulty: this.aiDifficulty,
          isVsAi: this.mode === "vs_ai"
        });
        this.isNewHighScore = res.isNewHighScore;
        this.previousHighScore = res.previousHighScore;
        for (const id of res.newlyUnlocked) {
          if (!this.newlyUnlockedLongTermIds.includes(id)) {
            this.newlyUnlockedLongTermIds.push(id);
          }
        }
      }
      if (isDraw) {
        this.emit("sfx", "draw_finale");
        this.emit("burst", "connection");
      } else if (humanWon) {
        this.emit("sfx", "victory_fanfare");
        this.emit("burst", "grand_connection");
      } else {
        this.emit("sfx", "defeat_finale");
        this.emit("burst", "sakura");
      }
      this.emitChange();
    }
    clearAiTimer() {
      if (this.aiTimer !== null) {
        window.clearTimeout(this.aiTimer);
        this.aiTimer = null;
      }
    }
    maybeScheduleAi(delayMs) {
      this.clearAiTimer();
      if (this.paused || this.screen !== "playing") return;
      const player = this.players[this.activePlayer];
      if (!player || !player.isAi) return;
      if (this.phase === "round_result") return;
      const delay = delayMs ?? (this.phase === "yaku_modal" ? this.getAiScrollDelay(false) : this.getAiActionDelay());
      this.aiTimer = window.setTimeout(() => {
        this.aiTimer = null;
        this.runAiStep();
      }, delay);
    }
    /**
     * CPU follows the exact same rules as the player (configured rounds, 8 cards, max-3 exchange, max-5 play),
     * scaled across 3 difficulty tiers: easy (よわい), normal (普通), and hard (強い).
     */
    runAiStep() {
      if (this.paused || this.screen !== "playing") return;
      const ai = this.players[this.activePlayer];
      if (!ai || !ai.isAi) return;
      if (this.phase === "yaku_modal") {
        this.closeScrollEvent();
        return;
      }
      if (this.phase === "exchange") {
        const isFinalRound = ai.roundsCompleted + 1 === this.maxRounds;
        const toExchange = this.chooseAiExchangeUids(
          ai.hand,
          isFinalRound,
          ai.aiPersonality ?? "scholar",
          this.aiDifficulty
        );
        if (toExchange.length > 0) {
          this.exchangeCards(toExchange);
        } else {
          this.skipExchange();
        }
        return;
      }
      if (this.phase === "make_yaku") {
        const chosen = this.chooseAiYaku(
          ai.hand,
          ai.aiPersonality ?? "scholar",
          this.aiDifficulty
        );
        if (chosen) {
          this.playYaku(chosen.uids);
        } else {
          this.passTurn();
        }
      }
    }
    chooseAiExchangeUids(hand, isFinalRound = false, personality = "scholar", difficulty = "normal") {
      const candidates = findBestPlayableYakus(hand, 12);
      const best = candidates[0];
      if (difficulty === "easy") {
        if (best && best.totalPoints >= 8 && Math.random() < 0.45) {
          return [];
        }
        const simpleShuffled = shuffle(hand);
        const swapCount = Math.random() < 0.65 ? 1 : 2;
        return simpleShuffled.slice(0, Math.min(swapCount, hand.length)).map((c) => c.uid);
      }
      if (difficulty === "hard") {
        if (best) {
          const standPatScore = best.totalPoints + NO_CHANGE_BONUS_POINTS;
          if (best.totalPoints >= 20 || standPatScore >= 26) {
            return [];
          }
          if (best.hasThemeYaku && (best.maxThemeCount >= 3 || best.directLinkCount >= 1)) {
            return [];
          }
          if (best.hasThemeYaku && Math.random() < (isFinalRound ? 0.9 : 0.82)) {
            return [];
          }
          if (standPatScore >= 18 && Math.random() < (isFinalRound ? 0.8 : 0.68)) {
            return [];
          }
        }
        const protectedUids2 = /* @__PURE__ */ new Set();
        if (best) {
          for (const uid of best.uids) protectedUids2.add(uid);
        }
        const scored2 = hand.filter((item) => !protectedUids2.has(item.uid)).map((item) => {
          const card = CARD_BY_ID[item.cardId];
          const myThemes = CARD_THEMES_MAP[item.cardId] ?? [];
          let synergy = Math.random() * 2.5;
          for (const other of hand) {
            if (other.uid === item.uid) continue;
            const oc = CARD_BY_ID[other.cardId];
            const otherThemes = CARD_THEMES_MAP[other.cardId] ?? [];
            const sharedThemes = myThemes.filter((t) => otherThemes.includes(t)).length;
            synergy += sharedThemes * 6;
            if (areHistoricallyLinked(item.cardId, other.cardId)) synergy += 8;
            if (areInSameSpecialCombo(item.cardId, other.cardId)) synergy += 7;
            if (card && oc) {
              if (card.era === oc.era) synergy += 2.5;
              if (getCardAttribute(card) === getCardAttribute(oc)) synergy += 2.5;
            }
          }
          return { uid: item.uid, synergy };
        }).sort((a, b) => a.synergy - b.synergy);
        if (scored2.length === 0) return [];
        const swapCount = Math.min(MAX_EXCHANGE, scored2.length);
        return scored2.slice(0, swapCount).map((s) => s.uid);
      }
      const standPatBias = personality === "sakura" ? 0.14 : personality === "musashi" ? -0.1 : 0;
      if (best) {
        const standPatScore = best.totalPoints + NO_CHANGE_BONUS_POINTS;
        if (best.totalPoints >= 16 || standPatScore >= 24) {
          return [];
        }
        if (best.hasThemeYaku && Math.random() < Math.min(0.95, (isFinalRound ? 0.85 : 0.78) + standPatBias)) {
          return [];
        }
        if (standPatScore >= 16 && Math.random() < Math.min(0.92, (isFinalRound ? 0.72 : 0.62) + standPatBias)) {
          return [];
        }
        if (best.totalPoints >= 5 && Math.random() < Math.max(0.25, Math.min(0.88, (isFinalRound ? 0.62 : 0.5) + standPatBias))) {
          return [];
        }
      }
      const protectedUids = /* @__PURE__ */ new Set();
      if (best && Math.random() < 0.55) {
        const keepList = best.uids.slice(0, Math.min(3, best.uids.length));
        for (const uid of keepList) protectedUids.add(uid);
      }
      const scored = hand.filter((item) => !protectedUids.has(item.uid)).map((item) => {
        const card = CARD_BY_ID[item.cardId];
        const myThemes = CARD_THEMES_MAP[item.cardId] ?? [];
        let synergy = Math.random() * 12;
        for (const other of hand) {
          if (other.uid === item.uid) continue;
          const oc = CARD_BY_ID[other.cardId];
          const otherThemes = CARD_THEMES_MAP[other.cardId] ?? [];
          const sharedThemes = myThemes.filter((t) => otherThemes.includes(t)).length;
          synergy += sharedThemes * (personality === "scholar" ? 4 : 3);
          if (areHistoricallyLinked(item.cardId, other.cardId)) {
            synergy += 4;
          }
          if (areInSameSpecialCombo(item.cardId, other.cardId)) {
            synergy += 3;
          }
          if (card && oc) {
            if (card.era === oc.era) synergy += 2;
            if (getCardAttribute(card) === getCardAttribute(oc)) synergy += 2;
          }
        }
        return { uid: item.uid, synergy };
      }).sort((a, b) => a.synergy - b.synergy);
      if (scored.length === 0) return [];
      const roll = Math.random();
      const desiredCount = personality === "musashi" ? roll < 0.25 ? 1 : roll < 0.65 ? 2 : MAX_EXCHANGE : roll < 0.4 ? 1 : roll < 0.8 ? 2 : MAX_EXCHANGE;
      const count = Math.min(desiredCount, MAX_EXCHANGE, scored.length);
      return scored.slice(0, count).map((s) => s.uid);
    }
    chooseAiYaku(hand, personality = "scholar", difficulty = "normal") {
      const candidates = findBestPlayableYakus(hand, 40);
      if (candidates.length === 0) return null;
      const pickRandom = (list) => list[Math.floor(Math.random() * list.length)];
      const basicPool = candidates.filter((c) => !c.hasThemeYaku);
      const simpleBasicPool = basicPool.filter((c) => c.totalPoints <= 12);
      const twoCardConnectionPool = candidates.filter(
        (c) => c.hasThemeYaku && c.cardIds.length <= 2 && c.totalPoints <= 20
      );
      const smallConnectionPool = candidates.filter(
        (c) => c.hasThemeYaku && c.cardIds.length <= 3 && c.totalPoints <= 26
      );
      const moderatePool = candidates.filter((c) => c.totalPoints <= 22);
      const roll = Math.random();
      if (difficulty === "easy") {
        if (roll < 0.62) {
          if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else if (roll < 0.92) {
          if (twoCardConnectionPool.length > 0) return pickRandom(twoCardConnectionPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        }
        const lowerHalf2 = candidates.slice(Math.floor(candidates.length / 2));
        return pickRandom(lowerHalf2.length > 0 ? lowerHalf2 : candidates);
      }
      if (difficulty === "hard") {
        const strongConnections = candidates.filter(
          (c) => c.hasThemeYaku && (c.totalPoints >= 20 || c.directLinkCount > 0 || c.specialComboCount > 0)
        );
        if (roll < 0.78) {
          return candidates[0];
        }
        if (strongConnections.length > 0 && roll < 0.95) {
          return pickRandom(strongConnections.slice(0, Math.min(2, strongConnections.length)));
        }
        return pickRandom(candidates.slice(0, Math.min(3, candidates.length)));
      }
      if (personality === "scholar") {
        if (roll < 0.35) {
          if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else if (roll < 0.85) {
          if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else if (roll < 0.94) {
          if (moderatePool.length > 0) return pickRandom(moderatePool);
        } else {
          const topSlice = candidates.slice(0, Math.min(3, candidates.length));
          return pickRandom(topSlice);
        }
      } else if (personality === "sakura") {
        if (roll < 0.55) {
          if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else if (roll < 0.85) {
          if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else {
          if (moderatePool.length > 0) return pickRandom(moderatePool);
        }
      } else {
        if (roll < 0.3) {
          if (simpleBasicPool.length > 0) return pickRandom(simpleBasicPool);
          if (basicPool.length > 0) return pickRandom(basicPool);
        } else if (roll < 0.72) {
          if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
          if (moderatePool.length > 0) return pickRandom(moderatePool);
        } else if (roll < 0.88) {
          if (moderatePool.length > 0) return pickRandom(moderatePool);
        } else {
          const topSlice = candidates.slice(0, Math.min(3, candidates.length));
          return pickRandom(topSlice);
        }
      }
      if (moderatePool.length > 0) return pickRandom(moderatePool);
      if (basicPool.length > 0) return pickRandom(basicPool);
      if (smallConnectionPool.length > 0) return pickRandom(smallConnectionPool);
      const lowerHalf = candidates.slice(Math.floor(candidates.length / 2));
      return pickRandom(lowerHalf.length > 0 ? lowerHalf : candidates);
    }
    /** Sets the active player's hand to specific card IDs for deterministic testing. */
    setActivePlayerHandForTest(cardIds) {
      if (this.screen !== "playing") return;
      const p = this.players[this.activePlayer];
      const valid = cardIds.filter((id) => Boolean(CARD_BY_ID[id]));
      if (valid.length === 0) return;
      p.hand = valid.map((cardId) => ({ uid: this.nextUid("t"), cardId }));
      this.sortHand(p);
      this.selectedUids = [];
      this.focusedUid = p.hand[0]?.uid ?? null;
      this.lastDrawnUids = [];
      this.lastRefillCount = 0;
      this.phase = "make_yaku";
      this.emitChange();
    }
    getSnapshot() {
      const activeP = this.players[this.activePlayer] ?? this.players[0];
      const displayP = this.mode === "vs_ai" ? this.players[0] : activeP;
      const currentRound = Math.min(this.maxRounds, activeP.roundsCompleted + 1);
      const isFinalRound = currentRound === this.maxRounds;
      const roundMultiplier = isFinalRound ? FINAL_ROUND_MULTIPLIER : 1;
      let selectedYaku = null;
      let suggestedYakus = [];
      const connectedUids = this.screen === "playing" ? getConnectedUids(displayP.hand) : [];
      if (this.screen === "playing" && !activeP.isAi && (this.phase === "exchange" || this.phase === "make_yaku")) {
        if (this.phase === "make_yaku") {
          const selectedItems = this.selectedUids.map((u) => activeP.hand.find((h) => h.uid === u)).filter((x) => Boolean(x));
          if (selectedItems.length >= 1) {
            selectedYaku = evaluateSelectedYaku(selectedItems);
          }
        }
        suggestedYakus = findBestPlayableYakus(activeP.hand, 4);
      }
      return {
        screen: this.screen,
        mode: this.mode,
        playerCount: this.playerCount,
        maxRounds: this.maxRounds,
        aiDifficulty: this.aiDifficulty,
        missionsEnabled: this.missionsEnabled,
        matchMissions: [...this.matchMissions],
        lastMissionAwards: [...this.lastMissionAwards],
        newlyUnlockedLongTermIds: [...this.newlyUnlockedLongTermIds],
        isNewHighScore: this.isNewHighScore,
        previousHighScore: this.previousHighScore,
        currentRound,
        isFinalRound,
        roundMultiplier,
        noChangeBonusActive: this.noChangeBonusActive,
        noChangeBonusPoints: NO_CHANGE_BONUS_POINTS,
        turnCount: this.turnCount,
        activePlayer: this.activePlayer,
        phase: this.phase,
        deckRemaining: this.deck.length,
        reshuffleCount: this.reshuffleCount,
        players: [...this.players],
        selectedUids: [...this.selectedUids],
        focusedUid: this.focusedUid,
        lastDrawnUids: [...this.lastDrawnUids],
        lastRefillCount: this.lastRefillCount,
        selectedYaku,
        suggestedYakus,
        connectedUids,
        recentYakus: this.recentYakus.slice(-8),
        scrollEvent: this.scrollEvent,
        winnerIndex: this.winnerIndex,
        winnerIndices: [...this.winnerIndices]
      };
    }
    emitChange() {
      this.emit("change", this.getSnapshot());
    }
  };

  // src/ui/ambientCanvas.ts
  var GOLD_LEAF_GRADIENTS = [
    "linear-gradient(135deg, #fffbe0 0%, #ffd859 34%, #e59e1a 72%, #fff2b2 100%)",
    "linear-gradient(145deg, #ffefc2 0%, #f5b935 42%, #c4760e 82%, #ffe388 100%)",
    "linear-gradient(125deg, #ffffff 0%, #ffe999 38%, #dfb042 76%, #fff8dc 100%)",
    "linear-gradient(150deg, #ffe394 0%, #d99526 48%, #a6620c 86%, #ffd873 100%)"
  ];
  var FLAKE_SHAPE_CLASSES = ["shape-a", "shape-b", "shape-c"];
  var PETAL_COLORS = ["#ffb7c5", "#ffd6e0", "#ffe3ec", "#ffc4d4"];
  var AmbientTableCanvas = class {
    container;
    width = 1280;
    height = 720;
    rafId = 0;
    lastTime = 0;
    paused = false;
    motes = [];
    bursts = [];
    scrollParticles = [];
    scrollTime = 0;
    resizeHandler;
    constructor(container) {
      this.container = container;
      this.container.innerHTML = "";
      this.resizeHandler = () => this.resize();
      window.addEventListener("resize", this.resizeHandler);
      window.addEventListener("orientationchange", this.resizeHandler);
      this.resize();
      this.seedMotes();
      this.lastTime = performance.now();
      this.loop(this.lastTime);
    }
    resize() {
      const vw = document.documentElement.clientWidth || window.innerWidth || 1280;
      const vh = document.documentElement.clientHeight || window.innerHeight || 720;
      this.width = Math.max(320, vw);
      this.height = Math.max(320, vh);
    }
    createEl(shape, size, color, variantIdx = 0) {
      const el = document.createElement("span");
      el.className = `ambient-particle is-${shape}`;
      const w = shape === "mote" ? size * 2 : shape === "sparkle" ? size * 0.9 : size;
      const h = shape === "mote" ? size * 2 : shape === "petal" ? size * 0.65 : shape === "goldleaf" ? size * (0.72 + variantIdx % 3 * 0.14) : shape === "sparkle" ? size * 0.9 : size * 0.72;
      el.style.width = `${w.toFixed(1)}px`;
      el.style.height = `${h.toFixed(1)}px`;
      if (shape === "goldleaf") {
        el.style.background = GOLD_LEAF_GRADIENTS[variantIdx % GOLD_LEAF_GRADIENTS.length];
      } else {
        el.style.backgroundColor = color;
      }
      this.container.appendChild(el);
      return el;
    }
    seedMotes() {
      for (const m of this.motes) m.el.remove();
      this.motes = [];
      for (let i = 0; i < 24; i++) {
        const size = 1.5 + Math.random() * 2.4;
        const color = "#f7d78c";
        const el = this.createEl("mote", size, color);
        this.motes.push({
          x: Math.random() * this.width,
          y: Math.random() * this.height,
          vx: (Math.random() - 0.5) * 10,
          vy: -5 - Math.random() * 12,
          size,
          alpha: 0.18 + Math.random() * 0.34,
          life: Math.random() * 10,
          maxLife: 10,
          rot: 0,
          vrot: 0,
          rotX: 0,
          vrotX: 0,
          rotY: 0,
          vrotY: 0,
          swayPhase: 0,
          swayAmp: 0,
          swaySpeed: 0,
          gravity: 0,
          color,
          shape: "mote",
          el
        });
      }
      this.render();
    }
    /**
     * Mounts shimmering 3D-fluttering gold leaf flakes, golden sparkles, and sakura petals
     * directly into the celebration scroll's back & foreground layers (pointer-events: none).
     * Particles are pre-seeded across the viewport so the luxury effect is immediately visible.
     */
    mountScrollFx(backContainer, fgContainer, isGrand) {
      this.clearScrollFx();
      this.scrollTime = 0;
      if (backContainer) {
        backContainer.innerHTML = "";
        const backCount = isGrand ? 46 : 32;
        for (let i = 0; i < backCount; i++) {
          const mod = i % 7;
          const shape = mod <= 3 ? "goldleaf" : mod === 4 ? "sparkle" : "petal";
          this.spawnScrollParticle(backContainer, shape, i, isGrand, false);
        }
      }
      if (fgContainer) {
        fgContainer.innerHTML = "";
        const fgCount = isGrand ? 18 : 12;
        for (let i = 0; i < fgCount; i++) {
          const shape = i % 3 === 2 ? "sparkle" : "goldleaf";
          this.spawnScrollParticle(fgContainer, shape, i + 100, isGrand, true);
        }
      }
      this.renderScrollParticles();
    }
    /**
     * Mounts celebratory or poetic traditional Japanese particles on the final result screen
     * (金箔・桜吹雪・紅白紙吹雪).
     */
    mountGameOverFx(backContainer, fgContainer, outcome) {
      this.clearScrollFx();
      this.scrollTime = 0;
      const isVictory = outcome === "victory";
      const isDefeat = outcome === "defeat";
      if (backContainer) {
        backContainer.innerHTML = "";
        const backCount = isVictory ? 54 : isDefeat ? 26 : 38;
        for (let i = 0; i < backCount; i++) {
          let shape;
          if (isVictory) {
            const mod = i % 9;
            shape = mod <= 3 ? "goldleaf" : mod === 4 || mod === 5 ? "petal" : mod === 6 ? "confetti_red" : mod === 7 ? "confetti_white" : "sparkle";
          } else if (isDefeat) {
            const mod = i % 5;
            shape = mod === 0 ? "goldleaf" : "petal";
          } else {
            const mod = i % 6;
            shape = mod <= 2 ? "goldleaf" : mod === 3 ? "sparkle" : "petal";
          }
          this.spawnScrollParticle(backContainer, shape, i, isVictory, false);
        }
      }
      if (fgContainer) {
        fgContainer.innerHTML = "";
        const fgCount = isVictory ? 20 : isDefeat ? 8 : 12;
        for (let i = 0; i < fgCount; i++) {
          const shape = isDefeat ? "petal" : i % 4 === 0 ? "confetti_red" : i % 4 === 1 ? "sparkle" : "goldleaf";
          this.spawnScrollParticle(fgContainer, shape, i + 200, isVictory, true);
        }
      }
      this.renderScrollParticles();
    }
    spawnScrollParticle(host, shape, idx, isGrand, isForeground) {
      const el = document.createElement("span");
      let w;
      let h;
      if (shape === "goldleaf") {
        w = (isGrand ? 11 : 9) + idx % 5 * 3.2;
        h = Math.round(w * (0.68 + idx % 3 * 0.15));
        el.className = `scroll-gold-flake ${FLAKE_SHAPE_CLASSES[idx % FLAKE_SHAPE_CLASSES.length]}${isForeground ? " is-fg" : ""}`;
        el.style.background = GOLD_LEAF_GRADIENTS[idx % GOLD_LEAF_GRADIENTS.length];
      } else if (shape === "sparkle") {
        w = (isGrand ? 9 : 7) + idx % 3 * 3;
        h = w;
        el.className = `scroll-gold-sparkle${isForeground ? " is-fg" : ""}`;
      } else if (shape === "confetti_red" || shape === "confetti_white") {
        w = 9 + idx % 4 * 2.5;
        h = Math.round(w * 0.56);
        el.className = `scroll-confetti ${shape === "confetti_red" ? "is-kouhaku-red" : "is-kouhaku-white"}`;
      } else {
        w = 10 + idx % 4 * 3;
        h = Math.round(w * 0.65);
        el.className = "scroll-confetti is-petal";
        el.style.backgroundColor = PETAL_COLORS[idx % PETAL_COLORS.length];
      }
      el.style.width = `${Math.round(w)}px`;
      el.style.height = `${Math.round(h)}px`;
      host.appendChild(el);
      let xPct;
      if (isForeground) {
        xPct = 0.05 + (idx * 0.19 + Math.random() * 0.08) % 0.9;
      } else {
        const side = idx % 2 === 0;
        const inMargin = idx % 4 !== 0;
        xPct = inMargin ? side ? 0.02 + Math.random() * 0.22 : 0.76 + Math.random() * 0.22 : 0.24 + Math.random() * 0.52;
      }
      const y = Math.random() * (this.height + 60) - 30;
      const isFlutter = shape === "goldleaf" || shape === "confetti_red" || shape === "confetti_white";
      const vy = shape === "goldleaf" ? (isGrand ? 46 : 38) + Math.random() * 44 : shape === "confetti_red" || shape === "confetti_white" ? 54 + Math.random() * 46 : shape === "sparkle" ? 28 + Math.random() * 34 : 44 + Math.random() * 38;
      this.scrollParticles.push({
        x: xPct * this.width,
        y,
        vy,
        vxBase: (Math.random() - 0.5) * 18,
        size: w,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * (isFlutter ? 150 : 180),
        rotX: Math.random() * 360,
        vrotX: isFlutter ? (Math.random() > 0.5 ? 1 : -1) * (95 + Math.random() * 145) : 0,
        rotY: Math.random() * 360,
        vrotY: isFlutter ? (Math.random() > 0.5 ? 1 : -1) * (110 + Math.random() * 160) : 0,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: isFlutter ? 28 + Math.random() * 32 : shape === "petal" ? 24 : 14,
        swaySpeed: 1.4 + Math.random() * 1.6,
        twinklePhase: Math.random() * Math.PI * 2,
        baseAlpha: isForeground ? shape === "sparkle" ? 0.92 : 0.84 : 0.94,
        shape,
        el
      });
    }
    clearScrollFx() {
      for (const sp of this.scrollParticles) {
        sp.el.remove();
      }
      this.scrollParticles = [];
    }
    triggerBurst(kind) {
      const cx = this.width * 0.5;
      const cy = this.height * 0.44;
      const isGrand = kind === "grand_connection";
      const isConn = kind === "connection" || isGrand;
      const goldColors = ["#ffd166", "#f4a261", "#ffe8a3", "#fff4cc"];
      const cap = isGrand ? 72 : isConn ? 56 : 44;
      while (this.bursts.length > cap) {
        const oldest = this.bursts.shift();
        oldest?.el.remove();
      }
      const count = isGrand ? 56 : isConn ? 42 : 30;
      for (let i = 0; i < count; i++) {
        let shape;
        if (isConn) {
          const mod = i % 7;
          shape = mod <= 3 ? "goldleaf" : mod === 4 ? "sparkle" : "petal";
        } else if (kind === "sakura") {
          shape = i % 4 === 0 ? "goldleaf" : "petal";
        } else {
          shape = i % 3 === 0 ? "sparkle" : "goldleaf";
        }
        const ang = Math.random() * Math.PI * 2;
        const spd = shape === "goldleaf" ? (isGrand ? 95 : 70) + Math.random() * (isGrand ? 240 : 195) : (isGrand ? 110 : 80) + Math.random() * (isGrand ? 260 : 220);
        const size = shape === "goldleaf" ? (isGrand ? 8 : 6.5) + Math.random() * 10 : shape === "sparkle" ? 5 + Math.random() * 6 : (isGrand ? 7 : 6) + Math.random() * 7;
        const color = shape === "petal" ? PETAL_COLORS[i % PETAL_COLORS.length] : shape === "sparkle" ? "#fff6cc" : goldColors[i % goldColors.length];
        const el = this.createEl(shape, size, color, i);
        const isGoldFlake = shape === "goldleaf";
        this.bursts.push({
          x: cx + (Math.random() - 0.5) * (isConn ? 260 : 140),
          y: cy + (Math.random() - 0.5) * (isConn ? 90 : 70),
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (isConn ? 95 : 65),
          size,
          alpha: 0.98,
          life: 0,
          maxLife: (isGoldFlake ? isGrand ? 2.6 : 2.2 : isConn ? 1.9 : 1.5) + Math.random() * 1,
          rot: Math.random() * 360,
          vrot: (Math.random() - 0.5) * (isGoldFlake ? 260 : 320),
          rotX: Math.random() * 180,
          vrotX: isGoldFlake ? (Math.random() - 0.5) * 420 : 0,
          rotY: Math.random() * 180,
          vrotY: isGoldFlake ? (Math.random() - 0.5) * 460 : 0,
          swayPhase: Math.random() * Math.PI * 2,
          swayAmp: isGoldFlake ? 26 + Math.random() * 34 : shape === "petal" ? 18 : 8,
          swaySpeed: 2.2 + Math.random() * 2.4,
          gravity: isGoldFlake ? 78 : shape === "sparkle" ? 42 : 115,
          color,
          shape,
          el
        });
      }
    }
    setPaused(p) {
      this.paused = p;
    }
    step(dt) {
      const clamped = Math.min(dt, 0.05);
      this.scrollTime += clamped;
      for (const m of this.motes) {
        m.x += m.vx * clamped;
        m.y += m.vy * clamped;
        if (m.y < -12) {
          m.y = this.height + 12;
          m.x = Math.random() * this.width;
        }
        if (m.x < -12) m.x = this.width + 12;
        if (m.x > this.width + 12) m.x = -12;
      }
      for (let i = this.bursts.length - 1; i >= 0; i--) {
        const p = this.bursts[i];
        p.life += clamped;
        if (p.life >= p.maxLife) {
          p.el.remove();
          this.bursts.splice(i, 1);
          continue;
        }
        const drag = p.shape === "goldleaf" ? 0.955 : 0.97;
        p.vx *= drag;
        p.vy += p.gravity * clamped;
        const swayOffset = p.swayAmp > 0 ? Math.sin(p.swayPhase + p.life * p.swaySpeed) * p.swayAmp * clamped : 0;
        p.x += p.vx * clamped + swayOffset;
        p.y += p.vy * clamped;
        p.rot += p.vrot * clamped;
        if (p.shape === "goldleaf") {
          p.rotX += p.vrotX * clamped;
          p.rotY += p.vrotY * clamped;
        }
        const progress = p.life / p.maxLife;
        const baseAlpha = progress > 0.65 ? Math.max(0, (1 - progress) / 0.35) : 1;
        if (p.shape === "sparkle") {
          p.alpha = baseAlpha * (0.5 + 0.5 * Math.sin(p.life * 14 + p.swayPhase));
        } else if (p.shape === "goldleaf") {
          const glint = 0.72 + 0.28 * Math.abs(Math.cos(p.rotY * Math.PI / 180));
          p.alpha = baseAlpha * glint;
        } else {
          p.alpha = baseAlpha;
        }
      }
      for (const sp of this.scrollParticles) {
        sp.y += sp.vy * clamped;
        sp.x += (sp.vxBase + Math.sin(sp.swayPhase + this.scrollTime * sp.swaySpeed) * sp.swayAmp) * clamped;
        sp.rot += sp.vrot * clamped;
        if (sp.shape === "goldleaf" || sp.shape === "confetti_red" || sp.shape === "confetti_white") {
          sp.rotX += sp.vrotX * clamped;
          sp.rotY += sp.vrotY * clamped;
        }
        if (sp.y > this.height + 28) {
          sp.y = -24;
          sp.x = Math.random() * this.width;
        }
        if (sp.x < -30) sp.x = this.width + 24;
        if (sp.x > this.width + 30) sp.x = -24;
      }
      this.render();
      this.renderScrollParticles();
    }
    render() {
      for (const m of this.motes) {
        m.el.style.opacity = m.alpha.toFixed(2);
        m.el.style.transform = `translate3d(${m.x.toFixed(1)}px, ${m.y.toFixed(1)}px, 0)`;
      }
      for (const p of this.bursts) {
        p.el.style.opacity = p.alpha.toFixed(2);
        if (p.shape === "goldleaf") {
          p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotateX(${p.rotX.toFixed(0)}deg) rotateY(${p.rotY.toFixed(0)}deg) rotateZ(${p.rot.toFixed(0)}deg)`;
        } else {
          p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.rot.toFixed(1)}deg)`;
        }
      }
    }
    renderScrollParticles() {
      for (const sp of this.scrollParticles) {
        const edgeFade = sp.y < 36 ? Math.max(0.15, (sp.y + 24) / 60) : sp.y > this.height - 64 ? Math.max(0, (this.height + 20 - sp.y) / 84) : 1;
        if (sp.shape === "goldleaf" || sp.shape === "confetti_red" || sp.shape === "confetti_white") {
          const glint = 0.68 + 0.32 * Math.abs(Math.cos(sp.rotY * Math.PI / 180));
          sp.el.style.opacity = (sp.baseAlpha * edgeFade * glint).toFixed(2);
          sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotateX(${sp.rotX.toFixed(0)}deg) rotateY(${sp.rotY.toFixed(0)}deg) rotateZ(${sp.rot.toFixed(0)}deg)`;
        } else if (sp.shape === "sparkle") {
          const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(this.scrollTime * 4.5 + sp.twinklePhase));
          const sc = 0.72 + 0.45 * twinkle;
          sp.el.style.opacity = (sp.baseAlpha * edgeFade * twinkle).toFixed(2);
          sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotate(${sp.rot.toFixed(0)}deg) scale(${sc.toFixed(2)})`;
        } else {
          sp.el.style.opacity = (sp.baseAlpha * edgeFade * 0.88).toFixed(2);
          sp.el.style.transform = `translate3d(${sp.x.toFixed(1)}px, ${sp.y.toFixed(1)}px, 0) rotate(${sp.rot.toFixed(0)}deg)`;
        }
      }
    }
    loop = (now) => {
      const dt = (now - this.lastTime) / 1e3;
      this.lastTime = now;
      if (!this.paused) {
        this.step(dt);
      }
      this.rafId = requestAnimationFrame(this.loop);
    };
    destroy() {
      cancelAnimationFrame(this.rafId);
      window.removeEventListener("resize", this.resizeHandler);
      window.removeEventListener("orientationchange", this.resizeHandler);
      this.clearScrollFx();
      this.container.innerHTML = "";
    }
  };

  // ../node_modules/gsap/gsap-core.js
  function _assertThisInitialized(self) {
    if (self === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
  }
  function _inheritsLoose(subClass, superClass) {
    subClass.prototype = Object.create(superClass.prototype);
    subClass.prototype.constructor = subClass;
    subClass.__proto__ = superClass;
  }
  var _config = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: {
      lineHeight: ""
    }
  };
  var _defaults = {
    duration: 0.5,
    overwrite: false,
    delay: 0
  };
  var _suppressOverwrites;
  var _reverting;
  var _context;
  var _bigNum = 1e8;
  var _tinyNum = 1 / _bigNum;
  var _2PI = Math.PI * 2;
  var _HALF_PI = _2PI / 4;
  var _gsID = 0;
  var _sqrt = Math.sqrt;
  var _cos = Math.cos;
  var _sin = Math.sin;
  var _isString = function _isString2(value) {
    return typeof value === "string";
  };
  var _isFunction = function _isFunction2(value) {
    return typeof value === "function";
  };
  var _isNumber = function _isNumber2(value) {
    return typeof value === "number";
  };
  var _isUndefined = function _isUndefined2(value) {
    return typeof value === "undefined";
  };
  var _isObject = function _isObject2(value) {
    return typeof value === "object";
  };
  var _isNotFalse = function _isNotFalse2(value) {
    return value !== false;
  };
  var _windowExists = function _windowExists2() {
    return typeof window !== "undefined";
  };
  var _isFuncOrString = function _isFuncOrString2(value) {
    return _isFunction(value) || _isString(value);
  };
  var _isTypedArray = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {
  };
  var _isArray = Array.isArray;
  var _randomExp = /random\([^)]+\)/g;
  var _commaDelimExp = /,\s*/g;
  var _strictNumExp = /(?:-?\.?\d|\.)+/gi;
  var _numExp = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
  var _numWithUnitExp = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
  var _complexStringNumExp = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
  var _relExp = /[+-]=-?[.\d]+/;
  var _delimitedValueExp = /[^,'"\[\]\s]+/gi;
  var _unitExp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
  var _globalTimeline;
  var _win;
  var _coreInitted;
  var _doc;
  var _globals = {};
  var _installScope = {};
  var _coreReady;
  var _install = function _install2(scope) {
    return (_installScope = _merge(scope, _globals)) && gsap;
  };
  var _missingPlugin = function _missingPlugin2(property, value) {
    return console.warn("Invalid property", property, "set to", value, "Missing plugin? gsap.registerPlugin()");
  };
  var _warn = function _warn2(message, suppress) {
    return !suppress && console.warn(message);
  };
  var _addGlobal = function _addGlobal2(name, obj) {
    return name && (_globals[name] = obj) && _installScope && (_installScope[name] = obj) || _globals;
  };
  var _emptyFunc = function _emptyFunc2() {
    return 0;
  };
  var _startAtRevertConfig = {
    suppressEvents: true,
    isStart: true,
    kill: false
  };
  var _revertConfigNoKill = {
    suppressEvents: true,
    kill: false
  };
  var _revertConfig = {
    suppressEvents: true
  };
  var _reservedProps = {};
  var _lazyTweens = [];
  var _lazyLookup = {};
  var _lastRenderedFrame;
  var _plugins = {};
  var _effects = {};
  var _nextGCFrame = 30;
  var _harnessPlugins = [];
  var _callbackNames = "";
  var _harness = function _harness2(targets) {
    var target = targets[0], harnessPlugin, i;
    _isObject(target) || _isFunction(target) || (targets = [targets]);
    if (!(harnessPlugin = (target._gsap || {}).harness)) {
      i = _harnessPlugins.length;
      while (i-- && !_harnessPlugins[i].targetTest(target)) {
      }
      harnessPlugin = _harnessPlugins[i];
    }
    i = targets.length;
    while (i--) {
      targets[i] && (targets[i]._gsap || (targets[i]._gsap = new GSCache(targets[i], harnessPlugin))) || targets.splice(i, 1);
    }
    return targets;
  };
  var _getCache = function _getCache2(target) {
    return target._gsap || _harness(toArray(target))[0]._gsap;
  };
  var _getProperty = function _getProperty2(target, property, v) {
    return (v = target[property]) && _isFunction(v) ? target[property]() : _isUndefined(v) && target.getAttribute && target.getAttribute(property) || v;
  };
  var _forEachName = function _forEachName2(names, func) {
    return (names = names.split(",")).forEach(func) || names;
  };
  var _round = function _round2(value) {
    return Math.round(value * 1e5) / 1e5 || 0;
  };
  var _roundPrecise = function _roundPrecise2(value) {
    return Math.round(value * 1e7) / 1e7 || 0;
  };
  var _parseRelative = function _parseRelative2(start, value) {
    var operator = value.charAt(0), end = parseFloat(value.substr(2));
    start = parseFloat(start);
    return operator === "+" ? start + end : operator === "-" ? start - end : operator === "*" ? start * end : start / end;
  };
  var _arrayContainsAny = function _arrayContainsAny2(toSearch, toFind) {
    var l = toFind.length, i = 0;
    for (; toSearch.indexOf(toFind[i]) < 0 && ++i < l; ) {
    }
    return i < l;
  };
  var _lazyRender = function _lazyRender2() {
    var l = _lazyTweens.length, a = _lazyTweens.slice(0), i, tween;
    _lazyLookup = {};
    _lazyTweens.length = 0;
    for (i = 0; i < l; i++) {
      tween = a[i];
      tween && tween._lazy && (tween.render(tween._lazy[0], tween._lazy[1], true)._lazy = 0);
    }
  };
  var _isRevertWorthy = function _isRevertWorthy2(animation) {
    return !!(animation._initted || animation._startAt || animation.add);
  };
  var _lazySafeRender = function _lazySafeRender2(animation, time, suppressEvents, force) {
    _lazyTweens.length && !_reverting && _lazyRender();
    animation.render(time, suppressEvents, force || !!(_reverting && time < 0 && _isRevertWorthy(animation)));
    _lazyTweens.length && !_reverting && _lazyRender();
  };
  var _numericIfPossible = function _numericIfPossible2(value) {
    var n = parseFloat(value);
    return (n || n === 0) && (value + "").match(_delimitedValueExp).length < 2 ? n : _isString(value) ? value.trim() : value;
  };
  var _passThrough = function _passThrough2(p) {
    return p;
  };
  var _setDefaults = function _setDefaults2(obj, defaults2) {
    for (var p in defaults2) {
      p in obj || (obj[p] = defaults2[p]);
    }
    return obj;
  };
  var _setKeyframeDefaults = function _setKeyframeDefaults2(excludeDuration) {
    return function(obj, defaults2) {
      for (var p in defaults2) {
        p in obj || p === "duration" && excludeDuration || p === "ease" || (obj[p] = defaults2[p]);
      }
    };
  };
  var _merge = function _merge2(base, toMerge) {
    for (var p in toMerge) {
      base[p] = toMerge[p];
    }
    return base;
  };
  var _mergeDeep = function _mergeDeep2(base, toMerge) {
    for (var p in toMerge) {
      p !== "__proto__" && p !== "constructor" && p !== "prototype" && (base[p] = _isObject(toMerge[p]) ? _mergeDeep2(base[p] || (base[p] = {}), toMerge[p]) : toMerge[p]);
    }
    return base;
  };
  var _copyExcluding = function _copyExcluding2(obj, excluding) {
    var copy = {}, p;
    for (p in obj) {
      p in excluding || (copy[p] = obj[p]);
    }
    return copy;
  };
  var _inheritDefaults = function _inheritDefaults2(vars) {
    var parent = vars.parent || _globalTimeline, func = vars.keyframes ? _setKeyframeDefaults(_isArray(vars.keyframes)) : _setDefaults;
    if (_isNotFalse(vars.inherit)) {
      while (parent) {
        func(vars, parent.vars.defaults);
        parent = parent.parent || parent._dp;
      }
    }
    return vars;
  };
  var _arraysMatch = function _arraysMatch2(a1, a2) {
    var i = a1.length, match = i === a2.length;
    while (match && i-- && a1[i] === a2[i]) {
    }
    return i < 0;
  };
  var _addLinkedListItem = function _addLinkedListItem2(parent, child, firstProp, lastProp, sortBy) {
    if (firstProp === void 0) {
      firstProp = "_first";
    }
    if (lastProp === void 0) {
      lastProp = "_last";
    }
    var prev = parent[lastProp], t;
    if (sortBy) {
      t = child[sortBy];
      while (prev && prev[sortBy] > t) {
        prev = prev._prev;
      }
    }
    if (prev) {
      child._next = prev._next;
      prev._next = child;
    } else {
      child._next = parent[firstProp];
      parent[firstProp] = child;
    }
    if (child._next) {
      child._next._prev = child;
    } else {
      parent[lastProp] = child;
    }
    child._prev = prev;
    child.parent = child._dp = parent;
    return child;
  };
  var _removeLinkedListItem = function _removeLinkedListItem2(parent, child, firstProp, lastProp) {
    if (firstProp === void 0) {
      firstProp = "_first";
    }
    if (lastProp === void 0) {
      lastProp = "_last";
    }
    var prev = child._prev, next = child._next;
    if (prev) {
      prev._next = next;
    } else if (parent[firstProp] === child) {
      parent[firstProp] = next;
    }
    if (next) {
      next._prev = prev;
    } else if (parent[lastProp] === child) {
      parent[lastProp] = prev;
    }
    child._next = child._prev = child.parent = null;
  };
  var _removeFromParent = function _removeFromParent2(child, onlyIfParentHasAutoRemove) {
    child.parent && (!onlyIfParentHasAutoRemove || child.parent.autoRemoveChildren) && child.parent.remove && child.parent.remove(child);
    child._act = 0;
  };
  var _uncache = function _uncache2(animation, child) {
    if (animation && (!child || child._end > animation._dur || child._start < 0)) {
      var a = animation;
      while (a) {
        a._dirty = 1;
        a = a.parent;
      }
    }
    return animation;
  };
  var _recacheAncestors = function _recacheAncestors2(animation) {
    var parent = animation.parent;
    while (parent && parent.parent) {
      parent._dirty = 1;
      parent.totalDuration();
      parent = parent.parent;
    }
    return animation;
  };
  var _rewindStartAt = function _rewindStartAt2(tween, totalTime, suppressEvents, force) {
    return tween._startAt && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween.vars.immediateRender && !tween.vars.autoRevert || tween._startAt.render(totalTime, true, force));
  };
  var _hasNoPausedAncestors = function _hasNoPausedAncestors2(animation) {
    return !animation || animation._ts && _hasNoPausedAncestors2(animation.parent);
  };
  var _elapsedCycleDuration = function _elapsedCycleDuration2(animation) {
    return animation._repeat ? _animationCycle(animation._tTime, animation = animation.duration() + animation._rDelay) * animation : 0;
  };
  var _animationCycle = function _animationCycle2(tTime, cycleDuration) {
    var whole = Math.floor(tTime = _roundPrecise(tTime / cycleDuration));
    return tTime && whole === tTime ? whole - 1 : whole;
  };
  var _parentToChildTotalTime = function _parentToChildTotalTime2(parentTime, child) {
    return (parentTime - child._start) * child._ts + (child._ts >= 0 ? 0 : child._dirty ? child.totalDuration() : child._tDur);
  };
  var _setEnd = function _setEnd2(animation) {
    return animation._end = _roundPrecise(animation._start + (animation._tDur / Math.abs(animation._ts || animation._rts || _tinyNum) || 0));
  };
  var _alignPlayhead = function _alignPlayhead2(animation, totalTime) {
    var parent = animation._dp;
    if (parent && parent.smoothChildTiming && animation._ts) {
      animation._start = _roundPrecise(parent._time - (animation._ts > 0 ? totalTime / animation._ts : ((animation._dirty ? animation.totalDuration() : animation._tDur) - totalTime) / -animation._ts));
      _setEnd(animation);
      parent._dirty || _uncache(parent, animation);
    }
    return animation;
  };
  var _postAddChecks = function _postAddChecks2(timeline2, child) {
    var t;
    if (child._time || !child._dur && child._initted || child._start < timeline2._time && (child._dur || !child.add)) {
      t = _parentToChildTotalTime(timeline2.rawTime(), child);
      if (!child._dur || _clamp(0, child.totalDuration(), t) - child._tTime > _tinyNum) {
        child.render(t, true);
      }
    }
    if (_uncache(timeline2, child)._dp && timeline2._initted && timeline2._time >= timeline2._dur && timeline2._ts) {
      if (timeline2._dur < timeline2.duration()) {
        t = timeline2;
        while (t._dp) {
          t.rawTime() >= 0 && t.totalTime(t._tTime);
          t = t._dp;
        }
      }
      timeline2._zTime = -_tinyNum;
    }
  };
  var _addToTimeline = function _addToTimeline2(timeline2, child, position, skipChecks) {
    child.parent && _removeFromParent(child);
    child._start = _roundPrecise((_isNumber(position) ? position : !position && _isFromOrFromStart(child) && (!timeline2._last || timeline2._last._start >= timeline2._time) ? timeline2._last ? timeline2._last._start : timeline2._time : position || timeline2 !== _globalTimeline ? _parsePosition(timeline2, position, child) : timeline2._time) + child._delay);
    child._end = _roundPrecise(child._start + (child.totalDuration() / Math.abs(child.timeScale()) || 0));
    _addLinkedListItem(timeline2, child, "_first", "_last", timeline2._sort ? "_start" : 0);
    _isFromOrFromStart(child) || (timeline2._recent = child);
    skipChecks || _postAddChecks(timeline2, child);
    timeline2._ts < 0 && _alignPlayhead(timeline2, timeline2._tTime);
    return timeline2;
  };
  var _scrollTrigger = function _scrollTrigger2(animation, trigger) {
    return (_globals.ScrollTrigger || _missingPlugin("scrollTrigger", trigger)) && _globals.ScrollTrigger.create(trigger, animation);
  };
  var _attemptInitTween = function _attemptInitTween2(tween, time, force, suppressEvents, tTime) {
    _initTween(tween, time, tTime);
    if (!tween._initted) {
      return 1;
    }
    if (!force && tween._pt && !_reverting && (tween._dur && tween.vars.lazy !== false || !tween._dur && tween.vars.lazy) && _lastRenderedFrame !== _ticker.frame) {
      _lazyTweens.push(tween);
      tween._lazy = [tTime, suppressEvents];
      return 1;
    }
  };
  var _parentPlayheadIsBeforeStart = function _parentPlayheadIsBeforeStart2(_ref) {
    var parent = _ref.parent;
    return parent && parent._ts && parent._initted && !parent._lock && (parent.rawTime() < 0 || _parentPlayheadIsBeforeStart2(parent));
  };
  var _isFromOrFromStart = function _isFromOrFromStart2(_ref2) {
    var data = _ref2.data;
    return data === "isFromStart" || data === "isStart";
  };
  var _renderZeroDurationTween = function _renderZeroDurationTween2(tween, totalTime, suppressEvents, force) {
    var prevRatio = tween.ratio, ratio = totalTime < 0 || !totalTime && (!tween._start && _parentPlayheadIsBeforeStart(tween) && !(!tween._initted && _isFromOrFromStart(tween)) || (tween._ts < 0 || tween._dp._ts < 0) && !_isFromOrFromStart(tween)) ? 0 : 1, repeatDelay = tween._rDelay, tTime = 0, pt, iteration, prevIteration;
    if (repeatDelay && tween._repeat) {
      tTime = _clamp(0, tween._tDur, totalTime);
      iteration = _animationCycle(tTime, repeatDelay);
      tween._yoyo && iteration & 1 && (ratio = 1 - ratio);
      if (iteration !== _animationCycle(tween._tTime, repeatDelay)) {
        prevRatio = 1 - ratio;
        tween.vars.repeatRefresh && tween._initted && tween.invalidate();
      }
    }
    if (ratio !== prevRatio || _reverting || force || tween._zTime === _tinyNum || !totalTime && tween._zTime) {
      if (!tween._initted && _attemptInitTween(tween, totalTime, force, suppressEvents, tTime)) {
        return;
      }
      prevIteration = tween._zTime;
      tween._zTime = totalTime || (suppressEvents ? _tinyNum : 0);
      suppressEvents || (suppressEvents = totalTime && !prevIteration);
      tween.ratio = ratio;
      tween._from && (ratio = 1 - ratio);
      tween._time = 0;
      tween._tTime = tTime;
      pt = tween._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
      totalTime < 0 && _rewindStartAt(tween, totalTime, suppressEvents, true);
      tween._onUpdate && !suppressEvents && _callback(tween, "onUpdate");
      tTime && tween._repeat && !suppressEvents && tween.parent && _callback(tween, "onRepeat");
      if ((totalTime >= tween._tDur || totalTime < 0) && tween.ratio === ratio) {
        ratio && _removeFromParent(tween, 1);
        if (!suppressEvents && !_reverting) {
          _callback(tween, ratio ? "onComplete" : "onReverseComplete", true);
          tween._prom && tween._prom();
        }
      }
    } else if (!tween._zTime) {
      tween._zTime = totalTime;
    }
  };
  var _findNextPauseTween = function _findNextPauseTween2(animation, prevTime, time) {
    var child;
    if (time > prevTime) {
      child = animation._first;
      while (child && child._start <= time) {
        if (child.data === "isPause" && child._start > prevTime) {
          return child;
        }
        child = child._next;
      }
    } else {
      child = animation._last;
      while (child && child._start >= time) {
        if (child.data === "isPause" && child._start < prevTime) {
          return child;
        }
        child = child._prev;
      }
    }
  };
  var _setDuration = function _setDuration2(animation, duration, skipUncache, leavePlayhead) {
    var repeat = animation._repeat, dur = _roundPrecise(duration) || 0, totalProgress = animation._tTime / animation._tDur;
    totalProgress && !leavePlayhead && (animation._time *= dur / animation._dur);
    animation._dur = dur;
    animation._tDur = !repeat ? dur : repeat < 0 ? 1e10 : _roundPrecise(dur * (repeat + 1) + animation._rDelay * repeat);
    totalProgress > 0 && !leavePlayhead && _alignPlayhead(animation, animation._tTime = animation._tDur * totalProgress);
    animation.parent && _setEnd(animation);
    skipUncache || _uncache(animation.parent, animation);
    return animation;
  };
  var _onUpdateTotalDuration = function _onUpdateTotalDuration2(animation) {
    return animation instanceof Timeline ? _uncache(animation) : _setDuration(animation, animation._dur);
  };
  var _zeroPosition = {
    _start: 0,
    endTime: _emptyFunc,
    totalDuration: _emptyFunc
  };
  var _parsePosition = function _parsePosition2(animation, position, percentAnimation) {
    var labels = animation.labels, recent = animation._recent || _zeroPosition, clippedDuration = animation.duration() >= _bigNum ? recent.endTime(false) : animation._dur, i, offset, isPercent;
    if (_isString(position) && (isNaN(position) || position in labels)) {
      offset = position.charAt(0);
      isPercent = position.substr(-1) === "%";
      i = position.indexOf("=");
      if (offset === "<" || offset === ">") {
        i >= 0 && (position = position.replace(/=/, ""));
        return (offset === "<" ? recent._start : recent.endTime(recent._repeat >= 0)) + (parseFloat(position.substr(1)) || 0) * (isPercent ? (i < 0 ? recent : percentAnimation).totalDuration() / 100 : 1);
      }
      if (i < 0) {
        position in labels || (labels[position] = clippedDuration);
        return labels[position];
      }
      offset = parseFloat(position.charAt(i - 1) + position.substr(i + 1));
      if (isPercent && percentAnimation) {
        offset = offset / 100 * (_isArray(percentAnimation) ? percentAnimation[0] : percentAnimation).totalDuration();
      }
      return i > 1 ? _parsePosition2(animation, position.substr(0, i - 1), percentAnimation) + offset : clippedDuration + offset;
    }
    return position == null ? clippedDuration : +position;
  };
  var _createTweenType = function _createTweenType2(type, params, timeline2) {
    var isLegacy = _isNumber(params[1]), varsIndex = (isLegacy ? 2 : 1) + (type < 2 ? 0 : 1), vars = params[varsIndex], irVars, parent;
    isLegacy && (vars.duration = params[1]);
    vars.parent = timeline2;
    if (type) {
      irVars = vars;
      parent = timeline2;
      while (parent && !("immediateRender" in irVars)) {
        irVars = parent.vars.defaults || {};
        parent = _isNotFalse(parent.vars.inherit) && parent.parent;
      }
      vars.immediateRender = _isNotFalse(irVars.immediateRender);
      type < 2 ? vars.runBackwards = 1 : vars.startAt = params[varsIndex - 1];
    }
    return new Tween(params[0], vars, params[varsIndex + 1]);
  };
  var _conditionalReturn = function _conditionalReturn2(value, func) {
    return value || value === 0 ? func(value) : func;
  };
  var _clamp = function _clamp2(min, max, value) {
    return value < min ? min : value > max ? max : value;
  };
  var getUnit = function getUnit2(value, v) {
    return !_isString(value) || !(v = _unitExp.exec(value)) ? "" : v[1];
  };
  var clamp = function clamp2(min, max, value) {
    return _conditionalReturn(value, function(v) {
      return _clamp(min, max, v);
    });
  };
  var _slice = [].slice;
  var _isArrayLike = function _isArrayLike2(value, nonEmpty) {
    return value && _isObject(value) && "length" in value && (!nonEmpty && !value.length || value.length - 1 in value && _isObject(value[0])) && !value.nodeType && value !== _win;
  };
  var _flatten = function _flatten2(ar, leaveStrings, accumulator) {
    if (accumulator === void 0) {
      accumulator = [];
    }
    return ar.forEach(function(value) {
      var _accumulator;
      return _isString(value) && !leaveStrings || _isArrayLike(value, 1) ? (_accumulator = accumulator).push.apply(_accumulator, toArray(value)) : accumulator.push(value);
    }) || accumulator;
  };
  var toArray = function toArray2(value, scope, leaveStrings) {
    return _context && !scope && _context.selector ? _context.selector(value) : _isString(value) && !leaveStrings && (_coreInitted || !_wake()) ? _slice.call((scope || _doc).querySelectorAll(value), 0) : _isArray(value) ? _flatten(value, leaveStrings) : _isArrayLike(value) ? _slice.call(value, 0) : value ? [value] : [];
  };
  var selector = function selector2(value) {
    value = toArray(value)[0] || _warn("Invalid scope") || {};
    return function(v) {
      var el = value.current || value.nativeElement || value;
      return toArray(v, el.querySelectorAll ? el : el === value ? _warn("Invalid scope") || _doc.createElement("div") : value);
    };
  };
  var shuffle2 = function shuffle3(a) {
    return a.sort(function() {
      return 0.5 - Math.random();
    });
  };
  var distribute = function distribute2(v) {
    if (_isFunction(v)) {
      return v;
    }
    var vars = _isObject(v) ? v : {
      each: v
    }, ease = _parseEase(vars.ease), from = vars.from || 0, base = parseFloat(vars.base) || 0, cache = {}, isDecimal = from > 0 && from < 1, ratios = isNaN(from) || isDecimal, axis = vars.axis, ratioX = from, ratioY = from;
    if (_isString(from)) {
      ratioX = ratioY = {
        center: 0.5,
        edges: 0.5,
        end: 1
      }[from] || 0;
    } else if (!isDecimal && ratios) {
      ratioX = from[0];
      ratioY = from[1];
    }
    return function(i, target, a) {
      var l = (a || vars).length, distances = cache[l], originX, originY, x, y, d, j, max, min, wrapAt;
      if (!distances) {
        wrapAt = vars.grid === "auto" ? 0 : (vars.grid || [1, _bigNum])[1];
        if (!wrapAt) {
          max = -_bigNum;
          while (max < (max = a[wrapAt++].getBoundingClientRect().left) && wrapAt < l) {
          }
          wrapAt < l && wrapAt--;
        }
        distances = cache[l] = [];
        originX = ratios ? Math.min(wrapAt, l) * ratioX - 0.5 : from % wrapAt;
        originY = wrapAt === _bigNum ? 0 : ratios ? l * ratioY / wrapAt - 0.5 : from / wrapAt | 0;
        max = 0;
        min = _bigNum;
        for (j = 0; j < l; j++) {
          x = j % wrapAt - originX;
          y = originY - (j / wrapAt | 0);
          distances[j] = d = !axis ? _sqrt(x * x + y * y) : Math.abs(axis === "y" ? y : x);
          d > max && (max = d);
          d < min && (min = d);
        }
        from === "random" && shuffle2(distances);
        distances.max = max - min;
        distances.min = min;
        distances.v = l = (parseFloat(vars.amount) || parseFloat(vars.each) * (wrapAt > l ? l - 1 : !axis ? Math.max(wrapAt, l / wrapAt) : axis === "y" ? l / wrapAt : wrapAt) || 0) * (from === "edges" ? -1 : 1);
        distances.b = l < 0 ? base - l : base;
        distances.u = getUnit(vars.amount || vars.each) || 0;
        ease = ease && l < 0 ? _invertEase(ease) : ease;
      }
      l = (distances[i] - distances.min) / distances.max || 0;
      return _roundPrecise(distances.b + (ease ? ease(l) : l) * distances.v) + distances.u;
    };
  };
  var _roundModifier = function _roundModifier2(v) {
    var p = Math.pow(10, ((v + "").split(".")[1] || "").length);
    return function(raw) {
      var n = _roundPrecise(Math.round(parseFloat(raw) / v) * v * p);
      return (n - n % 1) / p + (_isNumber(raw) ? 0 : getUnit(raw));
    };
  };
  var snap = function snap2(snapTo, value) {
    var isArray = _isArray(snapTo), radius, is2D;
    if (!isArray && _isObject(snapTo)) {
      radius = isArray = snapTo.radius || _bigNum;
      if (snapTo.values) {
        snapTo = toArray(snapTo.values);
        if (is2D = !_isNumber(snapTo[0])) {
          radius *= radius;
        }
      } else {
        snapTo = _roundModifier(snapTo.increment);
      }
    }
    return _conditionalReturn(value, !isArray ? _roundModifier(snapTo) : _isFunction(snapTo) ? function(raw) {
      is2D = snapTo(raw);
      return Math.abs(is2D - raw) <= radius ? is2D : raw;
    } : function(raw) {
      var x = parseFloat(is2D ? raw.x : raw), y = parseFloat(is2D ? raw.y : 0), min = _bigNum, closest = 0, i = snapTo.length, dx, dy;
      while (i--) {
        if (is2D) {
          dx = snapTo[i].x - x;
          dy = snapTo[i].y - y;
          dx = dx * dx + dy * dy;
        } else {
          dx = Math.abs(snapTo[i] - x);
        }
        if (dx < min) {
          min = dx;
          closest = i;
        }
      }
      closest = !radius || min <= radius ? snapTo[closest] : raw;
      return is2D || closest === raw || _isNumber(raw) ? closest : closest + getUnit(raw);
    });
  };
  var random = function random2(min, max, roundingIncrement, returnFunction) {
    return _conditionalReturn(_isArray(min) ? !max : roundingIncrement === true ? !!(roundingIncrement = 0) : !returnFunction, function() {
      return _isArray(min) ? min[~~(Math.random() * min.length)] : (roundingIncrement = roundingIncrement || 1e-5) && (returnFunction = roundingIncrement < 1 ? Math.pow(10, (roundingIncrement + "").length - 2) : 1) && Math.floor(Math.round((min - roundingIncrement / 2 + Math.random() * (max - min + roundingIncrement * 0.99)) / roundingIncrement) * roundingIncrement * returnFunction) / returnFunction;
    });
  };
  var pipe = function pipe2() {
    for (var _len = arguments.length, functions = new Array(_len), _key = 0; _key < _len; _key++) {
      functions[_key] = arguments[_key];
    }
    return function(value) {
      return functions.reduce(function(v, f) {
        return f(v);
      }, value);
    };
  };
  var unitize = function unitize2(func, unit) {
    return function(value) {
      return func(parseFloat(value)) + (unit || getUnit(value));
    };
  };
  var normalize = function normalize2(min, max, value) {
    return mapRange(min, max, 0, 1, value);
  };
  var _wrapArray = function _wrapArray2(a, wrapper, value) {
    return _conditionalReturn(value, function(index) {
      return a[~~wrapper(index)];
    });
  };
  var wrap = function wrap2(min, max, value) {
    var range = max - min;
    return _isArray(min) ? _wrapArray(min, wrap2(0, min.length), max) : _conditionalReturn(value, function(value2) {
      return (range + (value2 - min) % range) % range + min;
    });
  };
  var wrapYoyo = function wrapYoyo2(min, max, value) {
    var range = max - min, total = range * 2;
    return _isArray(min) ? _wrapArray(min, wrapYoyo2(0, min.length - 1), max) : _conditionalReturn(value, function(value2) {
      value2 = (total + (value2 - min) % total) % total || 0;
      return min + (value2 > range ? total - value2 : value2);
    });
  };
  var _replaceRandom = function _replaceRandom2(s) {
    return s.replace(_randomExp, function(match) {
      var arIndex = match.indexOf("[") + 1, values = match.substring(arIndex || 7, arIndex ? match.indexOf("]") : match.length - 1).split(_commaDelimExp);
      return random(arIndex ? values : +values[0], arIndex ? 0 : +values[1], +values[2] || 1e-5);
    });
  };
  var mapRange = function mapRange2(inMin, inMax, outMin, outMax, value) {
    var inRange = inMax - inMin, outRange = outMax - outMin;
    return _conditionalReturn(value, function(value2) {
      return outMin + ((value2 - inMin) / inRange * outRange || 0);
    });
  };
  var interpolate = function interpolate2(start, end, progress, mutate) {
    var func = isNaN(start + end) ? 0 : function(p2) {
      return (1 - p2) * start + p2 * end;
    };
    if (!func) {
      var isString = _isString(start), master = {}, p, i, interpolators, l, il;
      progress === true && (mutate = 1) && (progress = null);
      if (isString) {
        start = {
          p: start
        };
        end = {
          p: end
        };
      } else if (_isArray(start) && !_isArray(end)) {
        interpolators = [];
        l = start.length;
        il = l - 2;
        for (i = 1; i < l; i++) {
          interpolators.push(interpolate2(start[i - 1], start[i]));
        }
        l--;
        func = function func2(p2) {
          p2 *= l;
          var i2 = Math.min(il, ~~p2);
          return interpolators[i2](p2 - i2);
        };
        progress = end;
      } else if (!mutate) {
        start = _merge(_isArray(start) ? [] : {}, start);
      }
      if (!interpolators) {
        for (p in end) {
          _addPropTween.call(master, start, p, "get", end[p]);
        }
        func = function func2(p2) {
          return _renderPropTweens(p2, master) || (isString ? start.p : start);
        };
      }
    }
    return _conditionalReturn(progress, func);
  };
  var _getLabelInDirection = function _getLabelInDirection2(timeline2, fromTime, backward) {
    var labels = timeline2.labels, min = _bigNum, p, distance, label;
    for (p in labels) {
      distance = labels[p] - fromTime;
      if (distance < 0 === !!backward && distance && min > (distance = Math.abs(distance))) {
        label = p;
        min = distance;
      }
    }
    return label;
  };
  var _callback = function _callback2(animation, type, executeLazyFirst) {
    var v = animation.vars, callback = v[type], prevContext = _context, context3 = animation._ctx, params, scope, result;
    if (!callback) {
      return;
    }
    params = v[type + "Params"];
    scope = v.callbackScope || animation;
    executeLazyFirst && _lazyTweens.length && _lazyRender();
    context3 && (_context = context3);
    result = params ? callback.apply(scope, params) : callback.call(scope);
    _context = prevContext;
    return result;
  };
  var _interrupt = function _interrupt2(animation) {
    _removeFromParent(animation);
    animation.scrollTrigger && animation.scrollTrigger.kill(!!_reverting);
    animation.progress() < 1 && _callback(animation, "onInterrupt");
    return animation;
  };
  var _quickTween;
  var _registerPluginQueue = [];
  var _createPlugin = function _createPlugin2(config3) {
    if (!config3) return;
    config3 = !config3.name && config3["default"] || config3;
    if (_windowExists() || config3.headless) {
      var name = config3.name, isFunc = _isFunction(config3), Plugin = name && !isFunc && config3.init ? function() {
        this._props = [];
      } : config3, instanceDefaults = {
        init: _emptyFunc,
        render: _renderPropTweens,
        add: _addPropTween,
        kill: _killPropTweensOf,
        modifier: _addPluginModifier,
        rawVars: 0
      }, statics = {
        targetTest: 0,
        get: 0,
        getSetter: _getSetter,
        aliases: {},
        register: 0
      };
      _wake();
      if (config3 !== Plugin) {
        if (_plugins[name]) {
          return;
        }
        _setDefaults(Plugin, _setDefaults(_copyExcluding(config3, instanceDefaults), statics));
        _merge(Plugin.prototype, _merge(instanceDefaults, _copyExcluding(config3, statics)));
        _plugins[Plugin.prop = name] = Plugin;
        if (config3.targetTest) {
          _harnessPlugins.push(Plugin);
          _reservedProps[name] = 1;
        }
        name = (name === "css" ? "CSS" : name.charAt(0).toUpperCase() + name.substr(1)) + "Plugin";
      }
      _addGlobal(name, Plugin);
      config3.register && config3.register(gsap, Plugin, PropTween);
    } else {
      _registerPluginQueue.push(config3);
    }
  };
  var _255 = 255;
  var _colorLookup = {
    aqua: [0, _255, _255],
    lime: [0, _255, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, _255],
    navy: [0, 0, 128],
    white: [_255, _255, _255],
    olive: [128, 128, 0],
    yellow: [_255, _255, 0],
    orange: [_255, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [_255, 0, 0],
    pink: [_255, 192, 203],
    cyan: [0, _255, _255],
    transparent: [_255, _255, _255, 0]
  };
  var _hue = function _hue2(h, m1, m2) {
    h += h < 0 ? 1 : h > 1 ? -1 : 0;
    return (h * 6 < 1 ? m1 + (m2 - m1) * h * 6 : h < 0.5 ? m2 : h * 3 < 2 ? m1 + (m2 - m1) * (2 / 3 - h) * 6 : m1) * _255 + 0.5 | 0;
  };
  var splitColor = function splitColor2(v, toHSL, forceAlpha) {
    var a = !v ? _colorLookup.black : _isNumber(v) ? [v >> 16, v >> 8 & _255, v & _255] : 0, r, g, b, h, s, l, max, min, d, wasHSL;
    if (!a) {
      if (v.substr(-1) === ",") {
        v = v.substr(0, v.length - 1);
      }
      if (_colorLookup[v]) {
        a = _colorLookup[v];
      } else if (v.charAt(0) === "#") {
        if (v.length < 6) {
          r = v.charAt(1);
          g = v.charAt(2);
          b = v.charAt(3);
          v = "#" + r + r + g + g + b + b + (v.length === 5 ? v.charAt(4) + v.charAt(4) : "");
        }
        if (v.length === 9) {
          a = parseInt(v.substr(1, 6), 16);
          return [a >> 16, a >> 8 & _255, a & _255, parseInt(v.substr(7), 16) / 255];
        }
        v = parseInt(v.substr(1), 16);
        a = [v >> 16, v >> 8 & _255, v & _255];
      } else if (v.substr(0, 3) === "hsl") {
        a = wasHSL = v.match(_strictNumExp);
        if (!toHSL) {
          h = +a[0] % 360 / 360;
          s = +a[1] / 100;
          l = +a[2] / 100;
          g = l <= 0.5 ? l * (s + 1) : l + s - l * s;
          r = l * 2 - g;
          a.length > 3 && (a[3] *= 1);
          a[0] = _hue(h + 1 / 3, r, g);
          a[1] = _hue(h, r, g);
          a[2] = _hue(h - 1 / 3, r, g);
        } else if (~v.indexOf("=")) {
          a = v.match(_numExp);
          forceAlpha && a.length < 4 && (a[3] = 1);
          return a;
        }
      } else {
        a = v.match(_strictNumExp) || _colorLookup.transparent;
      }
      a = a.map(Number);
    }
    if (toHSL && !wasHSL) {
      r = a[0] / _255;
      g = a[1] / _255;
      b = a[2] / _255;
      max = Math.max(r, g, b);
      min = Math.min(r, g, b);
      l = (max + min) / 2;
      if (max === min) {
        h = s = 0;
      } else {
        d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
      }
      a[0] = ~~(h + 0.5);
      a[1] = ~~(s * 100 + 0.5);
      a[2] = ~~(l * 100 + 0.5);
    }
    forceAlpha && a.length < 4 && (a[3] = 1);
    return a;
  };
  var _colorOrderData = function _colorOrderData2(v) {
    var values = [], c = [], i = -1;
    v.split(_colorExp).forEach(function(v2) {
      var a = v2.match(_numWithUnitExp) || [];
      values.push.apply(values, a);
      c.push(i += a.length + 1);
    });
    values.c = c;
    return values;
  };
  var _formatColors = function _formatColors2(s, toHSL, orderMatchData) {
    var result = "", colors = (s + result).match(_colorExp), type = toHSL ? "hsla(" : "rgba(", i = 0, c, shell, d, l;
    if (!colors) {
      return s;
    }
    colors = colors.map(function(color) {
      return (color = splitColor(color, toHSL, 1)) && type + (toHSL ? color[0] + "," + color[1] + "%," + color[2] + "%," + color[3] : color.join(",")) + ")";
    });
    if (orderMatchData) {
      d = _colorOrderData(s);
      c = orderMatchData.c;
      if (c.join(result) !== d.c.join(result)) {
        shell = s.replace(_colorExp, "1").split(_numWithUnitExp);
        l = shell.length - 1;
        for (; i < l; i++) {
          result += shell[i] + (~c.indexOf(i) ? colors.shift() || type + "0,0,0,0)" : (d.length ? d : colors.length ? colors : orderMatchData).shift());
        }
      }
    }
    if (!shell) {
      shell = s.split(_colorExp);
      l = shell.length - 1;
      for (; i < l; i++) {
        result += shell[i] + colors[i];
      }
    }
    return result + shell[l];
  };
  var _colorExp = (function() {
    var s = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", p;
    for (p in _colorLookup) {
      s += "|" + p + "\\b";
    }
    return new RegExp(s + ")", "gi");
  })();
  var _hslExp = /hsl[a]?\(/;
  var _colorStringFilter = function _colorStringFilter2(a) {
    var combined = a.join(" "), toHSL;
    _colorExp.lastIndex = 0;
    if (_colorExp.test(combined)) {
      toHSL = _hslExp.test(combined);
      a[1] = _formatColors(a[1], toHSL);
      a[0] = _formatColors(a[0], toHSL, _colorOrderData(a[1]));
      return true;
    }
  };
  var _tickerActive;
  var _ticker = (function() {
    var _getTime = Date.now, _lagThreshold = 500, _adjustedLag = 33, _startTime = _getTime(), _lastUpdate = _startTime, _gap = 1e3 / 240, _nextTime = _gap, _listeners2 = [], _id, _req, _raf, _self, _delta, _i, _tick = function _tick2(v) {
      var elapsed = _getTime() - _lastUpdate, manual = v === true, overlap, dispatch, time, frame;
      (elapsed > _lagThreshold || elapsed < 0) && (_startTime += elapsed - _adjustedLag);
      _lastUpdate += elapsed;
      time = _lastUpdate - _startTime;
      overlap = time - _nextTime;
      if (overlap > 0 || manual) {
        frame = ++_self.frame;
        _delta = time - _self.time * 1e3;
        _self.time = time = time / 1e3;
        _nextTime += overlap + (overlap >= _gap ? 0 : _gap - overlap);
        dispatch = 1;
      }
      manual || (_id = _req(_tick2));
      if (dispatch) {
        for (_i = 0; _i < _listeners2.length; _i++) {
          _listeners2[_i](time, _delta, frame, v);
        }
      }
    };
    _self = {
      time: 0,
      frame: 0,
      tick: function tick() {
        _tick(true);
      },
      deltaRatio: function deltaRatio(fps) {
        return _delta / (1e3 / (fps || 60));
      },
      wake: function wake() {
        if (_coreReady) {
          if (!_coreInitted && _windowExists()) {
            _win = _coreInitted = window;
            _doc = _win.document || {};
            _globals.gsap = gsap;
            (_win.gsapVersions || (_win.gsapVersions = [])).push(gsap.version);
            _install(_installScope || _win.GreenSockGlobals || !_win.gsap && _win || {});
            _registerPluginQueue.forEach(_createPlugin);
          }
          _raf = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame;
          _id && _self.sleep();
          _req = _raf || function(f) {
            return setTimeout(f, _nextTime - _self.time * 1e3 + 1 | 0);
          };
          _tickerActive = 1;
          _tick(2);
        }
      },
      sleep: function sleep() {
        (_raf ? cancelAnimationFrame : clearTimeout)(_id);
        _tickerActive = 0;
        _req = _emptyFunc;
      },
      lagSmoothing: function lagSmoothing(threshold, adjustedLag) {
        _lagThreshold = threshold || Infinity;
        _adjustedLag = Math.min(adjustedLag || 33, _lagThreshold);
      },
      fps: function fps(_fps) {
        _gap = 1e3 / (_fps || 240);
        _nextTime = _self.time * 1e3 + _gap;
      },
      add: function add(callback, once, prioritize) {
        var func = once ? function(t, d, f, v) {
          callback(t, d, f, v);
          _self.remove(func);
        } : callback;
        _self.remove(callback);
        _listeners2[prioritize ? "unshift" : "push"](func);
        _wake();
        return func;
      },
      remove: function remove(callback, i) {
        ~(i = _listeners2.indexOf(callback)) && _listeners2.splice(i, 1) && _i >= i && _i--;
      },
      _listeners: _listeners2
    };
    return _self;
  })();
  var _wake = function _wake2() {
    return !_tickerActive && _ticker.wake();
  };
  var _easeMap = {};
  var _customEaseExp = /^[\d.\-M][\d.\-,\s]/;
  var _quotesExp = /["']/g;
  var _parseObjectInString = function _parseObjectInString2(value) {
    var obj = {}, split = value.substr(1, value.length - 3).split(":"), key = split[0], i = 1, l = split.length, index, val, parsedVal;
    for (; i < l; i++) {
      val = split[i];
      index = i !== l - 1 ? val.lastIndexOf(",") : val.length;
      parsedVal = val.substr(0, index);
      obj[key] = isNaN(parsedVal) ? parsedVal.replace(_quotesExp, "").trim() : +parsedVal;
      key = val.substr(index + 1).trim();
    }
    return obj;
  };
  var _valueInParentheses = function _valueInParentheses2(value) {
    var open = value.indexOf("(") + 1, close = value.indexOf(")"), nested = value.indexOf("(", open);
    return value.substring(open, ~nested && nested < close ? value.indexOf(")", close + 1) : close);
  };
  var _configEaseFromString = function _configEaseFromString2(name) {
    var split = (name + "").split("("), ease = _easeMap[split[0]];
    return ease && split.length > 1 && ease.config ? ease.config.apply(null, ~name.indexOf("{") ? [_parseObjectInString(split[1])] : _valueInParentheses(name).split(",").map(_numericIfPossible)) : _easeMap._CE && _customEaseExp.test(name) ? _easeMap._CE("", name) : ease;
  };
  var _invertEase = function _invertEase2(ease) {
    return function(p) {
      return 1 - ease(1 - p);
    };
  };
  var _parseEase = function _parseEase2(ease, defaultEase) {
    return !ease ? defaultEase : (_isFunction(ease) ? ease : _easeMap[ease] || _configEaseFromString(ease)) || defaultEase;
  };
  var _insertEase = function _insertEase2(names, easeIn, easeOut, easeInOut) {
    if (easeOut === void 0) {
      easeOut = function easeOut2(p) {
        return 1 - easeIn(1 - p);
      };
    }
    if (easeInOut === void 0) {
      easeInOut = function easeInOut2(p) {
        return p < 0.5 ? easeIn(p * 2) / 2 : 1 - easeIn((1 - p) * 2) / 2;
      };
    }
    var ease = {
      easeIn,
      easeOut,
      easeInOut
    }, lowercaseName;
    _forEachName(names, function(name) {
      _easeMap[name] = _globals[name] = ease;
      _easeMap[lowercaseName = name.toLowerCase()] = easeOut;
      for (var p in ease) {
        _easeMap[lowercaseName + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = _easeMap[name + "." + p] = ease[p];
      }
    });
    return ease;
  };
  var _easeInOutFromOut = function _easeInOutFromOut2(easeOut) {
    return function(p) {
      return p < 0.5 ? (1 - easeOut(1 - p * 2)) / 2 : 0.5 + easeOut((p - 0.5) * 2) / 2;
    };
  };
  var _configElastic = function _configElastic2(type, amplitude, period) {
    var p1 = amplitude >= 1 ? amplitude : 1, p2 = (period || (type ? 0.3 : 0.45)) / (amplitude < 1 ? amplitude : 1), p3 = p2 / _2PI * (Math.asin(1 / p1) || 0), easeOut = function easeOut2(p) {
      return p === 1 ? 1 : p1 * Math.pow(2, -10 * p) * _sin((p - p3) * p2) + 1;
    }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
      return 1 - easeOut(1 - p);
    } : _easeInOutFromOut(easeOut);
    p2 = _2PI / p2;
    ease.config = function(amplitude2, period2) {
      return _configElastic2(type, amplitude2, period2);
    };
    return ease;
  };
  var _configBack = function _configBack2(type, overshoot) {
    if (overshoot === void 0) {
      overshoot = 1.70158;
    }
    var easeOut = function easeOut2(p) {
      return p ? --p * p * ((overshoot + 1) * p + overshoot) + 1 : 0;
    }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
      return 1 - easeOut(1 - p);
    } : _easeInOutFromOut(easeOut);
    ease.config = function(overshoot2) {
      return _configBack2(type, overshoot2);
    };
    return ease;
  };
  _forEachName("Linear,Quad,Cubic,Quart,Quint,Strong", function(name, i) {
    var power = i < 5 ? i + 1 : i;
    _insertEase(name + ",Power" + (power - 1), i ? function(p) {
      return Math.pow(p, power);
    } : function(p) {
      return p;
    }, function(p) {
      return 1 - Math.pow(1 - p, power);
    }, function(p) {
      return p < 0.5 ? Math.pow(p * 2, power) / 2 : 1 - Math.pow((1 - p) * 2, power) / 2;
    });
  });
  _easeMap.Linear.easeNone = _easeMap.none = _easeMap.Linear.easeIn;
  _insertEase("Elastic", _configElastic("in"), _configElastic("out"), _configElastic());
  (function(n, c) {
    var n1 = 1 / c, n2 = 2 * n1, n3 = 2.5 * n1, easeOut = function easeOut2(p) {
      return p < n1 ? n * p * p : p < n2 ? n * Math.pow(p - 1.5 / c, 2) + 0.75 : p < n3 ? n * (p -= 2.25 / c) * p + 0.9375 : n * Math.pow(p - 2.625 / c, 2) + 0.984375;
    };
    _insertEase("Bounce", function(p) {
      return 1 - easeOut(1 - p);
    }, easeOut);
  })(7.5625, 2.75);
  _insertEase("Expo", function(p) {
    return Math.pow(2, 10 * (p - 1)) * p + p * p * p * p * p * p * (1 - p);
  });
  _insertEase("Circ", function(p) {
    return -(_sqrt(1 - p * p) - 1);
  });
  _insertEase("Sine", function(p) {
    return p === 1 ? 1 : -_cos(p * _HALF_PI) + 1;
  });
  _insertEase("Back", _configBack("in"), _configBack("out"), _configBack());
  _easeMap.SteppedEase = _easeMap.steps = _globals.SteppedEase = {
    config: function config(steps, immediateStart) {
      if (steps === void 0) {
        steps = 1;
      }
      var p1 = 1 / steps, p2 = steps + (immediateStart ? 0 : 1), p3 = immediateStart ? 1 : 0, max = 1 - _tinyNum;
      return function(p) {
        return ((p2 * _clamp(0, max, p) | 0) + p3) * p1;
      };
    }
  };
  _defaults.ease = _easeMap["quad.out"];
  _forEachName("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(name) {
    return _callbackNames += name + "," + name + "Params,";
  });
  var GSCache = function GSCache2(target, harness) {
    this.id = _gsID++;
    target._gsap = this;
    this.target = target;
    this.harness = harness;
    this.get = harness ? harness.get : _getProperty;
    this.set = harness ? harness.getSetter : _getSetter;
  };
  var Animation = /* @__PURE__ */ (function() {
    function Animation2(vars) {
      this.vars = vars;
      this._delay = +vars.delay || 0;
      if (this._repeat = vars.repeat === Infinity ? -2 : vars.repeat || 0) {
        this._rDelay = vars.repeatDelay || 0;
        this._yoyo = !!vars.yoyo || !!vars.yoyoEase;
      }
      this._ts = 1;
      _setDuration(this, +vars.duration, 1, 1);
      this.data = vars.data;
      if (_context) {
        this._ctx = _context;
        _context.data.push(this);
      }
      _tickerActive || _ticker.wake();
    }
    var _proto = Animation2.prototype;
    _proto.delay = function delay(value) {
      if (value || value === 0) {
        this.parent && this.parent.smoothChildTiming && this.startTime(this._start + value - this._delay);
        this._delay = value;
        return this;
      }
      return this._delay;
    };
    _proto.duration = function duration(value) {
      return arguments.length ? this.totalDuration(this._repeat > 0 ? value + (value + this._rDelay) * this._repeat : value) : this.totalDuration() && this._dur;
    };
    _proto.totalDuration = function totalDuration(value) {
      if (!arguments.length) {
        return this._tDur;
      }
      this._dirty = 0;
      return _setDuration(this, this._repeat < 0 ? value : (value - this._repeat * this._rDelay) / (this._repeat + 1));
    };
    _proto.totalTime = function totalTime(_totalTime, suppressEvents) {
      _wake();
      if (!arguments.length) {
        return this._tTime;
      }
      var parent = this._dp;
      if (parent && parent.smoothChildTiming && this._ts) {
        _alignPlayhead(this, _totalTime);
        !parent._dp || parent.parent || _postAddChecks(parent, this);
        while (parent && parent.parent) {
          if (parent.parent._time !== parent._start + (parent._ts >= 0 ? parent._tTime / parent._ts : (parent.totalDuration() - parent._tTime) / -parent._ts)) {
            parent.totalTime(parent._tTime, true);
          }
          parent = parent.parent;
        }
        if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && _totalTime < this._tDur || this._ts < 0 && _totalTime > 0 || !this._tDur && !_totalTime)) {
          _addToTimeline(this._dp, this, this._start - this._delay);
        }
      }
      if (this._tTime !== _totalTime || !this._dur && !suppressEvents || this._initted && Math.abs(this._zTime) === _tinyNum || !this._initted && this._dur && _totalTime || !_totalTime && !this._initted && (this.add || this._ptLookup)) {
        this._ts || (this._pTime = _totalTime);
        _lazySafeRender(this, _totalTime, suppressEvents);
      }
      return this;
    };
    _proto.time = function time(value, suppressEvents) {
      return arguments.length ? this.totalTime(Math.min(this.totalDuration(), value + _elapsedCycleDuration(this)) % (this._dur + this._rDelay) || (value ? this._dur : 0), suppressEvents) : this._time;
    };
    _proto.totalProgress = function totalProgress(value, suppressEvents) {
      return arguments.length ? this.totalTime(this.totalDuration() * value, suppressEvents) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
    };
    _proto.progress = function progress(value, suppressEvents) {
      return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - value : value) + _elapsedCycleDuration(this), suppressEvents) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
    };
    _proto.iteration = function iteration(value, suppressEvents) {
      var cycleDuration = this.duration() + this._rDelay;
      return arguments.length ? this.totalTime(this._time + (value - 1) * cycleDuration, suppressEvents) : this._repeat ? _animationCycle(this._tTime, cycleDuration) + 1 : 1;
    };
    _proto.timeScale = function timeScale(value, suppressEvents) {
      if (!arguments.length) {
        return this._rts === -_tinyNum ? 0 : this._rts;
      }
      if (this._rts === value) {
        return this;
      }
      var tTime = this.parent && this._ts ? _parentToChildTotalTime(this.parent._time, this) : this._tTime, wasReversed = this._rts < 0;
      this._rts = +value || 0;
      this._ts = this._ps || value === -_tinyNum ? 0 : this._rts;
      var tDur = this.totalDuration();
      if (wasReversed !== this._rts < 0 || tTime > 0 && tTime < tDur) this.totalTime(_clamp(-Math.abs(this._delay), tDur, tTime), suppressEvents !== false);
      _setEnd(this);
      return _recacheAncestors(this);
    };
    _proto.paused = function paused(value) {
      if (!arguments.length) {
        return this._ps;
      }
      if (this._ps !== value) {
        this._ps = value;
        if (value) {
          this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
          this._ts = this._act = 0;
        } else {
          _wake();
          this._ts = this._rts;
          var tTime = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, suppress = this.progress() === 1 && Math.abs(this._zTime) !== _tinyNum, child;
          if (suppress) {
            this._tTime -= _tinyNum;
            child = this._first;
            while (child) {
              if (!child._dur && child._zTime < 0 && child._ts && child._start <= tTime + _tinyNum) {
                suppress = false;
                break;
              }
              child = child._next;
            }
          }
          this.totalTime(tTime, suppress);
        }
      }
      return this;
    };
    _proto.startTime = function startTime(value) {
      if (arguments.length) {
        this._start = _roundPrecise(value);
        var parent = this.parent || this._dp;
        parent && (parent._sort || !this.parent) && _addToTimeline(parent, this, this._start - this._delay);
        return this;
      }
      return this._start;
    };
    _proto.endTime = function endTime(includeRepeats) {
      return this._start + (_isNotFalse(includeRepeats) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
    };
    _proto.rawTime = function rawTime(wrapRepeats) {
      var parent = this.parent || this._dp;
      return !parent ? this._tTime : wrapRepeats && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : _parentToChildTotalTime(parent.rawTime(wrapRepeats), this);
    };
    _proto.revert = function revert(config3) {
      if (config3 === void 0) {
        config3 = _revertConfig;
      }
      var prevIsReverting = _reverting;
      _reverting = config3;
      if (_isRevertWorthy(this)) {
        this.timeline && this.timeline.revert(config3);
        this.totalTime(-0.01, config3.suppressEvents);
      }
      this.data !== "nested" && config3.kill !== false && this.kill();
      _reverting = prevIsReverting;
      return this;
    };
    _proto.globalTime = function globalTime(rawTime) {
      var animation = this, time = arguments.length ? rawTime : animation.rawTime();
      while (animation) {
        time = animation._start + time / (Math.abs(animation._ts) || 1);
        animation = animation._dp;
      }
      return !this.parent && this._sat ? this._sat.globalTime(rawTime) : time;
    };
    _proto.repeat = function repeat(value) {
      if (arguments.length) {
        this._repeat = value === Infinity ? -2 : value;
        return _onUpdateTotalDuration(this);
      }
      return this._repeat === -2 ? Infinity : this._repeat;
    };
    _proto.repeatDelay = function repeatDelay(value) {
      if (arguments.length) {
        var time = this._time;
        this._rDelay = value;
        _onUpdateTotalDuration(this);
        return time ? this.time(time) : this;
      }
      return this._rDelay;
    };
    _proto.yoyo = function yoyo(value) {
      if (arguments.length) {
        this._yoyo = value;
        return this;
      }
      return this._yoyo;
    };
    _proto.seek = function seek(position, suppressEvents) {
      return this.totalTime(_parsePosition(this, position), _isNotFalse(suppressEvents));
    };
    _proto.restart = function restart(includeDelay, suppressEvents) {
      this.play().totalTime(includeDelay ? -this._delay : 0, _isNotFalse(suppressEvents));
      this._dur || (this._zTime = -_tinyNum);
      return this;
    };
    _proto.play = function play(from, suppressEvents) {
      from != null && this.seek(from, suppressEvents);
      return this.reversed(false).paused(false);
    };
    _proto.reverse = function reverse(from, suppressEvents) {
      from != null && this.seek(from || this.totalDuration(), suppressEvents);
      return this.reversed(true).paused(false);
    };
    _proto.pause = function pause(atTime, suppressEvents) {
      atTime != null && this.seek(atTime, suppressEvents);
      return this.paused(true);
    };
    _proto.resume = function resume() {
      return this.paused(false);
    };
    _proto.reversed = function reversed(value) {
      if (arguments.length) {
        !!value !== this.reversed() && this.timeScale(-this._rts || (value ? -_tinyNum : 0));
        return this;
      }
      return this._rts < 0;
    };
    _proto.invalidate = function invalidate() {
      this._initted = this._act = 0;
      this._zTime = -_tinyNum;
      return this;
    };
    _proto.isActive = function isActive() {
      var parent = this.parent || this._dp, start = this._start, rawTime;
      return !!(!parent || this._ts && this._initted && parent.isActive() && (rawTime = parent.rawTime(true)) >= start && rawTime < this.endTime(true) - _tinyNum);
    };
    _proto.eventCallback = function eventCallback(type, callback, params) {
      var vars = this.vars;
      if (arguments.length > 1) {
        if (!callback) {
          delete vars[type];
        } else {
          vars[type] = callback;
          params && (vars[type + "Params"] = params);
          type === "onUpdate" && (this._onUpdate = callback);
        }
        return this;
      }
      return vars[type];
    };
    _proto.then = function then(onFulfilled) {
      var self = this, prevProm = self._prom;
      return new Promise(function(resolve) {
        var f = _isFunction(onFulfilled) ? onFulfilled : _passThrough, _resolve = function _resolve2() {
          var _then = self.then;
          self.then = null;
          prevProm && prevProm();
          _isFunction(f) && (f = f(self)) && (f.then || f === self) && (self.then = _then);
          resolve(f);
          self.then = _then;
        };
        if (self._initted && self.totalProgress() === 1 && self._ts >= 0 || !self._tTime && self._ts < 0) {
          _resolve();
        } else {
          self._prom = _resolve;
        }
      });
    };
    _proto.kill = function kill() {
      _interrupt(this);
    };
    return Animation2;
  })();
  _setDefaults(Animation.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: false,
    parent: null,
    _initted: false,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -_tinyNum,
    _prom: 0,
    _ps: false,
    _rts: 1
  });
  var Timeline = /* @__PURE__ */ (function(_Animation) {
    _inheritsLoose(Timeline2, _Animation);
    function Timeline2(vars, position) {
      var _this;
      if (vars === void 0) {
        vars = {};
      }
      _this = _Animation.call(this, vars) || this;
      _this.labels = {};
      _this.smoothChildTiming = !!vars.smoothChildTiming;
      _this.autoRemoveChildren = !!vars.autoRemoveChildren;
      _this._sort = _isNotFalse(vars.sortChildren);
      _globalTimeline && _addToTimeline(vars.parent || _globalTimeline, _assertThisInitialized(_this), position);
      vars.reversed && _this.reverse();
      vars.paused && _this.paused(true);
      vars.scrollTrigger && _scrollTrigger(_assertThisInitialized(_this), vars.scrollTrigger);
      return _this;
    }
    var _proto2 = Timeline2.prototype;
    _proto2.to = function to(targets, vars, position) {
      _createTweenType(0, arguments, this);
      return this;
    };
    _proto2.from = function from(targets, vars, position) {
      _createTweenType(1, arguments, this);
      return this;
    };
    _proto2.fromTo = function fromTo(targets, fromVars, toVars, position) {
      _createTweenType(2, arguments, this);
      return this;
    };
    _proto2.set = function set(targets, vars, position) {
      vars.duration = 0;
      vars.parent = this;
      _inheritDefaults(vars).repeatDelay || (vars.repeat = 0);
      vars.immediateRender = !!vars.immediateRender;
      new Tween(targets, vars, _parsePosition(this, position), 1);
      return this;
    };
    _proto2.call = function call(callback, params, position) {
      return _addToTimeline(this, Tween.delayedCall(0, callback, params), position);
    };
    _proto2.staggerTo = function staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
      vars.duration = duration;
      vars.stagger = vars.stagger || stagger;
      vars.onComplete = onCompleteAll;
      vars.onCompleteParams = onCompleteAllParams;
      vars.parent = this;
      new Tween(targets, vars, _parsePosition(this, position));
      return this;
    };
    _proto2.staggerFrom = function staggerFrom(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
      vars.runBackwards = 1;
      _inheritDefaults(vars).immediateRender = _isNotFalse(vars.immediateRender);
      return this.staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams);
    };
    _proto2.staggerFromTo = function staggerFromTo(targets, duration, fromVars, toVars, stagger, position, onCompleteAll, onCompleteAllParams) {
      toVars.startAt = fromVars;
      _inheritDefaults(toVars).immediateRender = _isNotFalse(toVars.immediateRender);
      return this.staggerTo(targets, duration, toVars, stagger, position, onCompleteAll, onCompleteAllParams);
    };
    _proto2.render = function render3(totalTime, suppressEvents, force) {
      var prevTime = this._time, tDur = this._dirty ? this.totalDuration() : this._tDur, dur = this._dur, tTime = totalTime <= 0 ? 0 : _roundPrecise(totalTime), crossingStart = this._zTime < 0 !== totalTime < 0 && (this._initted || !dur), time, child, next, iteration, cycleDuration, prevPaused, pauseTween, timeScale, prevStart, prevIteration, yoyo, isYoyo;
      this !== _globalTimeline && tTime > tDur && totalTime >= 0 && (tTime = tDur);
      if (tTime !== this._tTime || force || crossingStart) {
        if (prevTime !== this._time && dur) {
          tTime += this._time - prevTime;
          totalTime += this._time - prevTime;
        }
        time = tTime;
        prevStart = this._start;
        timeScale = this._ts;
        prevPaused = !timeScale;
        if (crossingStart) {
          dur || (prevTime = this._zTime);
          (totalTime || !suppressEvents) && (this._zTime = totalTime);
        }
        if (this._repeat) {
          yoyo = this._yoyo;
          cycleDuration = dur + this._rDelay;
          if (this._repeat < -1 && totalTime < 0) {
            return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
          }
          time = _roundPrecise(tTime % cycleDuration);
          if (tTime === tDur) {
            iteration = this._repeat;
            time = dur;
          } else {
            prevIteration = _roundPrecise(tTime / cycleDuration);
            iteration = ~~prevIteration;
            if (iteration && iteration === prevIteration) {
              time = dur;
              iteration--;
            }
            time > dur && (time = dur);
          }
          prevIteration = _animationCycle(this._tTime, cycleDuration);
          !prevTime && this._tTime && prevIteration !== iteration && this._tTime - prevIteration * cycleDuration - this._dur <= 0 && (prevIteration = iteration);
          if (yoyo && iteration & 1) {
            time = dur - time;
            isYoyo = 1;
          }
          if (iteration !== prevIteration && !this._lock) {
            var rewinding = yoyo && prevIteration & 1, doesWrap = rewinding === (yoyo && iteration & 1);
            iteration < prevIteration && (rewinding = !rewinding);
            prevTime = rewinding ? 0 : tTime % dur ? dur : tTime;
            this._lock = 1;
            this.render(prevTime || (isYoyo ? 0 : _roundPrecise(iteration * cycleDuration)), suppressEvents, !dur)._lock = 0;
            this._tTime = tTime;
            !suppressEvents && this.parent && _callback(this, "onRepeat");
            if (this.vars.repeatRefresh && !isYoyo) {
              this.invalidate()._lock = 1;
              prevIteration = iteration;
            }
            if (prevTime && prevTime !== this._time || prevPaused !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) {
              return this;
            }
            dur = this._dur;
            tDur = this._tDur;
            if (doesWrap) {
              this._lock = 2;
              prevTime = rewinding ? dur : -1e-4;
              this.render(prevTime, true);
              this.vars.repeatRefresh && !isYoyo && this.invalidate();
            }
            this._lock = 0;
            if (!this._ts && !prevPaused) {
              return this;
            }
          }
        }
        if (this._hasPause && !this._forcing && this._lock < 2) {
          pauseTween = _findNextPauseTween(this, _roundPrecise(prevTime), _roundPrecise(time));
          if (pauseTween) {
            tTime -= time - (time = pauseTween._start);
          }
        }
        this._tTime = tTime;
        this._time = time;
        this._act = !!timeScale;
        if (!this._initted) {
          this._onUpdate = this.vars.onUpdate;
          this._initted = 1;
          this._zTime = totalTime;
          prevTime = 0;
        }
        if (!prevTime && tTime && dur && !suppressEvents && !prevIteration) {
          _callback(this, "onStart");
          if (this._tTime !== tTime) {
            return this;
          }
        }
        if (time >= prevTime && totalTime >= 0) {
          child = this._first;
          while (child) {
            next = child._next;
            if ((child._act || time >= child._start) && child._ts && pauseTween !== child) {
              if (child.parent !== this) {
                return this.render(totalTime, suppressEvents, force);
              }
              child.render(child._ts > 0 ? (time - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (time - child._start) * child._ts, suppressEvents, force);
              if (time !== this._time || !this._ts && !prevPaused) {
                pauseTween = 0;
                next && (tTime += this._zTime = -_tinyNum);
                break;
              }
            }
            child = next;
          }
        } else {
          child = this._last;
          var adjustedTime = totalTime < 0 ? totalTime : time;
          while (child) {
            next = child._prev;
            if ((child._act || adjustedTime <= child._end) && child._ts && pauseTween !== child) {
              if (child.parent !== this) {
                return this.render(totalTime, suppressEvents, force);
              }
              child.render(child._ts > 0 ? (adjustedTime - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (adjustedTime - child._start) * child._ts, suppressEvents, force || _reverting && _isRevertWorthy(child));
              if (time !== this._time || !this._ts && !prevPaused) {
                pauseTween = 0;
                next && (tTime += this._zTime = adjustedTime ? -_tinyNum : _tinyNum);
                break;
              }
            }
            child = next;
          }
        }
        if (pauseTween && !suppressEvents) {
          this.pause();
          pauseTween.render(time >= prevTime ? 0 : -_tinyNum)._zTime = time >= prevTime ? 1 : -1;
          if (this._ts) {
            this._start = prevStart;
            _setEnd(this);
            return this.render(totalTime, suppressEvents, force);
          }
        }
        this._onUpdate && !suppressEvents && _callback(this, "onUpdate", true);
        if (tTime === tDur && this._tTime >= this.totalDuration() || !tTime && prevTime) {
          if (prevStart === this._start || Math.abs(timeScale) !== Math.abs(this._ts)) {
            if (!this._lock) {
              (totalTime || !dur) && (tTime === tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
              if (!suppressEvents && !(totalTime < 0 && !prevTime) && (tTime || prevTime || !tDur)) {
                _callback(this, tTime === tDur && totalTime >= 0 ? "onComplete" : "onReverseComplete", true);
                this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
              }
            }
          }
        }
      }
      return this;
    };
    _proto2.add = function add(child, position) {
      var _this2 = this;
      _isNumber(position) || (position = _parsePosition(this, position, child));
      if (!(child instanceof Animation)) {
        if (_isArray(child)) {
          child.forEach(function(obj) {
            return _this2.add(obj, position);
          });
          return this;
        }
        if (_isString(child)) {
          return this.addLabel(child, position);
        }
        if (_isFunction(child)) {
          child = Tween.delayedCall(0, child);
        } else {
          return this;
        }
      }
      return this !== child ? _addToTimeline(this, child, position) : this;
    };
    _proto2.getChildren = function getChildren(nested, tweens, timelines, ignoreBeforeTime) {
      if (nested === void 0) {
        nested = true;
      }
      if (tweens === void 0) {
        tweens = true;
      }
      if (timelines === void 0) {
        timelines = true;
      }
      if (ignoreBeforeTime === void 0) {
        ignoreBeforeTime = -_bigNum;
      }
      var a = [], child = this._first;
      while (child) {
        if (child._start >= ignoreBeforeTime) {
          if (child instanceof Tween) {
            tweens && a.push(child);
          } else {
            timelines && a.push(child);
            nested && a.push.apply(a, child.getChildren(true, tweens, timelines));
          }
        }
        child = child._next;
      }
      return a;
    };
    _proto2.getById = function getById2(id) {
      var animations = this.getChildren(1, 1, 1), i = animations.length;
      while (i--) {
        if (animations[i].vars.id === id) {
          return animations[i];
        }
      }
    };
    _proto2.remove = function remove(child) {
      if (_isString(child)) {
        return this.removeLabel(child);
      }
      if (_isFunction(child)) {
        return this.killTweensOf(child);
      }
      child.parent === this && _removeLinkedListItem(this, child);
      if (child === this._recent) {
        this._recent = this._last;
      }
      return _uncache(this);
    };
    _proto2.totalTime = function totalTime(_totalTime2, suppressEvents) {
      if (!arguments.length) {
        return this._tTime;
      }
      this._forcing = 1;
      if (!this._dp && this._ts) {
        this._start = _roundPrecise(_ticker.time - (this._ts > 0 ? _totalTime2 / this._ts : (this.totalDuration() - _totalTime2) / -this._ts));
      }
      _Animation.prototype.totalTime.call(this, _totalTime2, suppressEvents);
      this._forcing = 0;
      return this;
    };
    _proto2.addLabel = function addLabel(label, position) {
      this.labels[label] = _parsePosition(this, position);
      return this;
    };
    _proto2.removeLabel = function removeLabel(label) {
      delete this.labels[label];
      return this;
    };
    _proto2.addPause = function addPause(position, callback, params) {
      var t = Tween.delayedCall(0, callback || _emptyFunc, params);
      t.data = "isPause";
      this._hasPause = 1;
      return _addToTimeline(this, t, _parsePosition(this, position));
    };
    _proto2.removePause = function removePause(position) {
      var child = this._first;
      position = _parsePosition(this, position);
      while (child) {
        if (child._start === position && child.data === "isPause") {
          _removeFromParent(child);
        }
        child = child._next;
      }
    };
    _proto2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
      var tweens = this.getTweensOf(targets, onlyActive), i = tweens.length;
      while (i--) {
        _overwritingTween !== tweens[i] && tweens[i].kill(targets, props);
      }
      return this;
    };
    _proto2.getTweensOf = function getTweensOf2(targets, onlyActive) {
      var a = [], parsedTargets = toArray(targets), child = this._first, isGlobalTime = _isNumber(onlyActive), children;
      while (child) {
        if (child instanceof Tween) {
          if (_arrayContainsAny(child._targets, parsedTargets) && (isGlobalTime ? (!_overwritingTween || child._initted && child._ts) && child.globalTime(0) <= onlyActive && child.globalTime(child.totalDuration()) > onlyActive : !onlyActive || child.isActive())) {
            a.push(child);
          }
        } else if ((children = child.getTweensOf(parsedTargets, onlyActive)).length) {
          a.push.apply(a, children);
        }
        child = child._next;
      }
      return a;
    };
    _proto2.tweenTo = function tweenTo(position, vars) {
      vars = vars || {};
      var tl = this, endTime = _parsePosition(tl, position), _vars = vars, startAt = _vars.startAt, _onStart = _vars.onStart, onStartParams = _vars.onStartParams, immediateRender = _vars.immediateRender, initted, tween = Tween.to(tl, _setDefaults({
        ease: vars.ease || "none",
        lazy: false,
        immediateRender: false,
        time: endTime,
        overwrite: "auto",
        duration: vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale()) || _tinyNum,
        onStart: function onStart() {
          tl.pause();
          if (!initted) {
            var duration = vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale());
            tween._dur !== duration && _setDuration(tween, duration, 0, 1).render(tween._time, true, true);
            initted = 1;
          }
          _onStart && _onStart.apply(tween, onStartParams || []);
        }
      }, vars));
      return immediateRender ? tween.render(0) : tween;
    };
    _proto2.tweenFromTo = function tweenFromTo(fromPosition, toPosition, vars) {
      return this.tweenTo(toPosition, _setDefaults({
        startAt: {
          time: _parsePosition(this, fromPosition)
        }
      }, vars));
    };
    _proto2.recent = function recent() {
      return this._recent;
    };
    _proto2.nextLabel = function nextLabel(afterTime) {
      if (afterTime === void 0) {
        afterTime = this._time;
      }
      return _getLabelInDirection(this, _parsePosition(this, afterTime));
    };
    _proto2.previousLabel = function previousLabel(beforeTime) {
      if (beforeTime === void 0) {
        beforeTime = this._time;
      }
      return _getLabelInDirection(this, _parsePosition(this, beforeTime), 1);
    };
    _proto2.currentLabel = function currentLabel(value) {
      return arguments.length ? this.seek(value, true) : this.previousLabel(this._time + _tinyNum);
    };
    _proto2.shiftChildren = function shiftChildren(amount, adjustLabels, ignoreBeforeTime) {
      if (ignoreBeforeTime === void 0) {
        ignoreBeforeTime = 0;
      }
      var child = this._first, labels = this.labels, p;
      amount = _roundPrecise(amount);
      while (child) {
        if (child._start >= ignoreBeforeTime) {
          child._start += amount;
          child._end += amount;
        }
        child = child._next;
      }
      if (adjustLabels) {
        for (p in labels) {
          if (labels[p] >= ignoreBeforeTime) {
            labels[p] += amount;
          }
        }
      }
      return _uncache(this);
    };
    _proto2.invalidate = function invalidate(soft) {
      var child = this._first;
      this._lock = 0;
      while (child) {
        child.invalidate(soft);
        child = child._next;
      }
      return _Animation.prototype.invalidate.call(this, soft);
    };
    _proto2.clear = function clear(includeLabels) {
      if (includeLabels === void 0) {
        includeLabels = true;
      }
      var child = this._first, next;
      while (child) {
        next = child._next;
        this.remove(child);
        child = next;
      }
      this._dp && (this._time = this._tTime = this._pTime = 0);
      includeLabels && (this.labels = {});
      return _uncache(this);
    };
    _proto2.totalDuration = function totalDuration(value) {
      var max = 0, self = this, child = self._last, prevStart = _bigNum, prev, start, parent;
      if (arguments.length) {
        return self.timeScale((self._repeat < 0 ? self.duration() : self.totalDuration()) / (self.reversed() ? -value : value));
      }
      if (self._dirty) {
        parent = self.parent;
        while (child) {
          prev = child._prev;
          child._dirty && child.totalDuration();
          start = child._start;
          if (start > prevStart && self._sort && child._ts && !self._lock) {
            self._lock = 1;
            _addToTimeline(self, child, start - child._delay, 1)._lock = 0;
          } else {
            prevStart = start;
          }
          if (start < 0 && child._ts) {
            max -= start;
            if (!parent && !self._dp || parent && parent.smoothChildTiming) {
              self._start += _roundPrecise(start / self._ts);
              self._time -= start;
              self._tTime -= start;
            }
            self.shiftChildren(-start, false, -Infinity);
            prevStart = 0;
          }
          child._end > max && child._ts && (max = child._end);
          child = prev;
        }
        _setDuration(self, self === _globalTimeline && self._time > max ? self._time : max, 1, 1);
        self._dirty = 0;
      }
      return self._tDur;
    };
    Timeline2.updateRoot = function updateRoot(time) {
      if (_globalTimeline._ts) {
        _lazySafeRender(_globalTimeline, _parentToChildTotalTime(time, _globalTimeline));
        _lastRenderedFrame = _ticker.frame;
      }
      if (_ticker.frame >= _nextGCFrame) {
        _nextGCFrame += _config.autoSleep || 120;
        var child = _globalTimeline._first;
        if (!child || !child._ts) {
          if (_config.autoSleep && _ticker._listeners.length < 2) {
            while (child && !child._ts) {
              child = child._next;
            }
            child || _ticker.sleep();
          }
        }
      }
    };
    return Timeline2;
  })(Animation);
  _setDefaults(Timeline.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
  });
  var _addComplexStringPropTween = function _addComplexStringPropTween2(target, prop, start, end, setter, stringFilter, funcParam) {
    var pt = new PropTween(this._pt, target, prop, 0, 1, _renderComplexString, null, setter), index = 0, matchIndex = 0, result, startNums, color, endNum, chunk, startNum, hasRandom, a;
    pt.b = start;
    pt.e = end;
    start += "";
    end += "";
    if (hasRandom = ~end.indexOf("random(")) {
      end = _replaceRandom(end);
    }
    if (stringFilter) {
      a = [start, end];
      stringFilter(a, target, prop);
      start = a[0];
      end = a[1];
    }
    startNums = start.match(_complexStringNumExp) || [];
    while (result = _complexStringNumExp.exec(end)) {
      endNum = result[0];
      chunk = end.substring(index, result.index);
      if (color) {
        color = (color + 1) % 5;
      } else if (chunk.substr(-5) === "rgba(") {
        color = 1;
      }
      if (endNum !== startNums[matchIndex++]) {
        startNum = parseFloat(startNums[matchIndex - 1]) || 0;
        pt._pt = {
          _next: pt._pt,
          p: chunk || matchIndex === 1 ? chunk : ",",
          //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
          s: startNum,
          c: endNum.charAt(1) === "=" ? _parseRelative(startNum, endNum) - startNum : parseFloat(endNum) - startNum,
          m: color && color < 4 ? Math.round : 0
        };
        index = _complexStringNumExp.lastIndex;
      }
    }
    pt.c = index < end.length ? end.substring(index, end.length) : "";
    pt.fp = funcParam;
    if (_relExp.test(end) || hasRandom) {
      pt.e = 0;
    }
    this._pt = pt;
    return pt;
  };
  var _addPropTween = function _addPropTween2(target, prop, start, end, index, targets, modifier, stringFilter, funcParam, optional) {
    _isFunction(end) && (end = end(index || 0, target, targets));
    var currentValue = target[prop], parsedStart = start !== "get" ? start : !_isFunction(currentValue) ? currentValue : funcParam ? target[prop.indexOf("set") || !_isFunction(target["get" + prop.substr(3)]) ? prop : "get" + prop.substr(3)](funcParam) : target[prop](), setter = !_isFunction(currentValue) ? _setterPlain : funcParam ? _setterFuncWithParam : _setterFunc, pt;
    if (_isString(end)) {
      if (~end.indexOf("random(")) {
        end = _replaceRandom(end);
      }
      if (end.charAt(1) === "=") {
        pt = _parseRelative(parsedStart, end) + (getUnit(parsedStart) || 0);
        if (pt || pt === 0) {
          end = pt;
        }
      }
    }
    if (!optional || parsedStart !== end || _forceAllPropTweens) {
      if (!isNaN(parsedStart * end) && end !== "") {
        pt = new PropTween(this._pt, target, prop, +parsedStart || 0, end - (parsedStart || 0), typeof currentValue === "boolean" ? _renderBoolean : _renderPlain, 0, setter);
        funcParam && (pt.fp = funcParam);
        modifier && pt.modifier(modifier, this, target);
        return this._pt = pt;
      }
      !currentValue && !(prop in target) && _missingPlugin(prop, end);
      return _addComplexStringPropTween.call(this, target, prop, parsedStart, end, setter, stringFilter || _config.stringFilter, funcParam);
    }
  };
  var _processVars = function _processVars2(vars, index, target, targets, tween) {
    _isFunction(vars) && (vars = _parseFuncOrString(vars, tween, index, target, targets));
    if (!_isObject(vars) || vars.style && vars.nodeType || _isArray(vars) || _isTypedArray(vars)) {
      return _isString(vars) ? _parseFuncOrString(vars, tween, index, target, targets) : vars;
    }
    var copy = {}, p;
    for (p in vars) {
      copy[p] = _parseFuncOrString(vars[p], tween, index, target, targets);
    }
    return copy;
  };
  var _checkPlugin = function _checkPlugin2(property, vars, tween, index, target, targets) {
    var plugin, pt, ptLookup, i;
    if (_plugins[property] && (plugin = new _plugins[property]()).init(target, plugin.rawVars ? vars[property] : _processVars(vars[property], index, target, targets, tween), tween, index, targets) !== false) {
      tween._pt = pt = new PropTween(tween._pt, target, property, 0, 1, plugin.render, plugin, 0, plugin.priority);
      if (tween !== _quickTween) {
        ptLookup = tween._ptLookup[tween._targets.indexOf(target)];
        i = plugin._props.length;
        while (i--) {
          ptLookup[plugin._props[i]] = pt;
        }
      }
    }
    return plugin;
  };
  var _overwritingTween;
  var _forceAllPropTweens;
  var _initTween = function _initTween2(tween, time, tTime) {
    var vars = tween.vars, ease = vars.ease, startAt = vars.startAt, immediateRender = vars.immediateRender, lazy = vars.lazy, onUpdate = vars.onUpdate, runBackwards = vars.runBackwards, yoyoEase = vars.yoyoEase, keyframes = vars.keyframes, autoRevert = vars.autoRevert, dur = tween._dur, prevStartAt = tween._startAt, targets = tween._targets, parent = tween.parent, fullTargets = parent && parent.data === "nested" ? parent.vars.targets : targets, autoOverwrite = tween._overwrite === "auto" && !_suppressOverwrites, tl = tween.timeline, reverseEase = vars.easeReverse || yoyoEase, cleanVars, i, p, pt, target, hasPriority, gsData, harness, plugin, ptLookup, index, harnessVars, overwritten;
    tl && (!keyframes || !ease) && (ease = "none");
    tween._ease = _parseEase(ease, _defaults.ease);
    tween._rEase = reverseEase && (_parseEase(reverseEase) || tween._ease);
    tween._from = !tl && !!vars.runBackwards;
    if (tween._from) tween.ratio = 1;
    if (!tl || keyframes && !vars.stagger) {
      harness = targets[0] ? _getCache(targets[0]).harness : 0;
      harnessVars = harness && vars[harness.prop];
      cleanVars = _copyExcluding(vars, _reservedProps);
      if (prevStartAt) {
        prevStartAt._zTime < 0 && prevStartAt.progress(1);
        time < 0 && runBackwards && immediateRender && !autoRevert ? prevStartAt.render(-1, true) : prevStartAt.revert(runBackwards && dur ? _revertConfigNoKill : _startAtRevertConfig);
        prevStartAt._lazy = 0;
      }
      if (startAt) {
        _removeFromParent(tween._startAt = Tween.set(targets, _setDefaults({
          data: "isStart",
          overwrite: false,
          parent,
          immediateRender: true,
          lazy: !prevStartAt && _isNotFalse(lazy),
          startAt: null,
          delay: 0,
          onUpdate: onUpdate && function() {
            return _callback(tween, "onUpdate");
          },
          stagger: 0
        }, startAt)));
        tween._startAt._dp = 0;
        tween._startAt._sat = tween;
        time < 0 && (_reverting || !immediateRender && !autoRevert) && tween._startAt.revert(_revertConfigNoKill);
        if (immediateRender) {
          if (dur && time <= 0 && tTime <= 0) {
            time && (tween._zTime = time);
            return;
          }
        }
      } else if (runBackwards && dur) {
        if (!prevStartAt) {
          time && (immediateRender = false);
          p = _setDefaults({
            overwrite: false,
            data: "isFromStart",
            //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
            lazy: immediateRender && !prevStartAt && _isNotFalse(lazy),
            immediateRender,
            //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
            stagger: 0,
            parent
            //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
          }, cleanVars);
          harnessVars && (p[harness.prop] = harnessVars);
          _removeFromParent(tween._startAt = Tween.set(targets, p));
          tween._startAt._dp = 0;
          tween._startAt._sat = tween;
          time < 0 && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween._startAt.render(-1, true));
          tween._zTime = time;
          if (!immediateRender) {
            _initTween2(tween._startAt, _tinyNum, _tinyNum);
          } else if (!time) {
            return;
          }
        }
      }
      tween._pt = tween._ptCache = 0;
      lazy = dur && _isNotFalse(lazy) || lazy && !dur;
      for (i = 0; i < targets.length; i++) {
        target = targets[i];
        gsData = target._gsap || _harness(targets)[i]._gsap;
        tween._ptLookup[i] = ptLookup = {};
        _lazyLookup[gsData.id] && _lazyTweens.length && _lazyRender();
        index = fullTargets === targets ? i : fullTargets.indexOf(target);
        if (harness && (plugin = new harness()).init(target, harnessVars || cleanVars, tween, index, fullTargets) !== false) {
          tween._pt = pt = new PropTween(tween._pt, target, plugin.name, 0, 1, plugin.render, plugin, 0, plugin.priority);
          plugin._props.forEach(function(name) {
            ptLookup[name] = pt;
          });
          plugin.priority && (hasPriority = 1);
        }
        if (!harness || harnessVars) {
          for (p in cleanVars) {
            if (_plugins[p] && (plugin = _checkPlugin(p, cleanVars, tween, index, target, fullTargets))) {
              plugin.priority && (hasPriority = 1);
            } else {
              ptLookup[p] = pt = _addPropTween.call(tween, target, p, "get", cleanVars[p], index, fullTargets, 0, vars.stringFilter);
            }
          }
        }
        tween._op && tween._op[i] && tween.kill(target, tween._op[i]);
        if (autoOverwrite && tween._pt) {
          _overwritingTween = tween;
          _globalTimeline.killTweensOf(target, ptLookup, tween.globalTime(time));
          overwritten = !tween.parent;
          _overwritingTween = 0;
        }
        tween._pt && lazy && (_lazyLookup[gsData.id] = 1);
      }
      hasPriority && _sortPropTweensByPriority(tween);
      tween._onInit && tween._onInit(tween);
    }
    tween._onUpdate = onUpdate;
    tween._initted = (!tween._op || tween._pt) && !overwritten;
    keyframes && time <= 0 && tl.render(_bigNum, true, true);
  };
  var _updatePropTweens = function _updatePropTweens2(tween, property, value, start, startIsRelative, ratio, time, skipRecursion) {
    var ptCache = (tween._pt && tween._ptCache || (tween._ptCache = {}))[property], pt, rootPT, lookup, i;
    if (!ptCache) {
      ptCache = tween._ptCache[property] = [];
      lookup = tween._ptLookup;
      i = tween._targets.length;
      while (i--) {
        pt = lookup[i][property];
        if (pt && pt.d && pt.d._pt) {
          pt = pt.d._pt;
          while (pt && pt.p !== property && pt.fp !== property) {
            pt = pt._next;
          }
        }
        if (!pt) {
          _forceAllPropTweens = 1;
          tween.vars[property] = "+=0";
          _initTween(tween, time);
          _forceAllPropTweens = 0;
          return skipRecursion ? _warn(property + " not eligible for reset. Try splitting into individual properties") : 1;
        }
        ptCache.push(pt);
      }
    }
    i = ptCache.length;
    while (i--) {
      rootPT = ptCache[i];
      pt = rootPT._pt || rootPT;
      pt.s = (start || start === 0) && !startIsRelative ? start : pt.s + (start || 0) + ratio * pt.c;
      pt.c = value - pt.s;
      rootPT.e && (rootPT.e = _round(value) + getUnit(rootPT.e));
      rootPT.b && (rootPT.b = pt.s + getUnit(rootPT.b));
    }
  };
  var _addAliasesToVars = function _addAliasesToVars2(targets, vars) {
    var harness = targets[0] ? _getCache(targets[0]).harness : 0, propertyAliases = harness && harness.aliases, copy, p, i, aliases;
    if (!propertyAliases) {
      return vars;
    }
    copy = _merge({}, vars);
    for (p in propertyAliases) {
      if (p in copy) {
        aliases = propertyAliases[p].split(",");
        i = aliases.length;
        while (i--) {
          copy[aliases[i]] = copy[p];
        }
      }
    }
    return copy;
  };
  var _parseKeyframe = function _parseKeyframe2(prop, obj, allProps, easeEach) {
    var ease = obj.ease || easeEach || "power1.inOut", p, a;
    if (_isArray(obj)) {
      a = allProps[prop] || (allProps[prop] = []);
      obj.forEach(function(value, i) {
        return a.push({
          t: i / (obj.length - 1) * 100,
          v: value,
          e: ease
        });
      });
    } else {
      for (p in obj) {
        a = allProps[p] || (allProps[p] = []);
        p === "ease" || a.push({
          t: parseFloat(prop),
          v: obj[p],
          e: ease
        });
      }
    }
  };
  var _parseFuncOrString = function _parseFuncOrString2(value, tween, i, target, targets) {
    return _isFunction(value) ? value.call(tween, i, target, targets) : _isString(value) && ~value.indexOf("random(") ? _replaceRandom(value) : value;
  };
  var _staggerTweenProps = _callbackNames + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert";
  var _staggerPropsToSkip = {};
  _forEachName(_staggerTweenProps + ",id,stagger,delay,duration,paused,scrollTrigger", function(name) {
    return _staggerPropsToSkip[name] = 1;
  });
  _staggerTweenProps = _staggerTweenProps.split(",");
  var Tween = /* @__PURE__ */ (function(_Animation2) {
    _inheritsLoose(Tween2, _Animation2);
    function Tween2(targets, vars, position, skipInherit) {
      var _this3;
      if (typeof vars === "number") {
        position.duration = vars;
        vars = position;
        position = null;
      }
      _this3 = _Animation2.call(this, skipInherit ? vars : _inheritDefaults(vars)) || this;
      var _this3$vars = _this3.vars, duration = _this3$vars.duration, delay = _this3$vars.delay, immediateRender = _this3$vars.immediateRender, stagger = _this3$vars.stagger, overwrite = _this3$vars.overwrite, keyframes = _this3$vars.keyframes, defaults2 = _this3$vars.defaults, scrollTrigger = _this3$vars.scrollTrigger, parent = vars.parent || _globalTimeline, parsedTargets = (_isArray(targets) || _isTypedArray(targets) ? _isNumber(targets[0]) : "length" in vars) ? [targets] : toArray(targets), tl, i, copy, l, p, curTarget, staggerFunc, staggerVarsToMerge;
      _this3._targets = parsedTargets.length ? _harness(parsedTargets) : _warn("GSAP target " + targets + " not found. https://gsap.com", !_config.nullTargetWarn) || [];
      _this3._ptLookup = [];
      _this3._overwrite = overwrite;
      if (keyframes || stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
        vars = _this3.vars;
        var easeReverse = vars.easeReverse || vars.yoyoEase;
        tl = _this3.timeline = new Timeline({
          data: "nested",
          defaults: defaults2 || {},
          targets: parent && parent.data === "nested" ? parent.vars.targets : parsedTargets
        });
        tl.kill();
        tl.parent = tl._dp = _assertThisInitialized(_this3);
        tl._start = 0;
        if (stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
          l = parsedTargets.length;
          staggerFunc = stagger && distribute(stagger);
          if (_isObject(stagger)) {
            for (p in stagger) {
              if (~_staggerTweenProps.indexOf(p)) {
                staggerVarsToMerge || (staggerVarsToMerge = {});
                staggerVarsToMerge[p] = stagger[p];
              }
            }
          }
          for (i = 0; i < l; i++) {
            copy = _copyExcluding(vars, _staggerPropsToSkip);
            copy.stagger = 0;
            easeReverse && (copy.easeReverse = easeReverse);
            staggerVarsToMerge && _merge(copy, staggerVarsToMerge);
            curTarget = parsedTargets[i];
            copy.duration = +_parseFuncOrString(duration, _assertThisInitialized(_this3), i, curTarget, parsedTargets);
            copy.delay = (+_parseFuncOrString(delay, _assertThisInitialized(_this3), i, curTarget, parsedTargets) || 0) - _this3._delay;
            if (!stagger && l === 1 && copy.delay) {
              _this3._delay = delay = copy.delay;
              _this3._start += delay;
              copy.delay = 0;
            }
            tl.to(curTarget, copy, staggerFunc ? staggerFunc(i, curTarget, parsedTargets) : 0);
            tl._ease = _easeMap.none;
          }
          tl.duration() ? duration = delay = 0 : _this3.timeline = 0;
        } else if (keyframes) {
          _inheritDefaults(_setDefaults(tl.vars.defaults, {
            ease: "none"
          }));
          tl._ease = _parseEase(keyframes.ease || vars.ease || "none");
          var time = 0, a, kf, v;
          if (_isArray(keyframes)) {
            keyframes.forEach(function(frame) {
              return tl.to(parsedTargets, frame, ">");
            });
            tl.duration();
          } else {
            copy = {};
            for (p in keyframes) {
              p === "ease" || p === "easeEach" || _parseKeyframe(p, keyframes[p], copy, keyframes.easeEach);
            }
            for (p in copy) {
              a = copy[p].sort(function(a2, b) {
                return a2.t - b.t;
              });
              time = 0;
              for (i = 0; i < a.length; i++) {
                kf = a[i];
                v = {
                  ease: kf.e,
                  duration: (kf.t - (i ? a[i - 1].t : 0)) / 100 * duration
                };
                v[p] = kf.v;
                tl.to(parsedTargets, v, time);
                time += v.duration;
              }
            }
            tl.duration() < duration && tl.to({}, {
              duration: duration - tl.duration()
            });
          }
        }
        duration || _this3.duration(duration = tl.duration());
      } else {
        _this3.timeline = 0;
      }
      if (overwrite === true && !_suppressOverwrites) {
        _overwritingTween = _assertThisInitialized(_this3);
        _globalTimeline.killTweensOf(parsedTargets);
        _overwritingTween = 0;
      }
      _addToTimeline(parent, _assertThisInitialized(_this3), position);
      vars.reversed && _this3.reverse();
      vars.paused && _this3.paused(true);
      if (immediateRender || !duration && !keyframes && _this3._start === _roundPrecise(parent._time) && _isNotFalse(immediateRender) && _hasNoPausedAncestors(_assertThisInitialized(_this3)) && parent.data !== "nested") {
        _this3._tTime = -_tinyNum;
        _this3.render(Math.max(0, -delay) || 0);
      }
      scrollTrigger && _scrollTrigger(_assertThisInitialized(_this3), scrollTrigger);
      return _this3;
    }
    var _proto3 = Tween2.prototype;
    _proto3.render = function render3(totalTime, suppressEvents, force) {
      var prevTime = this._time, tDur = this._tDur, dur = this._dur, isNegative = totalTime < 0, tTime = totalTime > tDur - _tinyNum && !isNegative ? tDur : totalTime < _tinyNum ? 0 : totalTime, time, pt, iteration, cycleDuration, prevIteration, isYoyo, ratio, timeline2;
      if (!dur) {
        _renderZeroDurationTween(this, totalTime, suppressEvents, force);
      } else if (tTime !== this._tTime || !totalTime || force || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== isNegative || this._lazy) {
        time = tTime;
        timeline2 = this.timeline;
        if (this._repeat) {
          cycleDuration = dur + this._rDelay;
          if (this._repeat < -1 && isNegative) {
            return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
          }
          time = _roundPrecise(tTime % cycleDuration);
          if (tTime === tDur) {
            iteration = this._repeat;
            time = dur;
          } else {
            prevIteration = _roundPrecise(tTime / cycleDuration);
            iteration = ~~prevIteration;
            if (iteration && iteration === prevIteration) {
              time = dur;
              iteration--;
            } else if (time > dur) {
              time = dur;
            }
          }
          isYoyo = this._yoyo && iteration & 1;
          if (isYoyo) time = dur - time;
          prevIteration = _animationCycle(this._tTime, cycleDuration);
          if (time === prevTime && !force && this._initted && iteration === prevIteration) {
            this._tTime = tTime;
            return this;
          }
          if (iteration !== prevIteration) {
            if (this.vars.repeatRefresh && !isYoyo && !this._lock && time !== cycleDuration && this._initted) {
              this._lock = force = 1;
              this.render(_roundPrecise(cycleDuration * iteration), true).invalidate()._lock = 0;
            }
          }
        }
        if (!this._initted) {
          if (_attemptInitTween(this, isNegative ? totalTime : time, force, suppressEvents, tTime)) {
            this._tTime = 0;
            return this;
          }
          if (prevTime !== this._time && !(force && this.vars.repeatRefresh && iteration !== prevIteration)) {
            return this;
          }
          if (dur !== this._dur) {
            return this.render(totalTime, suppressEvents, force);
          }
        }
        if (this._rEase) {
          var inv = time < prevTime;
          if (inv !== this._inv) {
            var segDur = inv ? prevTime : dur - prevTime;
            this._inv = inv;
            if (this._from) this.ratio = 1 - this.ratio;
            this._invRatio = this.ratio;
            this._invTime = prevTime;
            this._invRecip = segDur ? (inv ? -1 : 1) / segDur : 0;
            this._invScale = inv ? -this.ratio : 1 - this.ratio;
            this._invEase = inv ? this._rEase : this._ease;
          }
          this.ratio = ratio = this._invRatio + this._invScale * this._invEase((time - this._invTime) * this._invRecip);
        } else {
          this.ratio = ratio = this._ease(time / dur);
        }
        if (this._from) this.ratio = ratio = 1 - ratio;
        this._tTime = tTime;
        this._time = time;
        if (!this._act && this._ts) {
          this._act = 1;
          this._lazy = 0;
        }
        if (!prevTime && tTime && !suppressEvents && !prevIteration) {
          _callback(this, "onStart");
          if (this._tTime !== tTime) {
            return this;
          }
        }
        pt = this._pt;
        while (pt) {
          pt.r(ratio, pt.d);
          pt = pt._next;
        }
        timeline2 && timeline2.render(totalTime < 0 ? totalTime : timeline2._dur * timeline2._ease(time / this._dur), suppressEvents, force) || this._startAt && (this._zTime = totalTime);
        if (this._onUpdate && !suppressEvents) {
          isNegative && _rewindStartAt(this, totalTime, suppressEvents, force);
          _callback(this, "onUpdate");
        }
        this._repeat && iteration !== prevIteration && this.vars.onRepeat && !suppressEvents && this.parent && _callback(this, "onRepeat");
        if ((tTime === this._tDur || !tTime) && this._tTime === tTime) {
          isNegative && !this._onUpdate && _rewindStartAt(this, totalTime, true, true);
          (totalTime || !dur) && (tTime === this._tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
          if (!suppressEvents && !(isNegative && !prevTime) && (tTime || prevTime || isYoyo)) {
            _callback(this, tTime === tDur ? "onComplete" : "onReverseComplete", true);
            this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
          }
        }
      }
      return this;
    };
    _proto3.targets = function targets() {
      return this._targets;
    };
    _proto3.invalidate = function invalidate(soft) {
      (!soft || !this.vars.runBackwards) && (this._startAt = 0);
      this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
      this._ptLookup = [];
      this.timeline && this.timeline.invalidate(soft);
      return _Animation2.prototype.invalidate.call(this, soft);
    };
    _proto3.resetTo = function resetTo(property, value, start, startIsRelative, skipRecursion) {
      _tickerActive || _ticker.wake();
      this._ts || this.play();
      var time = Math.min(this._dur, (this._dp._time - this._start) * this._ts), ratio;
      this._initted || _initTween(this, time);
      ratio = this._ease(time / this._dur);
      if (_updatePropTweens(this, property, value, start, startIsRelative, ratio, time, skipRecursion)) {
        return this.resetTo(property, value, start, startIsRelative, 1);
      }
      _alignPlayhead(this, 0);
      this.parent || _addLinkedListItem(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0);
      return this.render(0);
    };
    _proto3.kill = function kill(targets, vars) {
      if (vars === void 0) {
        vars = "all";
      }
      if (!targets && (!vars || vars === "all")) {
        this._lazy = this._pt = 0;
        this.parent ? _interrupt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_reverting);
        return this;
      }
      if (this.timeline) {
        var tDur = this.timeline.totalDuration();
        this.timeline.killTweensOf(targets, vars, _overwritingTween && _overwritingTween.vars.overwrite !== true)._first || _interrupt(this);
        this.parent && tDur !== this.timeline.totalDuration() && _setDuration(this, this._dur * this.timeline._tDur / tDur, 0, 1);
        return this;
      }
      var parsedTargets = this._targets, killingTargets = targets ? toArray(targets) : parsedTargets, propTweenLookup = this._ptLookup, firstPT = this._pt, overwrittenProps, curLookup, curOverwriteProps, props, p, pt, i;
      if ((!vars || vars === "all") && _arraysMatch(parsedTargets, killingTargets)) {
        vars === "all" && (this._pt = 0);
        return _interrupt(this);
      }
      overwrittenProps = this._op = this._op || [];
      if (vars !== "all") {
        if (_isString(vars)) {
          p = {};
          _forEachName(vars, function(name) {
            return p[name] = 1;
          });
          vars = p;
        }
        vars = _addAliasesToVars(parsedTargets, vars);
      }
      i = parsedTargets.length;
      while (i--) {
        if (~killingTargets.indexOf(parsedTargets[i])) {
          curLookup = propTweenLookup[i];
          if (vars === "all") {
            overwrittenProps[i] = vars;
            props = curLookup;
            curOverwriteProps = {};
          } else {
            curOverwriteProps = overwrittenProps[i] = overwrittenProps[i] || {};
            props = vars;
          }
          for (p in props) {
            pt = curLookup && curLookup[p];
            if (pt) {
              if (!("kill" in pt.d) || pt.d.kill(p) === true) {
                _removeLinkedListItem(this, pt, "_pt");
              }
              delete curLookup[p];
            }
            if (curOverwriteProps !== "all") {
              curOverwriteProps[p] = 1;
            }
          }
        }
      }
      this._initted && !this._pt && firstPT && _interrupt(this);
      return this;
    };
    Tween2.to = function to(targets, vars) {
      return new Tween2(targets, vars, arguments[2]);
    };
    Tween2.from = function from(targets, vars) {
      return _createTweenType(1, arguments);
    };
    Tween2.delayedCall = function delayedCall(delay, callback, params, scope) {
      return new Tween2(callback, 0, {
        immediateRender: false,
        lazy: false,
        overwrite: false,
        delay,
        onComplete: callback,
        onReverseComplete: callback,
        onCompleteParams: params,
        onReverseCompleteParams: params,
        callbackScope: scope
      });
    };
    Tween2.fromTo = function fromTo(targets, fromVars, toVars) {
      return _createTweenType(2, arguments);
    };
    Tween2.set = function set(targets, vars) {
      vars.duration = 0;
      vars.repeatDelay || (vars.repeat = 0);
      return new Tween2(targets, vars);
    };
    Tween2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
      return _globalTimeline.killTweensOf(targets, props, onlyActive);
    };
    return Tween2;
  })(Animation);
  _setDefaults(Tween.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
  });
  _forEachName("staggerTo,staggerFrom,staggerFromTo", function(name) {
    Tween[name] = function() {
      var tl = new Timeline(), params = _slice.call(arguments, 0);
      params.splice(name === "staggerFromTo" ? 5 : 4, 0, 0);
      return tl[name].apply(tl, params);
    };
  });
  var _setterPlain = function _setterPlain2(target, property, value) {
    return target[property] = value;
  };
  var _setterFunc = function _setterFunc2(target, property, value) {
    return target[property](value);
  };
  var _setterFuncWithParam = function _setterFuncWithParam2(target, property, value, data) {
    return target[property](data.fp, value);
  };
  var _setterAttribute = function _setterAttribute2(target, property, value) {
    return target.setAttribute(property, value);
  };
  var _getSetter = function _getSetter2(target, property) {
    return _isFunction(target[property]) ? _setterFunc : _isUndefined(target[property]) && target.setAttribute ? _setterAttribute : _setterPlain;
  };
  var _renderPlain = function _renderPlain2(ratio, data) {
    return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e6) / 1e6, data);
  };
  var _renderBoolean = function _renderBoolean2(ratio, data) {
    return data.set(data.t, data.p, !!(data.s + data.c * ratio), data);
  };
  var _renderComplexString = function _renderComplexString2(ratio, data) {
    var pt = data._pt, s = "";
    if (!ratio && data.b) {
      s = data.b;
    } else if (ratio === 1 && data.e) {
      s = data.e;
    } else {
      while (pt) {
        s = pt.p + (pt.m ? pt.m(pt.s + pt.c * ratio) : Math.round((pt.s + pt.c * ratio) * 1e4) / 1e4) + s;
        pt = pt._next;
      }
      s += data.c;
    }
    data.set(data.t, data.p, s, data);
  };
  var _renderPropTweens = function _renderPropTweens2(ratio, data) {
    var pt = data._pt;
    while (pt) {
      pt.r(ratio, pt.d);
      pt = pt._next;
    }
  };
  var _addPluginModifier = function _addPluginModifier2(modifier, tween, target, property) {
    var pt = this._pt, next;
    while (pt) {
      next = pt._next;
      pt.p === property && pt.modifier(modifier, tween, target);
      pt = next;
    }
  };
  var _killPropTweensOf = function _killPropTweensOf2(property) {
    var pt = this._pt, hasNonDependentRemaining, next;
    while (pt) {
      next = pt._next;
      if (pt.p === property && !pt.op || pt.op === property) {
        _removeLinkedListItem(this, pt, "_pt");
      } else if (!pt.dep) {
        hasNonDependentRemaining = 1;
      }
      pt = next;
    }
    return !hasNonDependentRemaining;
  };
  var _setterWithModifier = function _setterWithModifier2(target, property, value, data) {
    data.mSet(target, property, data.m.call(data.tween, value, data.mt), data);
  };
  var _sortPropTweensByPriority = function _sortPropTweensByPriority2(parent) {
    var pt = parent._pt, next, pt2, first, last;
    while (pt) {
      next = pt._next;
      pt2 = first;
      while (pt2 && pt2.pr > pt.pr) {
        pt2 = pt2._next;
      }
      if (pt._prev = pt2 ? pt2._prev : last) {
        pt._prev._next = pt;
      } else {
        first = pt;
      }
      if (pt._next = pt2) {
        pt2._prev = pt;
      } else {
        last = pt;
      }
      pt = next;
    }
    parent._pt = first;
  };
  var PropTween = /* @__PURE__ */ (function() {
    function PropTween2(next, target, prop, start, change, renderer, data, setter, priority) {
      this.t = target;
      this.s = start;
      this.c = change;
      this.p = prop;
      this.r = renderer || _renderPlain;
      this.d = data || this;
      this.set = setter || _setterPlain;
      this.pr = priority || 0;
      this._next = next;
      if (next) {
        next._prev = this;
      }
    }
    var _proto4 = PropTween2.prototype;
    _proto4.modifier = function modifier(func, tween, target) {
      this.mSet = this.mSet || this.set;
      this.set = _setterWithModifier;
      this.m = func;
      this.mt = target;
      this.tween = tween;
    };
    return PropTween2;
  })();
  _forEachName(_callbackNames + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(name) {
    return _reservedProps[name] = 1;
  });
  _globals.TweenMax = _globals.TweenLite = Tween;
  _globals.TimelineLite = _globals.TimelineMax = Timeline;
  _globalTimeline = new Timeline({
    sortChildren: false,
    defaults: _defaults,
    autoRemoveChildren: true,
    id: "root",
    smoothChildTiming: true
  });
  _config.stringFilter = _colorStringFilter;
  var _media = [];
  var _listeners = {};
  var _emptyArray = [];
  var _lastMediaTime = 0;
  var _contextID = 0;
  var _dispatch = function _dispatch2(type) {
    return (_listeners[type] || _emptyArray).map(function(f) {
      return f();
    });
  };
  var _onMediaChange = function _onMediaChange2() {
    var time = Date.now(), matches = [];
    if (time - _lastMediaTime > 2) {
      _dispatch("matchMediaInit");
      _media.forEach(function(c) {
        var queries = c.queries, conditions = c.conditions, match, p, anyMatch, toggled;
        for (p in queries) {
          match = _win.matchMedia(queries[p]).matches;
          match && (anyMatch = 1);
          if (match !== conditions[p]) {
            conditions[p] = match;
            toggled = 1;
          }
        }
        if (toggled) {
          c.revert();
          anyMatch && matches.push(c);
        }
      });
      _dispatch("matchMediaRevert");
      matches.forEach(function(c) {
        return c.onMatch(c, function(func) {
          return c.add(null, func);
        });
      });
      _lastMediaTime = time;
      _dispatch("matchMedia");
    }
  };
  var Context = /* @__PURE__ */ (function() {
    function Context2(func, scope) {
      this.selector = scope && selector(scope);
      this.data = [];
      this._r = [];
      this.isReverted = false;
      this.id = _contextID++;
      func && this.add(func);
    }
    var _proto5 = Context2.prototype;
    _proto5.add = function add(name, func, scope) {
      if (_isFunction(name)) {
        scope = func;
        func = name;
        name = _isFunction;
      }
      var self = this, f = function f2() {
        var prev = _context, prevSelector = self.selector, result;
        prev && prev !== self && prev.data.push(self);
        scope && (self.selector = selector(scope));
        _context = self;
        result = func.apply(self, arguments);
        _isFunction(result) && self._r.push(result);
        _context = prev;
        self.selector = prevSelector;
        self.isReverted = false;
        return result;
      };
      self.last = f;
      return name === _isFunction ? f(self, function(func2) {
        return self.add(null, func2);
      }) : name ? self[name] = f : f;
    };
    _proto5.ignore = function ignore(func) {
      var prev = _context;
      _context = null;
      func(this);
      _context = prev;
    };
    _proto5.getTweens = function getTweens() {
      var a = [];
      this.data.forEach(function(e) {
        return e instanceof Context2 ? a.push.apply(a, e.getTweens()) : e instanceof Tween && !(e.parent && e.parent.data === "nested") && a.push(e);
      });
      return a;
    };
    _proto5.clear = function clear() {
      this._r.length = this.data.length = 0;
    };
    _proto5.kill = function kill(revert, matchMedia2) {
      var _this4 = this;
      if (revert) {
        (function() {
          var tweens = _this4.getTweens(), i2 = _this4.data.length, t;
          while (i2--) {
            t = _this4.data[i2];
            if (t.data === "isFlip") {
              t.revert();
              t.getChildren(true, true, false).forEach(function(tween) {
                return tweens.splice(tweens.indexOf(tween), 1);
              });
            }
          }
          tweens.map(function(t2) {
            return {
              g: t2._dur || t2._delay || t2._sat && !t2._sat.vars.immediateRender ? t2.globalTime(0) : -Infinity,
              t: t2
            };
          }).sort(function(a, b) {
            return b.g - a.g || -Infinity;
          }).forEach(function(o) {
            return o.t.revert(revert);
          });
          i2 = _this4.data.length;
          while (i2--) {
            t = _this4.data[i2];
            if (t instanceof Timeline) {
              if (t.data !== "nested") {
                t.scrollTrigger && t.scrollTrigger.revert();
                t.kill();
              }
            } else {
              !(t instanceof Tween) && t.revert && t.revert(revert);
            }
          }
          _this4._r.forEach(function(f) {
            return f(revert, _this4);
          });
          _this4.isReverted = true;
        })();
      } else {
        this.data.forEach(function(e) {
          return e.kill && e.kill();
        });
      }
      this.clear();
      if (matchMedia2) {
        var i = _media.length;
        while (i--) {
          _media[i].id === this.id && _media.splice(i, 1);
        }
        this._mqs && this._mqs.forEach(function(mq) {
          return mq.removeListener ? mq.removeListener(_onMediaChange) : mq.removeEventListener("change", _onMediaChange);
        });
        this._mqs = null;
      }
    };
    _proto5.revert = function revert(config3) {
      this.kill(config3 || {});
    };
    return Context2;
  })();
  var MatchMedia = /* @__PURE__ */ (function() {
    function MatchMedia2(scope) {
      this.contexts = [];
      this.scope = scope;
      _context && _context.data.push(this);
    }
    var _proto6 = MatchMedia2.prototype;
    _proto6.add = function add(conditions, func, scope) {
      _isObject(conditions) || (conditions = {
        matches: conditions
      });
      var context3 = new Context(0, scope || this.scope), cond = context3.conditions = {}, mq, p, active;
      _context && !context3.selector && (context3.selector = _context.selector);
      this.contexts.push(context3);
      func = context3.add("onMatch", func);
      context3.queries = conditions;
      for (p in conditions) {
        if (p === "all") {
          active = 1;
        } else {
          mq = _win.matchMedia(conditions[p]);
          if (mq) {
            _media.indexOf(context3) < 0 && _media.push(context3);
            (cond[p] = mq.matches) && (active = 1);
            mq.addListener ? mq.addListener(_onMediaChange) : mq.addEventListener("change", _onMediaChange);
            (context3._mqs || (context3._mqs = [])).push(mq);
          }
        }
      }
      active && func(context3, function(f) {
        return context3.add(null, f);
      });
      return this;
    };
    _proto6.revert = function revert(config3) {
      this.kill(config3 || {});
    };
    _proto6.kill = function kill(revert) {
      this.contexts.forEach(function(c) {
        return c.kill(revert, true);
      });
    };
    return MatchMedia2;
  })();
  var _gsap = {
    registerPlugin: function registerPlugin() {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      args.forEach(function(config3) {
        return _createPlugin(config3);
      });
    },
    timeline: function timeline(vars) {
      return new Timeline(vars);
    },
    getTweensOf: function getTweensOf(targets, onlyActive) {
      return _globalTimeline.getTweensOf(targets, onlyActive);
    },
    getProperty: function getProperty(target, property, unit, uncache) {
      _isString(target) && (target = toArray(target)[0]);
      var getter = _getCache(target || {}).get, format = unit ? _passThrough : _numericIfPossible;
      unit === "native" && (unit = "");
      return !target ? target : !property ? function(property2, unit2, uncache2) {
        return format((_plugins[property2] && _plugins[property2].get || getter)(target, property2, unit2, uncache2));
      } : format((_plugins[property] && _plugins[property].get || getter)(target, property, unit, uncache));
    },
    quickSetter: function quickSetter(target, property, unit) {
      target = toArray(target);
      if (target.length > 1) {
        var setters = target.map(function(t) {
          return gsap.quickSetter(t, property, unit);
        }), l = setters.length;
        return function(value) {
          var i = l;
          while (i--) {
            setters[i](value);
          }
        };
      }
      target = target[0] || {};
      var Plugin = _plugins[property], cache = _getCache(target), p = cache.harness && (cache.harness.aliases || {})[property] || property, setter = Plugin ? function(value) {
        var p2 = new Plugin();
        _quickTween._pt = 0;
        p2.init(target, unit ? value + unit : value, _quickTween, 0, [target]);
        p2.render(1, p2);
        _quickTween._pt && _renderPropTweens(1, _quickTween);
      } : cache.set(target, p);
      return Plugin ? setter : function(value) {
        return setter(target, p, unit ? value + unit : value, cache, 1);
      };
    },
    quickTo: function quickTo(target, property, vars) {
      var _setDefaults22;
      var tween = gsap.to(target, _setDefaults((_setDefaults22 = {}, _setDefaults22[property] = "+=0.1", _setDefaults22.paused = true, _setDefaults22.stagger = 0, _setDefaults22), vars || {})), func = function func2(value, start, startIsRelative) {
        return tween.resetTo(property, value, start, startIsRelative);
      };
      func.tween = tween;
      return func;
    },
    isTweening: function isTweening(targets) {
      return _globalTimeline.getTweensOf(targets, true).length > 0;
    },
    defaults: function defaults(value) {
      value && value.ease && (value.ease = _parseEase(value.ease, _defaults.ease));
      return _mergeDeep(_defaults, value || {});
    },
    config: function config2(value) {
      return _mergeDeep(_config, value || {});
    },
    registerEffect: function registerEffect(_ref3) {
      var name = _ref3.name, effect = _ref3.effect, plugins = _ref3.plugins, defaults2 = _ref3.defaults, extendTimeline = _ref3.extendTimeline;
      (plugins || "").split(",").forEach(function(pluginName) {
        return pluginName && !_plugins[pluginName] && !_globals[pluginName] && _warn(name + " effect requires " + pluginName + " plugin.");
      });
      _effects[name] = function(targets, vars, tl) {
        return effect(toArray(targets), _setDefaults(vars || {}, defaults2), tl);
      };
      if (extendTimeline) {
        Timeline.prototype[name] = function(targets, vars, position) {
          return this.add(_effects[name](targets, _isObject(vars) ? vars : (position = vars) && {}, this), position);
        };
      }
    },
    registerEase: function registerEase(name, ease) {
      _easeMap[name] = _parseEase(ease);
    },
    parseEase: function parseEase(ease, defaultEase) {
      return arguments.length ? _parseEase(ease, defaultEase) : _easeMap;
    },
    getById: function getById(id) {
      return _globalTimeline.getById(id);
    },
    exportRoot: function exportRoot(vars, includeDelayedCalls) {
      if (vars === void 0) {
        vars = {};
      }
      var tl = new Timeline(vars), child, next;
      tl.smoothChildTiming = _isNotFalse(vars.smoothChildTiming);
      _globalTimeline.remove(tl);
      tl._dp = 0;
      tl._time = tl._tTime = _globalTimeline._time;
      child = _globalTimeline._first;
      while (child) {
        next = child._next;
        if (includeDelayedCalls || !(!child._dur && child instanceof Tween && child.vars.onComplete === child._targets[0])) {
          _addToTimeline(tl, child, child._start - child._delay);
        }
        child = next;
      }
      _addToTimeline(_globalTimeline, tl, 0);
      return tl;
    },
    context: function context(func, scope) {
      return func ? new Context(func, scope) : _context;
    },
    matchMedia: function matchMedia(scope) {
      return new MatchMedia(scope);
    },
    matchMediaRefresh: function matchMediaRefresh() {
      return _media.forEach(function(c) {
        var cond = c.conditions, found, p;
        for (p in cond) {
          if (cond[p]) {
            cond[p] = false;
            found = 1;
          }
        }
        found && c.revert();
      }) || _onMediaChange();
    },
    addEventListener: function addEventListener(type, callback) {
      var a = _listeners[type] || (_listeners[type] = []);
      ~a.indexOf(callback) || a.push(callback);
    },
    removeEventListener: function removeEventListener(type, callback) {
      var a = _listeners[type], i = a && a.indexOf(callback);
      i >= 0 && a.splice(i, 1);
    },
    utils: {
      wrap,
      wrapYoyo,
      distribute,
      random,
      snap,
      normalize,
      getUnit,
      clamp,
      splitColor,
      toArray,
      selector,
      mapRange,
      pipe,
      unitize,
      interpolate,
      shuffle: shuffle2
    },
    install: _install,
    effects: _effects,
    ticker: _ticker,
    updateRoot: Timeline.updateRoot,
    plugins: _plugins,
    globalTimeline: _globalTimeline,
    core: {
      PropTween,
      globals: _addGlobal,
      Tween,
      Timeline,
      Animation,
      getCache: _getCache,
      _removeLinkedListItem,
      reverting: function reverting() {
        return _reverting;
      },
      context: function context2(toAdd) {
        if (toAdd && _context) {
          _context.data.push(toAdd);
          toAdd._ctx = _context;
        }
        return _context;
      },
      suppressOverwrites: function suppressOverwrites(value) {
        return _suppressOverwrites = value;
      }
    }
  };
  _forEachName("to,from,fromTo,delayedCall,set,killTweensOf", function(name) {
    return _gsap[name] = Tween[name];
  });
  _ticker.add(Timeline.updateRoot);
  _quickTween = _gsap.to({}, {
    duration: 0
  });
  var _getPluginPropTween = function _getPluginPropTween2(plugin, prop) {
    var pt = plugin._pt;
    while (pt && pt.p !== prop && pt.op !== prop && pt.fp !== prop) {
      pt = pt._next;
    }
    return pt;
  };
  var _addModifiers = function _addModifiers2(tween, modifiers) {
    var targets = tween._targets, p, i, pt;
    for (p in modifiers) {
      i = targets.length;
      while (i--) {
        pt = tween._ptLookup[i][p];
        if (pt && (pt = pt.d)) {
          if (pt._pt) {
            pt = _getPluginPropTween(pt, p);
          }
          pt && pt.modifier && pt.modifier(modifiers[p], tween, targets[i], p);
        }
      }
    }
  };
  var _buildModifierPlugin = function _buildModifierPlugin2(name, modifier) {
    return {
      name,
      headless: 1,
      rawVars: 1,
      //don't pre-process function-based values or "random()" strings.
      init: function init4(target, vars, tween) {
        tween._onInit = function(tween2) {
          var temp, p;
          if (_isString(vars)) {
            temp = {};
            _forEachName(vars, function(name2) {
              return temp[name2] = 1;
            });
            vars = temp;
          }
          if (modifier) {
            temp = {};
            for (p in vars) {
              temp[p] = modifier(vars[p]);
            }
            vars = temp;
          }
          _addModifiers(tween2, vars);
        };
      }
    };
  };
  var gsap = _gsap.registerPlugin({
    name: "attr",
    init: function init(target, vars, tween, index, targets) {
      var p, pt, v;
      this.tween = tween;
      for (p in vars) {
        v = target.getAttribute(p) || "";
        pt = this.add(target, "setAttribute", (v || 0) + "", vars[p], index, targets, 0, 0, p);
        pt.op = p;
        pt.b = v;
        this._props.push(p);
      }
    },
    render: function render(ratio, data) {
      var pt = data._pt;
      while (pt) {
        _reverting ? pt.set(pt.t, pt.p, pt.b, pt) : pt.r(ratio, pt.d);
        pt = pt._next;
      }
    }
  }, {
    name: "endArray",
    headless: 1,
    init: function init2(target, value) {
      var i = value.length;
      while (i--) {
        this.add(target, i, target[i] || 0, value[i], 0, 0, 0, 0, 0, 1);
      }
    }
  }, _buildModifierPlugin("roundProps", _roundModifier), _buildModifierPlugin("modifiers"), _buildModifierPlugin("snap", snap)) || _gsap;
  Tween.version = Timeline.version = gsap.version = "3.15.1";
  _coreReady = 1;
  _windowExists() && _wake();
  var Power0 = _easeMap.Power0;
  var Power1 = _easeMap.Power1;
  var Power2 = _easeMap.Power2;
  var Power3 = _easeMap.Power3;
  var Power4 = _easeMap.Power4;
  var Linear = _easeMap.Linear;
  var Quad = _easeMap.Quad;
  var Cubic = _easeMap.Cubic;
  var Quart = _easeMap.Quart;
  var Quint = _easeMap.Quint;
  var Strong = _easeMap.Strong;
  var Elastic = _easeMap.Elastic;
  var Back = _easeMap.Back;
  var SteppedEase = _easeMap.SteppedEase;
  var Bounce = _easeMap.Bounce;
  var Sine = _easeMap.Sine;
  var Expo = _easeMap.Expo;
  var Circ = _easeMap.Circ;

  // ../node_modules/gsap/CSSPlugin.js
  var _win2;
  var _doc2;
  var _docElement;
  var _pluginInitted;
  var _tempDiv;
  var _tempDivStyler;
  var _recentSetterPlugin;
  var _reverting2;
  var _windowExists3 = function _windowExists4() {
    return typeof window !== "undefined";
  };
  var _transformProps = {};
  var _RAD2DEG = 180 / Math.PI;
  var _DEG2RAD = Math.PI / 180;
  var _atan2 = Math.atan2;
  var _bigNum2 = 1e8;
  var _capsExp = /([A-Z])/g;
  var _horizontalExp = /(left|right|width|margin|padding|x)/i;
  var _complexExp = /[\s,\(]\S/;
  var _propertyAliases = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
  };
  var _renderCSSProp = function _renderCSSProp2(ratio, data) {
    return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
  };
  var _renderPropWithEnd = function _renderPropWithEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio === 1 ? data.e : Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
  };
  var _renderCSSPropWithBeginning = function _renderCSSPropWithBeginning2(ratio, data) {
    return data.set(data.t, data.p, ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
  };
  var _renderCSSPropWithBeginningAndEnd = function _renderCSSPropWithBeginningAndEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio === 1 ? data.e : ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
  };
  var _renderRoundedCSSProp = function _renderRoundedCSSProp2(ratio, data) {
    var value = data.s + data.c * ratio;
    data.set(data.t, data.p, ~~(value + (value < 0 ? -0.5 : 0.5)) + data.u, data);
  };
  var _renderNonTweeningValue = function _renderNonTweeningValue2(ratio, data) {
    return data.set(data.t, data.p, ratio ? data.e : data.b, data);
  };
  var _renderNonTweeningValueOnlyAtEnd = function _renderNonTweeningValueOnlyAtEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio !== 1 ? data.b : data.e, data);
  };
  var _setterCSSStyle = function _setterCSSStyle2(target, property, value) {
    return target.style[property] = value;
  };
  var _setterCSSProp = function _setterCSSProp2(target, property, value) {
    return target.style.setProperty(property, value);
  };
  var _setterTransform = function _setterTransform2(target, property, value) {
    return target._gsap[property] = value;
  };
  var _setterScale = function _setterScale2(target, property, value) {
    return target._gsap.scaleX = target._gsap.scaleY = value;
  };
  var _setterScaleWithRender = function _setterScaleWithRender2(target, property, value, data, ratio) {
    var cache = target._gsap;
    cache.scaleX = cache.scaleY = value;
    cache.renderTransform(ratio, cache);
  };
  var _setterTransformWithRender = function _setterTransformWithRender2(target, property, value, data, ratio) {
    var cache = target._gsap;
    cache[property] = value;
    cache.renderTransform(ratio, cache);
  };
  var _transformProp = "transform";
  var _transformOriginProp = _transformProp + "Origin";
  var _saveStyle = function _saveStyle2(property, isNotCSS) {
    var _this = this;
    var target = this.target, style = target.style, cache = target._gsap;
    if (property in _transformProps && style) {
      this.tfm = this.tfm || {};
      if (property !== "transform") {
        property = _propertyAliases[property] || property;
        ~property.indexOf(",") ? property.split(",").forEach(function(a) {
          return _this.tfm[a] = _get(target, a);
        }) : this.tfm[property] = cache.x ? cache[property] : _get(target, property);
        property === _transformOriginProp && (this.tfm.zOrigin = cache.zOrigin);
      } else {
        return _propertyAliases.transform.split(",").forEach(function(p) {
          return _saveStyle2.call(_this, p, isNotCSS);
        });
      }
      if (this.props.indexOf(_transformProp) >= 0) {
        return;
      }
      if (cache.svg) {
        this.svgo = target.getAttribute("data-svg-origin");
        this.props.push(_transformOriginProp, isNotCSS, "");
      }
      property = _transformProp;
    }
    (style || isNotCSS) && this.props.push(property, isNotCSS, style[property]);
  };
  var _removeIndependentTransforms = function _removeIndependentTransforms2(style) {
    if (style.translate) {
      style.removeProperty("translate");
      style.removeProperty("scale");
      style.removeProperty("rotate");
    }
  };
  var _revertStyle = function _revertStyle2() {
    var props = this.props, target = this.target, style = target.style, cache = target._gsap, i, p;
    for (i = 0; i < props.length; i += 3) {
      if (!props[i + 1]) {
        props[i + 2] ? style[props[i]] = props[i + 2] : style.removeProperty(props[i].substr(0, 2) === "--" ? props[i] : props[i].replace(_capsExp, "-$1").toLowerCase());
      } else if (props[i + 1] === 2) {
        target[props[i]](props[i + 2]);
      } else {
        target[props[i]] = props[i + 2];
      }
    }
    if (this.tfm) {
      for (p in this.tfm) {
        cache[p] = this.tfm[p];
      }
      if (cache.svg) {
        cache.renderTransform();
        target.setAttribute("data-svg-origin", this.svgo || "");
      }
      i = _reverting2();
      if ((!i || !i.isStart) && !style[_transformProp]) {
        _removeIndependentTransforms(style);
        if (cache.zOrigin && style[_transformOriginProp]) {
          style[_transformOriginProp] += " " + cache.zOrigin + "px";
          cache.zOrigin = 0;
          cache.renderTransform();
        }
        cache.uncache = 1;
      }
    }
  };
  var _getStyleSaver = function _getStyleSaver2(target, properties) {
    var saver = {
      target,
      props: [],
      revert: _revertStyle,
      save: _saveStyle
    };
    target._gsap || gsap.core.getCache(target);
    properties && target.style && target.nodeType && properties.split(",").forEach(function(p) {
      return saver.save(p);
    });
    return saver;
  };
  var _supports3D;
  var _createElement = function _createElement2(type, ns) {
    var e = _doc2.createElementNS ? _doc2.createElementNS((ns || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), type) : _doc2.createElement(type);
    return e && e.style ? e : _doc2.createElement(type);
  };
  var _getComputedProperty = function _getComputedProperty2(target, property, skipPrefixFallback) {
    var cs = getComputedStyle(target);
    return cs[property] || cs.getPropertyValue(property.replace(_capsExp, "-$1").toLowerCase()) || cs.getPropertyValue(property) || !skipPrefixFallback && _getComputedProperty2(target, _checkPropPrefix(property) || property, 1) || "";
  };
  var _prefixes = "O,Moz,ms,Ms,Webkit".split(",");
  var _checkPropPrefix = function _checkPropPrefix2(property, element, preferPrefix) {
    var e = element || _tempDiv, s = e.style, i = 5;
    if (property in s && !preferPrefix) {
      return property;
    }
    property = property.charAt(0).toUpperCase() + property.substr(1);
    while (i-- && !(_prefixes[i] + property in s)) {
    }
    return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? _prefixes[i] : "") + property;
  };
  var _initCore = function _initCore2() {
    if (_windowExists3() && window.document) {
      _win2 = window;
      _doc2 = _win2.document;
      _docElement = _doc2.documentElement;
      _tempDiv = _createElement("div") || {
        style: {}
      };
      _tempDivStyler = _createElement("div");
      _transformProp = _checkPropPrefix(_transformProp);
      _transformOriginProp = _transformProp + "Origin";
      _tempDiv.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0";
      _supports3D = !!_checkPropPrefix("perspective");
      _reverting2 = gsap.core.reverting;
      _pluginInitted = 1;
    }
  };
  var _getReparentedCloneBBox = function _getReparentedCloneBBox2(target) {
    var owner = target.ownerSVGElement, svg = _createElement("svg", owner && owner.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), clone = target.cloneNode(true), bbox;
    clone.style.display = "block";
    svg.appendChild(clone);
    _docElement.appendChild(svg);
    try {
      bbox = clone.getBBox();
    } catch (e) {
    }
    svg.removeChild(clone);
    _docElement.removeChild(svg);
    return bbox;
  };
  var _getAttributeFallbacks = function _getAttributeFallbacks2(target, attributesArray) {
    var i = attributesArray.length;
    while (i--) {
      if (target.hasAttribute(attributesArray[i])) {
        return target.getAttribute(attributesArray[i]);
      }
    }
  };
  var _getBBox = function _getBBox2(target) {
    var bounds, cloned;
    try {
      bounds = target.getBBox();
    } catch (error) {
      bounds = _getReparentedCloneBBox(target);
      cloned = 1;
    }
    bounds && (bounds.width || bounds.height) || cloned || (bounds = _getReparentedCloneBBox(target));
    return bounds && !bounds.width && !bounds.x && !bounds.y ? {
      x: +_getAttributeFallbacks(target, ["x", "cx", "x1"]) || 0,
      y: +_getAttributeFallbacks(target, ["y", "cy", "y1"]) || 0,
      width: 0,
      height: 0
    } : bounds;
  };
  var _isSVG = function _isSVG2(e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && _getBBox(e));
  };
  var _removeProperty = function _removeProperty2(target, property) {
    if (property) {
      var style = target.style, first2Chars;
      if (property in _transformProps && property !== _transformOriginProp) {
        property = _transformProp;
      }
      if (style.removeProperty) {
        first2Chars = property.substr(0, 2);
        if (first2Chars === "ms" || property.substr(0, 6) === "webkit") {
          property = "-" + property;
        }
        style.removeProperty(first2Chars === "--" ? property : property.replace(_capsExp, "-$1").toLowerCase());
      } else {
        style.removeAttribute(property);
      }
    }
  };
  var _addNonTweeningPT = function _addNonTweeningPT2(plugin, target, property, beginning, end, onlySetAtEnd) {
    var pt = new PropTween(plugin._pt, target, property, 0, 1, onlySetAtEnd ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue);
    plugin._pt = pt;
    pt.b = beginning;
    pt.e = end;
    plugin._props.push(property);
    return pt;
  };
  var _nonConvertibleUnits = {
    deg: 1,
    rad: 1,
    turn: 1
  };
  var _nonStandardLayouts = {
    grid: 1,
    flex: 1
  };
  var _convertToUnit = function _convertToUnit2(target, property, value, unit) {
    var curValue = parseFloat(value) || 0, curUnit = (value + "").trim().substr((curValue + "").length) || "px", style = _tempDiv.style, horizontal = _horizontalExp.test(property), isRootSVG = target.tagName.toLowerCase() === "svg", measureProperty = (isRootSVG ? "client" : "offset") + (horizontal ? "Width" : "Height"), amount = 100, toPixels = unit === "px", toPercent = unit === "%", px, parent, cache, isSVG;
    if (unit === curUnit || !curValue || _nonConvertibleUnits[unit] || _nonConvertibleUnits[curUnit]) {
      return curValue;
    }
    curUnit !== "px" && !toPixels && (curValue = _convertToUnit2(target, property, value, "px"));
    isSVG = target.getCTM && _isSVG(target);
    if ((toPercent || curUnit === "%") && (_transformProps[property] || ~property.indexOf("adius"))) {
      px = isSVG ? target.getBBox()[horizontal ? "width" : "height"] : target[measureProperty];
      return _round(toPercent ? curValue / px * amount : curValue / 100 * px);
    }
    style[horizontal ? "width" : "height"] = amount + (toPixels ? curUnit : unit);
    parent = unit !== "rem" && ~property.indexOf("adius") || unit === "em" && target.appendChild && !isRootSVG ? target : target.parentNode;
    if (isSVG) {
      parent = (target.ownerSVGElement || {}).parentNode;
    }
    if (!parent || parent === _doc2 || !parent.appendChild) {
      parent = _doc2.body;
    }
    cache = parent._gsap;
    if (cache && toPercent && cache.width && horizontal && cache.time === _ticker.time && !cache.uncache) {
      return _round(curValue / cache.width * amount);
    } else {
      if (toPercent && (property === "height" || property === "width")) {
        var v = target.style[property];
        target.style[property] = amount + unit;
        px = target[measureProperty];
        v ? target.style[property] = v : _removeProperty(target, property);
      } else {
        (toPercent || curUnit === "%") && !_nonStandardLayouts[_getComputedProperty(parent, "display")] && (style.position = _getComputedProperty(target, "position"));
        parent === target && (style.position = "static");
        parent.appendChild(_tempDiv);
        px = _tempDiv[measureProperty];
        parent.removeChild(_tempDiv);
        style.position = "absolute";
      }
      if (horizontal && toPercent) {
        cache = _getCache(parent);
        cache.time = _ticker.time;
        cache.width = parent[measureProperty];
      }
    }
    return _round(toPixels ? px * curValue / amount : px && curValue ? amount / px * curValue : 0);
  };
  var _get = function _get2(target, property, unit, uncache) {
    var value;
    _pluginInitted || _initCore();
    if (property in _propertyAliases && property !== "transform") {
      property = _propertyAliases[property];
      if (~property.indexOf(",")) {
        property = property.split(",")[0];
      }
    }
    if (_transformProps[property] && property !== "transform") {
      value = _parseTransform(target, uncache);
      value = property !== "transformOrigin" ? value[property] : value.svg ? value.origin : _firstTwoOnly(_getComputedProperty(target, _transformOriginProp)) + " " + value.zOrigin + "px";
    } else {
      value = target.style[property];
      if (!value || value === "auto" || uncache || ~(value + "").indexOf("calc(")) {
        value = _specialProps[property] && _specialProps[property](target, property, unit) || _getComputedProperty(target, property) || _getProperty(target, property) || (property === "opacity" ? 1 : 0);
      }
    }
    return unit && !~(value + "").trim().indexOf(" ") ? _convertToUnit(target, property, value, unit) + unit : value;
  };
  var _tweenComplexCSSString = function _tweenComplexCSSString2(target, prop, start, end) {
    if (!start || start === "none") {
      var p = _checkPropPrefix(prop, target, 1), s = p && _getComputedProperty(target, p, 1);
      if (s && s !== start) {
        prop = p;
        start = s;
      } else if (prop === "borderColor") {
        start = _getComputedProperty(target, "borderTopColor");
      }
    }
    var pt = new PropTween(this._pt, target.style, prop, 0, 1, _renderComplexString), index = 0, matchIndex = 0, a, result, startValues, startNum, color, startValue, endValue, endNum, chunk, endUnit, startUnit, endValues;
    pt.b = start;
    pt.e = end;
    start += "";
    end += "";
    if (end.substring(0, 6) === "var(--") {
      end = _getComputedProperty(target, end.substring(4, end.indexOf(")")));
    }
    if (end === "auto") {
      startValue = target.style[prop];
      target.style[prop] = end;
      end = _getComputedProperty(target, prop) || end;
      startValue ? target.style[prop] = startValue : _removeProperty(target, prop);
    }
    a = [start, end];
    _colorStringFilter(a);
    start = a[0];
    end = a[1];
    startValues = start.match(_numWithUnitExp) || [];
    endValues = end.match(_numWithUnitExp) || [];
    if (endValues.length) {
      while (result = _numWithUnitExp.exec(end)) {
        endValue = result[0];
        chunk = end.substring(index, result.index);
        if (color) {
          color = (color + 1) % 5;
        } else if (chunk.substr(-5) === "rgba(" || chunk.substr(-5) === "hsla(") {
          color = 1;
        }
        if (endValue !== (startValue = startValues[matchIndex++] || "")) {
          startNum = parseFloat(startValue) || 0;
          startUnit = startValue.substr((startNum + "").length);
          endValue.charAt(1) === "=" && (endValue = _parseRelative(startNum, endValue) + startUnit);
          endNum = parseFloat(endValue);
          endUnit = endValue.substr((endNum + "").length);
          index = _numWithUnitExp.lastIndex - endUnit.length;
          if (!endUnit) {
            endUnit = endUnit || _config.units[prop] || startUnit;
            if (index === end.length) {
              end += endUnit;
              pt.e += endUnit;
            }
          }
          if (startUnit !== endUnit) {
            startNum = _convertToUnit(target, prop, startValue, endUnit) || 0;
          }
          pt._pt = {
            _next: pt._pt,
            p: chunk || matchIndex === 1 ? chunk : ",",
            //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
            s: startNum,
            c: endNum - startNum,
            m: color && color < 4 || prop === "zIndex" ? Math.round : 0
          };
        }
      }
      pt.c = index < end.length ? end.substring(index, end.length) : "";
    } else {
      pt.r = prop === "display" && end === "none" ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue;
    }
    _relExp.test(end) && (pt.e = 0);
    this._pt = pt;
    return pt;
  };
  var _keywordToPercent = {
    top: "0%",
    bottom: "100%",
    left: "0%",
    right: "100%",
    center: "50%"
  };
  var _convertKeywordsToPercentages = function _convertKeywordsToPercentages2(value) {
    var split = value.split(" "), x = split[0], y = split[1] || "50%";
    if (x === "top" || x === "bottom" || y === "left" || y === "right") {
      value = x;
      x = y;
      y = value;
    }
    split[0] = _keywordToPercent[x] || x;
    split[1] = _keywordToPercent[y] || y;
    return split.join(" ");
  };
  var _renderClearProps = function _renderClearProps2(ratio, data) {
    if (data.tween && data.tween._time === data.tween._dur) {
      var target = data.t, style = target.style, props = data.u, cache = target._gsap, prop, clearTransforms, i;
      if (props === "all" || props === true) {
        style.cssText = "";
        clearTransforms = 1;
      } else {
        props = props.split(",");
        i = props.length;
        while (--i > -1) {
          prop = props[i];
          if (_transformProps[prop]) {
            clearTransforms = 1;
            prop = prop === "transformOrigin" ? _transformOriginProp : _transformProp;
          }
          _removeProperty(target, prop);
        }
      }
      if (clearTransforms) {
        _removeProperty(target, _transformProp);
        if (cache) {
          cache.svg && target.removeAttribute("transform");
          style.scale = style.rotate = style.translate = "none";
          _parseTransform(target, 1);
          cache.uncache = 1;
          _removeIndependentTransforms(style);
        }
      }
    }
  };
  var _specialProps = {
    clearProps: function clearProps(plugin, target, property, endValue, tween) {
      if (tween.data !== "isFromStart") {
        var pt = plugin._pt = new PropTween(plugin._pt, target, property, 0, 0, _renderClearProps);
        pt.u = endValue;
        pt.pr = -10;
        pt.tween = tween;
        plugin._props.push(property);
        return 1;
      }
    }
    /* className feature (about 0.4kb gzipped).
    , className(plugin, target, property, endValue, tween) {
    	let _renderClassName = (ratio, data) => {
    			data.css.render(ratio, data.css);
    			if (!ratio || ratio === 1) {
    				let inline = data.rmv,
    					target = data.t,
    					p;
    				target.setAttribute("class", ratio ? data.e : data.b);
    				for (p in inline) {
    					_removeProperty(target, p);
    				}
    			}
    		},
    		_getAllStyles = (target) => {
    			let styles = {},
    				computed = getComputedStyle(target),
    				p;
    			for (p in computed) {
    				if (isNaN(p) && p !== "cssText" && p !== "length") {
    					styles[p] = computed[p];
    				}
    			}
    			_setDefaults(styles, _parseTransform(target, 1));
    			return styles;
    		},
    		startClassList = target.getAttribute("class"),
    		style = target.style,
    		cssText = style.cssText,
    		cache = target._gsap,
    		classPT = cache.classPT,
    		inlineToRemoveAtEnd = {},
    		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
    		changingVars = {},
    		startVars = _getAllStyles(target),
    		transformRelated = /(transform|perspective)/i,
    		endVars, p;
    	if (classPT) {
    		classPT.r(1, classPT.d);
    		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
    	}
    	target.setAttribute("class", data.e);
    	endVars = _getAllStyles(target, true);
    	target.setAttribute("class", startClassList);
    	for (p in endVars) {
    		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
    			changingVars[p] = endVars[p];
    			if (!style[p] && style[p] !== "0") {
    				inlineToRemoveAtEnd[p] = 1;
    			}
    		}
    	}
    	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
    	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
    		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
    	}
    	_parseTransform(target, true); //to clear the caching of transforms
    	data.css = new gsap.plugins.css();
    	data.css.init(target, changingVars, tween);
    	plugin._props.push(...data.css._props);
    	return 1;
    }
    */
  };
  var _identity2DMatrix = [1, 0, 0, 1, 0, 0];
  var _rotationalProperties = {};
  var _isNullTransform = function _isNullTransform2(value) {
    return value === "matrix(1, 0, 0, 1, 0, 0)" || value === "none" || !value;
  };
  var _getComputedTransformMatrixAsArray = function _getComputedTransformMatrixAsArray2(target) {
    var matrixString = _getComputedProperty(target, _transformProp);
    return _isNullTransform(matrixString) ? _identity2DMatrix : matrixString.substr(7).match(_numExp).map(_round);
  };
  var _getMatrix = function _getMatrix2(target, force2D) {
    var cache = target._gsap || _getCache(target), style = target.style, matrix = _getComputedTransformMatrixAsArray(target), parent, nextSibling, temp, addedToDOM;
    if (cache.svg && target.getAttribute("transform")) {
      temp = target.transform.baseVal.consolidate().matrix;
      matrix = [temp.a, temp.b, temp.c, temp.d, temp.e, temp.f];
      return matrix.join(",") === "1,0,0,1,0,0" ? _identity2DMatrix : matrix;
    } else if (matrix === _identity2DMatrix && !target.offsetParent && target !== _docElement && !cache.svg) {
      temp = style.display;
      style.display = "block";
      parent = target.parentNode;
      if (!parent || !target.offsetParent && !target.getBoundingClientRect().width) {
        addedToDOM = 1;
        nextSibling = target.nextElementSibling;
        _docElement.appendChild(target);
      }
      matrix = _getComputedTransformMatrixAsArray(target);
      temp ? style.display = temp : _removeProperty(target, "display");
      if (addedToDOM) {
        nextSibling ? parent.insertBefore(target, nextSibling) : parent ? parent.appendChild(target) : _docElement.removeChild(target);
      }
    }
    return force2D && matrix.length > 6 ? [matrix[0], matrix[1], matrix[4], matrix[5], matrix[12], matrix[13]] : matrix;
  };
  var _applySVGOrigin = function _applySVGOrigin2(target, origin, originIsAbsolute, smooth, matrixArray, pluginToAddPropTweensTo) {
    var cache = target._gsap, matrix = matrixArray || _getMatrix(target, true), xOriginOld = cache.xOrigin || 0, yOriginOld = cache.yOrigin || 0, xOffsetOld = cache.xOffset || 0, yOffsetOld = cache.yOffset || 0, a = matrix[0], b = matrix[1], c = matrix[2], d = matrix[3], tx = matrix[4], ty = matrix[5], originSplit = origin.split(" "), xOrigin = parseFloat(originSplit[0]) || 0, yOrigin = parseFloat(originSplit[1]) || 0, bounds, determinant, x, y;
    if (!originIsAbsolute) {
      bounds = _getBBox(target);
      xOrigin = bounds.x + (~originSplit[0].indexOf("%") ? xOrigin / 100 * bounds.width : xOrigin);
      yOrigin = bounds.y + (~(originSplit[1] || originSplit[0]).indexOf("%") ? yOrigin / 100 * bounds.height : yOrigin);
    } else if (matrix !== _identity2DMatrix && (determinant = a * d - b * c)) {
      x = xOrigin * (d / determinant) + yOrigin * (-c / determinant) + (c * ty - d * tx) / determinant;
      y = xOrigin * (-b / determinant) + yOrigin * (a / determinant) - (a * ty - b * tx) / determinant;
      xOrigin = x;
      yOrigin = y;
    }
    if (smooth || smooth !== false && cache.smooth) {
      tx = xOrigin - xOriginOld;
      ty = yOrigin - yOriginOld;
      cache.xOffset = xOffsetOld + (tx * a + ty * c) - tx;
      cache.yOffset = yOffsetOld + (tx * b + ty * d) - ty;
    } else {
      cache.xOffset = cache.yOffset = 0;
    }
    cache.xOrigin = xOrigin;
    cache.yOrigin = yOrigin;
    cache.smooth = !!smooth;
    cache.origin = origin;
    cache.originIsAbsolute = !!originIsAbsolute;
    target.style[_transformOriginProp] = "0px 0px";
    if (pluginToAddPropTweensTo) {
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOrigin", xOriginOld, xOrigin);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOrigin", yOriginOld, yOrigin);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOffset", xOffsetOld, cache.xOffset);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOffset", yOffsetOld, cache.yOffset);
    }
    target.setAttribute("data-svg-origin", xOrigin + " " + yOrigin);
  };
  var _parseTransform = function _parseTransform2(target, uncache) {
    var cache = target._gsap || new GSCache(target);
    if ("x" in cache && !uncache && !cache.uncache) {
      return cache;
    }
    var style = target.style, invertedScaleX = cache.scaleX < 0, px = "px", deg = "deg", cs = getComputedStyle(target), origin = _getComputedProperty(target, _transformOriginProp) || "0", x, y, z, scaleX, scaleY, rotation, rotationX, rotationY, skewX, skewY, perspective, xOrigin, yOrigin, matrix, angle, cos, sin, a, b, c, d, a12, a22, t1, t2, t3, a13, a23, a33, a42, a43, a32;
    x = y = z = rotation = rotationX = rotationY = skewX = skewY = perspective = 0;
    scaleX = scaleY = 1;
    cache.svg = !!(target.getCTM && _isSVG(target));
    if (cs.translate) {
      if (cs.translate !== "none" || cs.scale !== "none" || cs.rotate !== "none") {
        style[_transformProp] = (cs.translate !== "none" ? "translate3d(" + (cs.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (cs.rotate !== "none" ? "rotate(" + cs.rotate + ") " : "") + (cs.scale !== "none" ? "scale(" + cs.scale.split(" ").join(",") + ") " : "") + (cs[_transformProp] !== "none" ? cs[_transformProp] : "");
      }
      style.scale = style.rotate = style.translate = "none";
    }
    matrix = _getMatrix(target, cache.svg);
    if (cache.svg) {
      if (cache.uncache) {
        t2 = target.getBBox();
        origin = cache.xOrigin - t2.x + "px " + (cache.yOrigin - t2.y) + "px";
        t1 = "";
      } else {
        t1 = !uncache && target.getAttribute("data-svg-origin");
      }
      _applySVGOrigin(target, t1 || origin, !!t1 || cache.originIsAbsolute, cache.smooth !== false, matrix);
    }
    xOrigin = cache.xOrigin || 0;
    yOrigin = cache.yOrigin || 0;
    if (matrix !== _identity2DMatrix) {
      a = matrix[0];
      b = matrix[1];
      c = matrix[2];
      d = matrix[3];
      x = a12 = matrix[4];
      y = a22 = matrix[5];
      if (matrix.length === 6) {
        scaleX = Math.sqrt(a * a + b * b);
        scaleY = Math.sqrt(d * d + c * c);
        rotation = a || b ? _atan2(b, a) * _RAD2DEG : 0;
        skewX = c || d ? _atan2(c, d) * _RAD2DEG + rotation : 0;
        skewX && (scaleY *= Math.abs(Math.cos(skewX * _DEG2RAD)));
        if (cache.svg) {
          x -= xOrigin - (xOrigin * a + yOrigin * c);
          y -= yOrigin - (xOrigin * b + yOrigin * d);
        }
      } else {
        a32 = matrix[6];
        a42 = matrix[7];
        a13 = matrix[8];
        a23 = matrix[9];
        a33 = matrix[10];
        a43 = matrix[11];
        x = matrix[12];
        y = matrix[13];
        z = matrix[14];
        angle = _atan2(a32, a33);
        rotationX = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(-angle);
          sin = Math.sin(-angle);
          t1 = a12 * cos + a13 * sin;
          t2 = a22 * cos + a23 * sin;
          t3 = a32 * cos + a33 * sin;
          a13 = a12 * -sin + a13 * cos;
          a23 = a22 * -sin + a23 * cos;
          a33 = a32 * -sin + a33 * cos;
          a43 = a42 * -sin + a43 * cos;
          a12 = t1;
          a22 = t2;
          a32 = t3;
        }
        angle = _atan2(-c, a33);
        rotationY = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(-angle);
          sin = Math.sin(-angle);
          t1 = a * cos - a13 * sin;
          t2 = b * cos - a23 * sin;
          t3 = c * cos - a33 * sin;
          a43 = d * sin + a43 * cos;
          a = t1;
          b = t2;
          c = t3;
        }
        angle = _atan2(b, a);
        rotation = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(angle);
          sin = Math.sin(angle);
          t1 = a * cos + b * sin;
          t2 = a12 * cos + a22 * sin;
          b = b * cos - a * sin;
          a22 = a22 * cos - a12 * sin;
          a = t1;
          a12 = t2;
        }
        if (rotationX && Math.abs(rotationX) + Math.abs(rotation) > 359.9) {
          rotationX = rotation = 0;
          rotationY = 180 - rotationY;
        }
        scaleX = _round(Math.sqrt(a * a + b * b + c * c));
        scaleY = _round(Math.sqrt(a22 * a22 + a32 * a32));
        angle = _atan2(a12, a22);
        skewX = Math.abs(angle) > 2e-4 ? angle * _RAD2DEG : 0;
        perspective = a43 ? 1 / (a43 < 0 ? -a43 : a43) : 0;
      }
      if (cache.svg) {
        t1 = target.getAttribute("transform");
        cache.forceCSS = target.setAttribute("transform", "") || !_isNullTransform(_getComputedProperty(target, _transformProp));
        t1 && target.setAttribute("transform", t1);
      }
    }
    if (Math.abs(skewX) > 90 && Math.abs(skewX) < 270) {
      if (invertedScaleX) {
        scaleX *= -1;
        skewX += rotation <= 0 ? 180 : -180;
        rotation += rotation <= 0 ? 180 : -180;
      } else {
        scaleY *= -1;
        skewX += skewX <= 0 ? 180 : -180;
      }
    }
    uncache = uncache || cache.uncache;
    cache.x = x - ((cache.xPercent = x && (!uncache && cache.xPercent || (Math.round(target.offsetWidth / 2) === Math.round(-x) ? -50 : 0))) ? target.offsetWidth * cache.xPercent / 100 : 0) + px;
    cache.y = y - ((cache.yPercent = y && (!uncache && cache.yPercent || (Math.round(target.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? target.offsetHeight * cache.yPercent / 100 : 0) + px;
    cache.z = z + px;
    cache.scaleX = _round(scaleX);
    cache.scaleY = _round(scaleY);
    cache.rotation = _round(rotation) + deg;
    cache.rotationX = _round(rotationX) + deg;
    cache.rotationY = _round(rotationY) + deg;
    cache.skewX = skewX + deg;
    cache.skewY = skewY + deg;
    cache.transformPerspective = perspective + px;
    if (cache.zOrigin = parseFloat(origin.split(" ")[2]) || !uncache && cache.zOrigin || 0) {
      style[_transformOriginProp] = _firstTwoOnly(origin);
    }
    cache.xOffset = cache.yOffset = 0;
    cache.force3D = _config.force3D;
    cache.renderTransform = cache.svg ? _renderSVGTransforms : _supports3D ? _renderCSSTransforms : _renderNon3DTransforms;
    cache.uncache = 0;
    return cache;
  };
  var _firstTwoOnly = function _firstTwoOnly2(value) {
    return (value = value.split(" "))[0] + " " + value[1];
  };
  var _addPxTranslate = function _addPxTranslate2(target, start, value) {
    var unit = getUnit(start);
    return _round(parseFloat(start) + parseFloat(_convertToUnit(target, "x", value + "px", unit))) + unit;
  };
  var _renderNon3DTransforms = function _renderNon3DTransforms2(ratio, cache) {
    cache.z = "0px";
    cache.rotationY = cache.rotationX = "0deg";
    cache.force3D = 0;
    _renderCSSTransforms(ratio, cache);
  };
  var _zeroDeg = "0deg";
  var _zeroPx = "0px";
  var _endParenthesis = ") ";
  var _renderCSSTransforms = function _renderCSSTransforms2(ratio, cache) {
    var _ref = cache || this, xPercent = _ref.xPercent, yPercent = _ref.yPercent, x = _ref.x, y = _ref.y, z = _ref.z, rotation = _ref.rotation, rotationY = _ref.rotationY, rotationX = _ref.rotationX, skewX = _ref.skewX, skewY = _ref.skewY, scaleX = _ref.scaleX, scaleY = _ref.scaleY, transformPerspective = _ref.transformPerspective, force3D = _ref.force3D, target = _ref.target, zOrigin = _ref.zOrigin, transforms = "", use3D = force3D === "auto" && ratio && ratio !== 1 || force3D === true;
    if (zOrigin && (rotationX !== _zeroDeg || rotationY !== _zeroDeg)) {
      var angle = parseFloat(rotationY) * _DEG2RAD, a13 = Math.sin(angle), a33 = Math.cos(angle), cos;
      angle = parseFloat(rotationX) * _DEG2RAD;
      cos = Math.cos(angle);
      x = _addPxTranslate(target, x, a13 * cos * -zOrigin);
      y = _addPxTranslate(target, y, -Math.sin(angle) * -zOrigin);
      z = _addPxTranslate(target, z, a33 * cos * -zOrigin + zOrigin);
    }
    if (transformPerspective !== _zeroPx) {
      transforms += "perspective(" + transformPerspective + _endParenthesis;
    }
    if (xPercent || yPercent) {
      transforms += "translate(" + xPercent + "%, " + yPercent + "%) ";
    }
    if (use3D || x !== _zeroPx || y !== _zeroPx || z !== _zeroPx) {
      transforms += z !== _zeroPx || use3D ? "translate3d(" + x + ", " + y + ", " + z + ") " : "translate(" + x + ", " + y + _endParenthesis;
    }
    if (rotation !== _zeroDeg) {
      transforms += "rotate(" + rotation + _endParenthesis;
    }
    if (rotationY !== _zeroDeg) {
      transforms += "rotateY(" + rotationY + _endParenthesis;
    }
    if (rotationX !== _zeroDeg) {
      transforms += "rotateX(" + rotationX + _endParenthesis;
    }
    if (skewX !== _zeroDeg || skewY !== _zeroDeg) {
      transforms += "skew(" + skewX + ", " + skewY + _endParenthesis;
    }
    if (scaleX !== 1 || scaleY !== 1) {
      transforms += "scale(" + scaleX + ", " + scaleY + _endParenthesis;
    }
    target.style[_transformProp] = transforms || "translate(0, 0)";
  };
  var _renderSVGTransforms = function _renderSVGTransforms2(ratio, cache) {
    var _ref2 = cache || this, xPercent = _ref2.xPercent, yPercent = _ref2.yPercent, x = _ref2.x, y = _ref2.y, rotation = _ref2.rotation, skewX = _ref2.skewX, skewY = _ref2.skewY, scaleX = _ref2.scaleX, scaleY = _ref2.scaleY, target = _ref2.target, xOrigin = _ref2.xOrigin, yOrigin = _ref2.yOrigin, xOffset = _ref2.xOffset, yOffset = _ref2.yOffset, forceCSS = _ref2.forceCSS, tx = parseFloat(x), ty = parseFloat(y), a11, a21, a12, a22, temp;
    rotation = parseFloat(rotation);
    skewX = parseFloat(skewX);
    skewY = parseFloat(skewY);
    if (skewY) {
      skewY = parseFloat(skewY);
      skewX += skewY;
      rotation += skewY;
    }
    if (rotation || skewX) {
      rotation *= _DEG2RAD;
      skewX *= _DEG2RAD;
      a11 = Math.cos(rotation) * scaleX;
      a21 = Math.sin(rotation) * scaleX;
      a12 = Math.sin(rotation - skewX) * -scaleY;
      a22 = Math.cos(rotation - skewX) * scaleY;
      if (skewX) {
        skewY *= _DEG2RAD;
        temp = Math.tan(skewX - skewY);
        temp = Math.sqrt(1 + temp * temp);
        a12 *= temp;
        a22 *= temp;
        if (skewY) {
          temp = Math.tan(skewY);
          temp = Math.sqrt(1 + temp * temp);
          a11 *= temp;
          a21 *= temp;
        }
      }
      a11 = _round(a11);
      a21 = _round(a21);
      a12 = _round(a12);
      a22 = _round(a22);
    } else {
      a11 = scaleX;
      a22 = scaleY;
      a21 = a12 = 0;
    }
    if (tx && !~(x + "").indexOf("px") || ty && !~(y + "").indexOf("px")) {
      tx = _convertToUnit(target, "x", x, "px");
      ty = _convertToUnit(target, "y", y, "px");
    }
    if (xOrigin || yOrigin || xOffset || yOffset) {
      tx = _round(tx + xOrigin - (xOrigin * a11 + yOrigin * a12) + xOffset);
      ty = _round(ty + yOrigin - (xOrigin * a21 + yOrigin * a22) + yOffset);
    }
    if (xPercent || yPercent) {
      temp = target.getBBox();
      tx = _round(tx + xPercent / 100 * temp.width);
      ty = _round(ty + yPercent / 100 * temp.height);
    }
    temp = "matrix(" + a11 + "," + a21 + "," + a12 + "," + a22 + "," + tx + "," + ty + ")";
    target.setAttribute("transform", temp);
    forceCSS && (target.style[_transformProp] = temp);
  };
  var _addRotationalPropTween = function _addRotationalPropTween2(plugin, target, property, startNum, endValue) {
    var cap = 360, isString = _isString(endValue), endNum = parseFloat(endValue) * (isString && ~endValue.indexOf("rad") ? _RAD2DEG : 1), change = endNum - startNum, finalValue = startNum + change + "deg", direction, pt;
    if (isString) {
      direction = endValue.split("_")[1];
      if (direction === "short") {
        change %= cap;
        if (change !== change % (cap / 2)) {
          change += change < 0 ? cap : -cap;
        }
      }
      if (direction === "cw" && change < 0) {
        change = (change + cap * _bigNum2) % cap - ~~(change / cap) * cap;
      } else if (direction === "ccw" && change > 0) {
        change = (change - cap * _bigNum2) % cap - ~~(change / cap) * cap;
      }
    }
    plugin._pt = pt = new PropTween(plugin._pt, target, property, startNum, change, _renderPropWithEnd);
    pt.e = finalValue;
    pt.u = "deg";
    plugin._props.push(property);
    return pt;
  };
  var _assign = function _assign2(target, source) {
    for (var p in source) {
      target[p] = source[p];
    }
    return target;
  };
  var _addRawTransformPTs = function _addRawTransformPTs2(plugin, transforms, target) {
    var startCache = _assign({}, target._gsap), exclude = "perspective,force3D,transformOrigin,svgOrigin", style = target.style, endCache, p, startValue, endValue, startNum, endNum, startUnit, endUnit;
    if (startCache.svg) {
      startValue = target.getAttribute("transform");
      target.setAttribute("transform", "");
      style[_transformProp] = transforms;
      endCache = _parseTransform(target, 1);
      _removeProperty(target, _transformProp);
      target.setAttribute("transform", startValue);
    } else {
      startValue = getComputedStyle(target)[_transformProp];
      style[_transformProp] = transforms;
      endCache = _parseTransform(target, 1);
      style[_transformProp] = startValue;
    }
    for (p in _transformProps) {
      startValue = startCache[p];
      endValue = endCache[p];
      if (startValue !== endValue && exclude.indexOf(p) < 0) {
        startUnit = getUnit(startValue);
        endUnit = getUnit(endValue);
        startNum = startUnit !== endUnit ? _convertToUnit(target, p, startValue, endUnit) : parseFloat(startValue);
        endNum = parseFloat(endValue);
        plugin._pt = new PropTween(plugin._pt, endCache, p, startNum, endNum - startNum, _renderCSSProp);
        plugin._pt.u = endUnit || 0;
        plugin._props.push(p);
      }
    }
    _assign(endCache, startCache);
  };
  _forEachName("padding,margin,Width,Radius", function(name, index) {
    var t = "Top", r = "Right", b = "Bottom", l = "Left", props = (index < 3 ? [t, r, b, l] : [t + l, t + r, b + r, b + l]).map(function(side) {
      return index < 2 ? name + side : "border" + side + name;
    });
    _specialProps[index > 1 ? "border" + name : name] = function(plugin, target, property, endValue, tween) {
      var a, vars;
      if (arguments.length < 4) {
        a = props.map(function(prop) {
          return _get(plugin, prop, property);
        });
        vars = a.join(" ");
        return vars.split(a[0]).length === 5 ? a[0] : vars;
      }
      a = (endValue + "").split(" ");
      vars = {};
      props.forEach(function(prop, i) {
        return vars[prop] = a[i] = a[i] || a[(i - 1) / 2 | 0];
      });
      plugin.init(target, vars, tween);
    };
  });
  var CSSPlugin = {
    name: "css",
    register: _initCore,
    targetTest: function targetTest(target) {
      return target.style && target.nodeType;
    },
    init: function init3(target, vars, tween, index, targets) {
      var props = this._props, style = target.style, startAt = tween.vars.startAt, startValue, endValue, endNum, startNum, type, specialProp, p, startUnit, endUnit, relative, isTransformRelated, transformPropTween, cache, smooth, hasPriority, inlineProps, finalTransformValue;
      _pluginInitted || _initCore();
      this.styles = this.styles || _getStyleSaver(target);
      inlineProps = this.styles.props;
      this.tween = tween;
      for (p in vars) {
        if (p === "autoRound") {
          continue;
        }
        endValue = vars[p];
        if (_plugins[p] && _checkPlugin(p, vars, tween, index, target, targets)) {
          continue;
        }
        type = typeof endValue;
        specialProp = _specialProps[p];
        if (type === "function") {
          endValue = endValue.call(tween, index, target, targets);
          type = typeof endValue;
        }
        if (type === "string" && ~endValue.indexOf("random(")) {
          endValue = _replaceRandom(endValue);
        }
        if (specialProp) {
          specialProp(this, target, p, endValue, tween) && (hasPriority = 1);
        } else if (p.substr(0, 2) === "--") {
          startValue = (getComputedStyle(target).getPropertyValue(p) + "").trim();
          endValue += "";
          _colorExp.lastIndex = 0;
          if (!_colorExp.test(startValue)) {
            startUnit = getUnit(startValue);
            endUnit = getUnit(endValue);
            endUnit ? startUnit !== endUnit && (startValue = _convertToUnit(target, p, startValue, endUnit) + endUnit) : startUnit && (endValue += startUnit);
          }
          this.add(style, "setProperty", startValue, endValue, index, targets, 0, 0, p);
          props.push(p);
          inlineProps.push(p, 0, style[p]);
        } else if (type !== "undefined") {
          if (startAt && p in startAt) {
            startValue = typeof startAt[p] === "function" ? startAt[p].call(tween, index, target, targets) : startAt[p];
            _isString(startValue) && ~startValue.indexOf("random(") && (startValue = _replaceRandom(startValue));
            getUnit(startValue + "") || startValue === "auto" || (startValue += _config.units[p] || getUnit(_get(target, p)) || "");
            (startValue + "").charAt(1) === "=" && (startValue = _get(target, p));
          } else {
            startValue = _get(target, p);
          }
          startNum = parseFloat(startValue);
          relative = type === "string" && endValue.charAt(1) === "=" && endValue.substr(0, 2);
          relative && (endValue = endValue.substr(2));
          endNum = parseFloat(endValue);
          if (p in _propertyAliases) {
            if (p === "autoAlpha") {
              if (startNum === 1 && _get(target, "visibility") === "hidden" && endNum) {
                startNum = 0;
              }
              inlineProps.push("visibility", 0, style.visibility);
              _addNonTweeningPT(this, style, "visibility", startNum ? "inherit" : "hidden", endNum ? "inherit" : "hidden", !endNum);
            }
            if (p !== "scale" && p !== "transform") {
              p = _propertyAliases[p];
              ~p.indexOf(",") && (p = p.split(",")[0]);
            }
          }
          isTransformRelated = p in _transformProps;
          if (isTransformRelated) {
            this.styles.save(p);
            finalTransformValue = endValue;
            if (type === "string" && endValue.substring(0, 6) === "var(--") {
              endValue = _getComputedProperty(target, endValue.substring(4, endValue.indexOf(")")));
              if (endValue.substring(0, 5) === "calc(") {
                var origPerspective = target.style.perspective;
                target.style.perspective = endValue;
                endValue = _getComputedProperty(target, "perspective");
                origPerspective ? target.style.perspective = origPerspective : _removeProperty(target, "perspective");
              }
              endNum = parseFloat(endValue);
            }
            if (!transformPropTween) {
              cache = target._gsap;
              cache.renderTransform && !vars.parseTransform || _parseTransform(target, vars.parseTransform);
              smooth = vars.smoothOrigin !== false && cache.smooth;
              transformPropTween = this._pt = new PropTween(this._pt, style, _transformProp, 0, 1, cache.renderTransform, cache, 0, -1);
              transformPropTween.dep = 1;
            }
            if (p === "scale") {
              this._pt = new PropTween(this._pt, cache, "scaleY", cache.scaleY, (relative ? _parseRelative(cache.scaleY, relative + endNum) : endNum) - cache.scaleY || 0, _renderCSSProp);
              this._pt.u = 0;
              props.push("scaleY", p);
              p += "X";
            } else if (p === "transformOrigin") {
              inlineProps.push(_transformOriginProp, 0, style[_transformOriginProp]);
              endValue = _convertKeywordsToPercentages(endValue);
              if (cache.svg) {
                _applySVGOrigin(target, endValue, 0, smooth, 0, this);
              } else {
                endUnit = parseFloat(endValue.split(" ")[2]) || 0;
                endUnit !== cache.zOrigin && _addNonTweeningPT(this, cache, "zOrigin", cache.zOrigin, endUnit);
                _addNonTweeningPT(this, style, p, _firstTwoOnly(startValue), _firstTwoOnly(endValue));
              }
              continue;
            } else if (p === "svgOrigin") {
              _applySVGOrigin(target, endValue, 1, smooth, 0, this);
              continue;
            } else if (p in _rotationalProperties) {
              _addRotationalPropTween(this, cache, p, startNum, relative ? _parseRelative(startNum, relative + endValue) : endValue);
              continue;
            } else if (p === "smoothOrigin") {
              _addNonTweeningPT(this, cache, "smooth", cache.smooth, endValue);
              continue;
            } else if (p === "force3D") {
              cache[p] = endValue;
              continue;
            } else if (p === "transform") {
              _addRawTransformPTs(this, endValue, target);
              continue;
            }
          } else if (!(p in style)) {
            p = _checkPropPrefix(p) || p;
          }
          if (isTransformRelated || (endNum || endNum === 0) && (startNum || startNum === 0) && !_complexExp.test(endValue) && p in style) {
            startUnit = (startValue + "").substr((startNum + "").length);
            endNum || (endNum = 0);
            endUnit = getUnit(endValue) || (p in _config.units ? _config.units[p] : startUnit);
            startUnit !== endUnit && (startNum = _convertToUnit(target, p, startValue, endUnit));
            this._pt = new PropTween(this._pt, isTransformRelated ? cache : style, p, startNum, (relative ? _parseRelative(startNum, relative + endNum) : endNum) - startNum, !isTransformRelated && (endUnit === "px" || p === "zIndex") && vars.autoRound !== false ? _renderRoundedCSSProp : _renderCSSProp);
            this._pt.u = endUnit || 0;
            if (isTransformRelated && finalTransformValue !== endValue) {
              this._pt.b = startValue;
              this._pt.e = finalTransformValue;
              this._pt.r = _renderCSSPropWithBeginningAndEnd;
            } else if (startUnit !== endUnit && endUnit !== "%") {
              this._pt.b = startValue;
              this._pt.r = _renderCSSPropWithBeginning;
            }
          } else if (!(p in style)) {
            if (p in target) {
              this.add(target, p, startValue || target[p], relative ? relative + endValue : endValue, index, targets);
            } else if (p !== "parseTransform") {
              _missingPlugin(p, endValue);
              continue;
            }
          } else {
            _tweenComplexCSSString.call(this, target, p, startValue, relative ? relative + endValue : endValue);
          }
          isTransformRelated || (p in style ? inlineProps.push(p, 0, style[p]) : typeof target[p] === "function" ? inlineProps.push(p, 2, target[p]()) : inlineProps.push(p, 1, startValue || target[p]));
          props.push(p);
        }
      }
      hasPriority && _sortPropTweensByPriority(this);
    },
    render: function render2(ratio, data) {
      if (data.tween._time || !_reverting2()) {
        var pt = data._pt;
        while (pt) {
          pt.r(ratio, pt.d);
          pt = pt._next;
        }
      } else {
        data.styles.revert();
      }
    },
    get: _get,
    aliases: _propertyAliases,
    getSetter: function getSetter(target, property, plugin) {
      var p = _propertyAliases[property];
      p && p.indexOf(",") < 0 && (property = p);
      return property in _transformProps && property !== _transformOriginProp && (target._gsap.x || _get(target, "x")) ? plugin && _recentSetterPlugin === plugin ? property === "scale" ? _setterScale : _setterTransform : (_recentSetterPlugin = plugin || {}) && (property === "scale" ? _setterScaleWithRender : _setterTransformWithRender) : target.style && !_isUndefined(target.style[property]) ? _setterCSSStyle : ~property.indexOf("-") ? _setterCSSProp : _getSetter(target, property);
    },
    core: {
      _removeProperty,
      _getMatrix
    }
  };
  gsap.utils.checkPrefix = _checkPropPrefix;
  gsap.core.getStyleSaver = _getStyleSaver;
  (function(positionAndScale, rotation, others, aliases) {
    var all = _forEachName(positionAndScale + "," + rotation + "," + others, function(name) {
      _transformProps[name] = 1;
    });
    _forEachName(rotation, function(name) {
      _config.units[name] = "deg";
      _rotationalProperties[name] = 1;
    });
    _propertyAliases[all[13]] = positionAndScale + "," + rotation;
    _forEachName(aliases, function(name) {
      var split = name.split(":");
      _propertyAliases[split[1]] = all[split[0]];
    });
  })("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
  _forEachName("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(name) {
    _config.units[name] = "px";
  });
  gsap.registerPlugin(CSSPlugin);

  // ../node_modules/gsap/index.js
  var gsapWithCSS = gsap.registerPlugin(CSSPlugin) || gsap;
  var TweenMaxWithCSS = gsapWithCSS.core.Tween;

  // src/ui/albumModal.ts
  var ERA_ORDER = [
    "ancient",
    "nara_heian",
    "kamakura_muromachi",
    "sengoku_edo",
    "meiji"
  ];
  var AlbumModalController = class {
    root;
    collection;
    missionStore;
    studyModal;
    onSelectSfx;
    onTitleChange;
    open = false;
    activeTab = "cards";
    latestSnap = null;
    // Tab 1: 集めた札 filters & detail state
    eraFilter = "all";
    kindFilter = "all";
    categoryFilter = "all";
    cardStatusFilter = "all";
    focusedCardId = null;
    detailHistory = [];
    // Tab 2: 歴史のつながり filters
    connSectionFilter = "all";
    connStatusFilter = "all";
    constructor(container, collection, missionStore, studyModal, onSelectSfx, onTitleChange) {
      this.root = container;
      this.collection = collection;
      this.missionStore = missionStore;
      this.studyModal = studyModal;
      this.onSelectSfx = onSelectSfx;
      this.onTitleChange = onTitleChange;
    }
    isOpen() {
      return this.open;
    }
    show(tab = "cards", snap3) {
      this.open = true;
      this.activeTab = tab;
      this.focusedCardId = null;
      this.detailHistory = [];
      if (snap3) {
        this.latestSnap = snap3;
      }
      this.render();
    }
    updateSnapshot(snap3) {
      this.latestSnap = snap3;
      if (this.open && !this.focusedCardId) {
        this.render();
      }
    }
    hide() {
      this.open = false;
      this.focusedCardId = null;
      this.detailHistory = [];
      this.root.innerHTML = "";
      this.root.classList.remove("is-open");
    }
    render() {
      if (!this.open) return;
      this.root.classList.add("is-open");
      const totalCards = CARD_MASTER.length;
      const obtainedCards = this.collection.getCount();
      const stats = this.missionStore.getStats();
      const achievedCombos = SPECIAL_CONNECTION_COMBOS.filter(
        (cb) => (stats.specialComboCounts[cb.id] ?? 0) > 0
      ).length;
      const achievedThemes = HISTORICAL_THEMES.filter(
        (t) => (stats.themeIdCounts[t.id] ?? 0) > 0
      ).length;
      const totalConnectionsUnlocked = achievedCombos + achievedThemes;
      const totalConnectionsCatalog = SPECIAL_CONNECTION_COMBOS.length + HISTORICAL_THEMES.length;
      const unlockedLongTerm = this.missionStore.getUnlockedCount();
      const totalLongTerm = LONG_TERM_MISSIONS.length;
      let bodyHtml = "";
      if (this.focusedCardId && CARD_BY_ID[this.focusedCardId]) {
        bodyHtml = this.renderCardDetailOverlay(this.focusedCardId);
      } else if (this.activeTab === "cards") {
        bodyHtml = this.renderCardsTab();
      } else if (this.activeTab === "connections") {
        bodyHtml = this.renderConnectionsTab();
      } else {
        bodyHtml = this.renderMissionsTab();
      }
      this.root.innerHTML = `
      <div class="modal-backdrop" data-album-action="close"></div>
      <div class="study-modal-panel is-album-modal" role="dialog" aria-modal="true" aria-label="歴史手帖（アルバム）">
        <div class="album-top-banner">
          <div class="album-title-group">
            <span class="album-seal" aria-hidden="true">帖</span>
            <div>
              <h2 class="album-heading">歴史手帖（アルバム）</h2>
              <p class="album-subtitle">集めた歴史札・達成した歴史のつながり・ミッションの記録をいつでも見返せます</p>
            </div>
          </div>
          <button type="button" class="btn-icon-close" data-album-action="close" aria-label="閉じる">✕</button>
        </div>

        <div class="study-modal-header is-album-header">
          <div class="study-modal-tabs album-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "cards" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "cards" ? "is-active" : ""}"
              data-album-tab="cards"
            >🎴 集めた札 (${obtainedCards}/${totalCards})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "connections" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "connections" ? "is-active" : ""}"
              data-album-tab="connections"
            >🔗 歴史のつながり (${totalConnectionsUnlocked}/${totalConnectionsCatalog})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "missions" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "missions" ? "is-active" : ""}"
              data-album-tab="missions"
            >🎯 ミッション記録 (${unlockedLongTerm}/${totalLongTerm})</button>
          </div>
        </div>

        <div class="study-modal-body album-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;
      this.bindEvents();
    }
    renderCardDetailOverlay(cardId) {
      const canGoPrev = this.detailHistory.length > 1;
      const detailHtml = this.studyModal.renderDetailView(cardId, false, false);
      return `
      <div class="album-detail-wrap">
        <div class="detail-nav-bar album-detail-nav">
          <button type="button" class="btn-secondary-sm" data-album-action="back-to-list">← 歴史手帖にもどる</button>
          ${canGoPrev ? '<button type="button" class="btn-secondary-sm" data-album-action="detail-prev">← 前の札へ</button>' : ""}
        </div>
        ${detailHtml}
      </div>
    `;
    }
    renderCardsTab() {
      const total = CARD_MASTER.length;
      const obtained = this.collection.getCount();
      const pct = total > 0 ? Math.round(obtained / total * 100) : 0;
      const figureCards = CARD_MASTER.filter((c) => c.kind === "figure");
      const relatedCards = CARD_MASTER.filter((c) => c.kind === "related");
      const obtainedFigures = figureCards.filter((c) => this.collection.isDiscovered(c.id)).length;
      const obtainedRelated = relatedCards.filter((c) => this.collection.isDiscovered(c.id)).length;
      const eraBtns = [
        { id: "all", label: "全時代" },
        { id: "ancient", label: "古代" },
        { id: "nara_heian", label: "奈良・平安" },
        { id: "kamakura_muromachi", label: "鎌倉・室町" },
        { id: "sengoku_edo", label: "戦国・江戸" },
        { id: "meiji", label: "開国・明治" }
      ];
      const filtered = CARD_MASTER.filter((c) => {
        if (this.eraFilter !== "all" && c.era !== this.eraFilter) return false;
        if (this.kindFilter === "elementary" && (c.kind !== "figure" || c.curriculumTier !== "elementary")) {
          return false;
        }
        if (this.kindFilter === "extension" && (c.kind !== "figure" || c.curriculumTier !== "extension")) {
          return false;
        }
        if (this.kindFilter === "related") {
          if (c.kind !== "related") return false;
          if (this.categoryFilter !== "all" && c.category !== this.categoryFilter) return false;
        }
        const isDisc = this.collection.isDiscovered(c.id);
        if (this.cardStatusFilter === "unlocked" && !isDisc) return false;
        if (this.cardStatusFilter === "locked" && isDisc) return false;
        return true;
      });
      const filteredUnlocked = filtered.filter((c) => this.collection.isDiscovered(c.id)).length;
      const elemCount = figureCards.filter((c) => c.curriculumTier === "elementary").length;
      const extCount = figureCards.filter((c) => c.curriculumTier === "extension").length;
      const relCount = relatedCards.length;
      const catBtnsHtml = this.kindFilter === "related" ? `
          <div class="filter-row">
            <button type="button" class="filter-chip ${this.categoryFilter === "all" ? "is-active" : ""}" data-album-cat="all">全7分類 (${relCount})</button>
            ${Object.values(CATEGORIES).map(
        (cat) => `<button type="button" class="filter-chip ${this.categoryFilter === cat.id ? "is-active" : ""}" data-album-cat="${cat.id}">${cat.icon} ${cat.name}</button>`
      ).join("")}
          </div>
        ` : "";
      const cardsHtml = filtered.length === 0 ? `
          <div class="album-empty-state">
            <p>この条件に当てはまる札はまだありません。</p>
            <small>対局で札を引いたり役をつくったりすると、自動で歴史手帖に登録されます！</small>
          </div>
        ` : `
          <div class="codex-grid album-codex-grid">
            ${filtered.map((c) => {
        const discovered = this.collection.isDiscovered(c.id);
        const era = ERAS[c.era];
        const cat = c.category ? CATEGORIES[c.category] : null;
        const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
        const tier = c.curriculumTier ? CURRICULUM_TIERS[c.curriculumTier] : null;
        if (!discovered) {
          return `
                    <div class="codex-tile is-silhouette album-locked-tile" title="対局で手に入れると解放されます">
                      <div class="codex-art-wrap">
                        <img src="${c.imagePath}" alt="未獲得の札" loading="lazy" />
                        <span class="silhouette-q">？</span>
                      </div>
                      <div class="codex-tile-name">？？？</div>
                      <div class="codex-tile-meta">${era.shortName}・【${attr.shortLabel}】${tier ? tier.shortLabel : cat?.name ?? "歴史"}</div>
                    </div>
                  `;
        }
        return `
                  <button type="button" class="codex-tile ${c.kind === "figure" ? "is-figure" : "is-related"}" data-album-open-card="${c.id}">
                    <div class="codex-art-wrap">
                      <img src="${c.imagePath}" alt="${c.name}" loading="lazy" />
                      <span class="codex-era-pill" style="background:${era.badgeBg}">${era.shortName}</span>
                      <span class="codex-attr-pill attr-${attr.id}">${attr.shortLabel}</span>
                    </div>
                    <div class="codex-tile-name">${c.name}</div>
                    <div class="codex-tile-meta">${c.kind === "figure" ? tier ? `★ ${tier.shortLabel}` : "★ 人物札" : `${cat?.icon ?? ""} ${cat?.name ?? ""}`}</div>
                  </button>
                `;
      }).join("")}
          </div>
        `;
      return `
      <div class="collection-progress-bar album-progress-card">
        <div class="collection-progress-text">
          <span>🎴 歴史札コレクション達成度</span>
          <strong>${obtained} / ${total}枚（${pct}%）</strong>
        </div>
        <div class="collection-track">
          <div class="collection-fill" style="width:${pct}%"></div>
        </div>
        <div class="album-breakdown-row">
          <span class="album-stat-pill">★ 人物札：<strong>${obtainedFigures}</strong> / ${figureCards.length}枚</span>
          <span class="album-stat-pill">📜 関連札：<strong>${obtainedRelated}</strong> / ${relatedCards.length}枚</span>
          <span class="album-stat-pill is-hint">集めた札をタップすると詳しい解説・つながりが見られます</span>
        </div>
      </div>

      <div class="study-filters album-filters">
        <div class="filter-row">
          ${eraBtns.map(
        (b) => `<button type="button" class="filter-chip ${this.eraFilter === b.id ? "is-active" : ""}" data-album-era="${b.id}">${b.label}</button>`
      ).join("")}
        </div>
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.kindFilter === "all" ? "is-active" : ""}" data-album-kind="all">すべて (${total})</button>
          <button type="button" class="filter-chip ${this.kindFilter === "elementary" ? "is-active" : ""}" data-album-kind="elementary">小学校必須 (${elemCount})</button>
          <button type="button" class="filter-chip ${this.kindFilter === "extension" ? "is-active" : ""}" data-album-kind="extension">発展・教科書 (${extCount})</button>
          <button type="button" class="filter-chip ${this.kindFilter === "related" ? "is-active" : ""}" data-album-kind="related">関連札 (${relCount})</button>
        </div>
        ${catBtnsHtml}
        <div class="filter-row album-status-filter-row">
          <span class="album-filter-label">表示：</span>
          <button type="button" class="filter-chip ${this.cardStatusFilter === "all" ? "is-active" : ""}" data-album-card-status="all">すべて表示 (${filtered.length})</button>
          <button type="button" class="filter-chip ${this.cardStatusFilter === "unlocked" ? "is-active" : ""}" data-album-card-status="unlocked">集めた札のみ (${filteredUnlocked})</button>
          <button type="button" class="filter-chip ${this.cardStatusFilter === "locked" ? "is-active" : ""}" data-album-card-status="locked">未獲得のみ (${filtered.length - filteredUnlocked})</button>
        </div>
      </div>

      ${cardsHtml}
    `;
    }
    renderConnectionsTab() {
      const stats = this.missionStore.getStats();
      const comboTotal = SPECIAL_CONNECTION_COMBOS.length;
      const comboAchieved = SPECIAL_CONNECTION_COMBOS.filter(
        (cb) => (stats.specialComboCounts[cb.id] ?? 0) > 0
      ).length;
      const themeTotal = HISTORICAL_THEMES.length;
      const themeAchieved = HISTORICAL_THEMES.filter(
        (t) => (stats.themeIdCounts[t.id] ?? 0) > 0
      ).length;
      const directPairsEntries = Object.entries(stats.directLinkPairCounts).filter(([key, cnt]) => cnt > 0 && key.includes("|")).sort((a, b) => b[1] - a[1]);
      const comboPct = comboTotal > 0 ? Math.round(comboAchieved / comboTotal * 100) : 0;
      const themePct = themeTotal > 0 ? Math.round(themeAchieved / themeTotal * 100) : 0;
      const filteredCombos = SPECIAL_CONNECTION_COMBOS.filter((cb) => {
        if (this.connStatusFilter === "achieved") {
          return (stats.specialComboCounts[cb.id] ?? 0) > 0;
        }
        return true;
      });
      const combosHtml = this.connSectionFilter === "all" || this.connSectionFilter === "combos" ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>✨ 専用つながりコンボ（全${comboTotal}種）</h3>
              <span class="mission-summary-badge">達成 ${comboAchieved} / ${comboTotal}種（${comboPct}%）</span>
            </div>
            <p class="album-section-desc">時代や分野をこえて結びつく特別な歴史コンボです。両グループから1枚ずつそろえて役を出すと記録されます。</p>
            ${filteredCombos.length === 0 ? '<div class="album-empty-state is-compact"><p>まだ達成した専用コンボがありません。</p><small>対局で関連する2つのグループの札を組み合わせてみよう！</small></div>' : `
                  <div class="album-combo-grid">
                    ${filteredCombos.map((cb) => {
        const count = stats.specialComboCounts[cb.id] ?? 0;
        const achieved = count > 0;
        const renderGroupChips = (ids) => ids.slice(0, 4).map((id) => {
          const card = CARD_BY_ID[id];
          if (!card) return "";
          const disc = this.collection.isDiscovered(id);
          if (disc) {
            return `<button type="button" class="album-mini-card-chip is-unlocked" data-album-open-card="${id}">${card.name}</button>`;
          }
          return `<span class="album-mini-card-chip is-locked">${card.name}</span>`;
        }).join("");
        return `
                          <article class="album-conn-card ${achieved ? "is-achieved" : "is-unachieved"}">
                            <div class="album-conn-top">
                              <div class="album-conn-title-wrap">
                                <span class="album-era-tag">${cb.eraHint}</span>
                                <strong class="album-conn-title">${cb.name}</strong>
                              </div>
                              <div class="album-conn-badges">
                                <span class="detail-combo-pts">+${cb.points}点〜</span>
                                ${achieved ? `<span class="album-achieved-pill">達成 ${count}回</span>` : '<span class="album-locked-pill">未達成</span>'}
                              </div>
                            </div>
                            <div class="album-combo-formula">
                              <div><strong>【${cb.groupALabel}】</strong>${renderGroupChips(cb.groupAIds)}</div>
                              <div><strong>【${cb.groupBLabel}】</strong>${renderGroupChips(cb.groupBIds)}</div>
                            </div>
                            <p class="album-conn-desc">${cb.description}</p>
                            <p class="album-conn-note">💡 ${cb.causalityNote}</p>
                            ${achieved ? '<span class="wafuu-mini-hanko album-hanko">達成</span>' : ""}
                          </article>
                        `;
      }).join("")}
                  </div>
                `}
          </section>
        ` : "";
      const filteredThemes = HISTORICAL_THEMES.filter((t) => {
        if (this.connStatusFilter === "achieved") {
          return (stats.themeIdCounts[t.id] ?? 0) > 0;
        }
        return true;
      });
      const themesHtml = this.connSectionFilter === "all" || this.connSectionFilter === "themes" ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>📜 歴史テーマのつながり役（全${themeTotal}種）</h3>
              <span class="mission-summary-badge">達成 ${themeAchieved} / ${themeTotal}種（${themePct}%）</span>
            </div>
            <p class="album-section-desc">同じ歴史テーマに属する札を2〜5枚そろえて「歴史のつながり」役を出すと達成記録が残ります。</p>
            ${filteredThemes.length === 0 ? '<div class="album-empty-state is-compact"><p>まだ達成した歴史テーマがありません。</p><small>同じテーマの札を2枚以上そろえて役を出してみよう！</small></div>' : `
                  <div class="album-theme-grid">
                    ${filteredThemes.map((t) => {
        const count = stats.themeIdCounts[t.id] ?? 0;
        const achieved = count > 0;
        const sampleChips = t.cardIds.slice(0, 5).map((id) => {
          const c = CARD_BY_ID[id];
          if (!c) return "";
          const disc = this.collection.isDiscovered(id);
          return disc ? `<button type="button" class="album-mini-card-chip is-unlocked" data-album-open-card="${id}">${c.name}</button>` : `<span class="album-mini-card-chip is-locked">${c.name}</span>`;
        }).join("");
        const extraCount = Math.max(0, t.cardIds.length - 5);
        return `
                          <article class="album-theme-card ${achieved ? "is-achieved" : "is-unachieved"}">
                            <div class="album-conn-top">
                              <div class="album-conn-title-wrap">
                                <span class="album-era-tag">${t.eraHint}</span>
                                <strong class="album-conn-title">${t.name}</strong>
                              </div>
                              ${achieved ? `<span class="album-achieved-pill">達成 ${count}回</span>` : '<span class="album-locked-pill">未達成</span>'}
                            </div>
                            <p class="album-conn-desc">${t.description}</p>
                            <div class="album-theme-chips">
                              ${sampleChips}
                              ${extraCount > 0 ? `<span class="album-extra-chip">ほか${extraCount}枚</span>` : ""}
                            </div>
                          </article>
                        `;
      }).join("")}
                  </div>
                `}
          </section>
        ` : "";
      const directHtml = this.connSectionFilter === "all" || this.connSectionFilter === "direct" ? `
          <section class="album-section">
            <div class="album-section-head">
              <h3>🔗 史実の直接リンク記録</h3>
              <span class="mission-summary-badge">発見 ${directPairsEntries.length}組 ｜ 累計発動 ${stats.directLinkYakuCount}回</span>
            </div>
            <p class="album-section-desc">人物とゆかりの出来事・建造物・作品など、歴史上で直接むすびついた札どうしをそろえると「史実の直接リンク」が記録されます。</p>
            ${directPairsEntries.length === 0 ? `
                  <div class="album-empty-state is-compact">
                    <p>まだ史実の直接リンクが記録されていません。</p>
                    <small>例：「織田信長 ↔ 安土城」「紫式部 ↔ 源氏物語」「坂本龍馬 ↔ 薩長同盟」などを一緒に役にしてみよう！</small>
                  </div>
                ` : `
                  <div class="album-direct-grid">
                    ${directPairsEntries.map(([pairKey, count]) => {
        const [idA, idB] = pairKey.split("|");
        const cardA = CARD_BY_ID[idA];
        const cardB = CARD_BY_ID[idB];
        if (!cardA || !cardB) return "";
        return `
                          <div class="album-direct-card">
                            <button type="button" class="album-direct-node" data-album-open-card="${cardA.id}">
                              <img src="${cardA.imagePath}" alt="${cardA.name}" loading="lazy" />
                              <span>${cardA.name}</span>
                            </button>
                            <div class="album-direct-bridge">
                              <span class="album-direct-arrow">↔</span>
                              <small>${count}回</small>
                            </div>
                            <button type="button" class="album-direct-node" data-album-open-card="${cardB.id}">
                              <img src="${cardB.imagePath}" alt="${cardB.name}" loading="lazy" />
                              <span>${cardB.name}</span>
                            </button>
                          </div>
                        `;
      }).join("")}
                  </div>
                `}
          </section>
        ` : "";
      return `
      <div class="album-conn-summary-grid">
        <div class="album-summary-tile">
          <span>✨ 専用コンボ</span>
          <strong>${comboAchieved} / ${comboTotal}種</strong>
          <div class="collection-track is-mini"><div class="collection-fill" style="width:${comboPct}%"></div></div>
        </div>
        <div class="album-summary-tile">
          <span>📜 歴史テーマ役</span>
          <strong>${themeAchieved} / ${themeTotal}種</strong>
          <div class="collection-track is-mini"><div class="collection-fill" style="width:${themePct}%"></div></div>
        </div>
        <div class="album-summary-tile">
          <span>🔗 史実リンク発見</span>
          <strong>${directPairsEntries.length}組</strong>
          <small>累計発動 ${stats.directLinkYakuCount}回</small>
        </div>
        <div class="album-summary-tile">
          <span>🌟 つながり役累計</span>
          <strong>${stats.themeYakuCount}回</strong>
          <small>3枚以上大連係 ${stats.theme3PlusCount}回</small>
        </div>
      </div>

      <div class="study-filters album-filters">
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.connSectionFilter === "all" ? "is-active" : ""}" data-album-conn-sec="all">すべて</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === "combos" ? "is-active" : ""}" data-album-conn-sec="combos">✨ 専用コンボ (${comboTotal})</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === "themes" ? "is-active" : ""}" data-album-conn-sec="themes">📜 歴史テーマ (${themeTotal})</button>
          <button type="button" class="filter-chip ${this.connSectionFilter === "direct" ? "is-active" : ""}" data-album-conn-sec="direct">🔗 史実リンク (${directPairsEntries.length})</button>
        </div>
        <div class="filter-row">
          <button type="button" class="filter-chip ${this.connStatusFilter === "all" ? "is-active" : ""}" data-album-conn-status="all">すべて表示</button>
          <button type="button" class="filter-chip ${this.connStatusFilter === "achieved" ? "is-active" : ""}" data-album-conn-status="achieved">達成済みのみ</button>
        </div>
      </div>

      ${combosHtml}
      ${themesHtml}
      ${directHtml}
    `;
    }
    renderMissionsTab() {
      const stats = this.missionStore.getStats();
      const equippedId = this.missionStore.getEquippedTitleId();
      const equippedLabel = this.missionStore.getEquippedTitleLabel();
      const unlockedCount = this.missionStore.getUnlockedCount();
      const totalLongTerm = LONG_TERM_MISSIONS.length;
      const ltPct = totalLongTerm > 0 ? Math.round(unlockedCount / totalLongTerm * 100) : 0;
      const matchMissionAchievedCount = MATCH_MISSION_TEMPLATES.filter(
        (m) => (stats.completedMatchMissionCounts[m.id] ?? 0) > 0
      ).length;
      const winRate = stats.matchesPlayed > 0 ? Math.round(stats.matchesWon / stats.matchesPlayed * 100) : 0;
      let currentMatchHtml = "";
      const snap3 = this.latestSnap;
      if (snap3 && (snap3.screen === "playing" || snap3.screen === "gameover") && snap3.missionsEnabled && snap3.matchMissions.length > 0) {
        const targetPlayer = snap3.mode === "vs_ai" ? snap3.players[0] : snap3.players[snap3.activePlayer] ?? snap3.players[0];
        const doneSet = new Set(targetPlayer.completedMissionIds);
        currentMatchHtml = `
        <section class="album-section album-current-match-box">
          <div class="album-section-head">
            <h3>🔥 現在の対局内ミッション（${targetPlayer.icon} ${targetPlayer.name}）</h3>
            <span class="mission-summary-badge">ボーナス計 +${targetPlayer.missionBonusTotal}点</span>
          </div>
          <div class="album-active-match-grid">
            ${snap3.matchMissions.map((m) => {
          const prog = Math.min(m.targetCount, targetPlayer.missionProgress[m.id] ?? 0);
          const done = doneSet.has(m.id);
          return `
                  <div class="album-active-mission-pill ${done ? "is-done" : ""}">
                    <div class="album-am-top">
                      <strong>${m.icon} ${m.title}</strong>
                      <span>${done ? "達成 ✓" : `+${m.bonusPoints}点 (${prog}/${m.targetCount})`}</span>
                    </div>
                    <small>${m.description}</small>
                  </div>
                `;
        }).join("")}
          </div>
        </section>
      `;
      }
      const eraChipsHtml = ERA_ORDER.map((eraId) => {
        const era = ERAS[eraId];
        const cleared = stats.playedFigureEras.includes(eraId);
        return `<span class="era-check-chip ${cleared ? "is-cleared" : ""}" style="--era-color:${era.color}">${cleared ? "✓ " : ""}${era.shortName}</span>`;
      }).join("");
      const longTermListHtml = LONG_TERM_MISSIONS.map((def) => {
        const rawVal = getLongTermProgressValue(def.id, stats);
        const val = Math.min(def.target, rawVal);
        const pct = Math.round(val / Math.max(1, def.target) * 100);
        const unlocked = this.missionStore.isUnlocked(def.id);
        const isEquipped = equippedId === def.id;
        return `
        <div class="mission-card is-longterm ${unlocked ? "is-completed" : ""}">
          <div class="mission-card-icon" aria-hidden="true"><span>${def.icon}</span></div>
          <div class="mission-card-main">
            <div class="mission-card-top">
              <strong class="mission-card-title">${def.title}</strong>
              <span class="mission-title-reward">称号「${def.rewardTitle}」</span>
            </div>
            <p class="mission-card-desc">${def.description}</p>
            ${def.id === "lt_all_eras" ? `<div class="era-check-strip">${eraChipsHtml}</div>` : ""}
            <div class="mission-progress-row">
              <div class="mission-progress-track">
                <div class="mission-progress-fill" style="width:${pct}%"></div>
              </div>
              <span class="mission-progress-text">${val} / ${def.target}${def.unit}</span>
            </div>
          </div>
          <div class="mission-card-side">
            ${unlocked ? `
                  <span class="wafuu-mini-hanko mission-done-stamp">達成</span>
                  <button
                    type="button"
                    class="btn-equip-title ${isEquipped ? "is-equipped" : ""}"
                    data-album-equip-title="${def.id}"
                  >${isEquipped ? "装備中 ✓" : "称号を飾る"}</button>
                ` : '<span class="mission-locked-tag">挑戦中</span>'}
          </div>
        </div>
      `;
      }).join("");
      const matchCatalogHtml = MATCH_MISSION_TEMPLATES.map((m) => {
        const cnt = stats.completedMatchMissionCounts[m.id] ?? 0;
        const done = cnt > 0;
        return `
        <div class="album-match-mission-item ${done ? "is-achieved" : "is-unachieved"}">
          <div class="album-mm-head">
            <span class="mission-cat-tag cat-${m.category}">${m.categoryLabel}</span>
            <strong>${m.icon} ${m.title}</strong>
            ${done ? `<span class="album-achieved-pill">達成 ${cnt}回</span>` : '<span class="album-locked-pill">未達成</span>'}
          </div>
          <p class="album-mm-desc">${m.description}（+${m.bonusPoints}点）</p>
        </div>
      `;
      }).join("");
      return `
      ${currentMatchHtml}

      <div class="records-hero-grid album-records-hero">
        <div class="record-hero-card is-highscore">
          <span class="record-hero-label">🏆 最高スコア</span>
          <strong class="record-hero-val">${stats.highScore > 0 ? `${stats.highScore}点` : "---"}</strong>
          <small class="record-hero-sub">${stats.highScoreContext || "対局をプレイして記録しよう！"}</small>
        </div>
        <div class="record-hero-card is-bestyaku">
          <span class="record-hero-label">✨ 最大単発役得点</span>
          <strong class="record-hero-val">${stats.bestSingleYakuPoints > 0 ? `+${stats.bestSingleYakuPoints}点` : "---"}</strong>
          <small class="record-hero-sub">${stats.bestSingleYakuName || "まだ記録がありません"}</small>
        </div>
      </div>

      <div class="records-panel album-stats-panel">
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>通算対戦数</span><strong>${stats.matchesPlayed}戦</strong></div>
          <div class="mstat-box"><span>勝利 / 勝率</span><strong>${stats.matchesWon}勝 (${winRate}%)</strong></div>
          <div class="mstat-box"><span>お題達成累計</span><strong>${stats.matchMissionsCompleted}回</strong></div>
          <div class="mstat-box"><span>ノーチェンジ</span><strong>${stats.noChangeBonusCount}回</strong></div>
        </div>
        <div class="records-diff-row">
          <span class="records-diff-label">AI強さ別 勝利数：</span>
          <span class="records-diff-pill">🌱 よわい ${stats.winsByDifficulty.easy}勝</span>
          <span class="records-diff-pill">🎓 普通 ${stats.winsByDifficulty.normal}勝</span>
          <span class="records-diff-pill">⚔️ 強い ${stats.winsByDifficulty.hard}勝</span>
        </div>
      </div>

      <section class="album-section">
        <div class="album-section-head">
          <h3>🏅 長期ミッション・実績（全${totalLongTerm}種）</h3>
          <span class="mission-summary-badge">達成 ${unlockedCount} / ${totalLongTerm}（${ltPct}%）</span>
        </div>
        <div class="mission-equipped-banner">
          <span>現在の称号：</span>
          <strong>${equippedLabel ? `【${equippedLabel}】` : "未獲得（実績を達成して称号を解放しよう！）"}</strong>
        </div>
        <div class="mission-card-list">
          ${longTermListHtml}
        </div>
      </section>

      <section class="album-section">
        <div class="album-section-head">
          <h3>🎯 対局内ミッション達成カタログ（全${MATCH_MISSION_TEMPLATES.length}種）</h3>
          <span class="mission-summary-badge">達成済み ${matchMissionAchievedCount} / ${MATCH_MISSION_TEMPLATES.length}種</span>
        </div>
        <p class="album-section-desc">毎試合ランダムに出題される特別お題の達成記録です。全制覇を目指そう！</p>
        <div class="album-match-mission-grid">
          ${matchCatalogHtml}
        </div>
      </section>
    `;
    }
    bindEvents() {
      this.root.querySelectorAll('[data-album-action="close"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.hide();
        });
      });
      this.root.querySelectorAll("[data-album-tab]").forEach((el) => {
        el.addEventListener("click", () => {
          const next = el.dataset.albumTab;
          if (!next) return;
          if (next !== this.activeTab || this.focusedCardId !== null) {
            this.onSelectSfx();
            this.activeTab = next;
            this.focusedCardId = null;
            this.detailHistory = [];
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-album-era]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.eraFilter = el.dataset.albumEra ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-kind]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.kindFilter = el.dataset.albumKind ?? "all";
          if (this.kindFilter !== "related") {
            this.categoryFilter = "all";
          }
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-cat]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.categoryFilter = el.dataset.albumCat ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-card-status]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.cardStatusFilter = el.dataset.albumCardStatus ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-conn-sec]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.connSectionFilter = el.dataset.albumConnSec ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-conn-status]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.connStatusFilter = el.dataset.albumConnStatus ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-album-open-card]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.albumOpenCard;
          if (!id || !CARD_BY_ID[id]) return;
          this.onSelectSfx();
          this.focusedCardId = id;
          this.detailHistory = [id];
          this.render();
        });
      });
      this.root.querySelectorAll("[data-jump-card]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.jumpCard;
          if (!id || !CARD_BY_ID[id]) return;
          this.onSelectSfx();
          if (this.focusedCardId !== id) {
            this.detailHistory = [...this.detailHistory.slice(-9), id];
            this.focusedCardId = id;
          }
          this.render();
        });
      });
      this.root.querySelector('[data-album-action="back-to-list"]')?.addEventListener("click", () => {
        this.onSelectSfx();
        this.focusedCardId = null;
        this.detailHistory = [];
        this.render();
      });
      this.root.querySelector('[data-album-action="detail-prev"]')?.addEventListener("click", () => {
        if (this.detailHistory.length > 1) {
          this.onSelectSfx();
          this.detailHistory.pop();
          this.focusedCardId = this.detailHistory[this.detailHistory.length - 1] ?? null;
          this.render();
        }
      });
      this.root.querySelectorAll("[data-album-equip-title]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.albumEquipTitle;
          if (!id) return;
          this.onSelectSfx();
          this.missionStore.equipTitle(id);
          this.render();
          this.onTitleChange?.();
        });
      });
    }
  };

  // src/ui/missionModal.ts
  var ERA_ORDER2 = [
    "ancient",
    "nara_heian",
    "kamakura_muromachi",
    "sengoku_edo",
    "meiji"
  ];
  var MissionModalController = class {
    root;
    store;
    onSelectSfx;
    onTitleChange;
    open = false;
    activeTab = "match";
    latestSnap = null;
    constructor(container, store, onSelectSfx, onTitleChange) {
      this.root = container;
      this.store = store;
      this.onSelectSfx = onSelectSfx;
      this.onTitleChange = onTitleChange;
    }
    isOpen() {
      return this.open;
    }
    show(tab = "match", snap3) {
      this.open = true;
      this.activeTab = tab;
      if (snap3) {
        this.latestSnap = snap3;
      }
      this.render();
    }
    updateSnapshot(snap3) {
      this.latestSnap = snap3;
      if (this.open) {
        this.render();
      }
    }
    hide() {
      this.open = false;
      this.root.innerHTML = "";
      this.root.classList.remove("is-open");
    }
    render() {
      if (!this.open) return;
      this.root.classList.add("is-open");
      const unlockedCount = this.store.getUnlockedCount();
      const totalLongTerm = LONG_TERM_MISSIONS.length;
      const bodyHtml = this.activeTab === "match" ? this.renderMatchTab() : this.activeTab === "longterm" ? this.renderLongTermTab() : this.renderRecordsTab();
      this.root.innerHTML = `
      <div class="modal-backdrop" data-mission-action="close"></div>
      <div class="study-modal-panel is-mission-modal" role="dialog" aria-modal="true" aria-label="歴史ミッション・戦績">
        <div class="study-modal-header is-mission-header">
          <div class="study-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "match" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "match" ? "is-active" : ""}"
              data-mission-tab="match"
            >🎯 対局内ミッション</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "longterm" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "longterm" ? "is-active" : ""}"
              data-mission-tab="longterm"
            >🏅 長期実績・称号 (${unlockedCount}/${totalLongTerm})</button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.activeTab === "records" ? "true" : "false"}"
              class="study-tab-btn ${this.activeTab === "records" ? "is-active" : ""}"
              data-mission-tab="records"
            >📊 記録・戦績</button>
          </div>
          <button type="button" class="btn-icon-close" data-mission-action="close" aria-label="閉じる">✕</button>
        </div>
        <div class="study-modal-body mission-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;
      this.bindEvents();
    }
    renderMatchTab() {
      const snap3 = this.latestSnap;
      const isInMatch = snap3 && (snap3.screen === "playing" || snap3.screen === "gameover") && snap3.missionsEnabled && snap3.matchMissions.length > 0;
      if (isInMatch && snap3) {
        const targetPlayer = snap3.mode === "vs_ai" ? snap3.players[0] : snap3.players[snap3.activePlayer] ?? snap3.players[0];
        const completedSet = new Set(targetPlayer.completedMissionIds);
        const completedCount = snap3.matchMissions.filter((m) => completedSet.has(m.id)).length;
        const cardsHtml = snap3.matchMissions.map((m) => {
          const prog = Math.min(m.targetCount, targetPlayer.missionProgress[m.id] ?? 0);
          const done = completedSet.has(m.id);
          const pct = Math.round(prog / Math.max(1, m.targetCount) * 100);
          const hintCard = m.hintCardId ? CARD_BY_ID[m.hintCardId] : null;
          return `
            <div class="mission-card ${done ? "is-completed" : ""}">
              <div class="mission-card-icon" aria-hidden="true">
                ${hintCard ? `<img class="mission-hint-thumb" src="${hintCard.imagePath}" alt="${hintCard.name}" />` : `<span>${m.icon}</span>`}
              </div>
              <div class="mission-card-main">
                <div class="mission-card-top">
                  <span class="mission-cat-tag cat-${m.category}">${m.categoryLabel}</span>
                  <strong class="mission-card-title">${m.title}</strong>
                  <span class="mission-bonus-pill">+${m.bonusPoints}点</span>
                </div>
                <p class="mission-card-desc">${m.description}</p>
                <div class="mission-progress-row">
                  <div class="mission-progress-track">
                    <div class="mission-progress-fill" style="width:${pct}%"></div>
                  </div>
                  <span class="mission-progress-text">${prog} / ${m.targetCount}</span>
                </div>
              </div>
              ${done ? '<span class="wafuu-mini-hanko mission-done-stamp">達成</span>' : ""}
            </div>
          `;
        }).join("");
        return `
        <div class="mission-section-intro">
          <div class="mission-intro-head">
            <h3>🎯 現在の対局内ミッション（${targetPlayer.icon} ${targetPlayer.name}）</h3>
            <span class="mission-summary-badge">達成 ${completedCount}/${snap3.matchMissions.length} ｜ ボーナス計 +${targetPlayer.missionBonusTotal}点</span>
          </div>
          <p>お題を達成すると、その場でボーナス得点が加算され、和風の達成演出が発生します！</p>
        </div>
        <div class="mission-card-list">
          ${cardsHtml}
        </div>
      `;
      }
      const sampleEra = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "era_theme").slice(0, 4);
      const sampleStruct = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "structure").slice(0, 4);
      const sampleFig = MATCH_MISSION_TEMPLATES.filter((m) => m.category === "figure").slice(0, 4);
      const renderSampleGroup = (label, items) => `
      <div class="mission-sample-group">
        <h4 class="mission-sample-heading">${label}</h4>
        <div class="mission-sample-grid">
          ${items.map(
        (m) => `
            <div class="mission-sample-card">
              <div class="mission-sample-top">
                <span>${m.icon} <strong>${m.title}</strong></span>
                <span class="mission-bonus-pill">+${m.bonusPoints}点</span>
              </div>
              <p>${m.description}</p>
            </div>
          `
      ).join("")}
        </div>
      </div>
    `;
      return `
      <div class="mission-section-intro">
        <div class="mission-intro-head">
          <h3>🎯 対局内ミッション（毎試合の特別お題）</h3>
          <span class="mission-summary-badge">全${MATCH_MISSION_TEMPLATES.length}種から毎試合3つ出題</span>
        </div>
        <p>
          タイトル画面で「歴史ミッション：ON」にして対局を始めると、毎試合3つの特別お題がランダムに選ばれます。
          お題を達成すると、その場で <strong>+15〜+30点</strong> のボーナス得点が加算されます！
        </p>
      </div>
      ${renderSampleGroup("🏯 時代・歴史テーマのお題（例）", sampleEra)}
      ${renderSampleGroup("🎴 構成・戦術のお題（例）", sampleStruct)}
      ${renderSampleGroup("🔥 特定の歴史人物のお題（例）", sampleFig)}
    `;
    }
    renderLongTermTab() {
      const stats = this.store.getStats();
      const equippedId = this.store.getEquippedTitleId();
      const equippedLabel = this.store.getEquippedTitleLabel();
      const unlockedCount = this.store.getUnlockedCount();
      const eraChipsHtml = ERA_ORDER2.map((eraId) => {
        const era = ERAS[eraId];
        const cleared = stats.playedFigureEras.includes(eraId);
        return `<span class="era-check-chip ${cleared ? "is-cleared" : ""}" style="--era-color:${era.color}">${cleared ? "✓ " : ""}${era.shortName}</span>`;
      }).join("");
      const listHtml = LONG_TERM_MISSIONS.map((def) => {
        const rawVal = getLongTermProgressValue(def.id, stats);
        const val = Math.min(def.target, rawVal);
        const pct = Math.round(val / Math.max(1, def.target) * 100);
        const unlocked = this.store.isUnlocked(def.id);
        const isEquipped = equippedId === def.id;
        return `
        <div class="mission-card is-longterm ${unlocked ? "is-completed" : ""}">
          <div class="mission-card-icon" aria-hidden="true"><span>${def.icon}</span></div>
          <div class="mission-card-main">
            <div class="mission-card-top">
              <strong class="mission-card-title">${def.title}</strong>
              <span class="mission-title-reward">称号「${def.rewardTitle}」</span>
            </div>
            <p class="mission-card-desc">${def.description}</p>
            ${def.id === "lt_all_eras" ? `<div class="era-check-strip">${eraChipsHtml}</div>` : ""}
            <div class="mission-progress-row">
              <div class="mission-progress-track">
                <div class="mission-progress-fill" style="width:${pct}%"></div>
              </div>
              <span class="mission-progress-text">${val} / ${def.target}${def.unit}</span>
            </div>
          </div>
          <div class="mission-card-side">
            ${unlocked ? `
                  <span class="wafuu-mini-hanko mission-done-stamp">達成</span>
                  <button
                    type="button"
                    class="btn-equip-title ${isEquipped ? "is-equipped" : ""}"
                    data-equip-title="${def.id}"
                  >${isEquipped ? "装備中 ✓" : "称号を飾る"}</button>
                ` : '<span class="mission-locked-tag">挑戦中</span>'}
          </div>
        </div>
      `;
      }).join("");
      return `
      <div class="mission-section-intro is-longterm-intro">
        <div class="mission-intro-head">
          <h3>🏅 長期ミッション・称号（累計やり込み実績）</h3>
          <span class="mission-summary-badge">達成 ${unlockedCount} / ${LONG_TERM_MISSIONS.length}</span>
        </div>
        <div class="mission-equipped-banner">
          <span>現在の称号：</span>
          <strong>${equippedLabel ? `【${equippedLabel}】` : "未獲得（実績を達成して称号を解放しよう！）"}</strong>
        </div>
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>つながり役</span><strong>${stats.themeYakuCount}回</strong></div>
          <div class="mstat-box"><span>お題達成</span><strong>${stats.matchMissionsCompleted}回</strong></div>
          <div class="mstat-box"><span>ノーチェンジ</span><strong>${stats.noChangeBonusCount}回</strong></div>
          <div class="mstat-box"><span>優勝 / 対局</span><strong>${stats.matchesWon} / ${stats.matchesPlayed}</strong></div>
        </div>
      </div>
      <div class="mission-card-list">
        ${listHtml}
      </div>
    `;
    }
    renderRecordsTab() {
      const stats = this.store.getStats();
      const winRate = stats.matchesPlayed > 0 ? Math.round(stats.matchesWon / stats.matchesPlayed * 100) : 0;
      const topThemes = Object.entries(stats.themeCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
      const topThemesHtml = topThemes.length > 0 ? topThemes.map(
        ([name, count], idx) => `
            <div class="record-theme-row">
              <span class="record-theme-rank">${idx + 1}位</span>
              <span class="record-theme-name">${name}</span>
              <strong class="record-theme-count">${count}回</strong>
            </div>
          `
      ).join("") : '<div class="record-empty-note">まだ歴史テーマの役が成立していません。対局で「歴史のつながり」役をつくると記録されます！</div>';
      return `
      <div class="mission-section-intro is-records-intro">
        <div class="mission-intro-head">
          <h3>📊 やり込み記録・戦績</h3>
          <span class="mission-summary-badge">自動保存（この端末に記録）</span>
        </div>
        <p>これまでの最高スコア、通算戦績、最大単発役得点、よく成立させた歴史テーマの記録です。</p>
      </div>

      <div class="records-hero-grid">
        <div class="record-hero-card is-highscore">
          <span class="record-hero-label">🏆 最高スコア</span>
          <strong class="record-hero-val">${stats.highScore > 0 ? `${stats.highScore}点` : "---"}</strong>
          <small class="record-hero-sub">${stats.highScoreContext || "対局をプレイして記録しよう！"}</small>
        </div>
        <div class="record-hero-card is-bestyaku">
          <span class="record-hero-label">✨ 最大単発役得点</span>
          <strong class="record-hero-val">${stats.bestSingleYakuPoints > 0 ? `+${stats.bestSingleYakuPoints}点` : "---"}</strong>
          <small class="record-hero-sub">${stats.bestSingleYakuName || "まだ記録がありません"}</small>
        </div>
      </div>

      <div class="records-panel">
        <h4 class="records-panel-title">⚔️ 通算戦績</h4>
        <div class="mission-stats-grid">
          <div class="mstat-box"><span>通算対戦数</span><strong>${stats.matchesPlayed}戦</strong></div>
          <div class="mstat-box"><span>勝利 / 勝率</span><strong>${stats.matchesWon}勝 (${winRate}%)</strong></div>
          <div class="mstat-box"><span>敗北 / 引分</span><strong>${stats.matchesLost}敗 ${stats.matchesDrawn}分</strong></div>
          <div class="mstat-box"><span>お題達成累計</span><strong>${stats.matchMissionsCompleted}回</strong></div>
        </div>
        <div class="records-diff-row">
          <span class="records-diff-label">AI強さ別 勝利数：</span>
          <span class="records-diff-pill">🌱 よわい ${stats.winsByDifficulty.easy}勝</span>
          <span class="records-diff-pill">🎓 普通 ${stats.winsByDifficulty.normal}勝</span>
          <span class="records-diff-pill">⚔️ 強い ${stats.winsByDifficulty.hard}勝</span>
        </div>
      </div>

      <div class="records-panel">
        <h4 class="records-panel-title">🔗 よく成立させた歴史テーマ（上位5件）</h4>
        <div class="record-theme-list">
          ${topThemesHtml}
        </div>
      </div>
    `;
    }
    bindEvents() {
      this.root.querySelectorAll('[data-mission-action="close"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.hide();
        });
      });
      this.root.querySelectorAll("[data-mission-tab]").forEach((el) => {
        el.addEventListener("click", () => {
          const raw = el.dataset.missionTab;
          const nextTab = raw === "longterm" ? "longterm" : raw === "records" ? "records" : "match";
          if (nextTab !== this.activeTab) {
            this.onSelectSfx();
            this.activeTab = nextTab;
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-equip-title]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.equipTitle;
          if (!id) return;
          this.onSelectSfx();
          this.store.equipTitle(id);
          this.render();
          this.onTitleChange?.();
        });
      });
    }
  };

  // src/ui/studyModal.ts
  var StudyModalController = class {
    root;
    collection;
    onSelectSfx;
    open = false;
    quickDetailMode = false;
    activeTab = "study";
    eraFilter = "all";
    kindFilter = "all";
    categoryFilter = "all";
    focusedCardId = null;
    detailHistory = [];
    inHandCardIds = /* @__PURE__ */ new Set();
    exploreTrail = ["fig_yoritomo"];
    constructor(container, collection, onSelectSfx) {
      this.root = container;
      this.collection = collection;
      this.onSelectSfx = onSelectSfx;
    }
    isOpen() {
      return this.open;
    }
    show(tab = "study", focusCardId, inHandCardIds = []) {
      this.open = true;
      this.quickDetailMode = false;
      this.activeTab = tab;
      this.inHandCardIds = new Set(inHandCardIds);
      this.detailHistory = focusCardId && CARD_BY_ID[focusCardId] ? [focusCardId] : [];
      if (focusCardId && CARD_BY_ID[focusCardId]) {
        this.focusedCardId = focusCardId;
        if (tab === "explore") {
          this.exploreTrail = [focusCardId];
        }
      } else if (tab === "explore" && this.exploreTrail.length === 0) {
        this.exploreTrail = ["fig_yoritomo"];
      }
      this.render();
    }
    /**
     * Opens a clean, focused Card Detail & Connection modal directly from a card long-press / info button,
     * highlighting any connected cards currently in the player's hand.
     */
    showCardDetail(cardId, inHandCardIds = []) {
      if (!CARD_BY_ID[cardId]) return;
      this.open = true;
      this.quickDetailMode = true;
      this.activeTab = "study";
      this.focusedCardId = cardId;
      this.detailHistory = [cardId];
      this.inHandCardIds = new Set(inHandCardIds);
      this.render();
    }
    hide() {
      this.open = false;
      this.quickDetailMode = false;
      this.detailHistory = [];
      this.root.innerHTML = "";
      this.root.classList.remove("is-open");
    }
    render() {
      if (!this.open) return;
      this.root.classList.add("is-open");
      if (this.quickDetailMode && this.focusedCardId && CARD_BY_ID[this.focusedCardId]) {
        const canGoBack = this.detailHistory.length > 1;
        const bodyHtml2 = this.renderDetailView(this.focusedCardId, false, true);
        this.root.innerHTML = `
        <div class="modal-backdrop" data-action="close-modal"></div>
        <div class="study-modal-panel is-quick-detail" role="dialog" aria-modal="true" aria-label="歴史札の解説・つながり">
          <div class="study-modal-header is-quick-header">
            <div class="quick-header-left">
              ${canGoBack ? '<button class="btn-secondary-sm btn-quick-back" data-action="quick-detail-back">← 前の札</button>' : ""}
              <span class="quick-header-title">📖 歴史札の解説・つながり</span>
            </div>
            <div class="quick-header-right">
              <button class="btn-secondary-sm" data-action="switch-to-codex">📚 図鑑で探す</button>
              <button class="btn-icon-close" data-action="close-modal" aria-label="閉じる">✕</button>
            </div>
          </div>
          <div class="study-modal-body">
            ${bodyHtml2}
            <div class="quick-detail-footer">
              <button class="btn-primary-hero btn-quick-close" data-action="close-modal">ゲームにもどる</button>
            </div>
          </div>
        </div>
      `;
        this.bindEvents();
        return;
      }
      const total = CARD_MASTER.length;
      const obtained = this.collection.getCount();
      const pct = Math.round(obtained / total * 100);
      let bodyHtml = "";
      if (this.focusedCardId && this.activeTab !== "explore") {
        bodyHtml = this.renderDetailView(this.focusedCardId, true, false);
      } else if (this.activeTab === "study") {
        bodyHtml = this.renderGridMode(false);
      } else if (this.activeTab === "collection") {
        bodyHtml = `
        <div class="collection-progress-bar">
          <div class="collection-progress-text">
            <span>コレクション達成度</span>
            <strong>${obtained} / ${total}枚（${pct}%）</strong>
          </div>
          <div class="collection-track">
            <div class="collection-fill" style="width:${pct}%"></div>
          </div>
          <p class="collection-hint">対局で引いた札や手札にきた札が自動で図鑑に登録されます（未獲得はシルエット表示）。</p>
        </div>
        ${this.renderGridMode(true)}
      `;
      } else {
        bodyHtml = this.renderExploreMode();
      }
      this.root.innerHTML = `
      <div class="modal-backdrop" data-action="close-modal"></div>
      <div class="study-modal-panel" role="dialog" aria-modal="true" aria-label="歴史札 学習・収集モード">
        <div class="study-modal-header">
          <div class="study-tabs" role="tablist">
            <button class="study-tab ${this.activeTab === "study" ? "is-active" : ""}" data-tab="study">📖 学習モード</button>
            <button class="study-tab ${this.activeTab === "collection" ? "is-active" : ""}" data-tab="collection">🏆 コレクション図鑑</button>
            <button class="study-tab ${this.activeTab === "explore" ? "is-active" : ""}" data-tab="explore">🔗 つながり発見</button>
          </div>
          <button class="btn-icon-close" data-action="close-modal" aria-label="閉じる">✕</button>
        </div>
        <div class="study-modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;
      this.bindEvents();
    }
    renderGridMode(silhouetteUnobtained) {
      const eraBtns = [
        { id: "all", label: "全時代" },
        { id: "ancient", label: "古代" },
        { id: "nara_heian", label: "奈良・平安" },
        { id: "kamakura_muromachi", label: "鎌倉・室町" },
        { id: "sengoku_edo", label: "戦国・江戸" },
        { id: "meiji", label: "開国・明治" }
      ];
      const filtered = CARD_MASTER.filter((c) => {
        if (this.eraFilter !== "all" && c.era !== this.eraFilter) return false;
        if (this.kindFilter === "elementary" && (c.kind !== "figure" || c.curriculumTier !== "elementary")) {
          return false;
        }
        if (this.kindFilter === "extension" && (c.kind !== "figure" || c.curriculumTier !== "extension")) {
          return false;
        }
        if (this.kindFilter === "related") {
          if (c.kind !== "related") return false;
          if (this.categoryFilter !== "all" && c.category !== this.categoryFilter) return false;
        }
        return true;
      });
      const cardsHtml = filtered.map((c) => {
        const discovered = !silhouetteUnobtained || this.collection.isDiscovered(c.id);
        const era = ERAS[c.era];
        const cat = c.category ? CATEGORIES[c.category] : null;
        const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
        const tier = c.curriculumTier ? CURRICULUM_TIERS[c.curriculumTier] : null;
        if (!discovered) {
          return `
            <div class="codex-tile is-silhouette" title="未獲得の札">
              <div class="codex-art-wrap">
                <img src="${c.imagePath}" alt="未獲得" loading="lazy" />
                <span class="silhouette-q">？</span>
              </div>
              <div class="codex-tile-name">？？？</div>
              <div class="codex-tile-meta">${era.shortName}・【${attr.shortLabel}】${tier ? tier.shortLabel : cat?.name ?? "歴史"}</div>
            </div>
          `;
        }
        return `
          <button class="codex-tile ${c.kind === "figure" ? "is-figure" : "is-related"}" data-open-card="${c.id}">
            <div class="codex-art-wrap">
              <img src="${c.imagePath}" alt="${c.name}" loading="lazy" />
              <span class="codex-era-pill" style="background:${era.badgeBg}">${era.shortName}</span>
              <span class="codex-attr-pill attr-${attr.id}">${attr.shortLabel}</span>
            </div>
            <div class="codex-tile-name">${c.name}</div>
            <div class="codex-tile-meta">${c.kind === "figure" ? tier ? `★ ${tier.shortLabel}` : "★ 人物札" : `${cat?.icon ?? ""} ${cat?.name ?? ""}`}</div>
          </button>
        `;
      }).join("");
      const elemCount = CARD_MASTER.filter((c) => c.kind === "figure" && c.curriculumTier === "elementary").length;
      const extCount = CARD_MASTER.filter((c) => c.kind === "figure" && c.curriculumTier === "extension").length;
      const relCount = CARD_MASTER.filter((c) => c.kind === "related").length;
      const catBtnsHtml = this.kindFilter === "related" ? `
          <div class="filter-row">
            <button class="filter-chip ${this.categoryFilter === "all" ? "is-active" : ""}" data-cat="all">全7分類 (${relCount})</button>
            ${Object.values(CATEGORIES).map(
        (cat) => `<button class="filter-chip ${this.categoryFilter === cat.id ? "is-active" : ""}" data-cat="${cat.id}">${cat.icon} ${cat.name}</button>`
      ).join("")}
          </div>
        ` : "";
      return `
      <div class="study-filters">
        <div class="filter-row">
          ${eraBtns.map(
        (b) => `<button class="filter-chip ${this.eraFilter === b.id ? "is-active" : ""}" data-era="${b.id}">${b.label}</button>`
      ).join("")}
        </div>
        <div class="filter-row">
          <button class="filter-chip ${this.kindFilter === "all" ? "is-active" : ""}" data-kind="all">すべて (${CARD_MASTER.length})</button>
          <button class="filter-chip ${this.kindFilter === "elementary" ? "is-active" : ""}" data-kind="elementary">小学校必須 (${elemCount})</button>
          <button class="filter-chip ${this.kindFilter === "extension" ? "is-active" : ""}" data-kind="extension">発展・教科書 (${extCount})</button>
          <button class="filter-chip ${this.kindFilter === "related" ? "is-active" : ""}" data-kind="related">関連札 (${relCount})</button>
        </div>
        ${catBtnsHtml}
      </div>
      <div class="codex-grid">${cardsHtml}</div>
    `;
    }
    /**
     * 統一カード詳細レイアウト：
     * 上部＝正方形のイラストカード、下部＝構造化された学習解説エリア
     */
    renderDetailView(cardId, showBackButton, isQuickDetail = false) {
      const card = CARD_BY_ID[cardId];
      if (!card) return "";
      const era = ERAS[card.era];
      const cat = card.category ? CATEGORIES[card.category] : null;
      const attr = CARD_ATTRIBUTES[getCardAttribute(card)];
      const themes = getCardThemes(card.id);
      const combos = getCardSpecialCombos(card.id);
      const isFig = card.kind === "figure";
      const isThisCardInHand = this.inHandCardIds.has(card.id);
      const directLinkedCards = CARD_MASTER.filter(
        (c) => c.id !== card.id && areHistoricallyLinked(card.id, c.id)
      ).sort((a, b) => {
        const aIn = this.inHandCardIds.has(a.id) ? 0 : 1;
        const bIn = this.inHandCardIds.has(b.id) ? 0 : 1;
        if (aIn !== bIn) return aIn - bIn;
        const aKind = a.kind === "figure" ? 0 : 1;
        const bKind = b.kind === "figure" ? 0 : 1;
        if (aKind !== bKind) return aKind - bKind;
        return (ERAS[a.era]?.order ?? 9) - (ERAS[b.era]?.order ?? 9);
      });
      const inHandConnections = [];
      if (this.inHandCardIds.size > 0) {
        const seenHandIds = /* @__PURE__ */ new Set();
        for (const hid of this.inHandCardIds) {
          if (hid === card.id || seenHandIds.has(hid)) continue;
          seenHandIds.add(hid);
          const hc = CARD_BY_ID[hid];
          if (!hc) continue;
          const reasons = [];
          if (areHistoricallyLinked(card.id, hid)) {
            reasons.push("史実リンク");
          }
          for (const cb of combos) {
            const inA = cb.groupAIds.includes(card.id) && cb.groupBIds.includes(hid);
            const inB = cb.groupBIds.includes(card.id) && cb.groupAIds.includes(hid);
            if (inA || inB) {
              reasons.push(`専用コンボ「${cb.name}」`);
            }
          }
          for (const t of themes) {
            if (t.cardIds.includes(hid)) {
              reasons.push(`テーマ「${t.name}」`);
            }
          }
          if (reasons.length > 0) {
            inHandConnections.push({ card: hc, reasons });
          }
        }
      }
      const inHandBannerHtml = inHandConnections.length > 0 ? `
        <div class="detail-section in-hand-connections-box">
          <div class="detail-label in-hand-banner-title">✨ いまの手札につながる札が ${inHandConnections.length}枚 あります！</div>
          <div class="linked-chip-grid">
            ${inHandConnections.map(
        ({ card: hc, reasons }) => `
              <button class="linked-card-chip is-in-hand" data-jump-card="${hc.id}">
                <img src="${hc.imagePath}" alt="${hc.name}" />
                <div class="linked-chip-body">
                  <div class="linked-chip-name-row">
                    <span>${hc.name}</span>
                    <span class="in-hand-pill">手札</span>
                  </div>
                  <small class="linked-chip-reason">${reasons[0]}</small>
                </div>
              </button>
            `
      ).join("")}
          </div>
        </div>
      ` : "";
      const formatComboGroupNames = (ids) => ids.map((id) => {
        const c = CARD_BY_ID[id];
        if (!c) return "";
        if (id === card.id) return `<strong class="combo-self-name">${c.name}</strong>`;
        if (this.inHandCardIds.has(id)) {
          return `<span class="combo-in-hand-name">${c.name}<em class="combo-in-hand-tag">手札</em></span>`;
        }
        return c.name;
      }).filter(Boolean).join("・");
      const combosSectionHtml = combos.length > 0 ? `
        <div class="detail-section">
          <div class="detail-label">✨ 専用つながりコンボ（両グループから1枚ずつそろえると特別ボーナス！）</div>
          <div class="detail-combo-list">
            ${combos.map((cb) => {
        const namesA = formatComboGroupNames(cb.groupAIds);
        const namesB = formatComboGroupNames(cb.groupBIds);
        return `
                  <div class="detail-combo-pill">
                    <div class="detail-combo-head">
                      <strong>✨ ${cb.name}</strong>
                      <span class="detail-combo-pts">+${cb.points}点〜</span>
                    </div>
                    <div class="detail-combo-pair">【${cb.groupALabel}】${namesA} × 【${cb.groupBLabel}】${namesB}</div>
                    <p class="detail-combo-desc">${cb.description}</p>
                    <p class="detail-combo-note">💡 ${cb.causalityNote}</p>
                  </div>
                `;
      }).join("")}
          </div>
        </div>
      ` : "";
      const themesSectionHtml = themes.length > 0 ? `
        <div class="detail-section">
          <div class="detail-label">歴史テーマ（同じテーマの札を集めると「歴史のつながり」役！）</div>
          <div class="detail-theme-list">
            ${themes.map((t) => {
        const peerCards = t.cardIds.filter((id) => id !== card.id).map((id) => CARD_BY_ID[id]).filter((c) => Boolean(c)).sort((a, b) => {
          const aIn = this.inHandCardIds.has(a.id) ? 0 : 1;
          const bIn = this.inHandCardIds.has(b.id) ? 0 : 1;
          if (aIn !== bIn) return aIn - bIn;
          return (ERAS[a.era]?.order ?? 9) - (ERAS[b.era]?.order ?? 9);
        });
        const peerChipsHtml = peerCards.length > 0 ? `
                    <div class="detail-theme-peers">
                      ${peerCards.map((pc) => {
          const inHand = this.inHandCardIds.has(pc.id);
          return `
                            <button class="theme-peer-chip ${inHand ? "is-in-hand" : ""}" data-jump-card="${pc.id}">
                              <span>${pc.name}</span>
                              ${inHand ? '<span class="in-hand-pill is-mini">手札</span>' : ""}
                            </button>
                          `;
        }).join("")}
                    </div>
                  ` : "";
        return `
                  <div class="detail-theme-pill">
                    <strong>${t.name}</strong>
                    <span>${t.description}</span>
                    ${peerChipsHtml}
                  </div>
                `;
      }).join("")}
          </div>
        </div>
        ${combosSectionHtml}
      ` : combosSectionHtml;
      const renderDirectLinkChip = (lc) => {
        const inHand = this.inHandCardIds.has(lc.id);
        const lcEra = ERAS[lc.era];
        return `
        <button class="linked-card-chip ${lc.kind === "figure" ? "is-figure-chip" : ""} ${inHand ? "is-in-hand" : ""}" data-jump-card="${lc.id}">
          <img src="${lc.imagePath}" alt="${lc.name}" />
          <div class="linked-chip-body">
            <div class="linked-chip-name-row">
              <span>${lc.name}</span>
              ${inHand ? '<span class="in-hand-pill">手札</span>' : ""}
            </div>
            <small class="linked-chip-meta">${lcEra.shortName}・${lc.kind === "figure" ? "人物" : CATEGORIES[lc.category]?.name ?? "関連"}</small>
          </div>
        </button>
      `;
      };
      let structuredBody = "";
      if (isFig) {
        const profile = FIGURE_STUDY_PROFILES[card.id];
        const tier = card.curriculumTier ? CURRICULUM_TIERS[card.curriculumTier] : null;
        structuredBody = `
        <div class="detail-title-row">
          <div>
            <div class="detail-reading">${card.reading}</div>
            <h2 class="detail-name">${card.name}${isThisCardInHand && isQuickDetail ? ' <span class="in-hand-pill is-title-pill">手札</span>' : ""}</h2>
          </div>
          <div class="detail-badge-group">
            <span class="detail-attr-badge attr-${attr.id}">属性：${attr.shortLabel}（${attr.name}）</span>
            ${tier ? `<span class="detail-tier-badge" style="background:${tier.bg};color:${tier.color}">${tier.label}</span>` : ""}
            <span class="detail-era-badge" style="background:${era.badgeBg}">${profile?.eraDetail ?? era.name}</span>
          </div>
        </div>

        ${inHandBannerHtml}

        <div class="detail-section">
          <div class="detail-label">活躍した時代</div>
          <p class="detail-text">${profile?.eraDetail ?? era.name}（${era.name}）</p>
        </div>

        <div class="detail-section">
          <div class="detail-label">どんな人？</div>
          <p class="detail-text">${profile ? profile.whoIsIt : card.description}</p>
        </div>

        <div class="detail-section">
          <div class="detail-label">主な功績・できごと</div>
          <ul class="detail-list">
            ${(profile?.achievements ?? [card.learningAxis]).map((a) => `<li>${a}</li>`).join("")}
          </ul>
        </div>

        ${themesSectionHtml}

        ${profile?.historyPoint ? `
        <div class="detail-section detail-point-box">
          <div class="detail-label">歴史のポイント</div>
          <p class="detail-text">${profile.historyPoint}</p>
        </div>` : ""}

        <div class="detail-section">
          <div class="detail-label">直接かかわりのある関連カード・人物（タップで詳細）</div>
          <div class="linked-chip-grid">
            ${directLinkedCards.map(renderDirectLinkChip).join("")}
          </div>
        </div>

        <div class="detail-remember-box">
          <span class="remember-tag">覚えよう！</span>
          <p>${profile ? profile.rememberLine : card.learningAxis}</p>
        </div>
      `;
      } else {
        const relProfile = getRelatedStudyProfile(card.id);
        structuredBody = `
        <div class="detail-title-row">
          <div>
            <div class="detail-reading">${card.reading}</div>
            <h2 class="detail-name">${card.name}${isThisCardInHand && isQuickDetail ? ' <span class="in-hand-pill is-title-pill">手札</span>' : ""}</h2>
          </div>
          <div class="detail-badge-group">
            <span class="detail-era-badge" style="background:${era.badgeBg}">${era.name}</span>
            <span class="detail-attr-badge attr-${attr.id}">属性：${attr.shortLabel}（${attr.name}）</span>
            ${cat ? `<span class="detail-cat-badge" style="background:${cat.color}">${cat.icon} ${cat.name}</span>` : ""}
          </div>
        </div>

        ${inHandBannerHtml}

        <div class="detail-section">
          <div class="detail-label">どんなもの？・歴史の解説</div>
          <p class="detail-text">${card.description}</p>
        </div>

        ${themesSectionHtml}

        <div class="detail-section">
          <div class="detail-label">直接かかわりのある人物・歴史カード（タップで詳細）</div>
          <div class="linked-chip-grid">
            ${directLinkedCards.map(renderDirectLinkChip).join("")}
          </div>
        </div>

        <div class="detail-remember-box">
          <span class="remember-tag">覚えよう！</span>
          <p>${relProfile.rememberLine}</p>
        </div>
      `;
      }
      return `
      <div class="unified-detail-sheet">
        ${showBackButton ? `<div class="detail-nav-bar">
                <button class="btn-secondary-sm" data-action="back-to-grid">← 一覧にもどる</button>
                <button class="btn-secondary-sm" data-action="open-in-explore" data-card-id="${card.id}">🔗 つながり発見でたどる</button>
              </div>` : ""}
        <div class="detail-top-card">
          <div class="sticker-card-large ${isFig ? "is-figure" : "is-related"}" style="--era-color:${era.color};--era-accent:${era.accent}">
            <div class="sticker-top-bar">
              <span class="sticker-title">${card.name}</span>
            </div>
            <div class="sticker-art-box">
              <img src="${card.imagePath}" alt="${card.name}" />
              <div class="${isFig ? "holo-sheen" : "subtle-sheen"}"></div>
              <span class="attr-badge attr-${attr.id}" title="属性：${attr.name}">${attr.shortLabel}</span>
            </div>
            <div class="sticker-bottom-bar">
              <span>${era.shortName}</span>
              <span>${isFig ? "★ 人物札" : `${cat?.icon ?? ""} ${cat?.name ?? ""}`}</span>
            </div>
          </div>
        </div>
        <div class="detail-study-area">
          ${structuredBody}
        </div>
      </div>
    `;
    }
    renderExploreMode() {
      const currentId = this.exploreTrail[this.exploreTrail.length - 1] ?? "fig_shomu";
      const current = CARD_BY_ID[currentId] ?? CARD_MASTER[0];
      const neighbors = CARD_MASTER.filter(
        (c) => c.id !== current.id && (current.linkedIds.includes(c.id) || c.linkedIds.includes(current.id))
      );
      const trailHtml = this.exploreTrail.map((id, idx) => {
        const c = CARD_BY_ID[id];
        if (!c) return "";
        const isLast = idx === this.exploreTrail.length - 1;
        return `
          <button class="trail-crumb ${isLast ? "is-current" : ""}" data-trail-idx="${idx}">
            ${c.name}
          </button>
          ${isLast ? "" : '<span class="trail-arrow">→</span>'}
        `;
      }).join("");
      const presets = [
        { id: "fig_yoritomo", label: "源頼朝→鎌倉幕府→北条時宗→元寇" },
        { id: "fig_shotoku", label: "聖徳太子→遣隋使→遣唐使" },
        { id: "fig_shomu", label: "聖武天皇→東大寺→行基・運慶" },
        { id: "fig_murasaki", label: "紫式部→源氏物語→本居宣長" },
        { id: "fig_nobunaga", label: "織田信長→安土城→大阪城" },
        { id: "fig_ino", label: "伊能忠敬→測量器具→蘭学" },
        { id: "fig_saigo", label: "西郷隆盛→薩長同盟→木戸孝允" },
        { id: "fig_mutsu", label: "陸奥宗光→条約改正→小村寿太郎" },
        { id: "fig_genpaku", label: "杉田玄白→解体新書→野口英世" }
      ];
      const comboCatalogHtml = `
      <div class="explore-combos-box">
        <div class="detail-label">✨ 専用つながりコンボ一覧（全${SPECIAL_CONNECTION_COMBOS.length}種・札をタップで詳しく確認）</div>
        <div class="explore-combo-grid">
          ${SPECIAL_CONNECTION_COMBOS.map((cb) => {
        const sampleA = cb.groupAIds[0];
        const sampleB = cb.groupBIds[0];
        const cardA = CARD_BY_ID[sampleA];
        const cardB = CARD_BY_ID[sampleB];
        return `
              <div class="explore-combo-card">
                <div class="explore-combo-head">
                  <strong>${cb.name}</strong>
                  <span>${cb.eraHint}・+${cb.points}点〜</span>
                </div>
                <p class="explore-combo-desc">${cb.description}</p>
                <div class="explore-combo-actions">
                  ${cardA ? `<button class="filter-chip" data-explore-reset="${cardA.id}">${cb.groupALabel}：${cardA.name}</button>` : ""}
                  ${cardB ? `<button class="filter-chip" data-explore-reset="${cardB.id}">${cb.groupBLabel}：${cardB.name}</button>` : ""}
                </div>
              </div>
            `;
      }).join("")}
        </div>
      </div>
    `;
      return `
      <div class="explore-mode-wrap">
        <div class="explore-presets">
          <span class="explore-preset-label">おすすめルート：</span>
          ${presets.map(
        (p) => `<button class="filter-chip" data-explore-reset="${p.id}">${p.label}</button>`
      ).join("")}
        </div>

        <div class="explore-trail-bar">
          <span class="trail-title">たどった歴史の道：</span>
          <div class="trail-list">${trailHtml}</div>
        </div>

        <div class="explore-neighbors-box">
          <div class="detail-label">「${current.name}」と直接つながる歴史札をタップして進もう！</div>
          <div class="explore-neighbor-grid">
            ${neighbors.map((n) => {
        const era = ERAS[n.era];
        const cat = n.category ? CATEGORIES[n.category] : null;
        const tier = n.curriculumTier ? CURRICULUM_TIERS[n.curriculumTier] : null;
        return `
                  <button class="explore-node ${n.kind === "figure" ? "is-figure" : "is-related"}" data-explore-step="${n.id}">
                    <img src="${n.imagePath}" alt="${n.name}" />
                    <div class="explore-node-info">
                      <strong>${n.name}</strong>
                      <span>${era.shortName}・${tier ? tier.shortLabel : cat?.name ?? "関連"}</span>
                    </div>
                  </button>
                `;
      }).join("")}
          </div>
        </div>

        ${this.renderDetailView(current.id, false)}

        ${comboCatalogHtml}
      </div>
    `;
    }
    bindEvents() {
      this.root.querySelectorAll('[data-action="close-modal"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.hide();
        });
      });
      this.root.querySelectorAll("[data-tab]").forEach((el) => {
        el.addEventListener("click", () => {
          const tab = el.dataset.tab;
          if (tab) {
            this.onSelectSfx();
            this.activeTab = tab;
            this.focusedCardId = null;
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-era]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.eraFilter = el.dataset.era ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-kind]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.kindFilter = el.dataset.kind ?? "all";
          if (this.kindFilter !== "related") {
            this.categoryFilter = "all";
          }
          this.render();
        });
      });
      this.root.querySelectorAll("[data-cat]").forEach((el) => {
        el.addEventListener("click", () => {
          this.onSelectSfx();
          this.categoryFilter = el.dataset.cat ?? "all";
          this.render();
        });
      });
      this.root.querySelectorAll("[data-open-card]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.openCard;
          if (id) {
            this.onSelectSfx();
            this.focusedCardId = id;
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-jump-card]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.jumpCard;
          if (!id) return;
          this.onSelectSfx();
          if (this.activeTab === "explore" && !this.quickDetailMode) {
            this.exploreTrail = [...this.exploreTrail.slice(-7), id];
          } else {
            if (this.quickDetailMode && this.focusedCardId !== id) {
              this.detailHistory = [...this.detailHistory.slice(-9), id];
            }
            this.focusedCardId = id;
          }
          this.render();
          const body = this.root.querySelector(".study-modal-body");
          if (body) body.scrollTop = 0;
        });
      });
      const quickBackBtn = this.root.querySelector('[data-action="quick-detail-back"]');
      quickBackBtn?.addEventListener("click", () => {
        if (this.detailHistory.length <= 1) return;
        this.onSelectSfx();
        this.detailHistory.pop();
        this.focusedCardId = this.detailHistory[this.detailHistory.length - 1] ?? null;
        this.render();
        const body = this.root.querySelector(".study-modal-body");
        if (body) body.scrollTop = 0;
      });
      const switchCodexBtn = this.root.querySelector('[data-action="switch-to-codex"]');
      switchCodexBtn?.addEventListener("click", () => {
        this.onSelectSfx();
        this.quickDetailMode = false;
        this.activeTab = "study";
        this.render();
      });
      const backBtn = this.root.querySelector('[data-action="back-to-grid"]');
      backBtn?.addEventListener("click", () => {
        this.onSelectSfx();
        this.focusedCardId = null;
        this.render();
      });
      const openExploreBtn = this.root.querySelector('[data-action="open-in-explore"]');
      openExploreBtn?.addEventListener("click", () => {
        const cid = openExploreBtn.dataset.cardId;
        if (cid) {
          this.onSelectSfx();
          this.quickDetailMode = false;
          this.activeTab = "explore";
          this.focusedCardId = null;
          this.exploreTrail = [cid];
          this.render();
        }
      });
      this.root.querySelectorAll("[data-explore-step]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.exploreStep;
          if (id) {
            this.onSelectSfx();
            this.exploreTrail = [...this.exploreTrail.slice(-7), id];
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-explore-reset]").forEach((el) => {
        el.addEventListener("click", () => {
          const id = el.dataset.exploreReset;
          if (id) {
            this.onSelectSfx();
            this.exploreTrail = [id];
            this.render();
          }
        });
      });
      this.root.querySelectorAll("[data-trail-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.dataset.trailIdx);
          if (!Number.isNaN(idx) && idx >= 0 && idx < this.exploreTrail.length) {
            this.onSelectSfx();
            this.exploreTrail = this.exploreTrail.slice(0, idx + 1);
            this.render();
          }
        });
      });
    }
  };

  // src/ui/appView.ts
  var KANJI_NUMERALS = ["", "壱", "弐", "参", "四", "五", "六", "七", "八", "九", "拾"];
  function toKanjiNum(n) {
    return KANJI_NUMERALS[n] ?? String(n);
  }
  var AppView = class {
    root;
    modalRoot;
    engine;
    audio;
    collection;
    missionStore;
    studyModal;
    missionModal;
    albumModal;
    ambient = null;
    discoveryPromptCardId = null;
    missionDrawerOpen = false;
    lastScrollSignature = "";
    lastGameOverSignature = "";
    activeLongPressTimer = null;
    activeChargeTimer = null;
    activeLongPressEl = null;
    suppressClickUntil = 0;
    constructor(root, modalRoot, engine, audio, collection, missionStore) {
      this.root = root;
      this.modalRoot = modalRoot;
      this.engine = engine;
      this.audio = audio;
      this.collection = collection;
      this.missionStore = missionStore;
      this.studyModal = new StudyModalController(
        this.modalRoot,
        this.collection,
        () => this.audio.playSfx("select")
      );
      this.missionModal = new MissionModalController(
        this.modalRoot,
        this.missionStore,
        () => this.audio.playSfx("select"),
        () => this.render(this.engine.getSnapshot())
      );
      this.albumModal = new AlbumModalController(
        this.modalRoot,
        this.collection,
        this.missionStore,
        this.studyModal,
        () => this.audio.playSfx("select"),
        () => this.render(this.engine.getSnapshot())
      );
    }
    setAmbient(ambient) {
      this.ambient = ambient;
    }
    isStudyModalOpen() {
      return this.studyModal.isOpen();
    }
    isMissionModalOpen() {
      return this.missionModal.isOpen();
    }
    isAlbumModalOpen() {
      return this.albumModal.isOpen();
    }
    isAnyModalOpen() {
      return this.studyModal.isOpen() || this.missionModal.isOpen() || this.albumModal.isOpen();
    }
    closeStudyModal() {
      this.studyModal.hide();
    }
    closeAllModals() {
      if (this.studyModal.isOpen()) this.studyModal.hide();
      if (this.missionModal.isOpen()) this.missionModal.hide();
      if (this.albumModal.isOpen()) this.albumModal.hide();
    }
    openStudyModal(tab, cardId, inHandCardIds = []) {
      if (this.missionModal.isOpen()) this.missionModal.hide();
      if (this.albumModal.isOpen()) this.albumModal.hide();
      this.studyModal.show(tab, cardId, inHandCardIds);
    }
    openMissionModal(tab = "match", snap3) {
      if (this.studyModal.isOpen()) this.studyModal.hide();
      if (this.albumModal.isOpen()) this.albumModal.hide();
      this.missionModal.show(tab, snap3 ?? this.engine.getSnapshot());
    }
    openAlbumModal(tab = "cards", snap3) {
      if (this.studyModal.isOpen()) this.studyModal.hide();
      if (this.missionModal.isOpen()) this.missionModal.hide();
      this.albumModal.show(tab, snap3 ?? this.engine.getSnapshot());
    }
    getDisplayHandCardIds(snap3) {
      if (snap3.screen !== "playing") return [];
      const displayPlayer = snap3.mode === "vs_ai" ? snap3.players[0] : snap3.players[snap3.activePlayer];
      return displayPlayer.hand.map((h) => h.cardId);
    }
    openCardQuickDetail(cardId, snap3) {
      if (!CARD_BY_ID[cardId]) return;
      this.audio.unlockAndStartBgm();
      this.audio.playSfx("select");
      if (this.missionModal.isOpen()) this.missionModal.hide();
      if (this.albumModal.isOpen()) this.albumModal.hide();
      this.studyModal.showCardDetail(cardId, this.getDisplayHandCardIds(snap3));
    }
    clearLongPressTimers() {
      if (this.activeLongPressTimer !== null) {
        window.clearTimeout(this.activeLongPressTimer);
        this.activeLongPressTimer = null;
      }
      if (this.activeChargeTimer !== null) {
        window.clearTimeout(this.activeChargeTimer);
        this.activeChargeTimer = null;
      }
      if (this.activeLongPressEl) {
        this.activeLongPressEl.classList.remove("is-long-pressing");
        this.activeLongPressEl = null;
      }
    }
    checkFirstTimeDiscovery(snap3) {
      if (snap3.screen !== "playing") return;
      const active = snap3.players[snap3.activePlayer];
      if (active.isAi) return;
      const handIds = active.hand.map((h) => h.cardId);
      const newly = this.collection.recordObtained(handIds);
      if (snap3.lastDrawnUids.length > 0) {
        const drawnItem = active.hand.find((h) => snap3.lastDrawnUids.includes(h.uid) && newly.includes(h.cardId));
        if (drawnItem) {
          this.discoveryPromptCardId = drawnItem.cardId;
          return;
        }
      }
      if (newly.length > 0 && !this.discoveryPromptCardId) {
        const figFirst = newly.find((id) => CARD_BY_ID[id]?.kind === "figure") ?? newly[0];
        this.discoveryPromptCardId = figFirst;
      }
    }
    render(snap3) {
      this.clearLongPressTimers();
      this.checkFirstTimeDiscovery(snap3);
      this.missionModal.updateSnapshot(snap3);
      this.albumModal.updateSnapshot(snap3);
      if (snap3.screen === "title") {
        this.discoveryPromptCardId = null;
        this.missionDrawerOpen = false;
        this.lastGameOverSignature = "";
        this.ambient?.clearScrollFx();
        this.renderTitleScreen(snap3);
        return;
      }
      if (snap3.screen === "gameover") {
        this.discoveryPromptCardId = null;
        this.missionDrawerOpen = false;
        this.renderGameOverScreen(snap3);
        return;
      }
      this.lastGameOverSignature = "";
      this.renderGameplayScreen(snap3);
    }
    renderTitleScreen(snap3) {
      const featuredIds = [
        "fig_himiko",
        "fig_shomu",
        "fig_murasaki",
        "fig_nobunaga",
        "fig_saigo"
      ];
      const obtained = this.collection.getCount();
      const totalCards = Object.keys(CARD_BY_ID).length;
      const figCount = Object.values(CARD_BY_ID).filter((c) => c.kind === "figure").length;
      const relatedCount = totalCards - figCount;
      const isCpu = snap3.mode === "vs_ai";
      const diffProfile = AI_DIFFICULTY_PROFILES[snap3.aiDifficulty];
      const missionUnlocked = this.missionStore.getUnlockedCount();
      const missionTotal = LONG_TERM_MISSIONS.length;
      const equippedTitle = this.missionStore.getEquippedTitleLabel();
      const stats = this.missionStore.getStats();
      const modeBadge = isCpu ? `AI対戦（${diffProfile.label}）・全${snap3.maxRounds}回戦` : `ローカル${snap3.playerCount}人対戦・全${snap3.maxRounds}回戦`;
      const startLabel = isCpu ? `🎓 対局をはじめる（AI:${diffProfile.label}・${snap3.maxRounds}回戦）` : `⚔️ ローカル${snap3.playerCount}人対戦をはじめる（全${snap3.maxRounds}回戦）`;
      this.root.innerHTML = `
      <div class="title-screen">
        <div class="title-top-actions">
          ${equippedTitle ? `<span class="title-equipped-pill" title="装備中の称号">🏅 ${equippedTitle}</span>` : ""}
          <button class="hud-pill-btn" data-action="toggle-mute">${this.audio.isMuted() ? "🔇 音オフ" : "🔊 音オン"}</button>
        </div>

        <div class="title-hero">
          <div class="title-emblem-tag">${modeBadge}｜${snap3.missionsEnabled ? "🎯 歴史ミッションON" : "通常ルール"}｜最終戦2倍</div>
          <h1 class="title-main">時代をつなぐ歴史札</h1>
          <p class="title-sub">
            人物${figCount}人＋歴史カード${relatedCount}種！4属性「人・政・文・戦」×時代×${HISTORICAL_THEMES.length}の歴史テーマ×専用つながり${SPECIAL_CONNECTION_COMBOS.length}種。<br />
            手札8枚から最大3枚交換 → 最大5枚で役づくり！交換しなければ+8点、最終${snap3.maxRounds}回戦は得点2倍！
          </p>
          <p class="tt-guide"><span class="tt-pill">小学6年生 社会・歴史</span><span class="tt-pill tt-pill-soft">TT-sensei</span><img class="tt-face" src="https://tt-sensei.github.io/navi-character-/assets/web/characters/nami/expressions/01-normal-smile.webp" alt="なみ" onerror="this.style.display='none'"><span><strong>なみ</strong>「人物とできごとのつながりを見つけると、役が強くなるよ。時代の流れを意識してみよう！」</span></p>
          <p class="tt-note">記録はこの端末の中だけに保存されます。外部へ送信しません。</p>

          <div class="title-card-fan" aria-hidden="true">
            ${featuredIds.map((id, i) => {
        const c = CARD_BY_ID[id];
        const era = ERAS[c.era];
        return `
                  <div class="fan-card" style="--fan-i:${i - 2};--fan-abs:${Math.abs(i - 2)};--era-color:${era.color};--era-accent:${era.accent}">
                    <div class="fan-card-top">${c.name}</div>
                    <img src="${c.imagePath}" alt="${c.name}" />
                    <div class="holo-sheen"></div>
                  </div>
                `;
      }).join("")}
          </div>

          <div class="title-config-box" role="region" aria-label="対局設定">
            <div class="config-row">
              <span class="config-label">対戦形式</span>
              <div class="config-pills">
                <button
                  type="button"
                  class="config-pill ${isCpu ? "is-active" : ""}"
                  data-config-mode="vs_ai"
                  aria-pressed="${isCpu ? "true" : "false"}"
                >🎓 AI対戦（2人）</button>
                <button
                  type="button"
                  class="config-pill ${!isCpu ? "is-active" : ""}"
                  data-config-mode="local2p"
                  aria-pressed="${!isCpu ? "true" : "false"}"
                >⚔️ ローカル対戦（2〜4人）</button>
              </div>
            </div>

            ${isCpu ? `
              <div class="config-row">
                <span class="config-label">AIの強さ</span>
                <div class="config-pills">
                  ${["easy", "normal", "hard"].map((diff) => {
        const prof = AI_DIFFICULTY_PROFILES[diff];
        const active = snap3.aiDifficulty === diff;
        return `
                        <button
                          type="button"
                          class="config-pill ${active ? "is-active" : ""}"
                          data-config-difficulty="${diff}"
                          aria-pressed="${active ? "true" : "false"}"
                          title="${prof.shortDesc}"
                        >${prof.icon} ${prof.label}</button>
                      `;
      }).join("")}
                </div>
              </div>
            ` : `
              <div class="config-row">
                <span class="config-label">プレイ人数</span>
                <div class="config-pills">
                  ${[2, 3, 4].map((cnt) => {
        const active = snap3.playerCount === cnt;
        return `
                        <button
                          type="button"
                          class="config-pill ${active ? "is-active" : ""}"
                          data-config-players="${cnt}"
                          aria-pressed="${active ? "true" : "false"}"
                        >👥 ${cnt}人対戦</button>
                      `;
      }).join("")}
                </div>
              </div>
            `}

            <div class="config-row">
              <span class="config-label">回戦数</span>
              <div class="config-pills">
                ${[3, 5, 7].map((rds) => {
        const active = snap3.maxRounds === rds;
        return `
                      <button
                        type="button"
                        class="config-pill ${active ? "is-active" : ""}"
                        data-config-rounds="${rds}"
                        aria-pressed="${active ? "true" : "false"}"
                      >${rds}回戦</button>
                    `;
      }).join("")}
              </div>
            </div>

            <div class="config-row">
              <span class="config-label">歴史ミッション</span>
              <div class="config-pills">
                <button
                  type="button"
                  class="config-pill ${snap3.missionsEnabled ? "is-active" : ""}"
                  data-config-missions="on"
                  aria-pressed="${snap3.missionsEnabled ? "true" : "false"}"
                >🎯 ON（特別お題あり）</button>
                <button
                  type="button"
                  class="config-pill ${!snap3.missionsEnabled ? "is-active" : ""}"
                  data-config-missions="off"
                  aria-pressed="${!snap3.missionsEnabled ? "true" : "false"}"
                >OFF（通常）</button>
              </div>
            </div>

            <div class="title-seat-preview" aria-label="参加メンバー">
              ${snap3.players.map(
        (p) => `
                  <span class="seat-chip">
                    <span class="player-dot ${p.colorClass}"></span>
                    <span class="seat-icon" aria-hidden="true">${p.icon}</span>
                    <span class="seat-name">${p.name}</span>
                    ${p.aiTagline ? `<small class="seat-tag">${p.aiTagline}</small>` : ""}
                  </span>
                `
      ).join("")}
            </div>
          </div>

          <div class="title-cta-stack">
            <button class="btn-primary-hero" data-action="start-match">
              ${startLabel}
            </button>
          </div>

          <div class="title-study-modes">
            <button class="mode-pill-btn is-album-mode-btn" data-open-album="cards">📔 歴史手帖（アルバム） (${obtained}/${totalCards})</button>
            <button class="mode-pill-btn is-mission-mode-btn" data-open-mission="match">🎯 歴史ミッション (${missionUnlocked}/${missionTotal})</button>
            <button class="mode-pill-btn is-record-mode-btn" data-open-mission="records">📊 記録・戦績${stats.highScore > 0 ? ` (${stats.highScore}点)` : ""}</button>
            <button class="mode-pill-btn" data-open-study="study">📖 学習モード</button>
            <button class="mode-pill-btn" data-open-study="explore">🔗 つながり発見</button>
          </div>
        </div>
      </div>
    `;
      this.root.querySelectorAll("[data-config-mode]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const mode = el.dataset.configMode === "local2p" ? "local2p" : "vs_ai";
          this.engine.setMatchConfig({
            mode,
            playerCount: mode === "vs_ai" ? 2 : snap3.playerCount
          });
        });
      });
      this.root.querySelectorAll("[data-config-players]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const cnt = Number(el.dataset.configPlayers);
          if (cnt === 2 || cnt === 3 || cnt === 4) {
            this.engine.setMatchConfig({ mode: "local2p", playerCount: cnt });
          }
        });
      });
      this.root.querySelectorAll("[data-config-difficulty]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const diff = el.dataset.configDifficulty;
          if (diff === "easy" || diff === "normal" || diff === "hard") {
            this.engine.setMatchConfig({ aiDifficulty: diff, mode: "vs_ai", playerCount: 2 });
          }
        });
      });
      this.root.querySelectorAll("[data-config-rounds]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const rds = Number(el.dataset.configRounds);
          if (rds === 3 || rds === 5 || rds === 7) {
            this.engine.setMatchConfig({ maxRounds: rds });
          }
        });
      });
      this.root.querySelectorAll("[data-config-missions]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const enabled = el.dataset.configMissions !== "off";
          this.engine.setMatchConfig({ missionsEnabled: enabled });
        });
      });
      this.root.querySelector('[data-action="start-match"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.startNewMatch();
      });
      this.root.querySelector('[data-action="toggle-mute"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.renderTitleScreen(snap3);
      });
      this.root.querySelectorAll("[data-open-album]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const raw = el.dataset.openAlbum;
          const tab = raw === "connections" ? "connections" : raw === "missions" ? "missions" : "cards";
          this.openAlbumModal(tab, snap3);
        });
      });
      this.root.querySelectorAll("[data-open-study]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          this.openStudyModal(el.dataset.openStudy ?? "study");
        });
      });
      this.root.querySelectorAll("[data-open-mission]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const raw = el.dataset.openMission;
          const tab = raw === "longterm" ? "longterm" : raw === "records" ? "records" : "match";
          this.openMissionModal(tab, snap3);
        });
      });
    }
    renderGameplayScreen(snap3) {
      const active = snap3.players[snap3.activePlayer] ?? snap3.players[0];
      const isAiTurn = active.isAi;
      const displayPlayer = snap3.mode === "vs_ai" ? snap3.players[0] : active;
      const otherPlayers = snap3.players.filter((p) => p.id !== displayPlayer.id);
      const selectedSet = new Set(isAiTurn ? [] : snap3.selectedUids);
      const connectedSet = new Set(snap3.connectedUids);
      const drawnSet = new Set(isAiTurn ? [] : snap3.lastDrawnUids);
      const inspectItem = displayPlayer.hand.find((h) => h.uid === snap3.focusedUid) ?? displayPlayer.hand.find((h) => drawnSet.has(h.uid)) ?? displayPlayer.hand[0];
      const inspectCard = inspectItem ? CARD_BY_ID[inspectItem.cardId] : null;
      const isExchangePhase = snap3.phase === "exchange" && !isAiTurn;
      const canConfirmExchange = isExchangePhase && snap3.selectedUids.length >= 1 && snap3.selectedUids.length <= 3;
      const isMakeYakuPhase = snap3.phase === "make_yaku" && !isAiTurn;
      const canPlayYaku = isMakeYakuPhase && Boolean(snap3.selectedYaku);
      const activeNoChangeBonus = snap3.noChangeBonusActive ? snap3.noChangeBonusPoints : 0;
      const roundMult = snap3.roundMultiplier;
      const calcPreviewPts = (basePts) => (basePts + activeNoChangeBonus) * roundMult;
      let discoveryHtml = "";
      if (this.discoveryPromptCardId && !snap3.scrollEvent && snap3.phase !== "handoff") {
        const dc = CARD_BY_ID[this.discoveryPromptCardId];
        if (dc) {
          const q = dc.kind === "figure" ? FIGURE_STUDY_PROFILES[dc.id]?.discoveryQuestion : getRelatedStudyProfile(dc.id).discoveryQuestion;
          discoveryHtml = `
          <div class="discovery-toast" role="status">
            <div class="discovery-toast-main">
              <span class="discovery-badge">✨ はじめて獲得！</span>
              <span class="discovery-question">${q}</span>
            </div>
            <div class="discovery-toast-actions">
              <button class="btn-discovery-read" data-action="read-discovery" data-card-id="${dc.id}">解説を見る</button>
              <button class="btn-discovery-close" data-action="dismiss-discovery" aria-label="閉じる">✕</button>
            </div>
          </div>
        `;
        }
      }
      let yakuBarHtml = "";
      if (isAiTurn) {
        const aiActionText = snap3.phase === "exchange" ? "手札8枚を見て交換する札を選んでいます…" : snap3.noChangeBonusActive ? "交換なしで勝負！捨てないボーナス付きで役を選んでいます…" : "8枚から最適な基本の役・歴史テーマの役を選んでいます…";
        yakuBarHtml = `
        <div class="yaku-builder-bar is-ai-thinking">
          <div class="ai-thinking-row">
            <span class="yaku-cat-pill">${active.icon} AI思考中</span>
            <span class="ai-thinking-text">${active.name}が${aiActionText}</span>
            ${snap3.noChangeBonusActive ? `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス +${snap3.noChangeBonusPoints}点</span>` : ""}
            ${snap3.isFinalRound ? '<span class="yaku-sub-pill is-final-mult">🔥 最終戦 得点×2</span>' : ""}
          </div>
        </div>
      `;
      } else if (isExchangePhase) {
        const keptCount = Math.max(0, displayPlayer.hand.length - snap3.lastRefillCount);
        const refillNote = snap3.currentRound >= 2 ? snap3.lastRefillCount > 0 ? `残した${keptCount}枚＋${snap3.lastRefillCount}枚補充して8枚！` : "前の回の手札8枚をそのまま持ち越し！" : "";
        const hintYakus = snap3.suggestedYakus.length > 0 ? `<div class="discard-yaku-hint">いまの手札で出せる役候補：${snap3.suggestedYakus.slice(0, 2).map((s) => `${s.primaryName} (+${s.totalPoints}点)`).join(" ／ ")}（交換せず進むと <strong>+${snap3.noChangeBonusPoints}点ボーナス</strong>${snap3.isFinalRound ? "・最終戦×2！" : ""}）</div>` : `<div class="discard-yaku-hint">同じ歴史テーマ・同じ属性・同じ時代の札を残して入れ替えよう！（交換しなければ +${snap3.noChangeBonusPoints}点ボーナス）</div>`;
        yakuBarHtml = `
        <div class="yaku-builder-bar is-discard-phase">
          <div class="discard-guide-row">
            <span class="yaku-cat-pill is-discard-pill">① カード交換（最大3枚）</span>
            <span class="discard-guide-text">${snap3.selectedUids.length > 0 ? `${snap3.selectedUids.length}枚選択中：「選んで交換」で同じ枚数を山札から引きます！` : `${refillNote}最大3枚交換するか、「交換しない」で捨てないボーナス +${snap3.noChangeBonusPoints}点を狙おう！`}</span>
          </div>
          ${hintYakus}
        </div>
      `;
      } else if (snap3.selectedYaku) {
        const y = snap3.selectedYaku;
        const isSpecialCombo = y.hasThemeYaku;
        const subtotalPts = y.totalPoints + activeNoChangeBonus;
        const finalPreviewPts = subtotalPts * roundMult;
        const breakdownPills = [
          ...y.yakus.map(
            (item) => `<span class="yaku-sub-pill ${item.kind === "theme" ? "is-theme" : "is-basic"}">${item.themeName ? `${item.name}「${item.themeName}」` : item.name} +${item.points}点</span>`
          ),
          ...activeNoChangeBonus > 0 ? [
            `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス +${activeNoChangeBonus}点</span>`
          ] : [],
          ...roundMult > 1 ? [
            `<span class="yaku-sub-pill is-final-mult">🔥 最終戦 得点×${roundMult}</span>`
          ] : []
        ].join("");
        const formulaHint = roundMult > 1 ? `<small class="yaku-preview-formula">(${subtotalPts}点×2)</small>` : "";
        yakuBarHtml = `
        <div class="yaku-builder-bar is-valid ${isSpecialCombo ? "is-special-combo" : ""} ${snap3.isFinalRound ? "is-final-preview" : ""}">
          <div class="yaku-preview-head">
            <span class="yaku-cat-pill ${isSpecialCombo ? "is-special-pill" : ""}">${y.categoryLabel}</span>
            <strong class="yaku-preview-name">${y.primaryName}</strong>
            <span class="yaku-preview-pts">合計 +${finalPreviewPts}点 ${formulaHint}</span>
          </div>
          <div class="yaku-breakdown-row">${breakdownPills}</div>
        </div>
      `;
      } else {
        const invalidMsg = snap3.selectedUids.length >= 1 ? `<div class="yaku-invalid-msg">選んだ${snap3.selectedUids.length}枚ではまだ役になりません。同じ歴史テーマ2〜5枚、同じ属性3〜4枚、同時代3枚、連続する3時代、4属性そろいを目指そう！</div>` : "";
        const activeBonusStrip = activeNoChangeBonus > 0 || snap3.isFinalRound ? `<div class="active-bonus-strip">
              ${activeNoChangeBonus > 0 ? `<span class="yaku-sub-pill is-nochange">✨ 捨てないボーナス発動中 (+${activeNoChangeBonus}点)</span>` : ""}
              ${snap3.isFinalRound ? '<span class="yaku-sub-pill is-final-mult">🔥 最終戦！合計得点×2</span>' : ""}
            </div>` : "";
        const chipsHtml = snap3.suggestedYakus.length > 0 ? snap3.suggestedYakus.map((sug, idx) => {
          const effPts = calcPreviewPts(sug.totalPoints);
          return `
              <button
                class="yaku-chip ${sug.hasThemeYaku ? "is-hist" : "is-attr"}"
                data-suggest-idx="${idx}"
              >
                <span class="yaku-chip-tag">${sug.categoryLabel}</span>
                <span class="yaku-chip-name">${sug.primaryName}</span>
                <strong class="yaku-chip-pts">+${effPts}点${roundMult > 1 ? " (×2)" : ""}</strong>
              </button>
            `;
        }).join("") : '<span class="meld-hint">手札8枚から最大5枚選んで役をつくろう！</span>';
        yakuBarHtml = `
        <div class="yaku-builder-bar ${activeNoChangeBonus > 0 || snap3.isFinalRound ? "has-active-bonus" : ""}">
          ${activeBonusStrip}
          ${invalidMsg}
          <div class="yaku-suggest-row">
            <span class="yaku-suggest-label">出せる役（タップで選択）</span>
            <div class="yaku-chip-list">${chipsHtml}</div>
          </div>
        </div>
      `;
      }
      const hasOverlay = Boolean(snap3.scrollEvent) || snap3.phase === "handoff";
      const selectedFinalPts = snap3.selectedYaku ? calcPreviewPts(snap3.selectedYaku.totalPoints) : 0;
      const missionsActive = snap3.missionsEnabled && snap3.matchMissions.length > 0;
      const completedSet = new Set(displayPlayer.completedMissionIds);
      const completedMissionCount = missionsActive ? snap3.matchMissions.filter((m) => completedSet.has(m.id)).length : 0;
      const missionDrawerHtml = missionsActive && this.missionDrawerOpen ? `
          <div class="mission-inline-drawer" role="region" aria-label="対局内ミッション">
            <div class="mission-drawer-head">
              <strong>🎯 対局内ミッション（${displayPlayer.name}：${completedMissionCount}/${snap3.matchMissions.length}達成・計+${displayPlayer.missionBonusTotal}点）</strong>
              <div class="mission-drawer-actions">
                <button type="button" class="btn-drawer-link" data-open-mission="match">詳細・実績 →</button>
                <button type="button" class="btn-drawer-close" data-action="toggle-mission-drawer" aria-label="折りたたむ">▲</button>
              </div>
            </div>
            <div class="mission-drawer-grid">
              ${snap3.matchMissions.map((m) => {
        const prog = Math.min(m.targetCount, displayPlayer.missionProgress[m.id] ?? 0);
        const done = completedSet.has(m.id);
        return `
                    <div class="mission-mini-item ${done ? "is-done" : ""}">
                      <div class="mission-mini-top">
                        <span class="mission-mini-title">${m.icon} ${m.title}</span>
                        <span class="mission-mini-pts">${done ? "達成 ✓" : `+${m.bonusPoints}点`}</span>
                      </div>
                      <div class="mission-mini-desc">${m.description}</div>
                      <div class="mission-mini-prog">${prog}/${m.targetCount}</div>
                    </div>
                  `;
      }).join("")}
            </div>
          </div>
        ` : "";
      this.root.innerHTML = `
      <div class="game-shell ${hasOverlay ? "has-overlay" : ""} ${snap3.isFinalRound ? "is-final-round-shell" : ""}">
        <!-- Top HUD Bar -->
        <header class="game-hud ${snap3.isFinalRound ? "is-final-round" : ""}">
          <div class="hud-meta-row">
            <div class="round-pill ${snap3.isFinalRound ? "is-final-round" : ""}">
              ${snap3.isFinalRound ? `🔥 最終戦！第${snap3.currentRound}回戦・得点2倍` : `第${snap3.currentRound}回戦 / 全${snap3.maxRounds}回戦`}
            </div>
            <div class="hud-tools">
              ${missionsActive ? `<button class="hud-pill-btn is-mission-pill ${completedMissionCount === snap3.matchMissions.length ? "is-all-done" : ""} ${this.missionDrawerOpen ? "is-open" : ""}" data-action="toggle-mission-drawer" aria-expanded="${this.missionDrawerOpen ? "true" : "false"}">🎯 お題 ${completedMissionCount}/${snap3.matchMissions.length}</button>` : ""}
              <button class="hud-pill-btn is-album-hud-btn" data-open-album="cards">📔 歴史手帖</button>
              <button class="hud-pill-btn" data-open-study="study">📖 図鑑</button>
              <button class="hud-pill-btn" data-open-study="explore">🔗 つながり</button>
              <button class="hud-pill-btn" data-action="toggle-mute">${this.audio.isMuted() ? "🔇" : "🔊"}</button>
            </div>
          </div>
          <div class="hud-players players-count-${snap3.players.length}">
            ${snap3.players.map(
        (p) => `
              <div class="player-plate ${snap3.activePlayer === p.id ? "is-turn" : ""}">
                <div class="player-plate-id">
                  <span class="player-dot ${p.colorClass}"></span>
                  <span class="player-icon" aria-hidden="true">${p.icon}</span>
                  <span class="player-name">${p.name}</span>
                </div>
                <div class="player-plate-stats">
                  <strong class="player-score">${p.score}点</strong>
                  <span class="player-yaku-badge">${p.roundsCompleted}/${snap3.maxRounds}回</span>
                </div>
              </div>
            `
      ).join("")}
          </div>
        </header>

        ${missionDrawerHtml}
        ${discoveryHtml}

        <!-- Center Tabletop Area -->
        <main class="table-center">
          <section class="deck-zone">
            <div class="turn-status-banner ${snap3.isFinalRound ? "is-final-round" : ""}">
              <span class="turn-who">${active.icon} ${active.name}の番（第${snap3.currentRound}回戦）</span>
              ${snap3.isFinalRound ? '<span class="status-bonus-badge is-final-badge">🔥 ラスト2倍（全得点×2）</span>' : ""}
              ${snap3.noChangeBonusActive && snap3.phase === "make_yaku" ? `<span class="status-bonus-badge is-nochange-badge">✨ 捨てないボーナス +${snap3.noChangeBonusPoints}点</span>` : ""}
              <span class="turn-step">${active.isAi ? snap3.phase === "exchange" ? `${active.name}がカード交換を考えています…` : `${active.name}が役をつくっています…` : isExchangePhase ? snap3.currentRound >= 2 && snap3.lastRefillCount > 0 ? `① 手札を8枚に補充（+${snap3.lastRefillCount}枚）→ 最大3枚交換` : "① 手札8枚から最大3枚交換（交換しなければ+8点ボーナス）" : "② 8枚から最大5枚選んで「役を確定」（残った札は次の回へ持ち越し）"}</span>
            </div>

            <div class="deck-and-discards">
              <div class="deck-pile-static">
                <div class="deck-stack">
                  <img src="assets/card_back.webp" alt="山札" />
                </div>
                <div class="deck-label">
                  <strong>山札</strong>
                  <span>残り ${snap3.deckRemaining}枚</span>
                  ${snap3.reshuffleCount > 0 ? `<small class="deck-reshuffle-note">再補充 ${snap3.reshuffleCount}回</small>` : ""}
                </div>
              </div>

              <div class="discard-showcase">
                <div class="discard-header">
                  <span>対戦ログ・役の得点表</span>
                  <small>${snap3.mode === "vs_ai" ? `AI対戦(${AI_DIFFICULTY_PROFILES[snap3.aiDifficulty].label})` : `ローカル${snap3.playerCount}人`}・全${snap3.maxRounds}回戦</small>
                </div>
                <div class="yaku-quick-legend">
                  <span>トリオ5</span>
                  <span>時代そろい6</span>
                  <span>時代の流れ8</span>
                  <span>カルテット9</span>
                  <span>オール属性10</span>
                  <span>フルハウス12</span>
                  <span class="is-theme-legend">つながり2〜5: 12/24/40/60点</span>
                  <span class="is-theme-legend is-direct-legend">直接リンク: +8点/組</span>
                  <span class="is-theme-legend is-combo-legend">専用コンボ: +14〜18点</span>
                  <span class="is-bonus-legend">捨てないボーナス +${snap3.noChangeBonusPoints}点</span>
                  <span class="is-final-legend">最終${snap3.maxRounds}回戦 得点×2</span>
                </div>
                <div class="yaku-history-list">
                  ${snap3.recentYakus.length === 0 ? `<div class="discard-empty">まだ役は出ていません。${missionsActive ? "上の「🎯 お題」や" : ""}捨てないボーナス(+8点)・最終${snap3.maxRounds}回戦の2倍で大逆転を狙おう！</div>` : snap3.recentYakus.slice().reverse().map(
        (rec) => `
                          <div class="yaku-history-row">
                            <span class="yh-who p${rec.playerId % 4 + 1}">${rec.playerIcon ?? ""}${rec.playerName} (${rec.round}回)</span>
                            <span class="yh-name">${rec.name}${(rec.noChangeBonus ?? 0) > 0 ? '<span class="yh-tag is-nc-tag">ノーチェンジ</span>' : ""}${(rec.roundMultiplier ?? 1) > 1 ? '<span class="yh-tag is-x2-tag">×2</span>' : ""}${(rec.missionBonus ?? 0) > 0 ? `<span class="yh-tag is-mission-tag">🎯お題+${rec.missionBonus}</span>` : ""}</span>
                            <strong class="yh-pts">+${rec.points}点</strong>
                          </div>
                        `
      ).join("")}
                </div>
              </div>
            </div>

            <!-- Live Yaku Preview & Quick-Select Suggestions -->
            ${yakuBarHtml}
          </section>

          <!-- Right: Compact Card Study Inspector -->
          <aside class="inspector-panel">
            ${inspectCard ? this.renderCompactInspector(inspectCard) : '<div class="inspector-empty">手札をタップすると属性・時代・歴史テーマ・学習解説が表示されます。</div>'}
          </aside>
        </main>

        <!-- Bottom Action Bar & Square Sticker Hand (8 cards) -->
        <section class="hand-dock ${isAiTurn ? "is-ai-turn" : ""}">
          <div class="action-bar">
            <button class="btn-action btn-sort" data-action="sort-hand" ${isAiTurn ? "disabled" : ""} title="手札は自動で時代順に整列されます">📅 時代順（自動）</button>
            ${snap3.selectedUids.length > 0 && !isAiTurn ? `<button class="btn-action btn-clear" data-action="clear-selection">選択解除 (${snap3.selectedUids.length})</button>` : ""}
            ${isExchangePhase ? `
                  <button class="btn-action btn-discard ${canConfirmExchange ? "is-ready" : ""}" data-action="exchange-cards" ${canConfirmExchange ? "" : "disabled"}>
                    🔄 選んで交換 (${snap3.selectedUids.length}/3枚)
                  </button>
                  <button class="btn-action btn-skip-discard is-bonus-btn" data-action="skip-exchange">
                    ✨ 交換しない (+${snap3.noChangeBonusPoints}点ボーナス) →
                  </button>
                ` : isMakeYakuPhase ? `
                  <button class="btn-action btn-pass" data-action="pass-turn">
                    役なしで終了 (0点)
                  </button>
                  <button class="btn-action btn-agari ${canPlayYaku ? "is-ready" : ""} ${canPlayYaku && snap3.selectedYaku?.hasThemeYaku ? "is-connection-ready" : ""}" data-action="play-yaku" ${canPlayYaku ? "" : "disabled"}>
                    ${canPlayYaku && snap3.selectedYaku?.hasThemeYaku ? `✨ つながり役を確定 (+${selectedFinalPts}点${roundMult > 1 ? " 🔥×2" : ""})` : `🏆 役を確定する${canPlayYaku && snap3.selectedYaku ? ` (+${selectedFinalPts}点${roundMult > 1 ? " 🔥×2" : ""})` : ""}`}
                  </button>
                ` : `
                  <button class="btn-action btn-agari" data-action="play-yaku" disabled>
                    🏆 役を確定する
                  </button>
                `}
          </div>

          <div class="hand-tray" role="list" aria-label="${displayPlayer.name}の手札">
            ${displayPlayer.hand.map((item) => {
        const c = CARD_BY_ID[item.cardId];
        if (!c) return "";
        const era = ERAS[c.era];
        const cat = c.category ? CATEGORIES[c.category] : null;
        const attrId = getCardAttribute(c);
        const attr = CARD_ATTRIBUTES[attrId];
        const isSelected = selectedSet.has(item.uid);
        const isDiscardSelected = isExchangePhase && isSelected;
        const isYakuReady = isMakeYakuPhase && isSelected && Boolean(snap3.selectedYaku);
        const isDrawn = drawnSet.has(item.uid);
        const isLinked = connectedSet.has(item.uid);
        return `
                  <div
                    class="sticker-card ${c.kind === "figure" ? "is-figure" : "is-related"} ${isDiscardSelected ? "is-discard-selected" : isSelected ? "is-selected" : ""} ${isYakuReady ? "is-yaku-ready" : ""} ${isDrawn ? "is-drawn" : ""} ${isLinked ? "is-linked" : ""} ${isAiTurn ? "is-disabled" : ""}"
                    style="--era-color:${era.color};--era-accent:${era.accent}"
                    data-card-uid="${item.uid}"
                    data-card-id="${c.id}"
                    role="button"
                    tabindex="${isAiTurn ? -1 : 0}"
                    aria-disabled="${isAiTurn ? "true" : "false"}"
                    aria-label="${c.name}（${era.shortName}・属性${attr.shortLabel}）長押しで解説とつながりを表示"
                  >
                    <div class="sticker-top-bar">
                      <span class="sticker-title">${c.name}</span>
                    </div>
                    <div class="sticker-art-box">
                      <img src="${c.imagePath}" alt="${c.name}" draggable="false" />
                      <div class="${c.kind === "figure" ? "holo-sheen" : "subtle-sheen"}"></div>
                      ${isLinked ? '<span class="bond-badge">縁</span>' : ""}
                      <button
                        type="button"
                        class="card-info-btn"
                        data-card-info="${c.id}"
                        aria-label="${c.name}の解説・つながりを見る"
                        title="解説・つながりを見る（長押しでも表示）"
                      >ⓘ</button>
                      <span class="attr-badge attr-${attr.id}" title="属性：${attr.shortLabel}（${attr.detail}）">${attr.shortLabel}</span>
                      ${isDiscardSelected ? '<span class="discard-check-badge">交換</span>' : isSelected ? '<span class="select-check-badge">✓</span>' : isDrawn ? '<span class="new-badge">新札</span>' : ""}
                    </div>
                    <div class="sticker-bottom-bar">
                      <span>${era.shortName}</span>
                      <span>${c.kind === "figure" ? "人物" : cat?.name ?? ""}</span>
                    </div>
                  </div>
                `;
      }).join("")}
          </div>
          <div class="opponent-mini-footer">
            <span>対戦相手：${otherPlayers.map((p) => `${p.icon}${p.name} ${p.score}点`).join(" ／ ")}</span>
            <span>札を長押し / ⓘ で解説・つながり表示｜時代順に自動整列</span>
          </div>
        </section>

        <!-- Turn Handoff Privacy Curtain (Local 2P) -->
        ${snap3.phase === "handoff" ? `
          <div class="handoff-overlay">
            <div class="handoff-card ${snap3.isFinalRound ? "is-final-handoff" : ""}">
              <div class="handoff-tag">ローカル${snap3.playerCount}人対戦・交代</div>
              ${snap3.isFinalRound ? `<div class="handoff-final-banner">🔥 最終第${snap3.maxRounds}回戦・得点2倍（ラスト2倍）！ 🔥</div>` : ""}
              <h2>次は ${active.name} の番（第${snap3.currentRound}回戦）</h2>
              <p>${snap3.currentRound >= 2 ? snap3.lastRefillCount > 0 ? `残した手札に${snap3.lastRefillCount}枚補充して8枚にしました。端末を渡したら下のボタンを押してください。` : "前の回の手札8枚をそのまま持ち越しました。端末を渡したら下のボタンを押してください。" : "手札が見えないように端末を渡したら、下のボタンを押してください。"}</p>
              <button class="btn-primary-hero" data-action="confirm-handoff">準備OK・手札を見る</button>
            </div>
          </div>
        ` : ""}

        <!-- Retro Parchment Scroll Unfurl Overlay -->
        ${snap3.scrollEvent ? this.renderScrollOverlay(snap3) : ""}
      </div>
    `;
      this.bindGameplayEvents(snap3);
      if (snap3.scrollEvent) {
        const ev = snap3.scrollEvent;
        const isConnection = Boolean(ev.hasThemeYaku) || ev.connectionTier && ev.connectionTier !== "none";
        const isRoundOrMatch = ev.kind === "round_summary" || ev.kind === "match_complete";
        if (isConnection || isRoundOrMatch) {
          const backLayer = this.root.querySelector(".scroll-fx-layer");
          const fgLayer = this.root.querySelector(".scroll-fx-foreground");
          const isGrandFx = ev.connectionTier === "grand" || ev.kind === "match_complete" || Boolean(ev.roundSummary?.isNextFinalRound);
          this.ambient?.mountScrollFx(backLayer, fgLayer, isGrandFx);
        } else {
          this.ambient?.clearScrollFx();
        }
        const sig = `${ev.kind}_${ev.title}_${ev.roundSummary?.completedRound ?? ""}_${snap3.turnCount}`;
        if (sig !== this.lastScrollSignature) {
          this.lastScrollSignature = sig;
          this.animateParchmentScroll();
        }
      } else {
        this.lastScrollSignature = "";
        this.ambient?.clearScrollFx();
      }
    }
    renderCompactInspector(card) {
      const era = ERAS[card.era];
      const cat = card.category ? CATEGORIES[card.category] : null;
      const attrId = getCardAttribute(card);
      const attr = CARD_ATTRIBUTES[attrId];
      const tier = card.curriculumTier ? CURRICULUM_TIERS[card.curriculumTier] : null;
      const isFig = card.kind === "figure";
      const profile = isFig ? FIGURE_STUDY_PROFILES[card.id] : null;
      const relProfile = !isFig ? getRelatedStudyProfile(card.id) : null;
      const themes = getCardThemes(card.id);
      const combos = getCardSpecialCombos(card.id);
      return `
      <div class="inspector-card">
        <div class="inspector-head">
          <img class="inspector-thumb" src="${card.imagePath}" alt="${card.name}" />
          <div class="inspector-meta">
            <div class="inspector-badges">
              <span class="mini-era-badge" style="background:${era.badgeBg}">${era.shortName}</span>
              <span class="mini-attr-badge attr-${attr.id}">属性:${attr.shortLabel}</span>
              ${tier ? `<span class="mini-tier-badge" style="background:${tier.bg};color:${tier.color}">${tier.shortLabel}</span>` : `<span class="mini-kind-badge">${cat?.icon ?? ""} ${cat?.name ?? ""}</span>`}
            </div>
            <h3>${card.name}</h3>
            <small>${card.reading}</small>
          </div>
        </div>
        <p class="inspector-desc">${isFig && profile ? profile.whoIsIt : card.description}</p>
        ${themes.length > 0 ? `<div class="inspector-themes">
                <strong>歴史テーマ：</strong>
                <div class="inspector-theme-chips">
                  ${themes.map((t) => `<span class="theme-mini-chip">${t.name}</span>`).join("")}
                </div>
              </div>` : ""}
        ${combos.length > 0 ? `<div class="inspector-themes inspector-combos">
                <strong>専用コンボ：</strong>
                <div class="inspector-theme-chips">
                  ${combos.map((cb) => `<span class="combo-mini-chip">✨ ${cb.name}</span>`).join("")}
                </div>
              </div>` : ""}
        <div class="inspector-remember">
          <span>覚えよう</span>${isFig && profile ? profile.rememberLine : relProfile?.rememberLine ?? ""}
        </div>
        <button class="btn-inspector-full" data-action="open-full-detail" data-card-id="${card.id}">
          詳しい解説・つながりを見る →
        </button>
      </div>
    `;
    }
    renderScrollOverlay(snap3) {
      const ev = snap3.scrollEvent;
      if (ev.kind === "round_summary" && ev.roundSummary) {
        return this.renderRoundSummaryScroll(ev.roundSummary, ev.description);
      }
      const matchedYakus = ev.matchedYakus ?? [];
      const connectionTier = ev.connectionTier ?? (ev.hasThemeYaku ? "theme" : "none");
      const missionAwards = ev.missionAwards ?? [];
      const missionBonusPoints = ev.missionBonusPoints ?? 0;
      const hasMissionClear = missionAwards.length > 0;
      const isConnectionScroll = Boolean(ev.hasThemeYaku) || connectionTier !== "none" || hasMissionClear;
      const isGrandConnection = connectionTier === "grand" || hasMissionClear;
      const isMatchComplete = ev.kind === "match_complete";
      const noChangeBonus = ev.noChangeBonus ?? 0;
      const roundMult = ev.roundMultiplier ?? 1;
      const isFinalScroll = Boolean(ev.isFinalRound) || roundMult > 1 || isMatchComplete;
      const basePoints = ev.basePoints ?? matchedYakus.reduce((sum, y) => sum + y.points, 0);
      const subtotalPoints = basePoints + noChangeBonus;
      const hasDedicatedDirectItem = matchedYakus.some((y) => y.id.startsWith("direct_link_"));
      const bonusRowsHtml = [
        ...noChangeBonus > 0 ? [
          `
              <div class="scroll-yaku-item is-bonus-item">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam is-bonus-fam">ボーナス</span>
                  <strong>✨ 捨てないボーナス（ノーチェンジ）</strong>
                  <span class="yaku-pts">+${noChangeBonus}点</span>
                </div>
                <div class="scroll-yaku-reason">手札を1枚も交換せずに役を成立させた特別ボーナス！</div>
              </div>
            `
        ] : [],
        ...roundMult > 1 && matchedYakus.length > 0 ? [
          `
              <div class="scroll-yaku-item is-final-item">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam is-final-fam">最終戦倍率</span>
                  <strong>🔥 最終第${snap3.maxRounds}回戦 得点2倍（ラスト2倍）</strong>
                  <span class="yaku-pts">×${roundMult}（小計 ${subtotalPoints * roundMult}点）</span>
                </div>
                <div class="scroll-yaku-reason">最終戦の逆転ルール！役と捨てないボーナスの小計 ${subtotalPoints}点 が2倍に！</div>
              </div>
            `
        ] : [],
        ...missionAwards.map(
          (award) => `
          <div class="scroll-yaku-item is-mission-item">
            <div class="scroll-yaku-item-head">
              <span class="yaku-fam is-mission-fam">🎯 歴史ミッション達成</span>
              <strong>${award.icon} ${award.title}</strong>
              <span class="yaku-pts">+${award.bonusPoints}点</span>
            </div>
            <div class="scroll-yaku-reason">${award.description}</div>
          </div>
        `
        )
      ].join("");
      const yakuHtml = matchedYakus.length > 0 ? `
          <div class="scroll-yaku-list">
            ${matchedYakus.map(
        (y) => `
              <div class="scroll-yaku-item ${y.kind === "theme" ? "is-theme-item" : ""} ${y.isSpecialCombo ? "is-combo-item" : ""} ${y.id.startsWith("direct_link_") ? "is-direct-item" : ""}">
                <div class="scroll-yaku-item-head">
                  <span class="yaku-fam ${y.kind === "theme" ? "is-theme-fam" : ""} ${y.isSpecialCombo ? "is-combo-fam" : ""} ${y.id.startsWith("direct_link_") ? "is-direct-fam" : ""}">${y.kindLabel}</span>
                  <strong>${y.themeName ? `${y.name}「${y.themeName}」` : y.name}</strong>
                  <span class="yaku-pts">+${y.points}点</span>
                </div>
                <div class="scroll-yaku-reason">${y.reason}</div>
                ${y.kind === "theme" ? `
                  <div class="scroll-theme-learn">
                    ${y.themeDescription ? `<div class="stl-theme-desc">📖 <strong>${y.isSpecialCombo ? "【専用つながり解説】" : "【共通テーマ】"}</strong>${y.themeDescription}</div>` : ""}
                    ${y.directLinkNote && (y.id.startsWith("direct_link_") || !hasDedicatedDirectItem) ? `<div class="stl-direct">🔗 <strong>【直接の関係】</strong>${y.directLinkNote}</div>` : ""}
                    ${y.causalityNote && !y.id.startsWith("direct_link_") ? `<div class="stl-note">💡 <strong>【つながりの見方】</strong>${y.causalityNote}</div>` : ""}
                  </div>
                ` : ""}
              </div>
            `
      ).join("")}
            ${bonusRowsHtml}
          </div>
        ` : "";
      const rawCardIds = (ev.cardIds ?? []).slice(0, 5);
      const orderedCardIds = isConnectionScroll ? this.orderCardsForConnectionDisplay(rawCardIds) : rawCardIds;
      const directCardSet = /* @__PURE__ */ new Set();
      for (let i = 0; i < orderedCardIds.length; i++) {
        for (let j = i + 1; j < orderedCardIds.length; j++) {
          if (areHistoricallyLinked(orderedCardIds[i], orderedCardIds[j])) {
            directCardSet.add(orderedCardIds[i]);
            directCardSet.add(orderedCardIds[j]);
          }
        }
      }
      const cardsHtml = orderedCardIds.length > 0 ? `
          <div class="scroll-card-strip ${isConnectionScroll ? "is-connected-strip" : ""}">
            ${orderedCardIds.map((cid, idx) => {
        const c = CARD_BY_ID[cid];
        if (!c) return "";
        const attr = CARD_ATTRIBUTES[getCardAttribute(c)];
        const isDirectCard = directCardSet.has(cid);
        const nextCid = orderedCardIds[idx + 1];
        const isNextDirect = nextCid ? areHistoricallyLinked(cid, nextCid) : false;
        const connectorHtml = isConnectionScroll && nextCid ? `
                      <div class="scroll-thread-connector ${isNextDirect ? "is-direct" : "is-theme"}" aria-hidden="true">
                        <span class="thread-line"></span>
                        <span class="thread-knot">${isNextDirect ? "縁" : "✦"}</span>
                        <span class="thread-line"></span>
                      </div>
                    ` : "";
        return `
                  <div class="scroll-mini-card ${isConnectionScroll ? "is-connected-card" : ""} ${isDirectCard ? "is-direct-card" : ""}" data-scroll-card-id="${c.id}" role="button" tabindex="0" title="${c.name}の解説・つながりを見る">
                    <div class="scroll-mini-art">
                      <img src="${c.imagePath}" alt="${c.name}" draggable="false" />
                      ${isDirectCard ? '<span class="scroll-mini-link-tag">縁</span>' : ""}
                      <span class="scroll-mini-info-dot" aria-hidden="true">ⓘ</span>
                    </div>
                    <span>[${attr.shortLabel}] ${c.name}</span>
                  </div>
                  ${connectorHtml}
                `;
      }).join("")}
          </div>
        ` : "";
      const ctaLabel = ev.kind === "yaku" ? "次の番へ進む" : "最終結果を見る →";
      const specialBannerHtml = ev.specialBadge ? isConnectionScroll ? `
          <div class="scroll-connection-rays" aria-hidden="true">
            <span class="scroll-ray-line is-left"></span>
            <div class="scroll-special-banner ${isGrandConnection ? "is-grand-banner" : ""} ${hasMissionClear ? "is-mission-clear-banner" : ""}">${ev.specialBadge}</div>
            <span class="scroll-ray-line is-right"></span>
          </div>
        ` : `<div class="scroll-special-banner">${ev.specialBadge}</div>` : "";
      const ruleBadgesHtml = noChangeBonus > 0 || isFinalScroll || missionBonusPoints > 0 ? `
          <div class="scroll-rule-badges">
            ${missionBonusPoints > 0 ? `<span class="scroll-rule-badge is-mission-scroll">🎯 歴史ミッション達成 +${missionBonusPoints}点</span>` : ""}
            ${noChangeBonus > 0 ? `<span class="scroll-rule-badge is-nochange-scroll">✨ 捨てないボーナス +${noChangeBonus}点</span>` : ""}
            ${isFinalScroll ? `<span class="scroll-rule-badge is-final-scroll">🔥 最終戦・得点${roundMult}倍！</span>` : ""}
          </div>
        ` : "";
      const baseExpr = roundMult > 1 ? noChangeBonus > 0 ? `(${basePoints}+${noChangeBonus})×${roundMult}` : `${basePoints}×${roundMult}` : noChangeBonus > 0 ? `${basePoints}+${noChangeBonus}` : `${basePoints}`;
      const pointsFormulaHtml = matchedYakus.length > 0 && (roundMult > 1 || noChangeBonus > 0 || missionBonusPoints > 0) ? `<span class="scroll-pts-formula">${baseExpr}${missionBonusPoints > 0 ? `+お題${missionBonusPoints}` : ""}</span>` : "";
      const showWafuuFx = isConnectionScroll || isMatchComplete;
      const fxLayerHtml = showWafuuFx ? '<div class="scroll-fx-layer" aria-hidden="true"></div>' : "";
      const fgGoldLayerHtml = showWafuuFx ? '<div class="scroll-fx-foreground" aria-hidden="true"></div>' : "";
      const hankoHtml = isMatchComplete ? '<span class="wafuu-hanko-stamp is-scroll-stamp" aria-hidden="true">決着</span>' : hasMissionClear ? '<span class="wafuu-hanko-stamp is-scroll-stamp is-mission-stamp" aria-hidden="true">達成</span>' : "";
      return `
      <div class="scroll-overlay ${isConnectionScroll || isMatchComplete ? "is-connection-overlay" : ""} ${isGrandConnection || isMatchComplete ? "is-grand-overlay" : ""}">
        ${fxLayerHtml}
        <div class="parchment-stage ${isConnectionScroll ? "is-special-combo is-connection-burst" : ""} ${isGrandConnection ? "is-grand-connection" : ""} ${isFinalScroll ? "is-final-scroll-stage" : ""} ${isMatchComplete ? "is-match-complete-stage" : ""}">
          <img class="parchment-bg" src="assets/parchment_scroll.webp" alt="" aria-hidden="true" />
          ${showWafuuFx ? `
                <div class="washi-fiber-overlay" aria-hidden="true"></div>
                <div class="parchment-gold-shimmer" aria-hidden="true"></div>
                <div class="parchment-sheen-sweep" aria-hidden="true"></div>
                <span class="parchment-corner tl" aria-hidden="true"></span>
                <span class="parchment-corner tr" aria-hidden="true"></span>
                <span class="parchment-corner bl" aria-hidden="true"></span>
                <span class="parchment-corner br" aria-hidden="true"></span>
              ` : ""}
          <div class="parchment-content">
            ${specialBannerHtml}
            ${ruleBadgesHtml}
            <div class="scroll-kicker">${ev.subtitle}</div>
            <div class="wafuu-title-lockup">
              <h2 class="scroll-title">${ev.title}</h2>
              ${hankoHtml}
            </div>
            <div class="scroll-points-row ${isConnectionScroll ? "is-connection-pts" : ""} ${isFinalScroll ? "is-final-pts" : ""}">
              <span class="scroll-player">${ev.playerName}</span>
              <strong class="scroll-pts">+${ev.pointsGained}点</strong>
              ${pointsFormulaHtml}
            </div>
            ${cardsHtml}
            ${matchedYakus.length === 0 ? `<p class="scroll-desc">${ev.description}</p>` : ""}
            ${yakuHtml}
            <button class="btn-scroll-continue ${isConnectionScroll || isMatchComplete ? "is-connection-cta" : ""}" data-action="close-scroll">${ctaLabel}</button>
          </div>
        </div>
        ${fgGoldLayerHtml}
      </div>
    `;
    }
    renderRoundSummaryScroll(rs, description) {
      const completedKanji = toKanjiNum(rs.completedRound);
      const nextKanji = toKanjiNum(rs.nextRound);
      const stampText = rs.isNextFinalRound ? "最終戦" : "終局";
      const ctaLabel = rs.isNextFinalRound ? `🔥 最終第${rs.nextRound}回戦へ進む（得点2倍）` : `第${rs.nextRound}回戦へ進む →`;
      const rowsHtml = rs.rankings.map((row) => {
        const rankKanji = `${toKanjiNum(row.rank)}位`;
        const roundMissionTag = (row.roundMissionBonus ?? 0) > 0 ? `<span class="rs-mission-pill">🎯 お題+${row.roundMissionBonus}点</span>` : "";
        const roundGainHtml = row.roundPoints > 0 ? `<span class="rs-round-gain is-scored">+${row.roundPoints}点<small>（${row.roundYakuName}）</small></span>${roundMissionTag}` : `<span class="rs-round-gain is-zero">役なし（+0点）</span>`;
        return `
          <div class="rs-row ${row.isLeader ? "is-leader" : ""} ${row.isHuman ? "is-human" : ""}">
            <div class="rs-row-left">
              <span class="rs-rank-crest rank-${Math.min(4, row.rank)}">${rankKanji}</span>
              <span class="player-dot ${row.colorClass}"></span>
              <span class="rs-player-icon" aria-hidden="true">${row.icon}</span>
              <div class="rs-player-meta">
                <div class="rs-player-name-row">
                  <strong class="rs-player-name">${row.name}</strong>
                  ${row.isLeader ? '<span class="wafuu-mini-hanko">首位</span>' : ""}
                  ${(row.missionBonusTotal ?? 0) > 0 ? `<span class="rs-mission-total-chip">お題計+${row.missionBonusTotal}</span>` : ""}
                </div>
                <div class="rs-round-detail">第${rs.completedRound}回戦：${roundGainHtml}</div>
              </div>
            </div>
            <div class="rs-row-right">
              <strong class="rs-total-score">${row.score}<span>点</span></strong>
            </div>
          </div>
        `;
      }).join("");
      return `
      <div class="scroll-overlay is-round-summary-overlay ${rs.isNextFinalRound ? "is-grand-overlay is-final-next-overlay" : "is-connection-overlay"}">
        <div class="scroll-fx-layer" aria-hidden="true"></div>
        <div class="parchment-stage is-round-summary-stage ${rs.isNextFinalRound ? "is-final-scroll-stage is-grand-connection" : "is-connection-burst"}">
          <img class="parchment-bg" src="assets/parchment_scroll.webp" alt="" aria-hidden="true" />
          <div class="washi-fiber-overlay" aria-hidden="true"></div>
          <div class="parchment-gold-shimmer" aria-hidden="true"></div>
          <div class="parchment-sheen-sweep" aria-hidden="true"></div>
          <span class="parchment-corner tl" aria-hidden="true"></span>
          <span class="parchment-corner tr" aria-hidden="true"></span>
          <span class="parchment-corner bl" aria-hidden="true"></span>
          <span class="parchment-corner br" aria-hidden="true"></span>

          <div class="parchment-content rs-content">
            <div class="rs-kicker-row">
              <span class="rs-kicker-pill">全${rs.maxRounds}回戦・第${rs.completedRound}回戦 結果発表</span>
            </div>

            <div class="wafuu-title-lockup is-round-lockup">
              <h2 class="wafuu-brush-title">第${completedKanji}回戦 終局</h2>
              <span class="wafuu-hanko-stamp ${rs.isNextFinalRound ? "is-final-stamp" : ""}" aria-hidden="true">${stampText}</span>
            </div>

            <div class="wafuu-mizuhiki-divider" aria-hidden="true">
              <span class="mizuhiki-line"></span>
              <span class="mizuhiki-knot">❖</span>
              <span class="mizuhiki-line"></span>
            </div>

            ${rs.isNextFinalRound ? `<div class="rs-next-final-banner">🔥 次は最終 第${nextKanji}回戦！すべての得点が2倍の大勝負 🔥</div>` : `<p class="rs-lead-desc">${description}</p>`}

            <div class="round-summary-standings" role="list" aria-label="途中順位">
              ${rowsHtml}
            </div>

            <button class="btn-scroll-continue is-connection-cta ${rs.isNextFinalRound ? "is-final-cta" : ""}" data-action="close-scroll">
              ${ctaLabel}
            </button>
          </div>
        </div>
        <div class="scroll-fx-foreground" aria-hidden="true"></div>
      </div>
    `;
    }
    renderSensuSvg(outcome) {
      const isDefeat = outcome === "defeat";
      const fanFill = isDefeat ? "url(#sensuIndigo)" : "url(#sensuGold)";
      const ribColor = isDefeat ? "#d6c6a5" : "#8a2b14";
      const accentColor = isDefeat ? "#e2d4b7" : "#c43c29";
      return `
      <svg class="wafuu-sensu-svg" viewBox="0 0 240 120" width="240" height="120" aria-hidden="true">
        <defs>
          <linearGradient id="sensuGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#fff8d6" />
            <stop offset="45%" stop-color="#f4c451" />
            <stop offset="100%" stop-color="#c97b18" />
          </linearGradient>
          <linearGradient id="sensuIndigo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#5a6c8e" />
            <stop offset="50%" stop-color="#354664" />
            <stop offset="100%" stop-color="#1e2a40" />
          </linearGradient>
        </defs>
        <path d="M120 112 L16 54 A118 118 0 0 1 224 54 Z" fill="${fanFill}" stroke="#ffd97d" stroke-width="2.5" />
        <path d="M120 112 L38 66 A92 92 0 0 1 202 66 Z" fill="none" stroke="${accentColor}" stroke-width="1.6" stroke-dasharray="4 3" opacity="0.7" />
        <circle cx="120" cy="46" r="17" fill="${accentColor}" opacity="0.9" />
        <g stroke="${ribColor}" stroke-width="1.35" opacity="0.78">
          <line x1="120" y1="112" x2="46" y2="34" />
          <line x1="120" y1="112" x2="72" y2="20" />
          <line x1="120" y1="112" x2="96" y2="12" />
          <line x1="120" y1="112" x2="120" y2="10" />
          <line x1="120" y1="112" x2="144" y2="12" />
          <line x1="120" y1="112" x2="168" y2="20" />
          <line x1="120" y1="112" x2="194" y2="34" />
        </g>
        <circle cx="120" cy="110" r="5" fill="#7c2d12" stroke="#ffd97d" stroke-width="1.5" />
      </svg>
    `;
    }
    orderCardsForConnectionDisplay(cardIds) {
      if (cardIds.length <= 2) return cardIds;
      const remaining = [...cardIds];
      const ordered = [];
      const startIdx = remaining.findIndex(
        (id) => remaining.some((other) => other !== id && areHistoricallyLinked(id, other))
      );
      ordered.push(remaining.splice(startIdx >= 0 ? startIdx : 0, 1)[0]);
      while (remaining.length > 0) {
        const last = ordered[ordered.length - 1];
        const linkedIdx = remaining.findIndex((id) => areHistoricallyLinked(last, id));
        if (linkedIdx >= 0) {
          ordered.push(remaining.splice(linkedIdx, 1)[0]);
        } else {
          ordered.push(remaining.shift());
        }
      }
      return ordered;
    }
    animateParchmentScroll() {
      const stage = this.root.querySelector(".parchment-stage");
      const content = this.root.querySelector(".parchment-content");
      if (!stage) return;
      const isConnection = stage.classList.contains("is-connection-burst");
      const isRoundSummary = stage.classList.contains("is-round-summary-stage");
      gsapWithCSS.fromTo(
        stage,
        { scaleX: 0.24, scaleY: 0.92, opacity: 0.7 },
        {
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: isConnection || isRoundSummary ? 0.34 : 0.28,
          ease: isConnection || isRoundSummary ? "back.out(1.25)" : "power3.out",
          clearProps: "transform,opacity"
        }
      );
      if (content) {
        gsapWithCSS.fromTo(
          content,
          { opacity: 0.15, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.22,
            delay: 0.08,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      }
      const hanko = this.root.querySelector(".wafuu-hanko-stamp");
      if (hanko) {
        gsapWithCSS.fromTo(
          hanko,
          { scale: 1.65, rotation: -18, opacity: 0 },
          {
            scale: 1,
            rotation: -6,
            opacity: 1,
            duration: 0.26,
            delay: 0.15,
            ease: "back.out(1.7)",
            clearProps: "opacity"
          }
        );
      }
      if (isRoundSummary) {
        const rows = this.root.querySelectorAll(".rs-row");
        if (rows.length > 0) {
          gsapWithCSS.fromTo(
            rows,
            { y: 10, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.22,
              delay: 0.12,
              stagger: 0.055,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }
      }
      if (isConnection) {
        const rays = this.root.querySelectorAll(".scroll-ray-line");
        if (rays.length > 0) {
          gsapWithCSS.fromTo(
            rays,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.32,
              delay: 0.14,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }
        const connectors = this.root.querySelectorAll(".scroll-thread-connector");
        if (connectors.length > 0) {
          gsapWithCSS.fromTo(
            connectors,
            { scaleX: 0, opacity: 0 },
            {
              scaleX: 1,
              opacity: 1,
              duration: 0.28,
              delay: 0.2,
              stagger: 0.07,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }
        const cards = this.root.querySelectorAll(".scroll-mini-card.is-connected-card");
        if (cards.length > 0) {
          gsapWithCSS.fromTo(
            cards,
            { y: 10, opacity: 0.25 },
            {
              y: 0,
              opacity: 1,
              duration: 0.24,
              delay: 0.15,
              stagger: 0.05,
              ease: "power2.out",
              clearProps: "transform,opacity"
            }
          );
        }
      }
    }
    animateGameOverReveal() {
      const card = this.root.querySelector(".gameover-card");
      if (card) {
        gsapWithCSS.fromTo(
          card,
          { scale: 0.93, y: 16, opacity: 0.2 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.36,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }
        );
      }
      const sensu = this.root.querySelector(".wafuu-sensu-wrap");
      if (sensu) {
        gsapWithCSS.fromTo(
          sensu,
          { scale: 0.62, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.38,
            delay: 0.06,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity"
          }
        );
      }
      const stamp = this.root.querySelector(".wafuu-hanko-stamp.is-result-stamp");
      if (stamp) {
        gsapWithCSS.fromTo(
          stamp,
          { scale: 1.75, rotation: -20, opacity: 0 },
          {
            scale: 1,
            rotation: -7,
            opacity: 1,
            duration: 0.28,
            delay: 0.18,
            ease: "back.out(1.8)",
            clearProps: "opacity"
          }
        );
      }
      const rows = this.root.querySelectorAll(".standing-row");
      if (rows.length > 0) {
        gsapWithCSS.fromTo(
          rows,
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.24,
            delay: 0.12,
            stagger: 0.055,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }
        );
      }
    }
    renderGameOverScreen(snap3) {
      const ranked = [...snap3.players].sort((a, b) => {
        if (b.score !== a.score) return b.score - a.score;
        if (b.yakuCount !== a.yakuCount) return b.yakuCount - a.yakuCount;
        return a.id - b.id;
      });
      const winnerSet = new Set(snap3.winnerIndices);
      const isDraw = snap3.winnerIndices.length > 1;
      const isVsAi = snap3.mode === "vs_ai";
      const outcome = isDraw ? "draw" : isVsAi ? snap3.winnerIndices.includes(0) ? "victory" : "defeat" : "victory";
      const winner = snap3.winnerIndex >= 0 ? snap3.players[snap3.winnerIndex] : null;
      const stampLabel = outcome === "victory" ? "優勝" : outcome === "draw" ? "引分" : "惜敗";
      const headline = outcome === "draw" ? "🤝 同点首位！白熱の引き分け" : outcome === "defeat" && winner ? `惜敗… ${winner.icon} ${winner.name} の優勝` : winner ? `🏆 ${winner.icon} ${winner.name} の優勝！` : "🤝 引き分け！名勝負でした！";
      const outcomeSub = outcome === "victory" ? "歴史の縁を鮮やかに結び、見事頂点に輝きました！" : outcome === "draw" ? "互角の知略がぶつかり合った、見事な名勝負でした！" : "あと一歩！歴史のつながりを活かして次の対局で雪辱を果たそう！";
      const modeSummary = snap3.mode === "vs_ai" ? `AI対戦（${AI_DIFFICULTY_PROFILES[snap3.aiDifficulty].label}）・全${snap3.maxRounds}回戦` : `ローカル${snap3.playerCount}人対戦・全${snap3.maxRounds}回戦`;
      const humanBestScore = snap3.mode === "vs_ai" ? snap3.players[0]?.score ?? 0 : Math.max(...snap3.players.map((p) => p.score));
      const newRecordBannerHtml = snap3.isNewHighScore ? `
        <div class="new-record-banner" role="status">
          <span class="nr-spark" aria-hidden="true">🎊</span>
          <strong>NEW RECORD！ 最高スコア新記録（${humanBestScore}点）</strong>
          ${snap3.previousHighScore > 0 ? `<small>前回記録 ${snap3.previousHighScore}点 を更新！</small>` : "<small>初の最高スコアを記録しました！</small>"}
        </div>
      ` : "";
      const newlyUnlockedHtml = snap3.newlyUnlockedLongTermIds.length > 0 ? `
          <div class="gameover-unlock-box">
            <div class="gameover-unlock-head">🏅 新しい長期ミッション・称号を獲得！</div>
            <div class="gameover-unlock-list">
              ${snap3.newlyUnlockedLongTermIds.map((id) => {
        const def = LONG_TERM_MISSION_BY_ID[id];
        if (!def) return "";
        return `<span class="gameover-unlock-pill">${def.icon} ${def.title}（称号「${def.rewardTitle}」）</span>`;
      }).join("")}
            </div>
          </div>
        ` : "";
      let lastScore = null;
      let currentRank = 1;
      const standingsHtml = ranked.map((p, idx) => {
        if (lastScore !== null && p.score < lastScore) {
          currentRank = idx + 1;
        }
        lastScore = p.score;
        const rankMedal = currentRank === 1 ? "🥇" : currentRank === 2 ? "🥈" : currentRank === 3 ? "🥉" : "◇";
        const rankLabel = `${rankMedal} ${toKanjiNum(currentRank)}位`;
        const isWinner = winnerSet.has(p.id);
        const yakusHtml = p.scoredYakus.length > 0 ? p.scoredYakus.map(
          (rec) => `<span class="standing-yaku-pill">${rec.round}回: ${rec.name} (+${rec.points}点${(rec.roundMultiplier ?? 1) > 1 ? " ×2" : ""}${(rec.missionBonus ?? 0) > 0 ? ` 🎯+${rec.missionBonus}` : ""})</span>`
        ).join("") : '<span class="standing-yaku-pill is-empty">獲得役なし</span>';
        const missionSummaryHtml = p.missionBonusTotal > 0 ? `<div class="standing-mission-line">🎯 歴史ミッション達成：${p.completedMissionIds.length}件（ボーナス計 +${p.missionBonusTotal}点）</div>` : "";
        return `
          <div class="standing-row ${isWinner ? "is-winner" : ""} ${!p.isAi ? "is-human-standing" : ""}">
            <div class="standing-main">
              <div class="standing-left">
                <span class="standing-rank rank-${Math.min(4, currentRank)}">${rankLabel}</span>
                <span class="player-dot ${p.colorClass}"></span>
                <span class="player-icon" aria-hidden="true">${p.icon}</span>
                <span class="standing-name">${p.name}</span>
                ${isWinner ? '<span class="wafuu-mini-hanko is-champion-mini">優勝</span>' : ""}
              </div>
              <div class="standing-right">
                <strong class="standing-score">${p.score}点</strong>
                <small class="standing-yaku-cnt">${p.yakuCount}役 成立</small>
              </div>
            </div>
            ${missionSummaryHtml}
            <div class="standing-yakus">${yakusHtml}</div>
          </div>
        `;
      }).join("");
      this.root.innerHTML = `
      <div class="gameover-screen is-wafuu-gameover is-outcome-${outcome}">
        <div class="gameover-byobu-backdrop" aria-hidden="true"></div>
        <div class="scroll-fx-layer" aria-hidden="true"></div>

        <div class="gameover-card is-multiplayer is-wafuu-result is-outcome-${outcome}">
          <div class="washi-fiber-overlay" aria-hidden="true"></div>
          <div class="parchment-gold-shimmer" aria-hidden="true"></div>
          ${outcome === "victory" ? '<div class="parchment-sheen-sweep" aria-hidden="true"></div>' : ""}
          <span class="parchment-corner tl" aria-hidden="true"></span>
          <span class="parchment-corner tr" aria-hidden="true"></span>
          <span class="parchment-corner bl" aria-hidden="true"></span>
          <span class="parchment-corner br" aria-hidden="true"></span>

          <div class="gameover-card-inner">
            <div class="wafuu-sensu-wrap" aria-hidden="true">
              ${this.renderSensuSvg(outcome)}
            </div>
            <div class="gameover-kicker is-outcome-${outcome}">対局決着（${modeSummary}）</div>
            <div class="wafuu-title-lockup is-gameover-lockup">
              <h1 class="gameover-title wafuu-brush-title">${headline}</h1>
              <span class="wafuu-hanko-stamp is-result-stamp is-stamp-${outcome}" aria-hidden="true">${stampLabel}</span>
            </div>
            ${newRecordBannerHtml}
            <p class="gameover-outcome-sub">${outcomeSub}</p>

            <div class="wafuu-mizuhiki-divider" aria-hidden="true">
              <span class="mizuhiki-line"></span>
              <span class="mizuhiki-knot">❖</span>
              <span class="mizuhiki-line"></span>
            </div>

            ${newlyUnlockedHtml}

            <div class="gameover-standings">
              ${standingsHtml}
            </div>
            <p class="gameover-collection">コレクション図鑑：${this.collection.getCount()} / ${Object.keys(CARD_BY_ID).length}枚 獲得済み ｜ 最高スコア：${this.missionStore.getStats().highScore}点</p>
            <div class="gameover-actions">
              <button class="btn-primary-hero" data-action="rematch">もう一戦あそぶ（${modeSummary}）</button>
              <button class="btn-secondary-hero is-album-gameover-btn" data-open-album="cards">📔 歴史手帖（アルバム）を見る</button>
              <button class="btn-secondary-sm" data-open-mission="records">📊 記録・ミッション</button>
              <button class="btn-secondary-sm" data-action="to-title">タイトルにもどる（設定変更）</button>
            </div>
          </div>
        </div>

        <div class="scroll-fx-foreground" aria-hidden="true"></div>
      </div>
    `;
      const backLayer = this.root.querySelector(".scroll-fx-layer");
      const fgLayer = this.root.querySelector(".scroll-fx-foreground");
      this.ambient?.mountGameOverFx(backLayer, fgLayer, outcome);
      const goSig = `${outcome}_${snap3.turnCount}_${snap3.players.map((p) => p.score).join("_")}`;
      if (goSig !== this.lastGameOverSignature) {
        this.lastGameOverSignature = goSig;
        this.animateGameOverReveal();
      }
      this.root.querySelector('[data-action="rematch"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.startNewMatch();
      });
      this.root.querySelector('[data-action="to-title"]')?.addEventListener("click", () => {
        this.audio.playSfx("select");
        this.engine.returnToTitle();
      });
      this.root.querySelectorAll("[data-open-album]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.playSfx("select");
          const raw = el.dataset.openAlbum;
          const tab = raw === "connections" ? "connections" : raw === "missions" ? "missions" : "cards";
          this.openAlbumModal(tab, snap3);
        });
      });
      this.root.querySelector("[data-open-study]")?.addEventListener("click", () => {
        this.audio.playSfx("select");
        this.openStudyModal("collection");
      });
      this.root.querySelector("[data-open-mission]")?.addEventListener("click", () => {
        this.audio.playSfx("select");
        this.openMissionModal("records", snap3);
      });
    }
    bindGameplayEvents(snap3) {
      this.root.querySelectorAll("[data-open-album]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const raw = el.dataset.openAlbum;
          const tab = raw === "connections" ? "connections" : raw === "missions" ? "missions" : "cards";
          this.openAlbumModal(tab, snap3);
        });
      });
      this.root.querySelectorAll('[data-action="toggle-mission-drawer"]').forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          this.missionDrawerOpen = !this.missionDrawerOpen;
          this.render(snap3);
        });
      });
      this.root.querySelectorAll("[data-open-mission]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          const raw = el.dataset.openMission;
          const tab = raw === "longterm" ? "longterm" : raw === "records" ? "records" : "match";
          this.openMissionModal(tab, snap3);
        });
      });
      this.root.querySelector('[data-action="exchange-cards"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.exchangeCards();
      });
      this.root.querySelector('[data-action="skip-exchange"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.skipExchange();
      });
      this.root.querySelector('[data-action="play-yaku"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.playYaku();
      });
      this.root.querySelector('[data-action="pass-turn"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.passTurn();
      });
      this.root.querySelector('[data-action="clear-selection"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.clearSelection();
      });
      this.root.querySelector('[data-action="sort-hand"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.sortActivePlayerHand();
      });
      this.root.querySelector('[data-action="confirm-handoff"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.confirmHandoff();
      });
      this.root.querySelector('[data-action="close-scroll"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.engine.closeScrollEvent();
      });
      this.root.querySelector('[data-action="toggle-mute"]')?.addEventListener("click", () => {
        this.audio.unlockAndStartBgm();
        this.audio.toggleMute();
        this.render(snap3);
      });
      this.root.querySelectorAll("[data-suggest-idx]").forEach((el) => {
        el.addEventListener("click", () => {
          const idx = Number(el.dataset.suggestIdx);
          const target = snap3.suggestedYakus[idx];
          if (target) {
            this.audio.unlockAndStartBgm();
            this.engine.selectCardUids(target.uids);
          }
        });
      });
      const isAiTurn = snap3.players[snap3.activePlayer].isAi;
      this.root.querySelectorAll("[data-card-info]").forEach((btn) => {
        btn.addEventListener("pointerdown", (e) => {
          e.stopPropagation();
        });
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          const cardId = btn.dataset.cardInfo;
          if (cardId) {
            this.openCardQuickDetail(cardId, snap3);
          }
        });
      });
      this.root.querySelectorAll("[data-card-uid]").forEach((el) => {
        const uid = el.dataset.cardUid;
        const cardId = el.dataset.cardId;
        if (!uid || !cardId) return;
        this.attachCardLongPress(
          el,
          cardId,
          isAiTurn ? null : () => {
            this.audio.unlockAndStartBgm();
            this.engine.toggleSelectCard(uid);
          },
          snap3
        );
      });
      this.root.querySelectorAll("[data-scroll-card-id]").forEach((el) => {
        const cardId = el.dataset.scrollCardId;
        if (!cardId) return;
        this.attachCardLongPress(
          el,
          cardId,
          () => {
            this.openCardQuickDetail(cardId, snap3);
          },
          snap3
        );
      });
      this.root.querySelectorAll("[data-open-study]").forEach((el) => {
        el.addEventListener("click", () => {
          this.audio.unlockAndStartBgm();
          this.audio.playSfx("select");
          this.openStudyModal(
            el.dataset.openStudy ?? "study",
            void 0,
            this.getDisplayHandCardIds(snap3)
          );
        });
      });
      this.root.querySelector('[data-action="open-full-detail"]')?.addEventListener("click", (e) => {
        const cardId = e.currentTarget.dataset.cardId;
        if (cardId) {
          this.openCardQuickDetail(cardId, snap3);
        }
      });
      this.root.querySelector('[data-action="read-discovery"]')?.addEventListener("click", (e) => {
        const cardId = e.currentTarget.dataset.cardId;
        this.discoveryPromptCardId = null;
        if (cardId) {
          this.openCardQuickDetail(cardId, snap3);
        }
        this.render(snap3);
      });
      this.root.querySelector('[data-action="dismiss-discovery"]')?.addEventListener("click", () => {
        this.discoveryPromptCardId = null;
        this.render(snap3);
      });
    }
    attachCardLongPress(el, cardId, onQuickTap, snap3) {
      const LONG_PRESS_MS = 420;
      const CHARGE_DELAY_MS = 110;
      const MOVE_CANCEL_PX = 12;
      let startX = 0;
      let startY = 0;
      let longPressFired = false;
      const cancelPress = () => {
        if (this.activeLongPressEl === el) {
          this.clearLongPressTimers();
        } else {
          el.classList.remove("is-long-pressing");
        }
      };
      el.addEventListener("pointerdown", (e) => {
        const target = e.target;
        if (target?.closest(".card-info-btn")) return;
        if (e.pointerType === "mouse" && e.button !== 0) return;
        this.clearLongPressTimers();
        longPressFired = false;
        startX = e.clientX;
        startY = e.clientY;
        this.activeLongPressEl = el;
        this.activeChargeTimer = window.setTimeout(() => {
          if (this.activeLongPressEl === el) {
            el.classList.add("is-long-pressing");
          }
        }, CHARGE_DELAY_MS);
        this.activeLongPressTimer = window.setTimeout(() => {
          longPressFired = true;
          this.suppressClickUntil = performance.now() + 700;
          this.clearLongPressTimers();
          try {
            navigator.vibrate?.(15);
          } catch {
          }
          this.openCardQuickDetail(cardId, snap3);
        }, LONG_PRESS_MS);
      });
      el.addEventListener("pointermove", (e) => {
        if (this.activeLongPressEl !== el) return;
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (dist > MOVE_CANCEL_PX) {
          cancelPress();
        }
      });
      el.addEventListener("pointerup", cancelPress);
      el.addEventListener("pointercancel", cancelPress);
      el.addEventListener("pointerleave", cancelPress);
      el.addEventListener("click", (e) => {
        const target = e.target;
        if (target?.closest(".card-info-btn")) return;
        if (longPressFired || performance.now() < this.suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
          longPressFired = false;
          return;
        }
        onQuickTap?.();
      });
      el.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        cancelPress();
        if (!longPressFired && performance.now() >= this.suppressClickUntil) {
          this.openCardQuickDetail(cardId, snap3);
        }
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onQuickTap?.();
        } else if (e.key === "i" || e.key === "I") {
          e.preventDefault();
          this.openCardQuickDetail(cardId, snap3);
        }
      });
    }
  };

  // src/localAudio.ts
  var LocalAudioManager = class {
    context = null;
    sfxGain = null;
    bgmGain = null;
    buffers = /* @__PURE__ */ new Map();
    bgmSource = null;
    muted;
    bgmVolume;
    sfxVolume;
    muteKey;
    lastPlayAt = /* @__PURE__ */ new Map();
    minGapMs;
    constructor(opts) {
      this.bgmVolume = opts.bgmVolume;
      this.sfxVolume = opts.sfxVolume;
      this.muteKey = opts.muteStorageKey;
      this.minGapMs = opts.defaultSfxMinGapMs ?? 40;
      try {
        this.muted = localStorage.getItem(this.muteKey) === "1";
      } catch {
        this.muted = false;
      }
    }
    ensureContext() {
      if (this.context) return this.context;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        this.context = new AC();
        this.sfxGain = this.context.createGain();
        this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
        this.sfxGain.connect(this.context.destination);
        this.bgmGain = this.context.createGain();
        this.bgmGain.gain.value = 0;
        this.bgmGain.connect(this.context.destination);
      } catch {
        this.context = null;
      }
      return this.context;
    }
    async unlock() {
      const ctx = this.ensureContext();
      if (ctx && ctx.state === "suspended") {
        try {
          await ctx.resume();
        } catch {
        }
      }
    }
    async load(sources) {
      const ctx = this.ensureContext();
      if (!ctx) return;
      await Promise.all(Object.entries(sources).map(async ([id, url]) => {
        try {
          const res = await fetch(url);
          if (!res.ok) return;
          this.buffers.set(id, await ctx.decodeAudioData(await res.arrayBuffer()));
        } catch {
        }
      }));
    }
    playBgm(id, opts) {
      const ctx = this.ensureContext();
      const buf = this.buffers.get(id);
      if (!ctx || !buf || !this.bgmGain || this.bgmSource) return;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = opts.loop;
      src.connect(this.bgmGain);
      const target = this.muted ? 0 : Math.min(opts.volume, this.bgmVolume + 0.2);
      this.bgmGain.gain.cancelScheduledValues(ctx.currentTime);
      this.bgmGain.gain.setValueAtTime(0, ctx.currentTime);
      this.bgmGain.gain.linearRampToValueAtTime(target, ctx.currentTime + opts.fadeMs / 1e3);
      src.start();
      this.bgmSource = src;
    }
    playSfx(id, opts) {
      const ctx = this.ensureContext();
      const buf = this.buffers.get(id);
      if (!ctx || !buf || !this.sfxGain || this.muted) return;
      const now = performance.now();
      if (now - (this.lastPlayAt.get(id) ?? 0) < this.minGapMs) return;
      this.lastPlayAt.set(id, now);
      const src = ctx.createBufferSource();
      src.buffer = buf;
      if (opts?.jitter) src.playbackRate.value = 1 + (Math.random() * 2 - 1) * opts.jitter;
      src.connect(this.sfxGain);
      src.start();
    }
    toggleMute() {
      this.muted = !this.muted;
      try {
        localStorage.setItem(this.muteKey, this.muted ? "1" : "0");
      } catch {
      }
      if (this.context && this.sfxGain) this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
      if (this.context && this.bgmGain) this.bgmGain.gain.value = this.muted ? 0 : this.bgmVolume;
    }
    isMuted() {
      return this.muted;
    }
  };
  function createAudio(opts) {
    return new LocalAudioManager(opts);
  }

  // src/ui/wafuuSynth.ts
  var cachedNoiseBuffer = null;
  var cachedNoiseCtx = null;
  function getNoiseBuffer(ctx) {
    if (cachedNoiseBuffer && cachedNoiseCtx === ctx) {
      return cachedNoiseBuffer;
    }
    const length = Math.floor(ctx.sampleRate * 0.45);
    const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    cachedNoiseBuffer = buffer;
    cachedNoiseCtx = ctx;
    return buffer;
  }
  function createShimmerBus(ctx, dest, isGrand) {
    const dry = ctx.createGain();
    dry.gain.value = 1;
    dry.connect(dest);
    const wetSend = ctx.createGain();
    wetSend.gain.value = isGrand ? 0.28 : 0.22;
    const delayA = ctx.createDelay(0.4);
    delayA.delayTime.value = 0.085;
    const delayB = ctx.createDelay(0.4);
    delayB.delayTime.value = 0.165;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 3400;
    const fb = ctx.createGain();
    fb.gain.value = isGrand ? 0.34 : 0.26;
    wetSend.connect(delayA);
    delayA.connect(lp);
    lp.connect(delayB);
    delayB.connect(fb);
    fb.connect(delayA);
    lp.connect(dest);
    delayB.connect(dest);
    const input = ctx.createGain();
    input.gain.value = isGrand ? 0.92 : 0.84;
    input.connect(dry);
    input.connect(wetSend);
    return input;
  }
  function playHyoshigiClack(ctx, dest, startTime, pitchScale = 1, volume = 0.55) {
    const noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = getNoiseBuffer(ctx);
    const bp1 = ctx.createBiquadFilter();
    bp1.type = "bandpass";
    bp1.frequency.setValueAtTime(2280 * pitchScale, startTime);
    bp1.Q.value = 11;
    const bp2 = ctx.createBiquadFilter();
    bp2.type = "bandpass";
    bp2.frequency.setValueAtTime(3920 * pitchScale, startTime);
    bp2.Q.value = 13;
    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(1e-4, startTime);
    noiseGain.gain.linearRampToValueAtTime(volume * 1.25, startTime + 25e-4);
    noiseGain.gain.exponentialRampToValueAtTime(1e-4, startTime + 0.068);
    noiseSrc.connect(bp1);
    noiseSrc.connect(bp2);
    bp1.connect(noiseGain);
    bp2.connect(noiseGain);
    noiseGain.connect(dest);
    noiseSrc.start(startTime);
    noiseSrc.stop(startTime + 0.08);
    const woodOsc = ctx.createOscillator();
    woodOsc.type = "triangle";
    woodOsc.frequency.setValueAtTime(2580 * pitchScale, startTime);
    woodOsc.frequency.exponentialRampToValueAtTime(1920 * pitchScale, startTime + 0.022);
    const woodGain = ctx.createGain();
    woodGain.gain.setValueAtTime(1e-4, startTime);
    woodGain.gain.linearRampToValueAtTime(volume * 0.48, startTime + 2e-3);
    woodGain.gain.exponentialRampToValueAtTime(1e-4, startTime + 0.055);
    woodOsc.connect(woodGain);
    woodGain.connect(dest);
    woodOsc.start(startTime);
    woodOsc.stop(startTime + 0.065);
  }
  function playTsuzumiHit(ctx, dest, startTime, style, volume = 0.42) {
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = "sine";
    const bodyGain = ctx.createGain();
    const dur = style === "taiko" ? 0.58 : 0.32;
    if (style === "taiko") {
      bodyOsc.frequency.setValueAtTime(138, startTime);
      bodyOsc.frequency.exponentialRampToValueAtTime(66, startTime + 0.14);
      bodyOsc.frequency.exponentialRampToValueAtTime(54, startTime + dur);
    } else {
      bodyOsc.frequency.setValueAtTime(215, startTime);
      bodyOsc.frequency.exponentialRampToValueAtTime(288, startTime + 0.045);
      bodyOsc.frequency.exponentialRampToValueAtTime(196, startTime + dur);
    }
    bodyGain.gain.setValueAtTime(1e-4, startTime);
    bodyGain.gain.linearRampToValueAtTime(volume, startTime + 6e-3);
    bodyGain.gain.exponentialRampToValueAtTime(1e-4, startTime + dur);
    bodyOsc.connect(bodyGain);
    bodyGain.connect(dest);
    bodyOsc.start(startTime);
    bodyOsc.stop(startTime + dur + 0.02);
    const slap = ctx.createBufferSource();
    slap.buffer = getNoiseBuffer(ctx);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = style === "taiko" ? 420 : 880;
    bp.Q.value = 2.2;
    const slapGain = ctx.createGain();
    slapGain.gain.setValueAtTime(1e-4, startTime);
    slapGain.gain.linearRampToValueAtTime(volume * 0.35, startTime + 3e-3);
    slapGain.gain.exponentialRampToValueAtTime(1e-4, startTime + 0.045);
    slap.connect(bp);
    bp.connect(slapGain);
    slapGain.connect(dest);
    slap.start(startTime);
    slap.stop(startTime + 0.055);
  }
  function playKotoPluck(ctx, dest, freq, startTime, duration, volume, withYuri = false) {
    const oscMain = ctx.createOscillator();
    oscMain.type = "sawtooth";
    oscMain.frequency.setValueAtTime(freq * 1.006, startTime);
    oscMain.frequency.exponentialRampToValueAtTime(freq, startTime + 0.028);
    const oscWarm = ctx.createOscillator();
    oscWarm.type = "triangle";
    oscWarm.frequency.setValueAtTime(freq, startTime);
    if (withYuri) {
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.setValueAtTime(0, startTime);
      lfoGain.gain.linearRampToValueAtTime(freq * 85e-4, startTime + 0.24);
      lfoGain.gain.exponentialRampToValueAtTime(0.01, startTime + duration);
      lfo.connect(lfoGain);
      lfoGain.connect(oscMain.frequency);
      lfoGain.connect(oscWarm.frequency);
      lfo.start(startTime);
      lfo.stop(startTime + duration + 0.05);
    }
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.Q.value = 2.4;
    filter.frequency.setValueAtTime(Math.min(6200, freq * 7.5), startTime);
    filter.frequency.exponentialRampToValueAtTime(Math.max(720, freq * 1.9), startTime + 0.22);
    filter.frequency.exponentialRampToValueAtTime(Math.max(480, freq * 1.25), startTime + duration);
    const mixMain = ctx.createGain();
    mixMain.gain.value = 0.44;
    const mixWarm = ctx.createGain();
    mixWarm.gain.value = 0.56;
    const env = ctx.createGain();
    env.gain.setValueAtTime(1e-4, startTime);
    env.gain.linearRampToValueAtTime(volume, startTime + 5e-3);
    env.gain.exponentialRampToValueAtTime(volume * 0.42, startTime + 0.14);
    env.gain.exponentialRampToValueAtTime(1e-4, startTime + duration);
    oscMain.connect(mixMain);
    oscWarm.connect(mixWarm);
    mixMain.connect(filter);
    mixWarm.connect(filter);
    filter.connect(env);
    env.connect(dest);
    oscMain.start(startTime);
    oscWarm.start(startTime);
    oscMain.stop(startTime + duration + 0.04);
    oscWarm.stop(startTime + duration + 0.04);
  }
  function playSuzuShimmer(ctx, dest, startTime, volume = 0.14, isGrand = false) {
    const bellPartials = isGrand ? [2637, 3135.9, 3951.1, 4698.6, 5587.7, 6271.9] : [2637, 3135.9, 3951.1, 4698.6];
    const shakes = isGrand ? [0, 0.075, 0.16, 0.26, 0.38] : [0, 0.085, 0.19];
    shakes.forEach((offset, sIdx) => {
      const t = startTime + offset;
      const shakeAmp = volume * (1 - sIdx * 0.14);
      bellPartials.forEach((freq, pIdx) => {
        const osc = ctx.createOscillator();
        osc.type = "sine";
        const detune = 1 + ((sIdx * 7 + pIdx * 13) % 11 - 5) * 18e-4;
        osc.frequency.setValueAtTime(freq * detune, t);
        const g = ctx.createGain();
        const partialVol = shakeAmp / bellPartials.length * (pIdx < 2 ? 1.15 : 0.85);
        const decay = 0.24 + pIdx % 3 * 0.09;
        g.gain.setValueAtTime(1e-4, t);
        g.gain.linearRampToValueAtTime(partialVol, t + 4e-3);
        g.gain.exponentialRampToValueAtTime(1e-4, t + decay);
        osc.connect(g);
        g.connect(dest);
        osc.start(t);
        osc.stop(t + decay + 0.02);
      });
      const noise = ctx.createBufferSource();
      noise.buffer = getNoiseBuffer(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 6400;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(1e-4, t);
      ng.gain.linearRampToValueAtTime(shakeAmp * 0.16, t + 6e-3);
      ng.gain.exponentialRampToValueAtTime(1e-4, t + 0.075);
      noise.connect(hp);
      hp.connect(ng);
      ng.connect(dest);
      noise.start(t);
      noise.stop(t + 0.09);
    });
  }
  function playWafuuConnectionFanfare(ctx, dest, tier) {
    const isGrand = tier === "grand_connection";
    const t0 = ctx.currentTime + 0.015;
    const bus = createShimmerBus(ctx, dest, isGrand);
    if (isGrand) {
      playHyoshigiClack(ctx, bus, t0, 0.96, 0.46);
      playHyoshigiClack(ctx, bus, t0 + 0.13, 1.05, 0.58);
    } else {
      playHyoshigiClack(ctx, bus, t0, 1, 0.5);
    }
    if (isGrand) {
      playTsuzumiHit(ctx, bus, t0 + 0.06, "tsuzumi", 0.34);
      playTsuzumiHit(ctx, bus, t0 + 0.24, "taiko", 0.46);
      playTsuzumiHit(ctx, bus, t0 + 0.68, "tsuzumi", 0.26);
    } else {
      playTsuzumiHit(ctx, bus, t0 + 0.08, "tsuzumi", 0.32);
      playTsuzumiHit(ctx, bus, t0 + 0.34, "taiko", 0.34);
    }
    const kotoNotes = isGrand ? [293.66, 329.63, 392, 440, 493.88, 587.33, 659.25, 783.99, 880] : [293.66, 329.63, 392, 440, 587.33, 659.25];
    const arpStart = isGrand ? t0 + 0.17 : t0 + 0.1;
    const stepSec = isGrand ? 0.062 : 0.068;
    kotoNotes.forEach((freq, idx) => {
      const noteTime = arpStart + idx * stepSec;
      const isLast = idx === kotoNotes.length - 1;
      const dur = isLast ? isGrand ? 1.45 : 1.15 : 0.68 + idx * 0.04;
      const vol = isLast ? 0.28 : 0.19 + idx * 8e-3;
      playKotoPluck(ctx, bus, freq, noteTime, dur, vol, isLast);
    });
    const climaxTime = arpStart + (kotoNotes.length - 1) * stepSec + 0.08;
    if (isGrand) {
      playKotoPluck(ctx, bus, 293.66, climaxTime, 1.4, 0.2, false);
      playKotoPluck(ctx, bus, 440, climaxTime + 0.025, 1.35, 0.18, false);
      playKotoPluck(ctx, bus, 587.33, climaxTime + 0.05, 1.45, 0.22, true);
      playKotoPluck(ctx, bus, 1174.66, climaxTime + 0.085, 1.3, 0.14, true);
    } else {
      playKotoPluck(ctx, bus, 587.33, climaxTime, 1.1, 0.2, true);
      playKotoPluck(ctx, bus, 880, climaxTime + 0.035, 1.05, 0.15, false);
    }
    playSuzuShimmer(ctx, bus, isGrand ? t0 + 0.28 : t0 + 0.22, isGrand ? 0.16 : 0.13, isGrand);
  }
  function playWafuuRoundResultSfx(ctx, dest, isNextFinalRound = false) {
    const t0 = ctx.currentTime + 0.015;
    const bus = createShimmerBus(ctx, dest, isNextFinalRound);
    playHyoshigiClack(ctx, bus, t0, 0.98, 0.48);
    playHyoshigiClack(ctx, bus, t0 + 0.14, 1.06, 0.54);
    playTsuzumiHit(ctx, bus, t0 + 0.07, "tsuzumi", 0.3);
    playTsuzumiHit(ctx, bus, t0 + 0.28, "taiko", isNextFinalRound ? 0.46 : 0.36);
    const notes = isNextFinalRound ? [293.66, 329.63, 392, 440, 587.33, 659.25, 880] : [293.66, 392, 440, 587.33, 659.25];
    const step = isNextFinalRound ? 0.068 : 0.078;
    const arpStart = t0 + 0.18;
    notes.forEach((freq, idx) => {
      const isLast = idx === notes.length - 1;
      const nt = arpStart + idx * step;
      playKotoPluck(ctx, bus, freq, nt, isLast ? 1.15 : 0.62, isLast ? 0.25 : 0.18, isLast);
    });
    const resolveAt = arpStart + notes.length * step + 0.04;
    playKotoPluck(ctx, bus, 293.66, resolveAt, 1.05, 0.16, false);
    playKotoPluck(ctx, bus, 587.33, resolveAt + 0.03, 1.15, 0.2, true);
    playSuzuShimmer(ctx, bus, t0 + 0.24, isNextFinalRound ? 0.15 : 0.11, isNextFinalRound);
  }
  function playWafuuVictoryFanfare(ctx, dest) {
    const t0 = ctx.currentTime + 0.02;
    const bus = createShimmerBus(ctx, dest, true);
    playHyoshigiClack(ctx, bus, t0, 0.94, 0.44);
    playHyoshigiClack(ctx, bus, t0 + 0.12, 1.02, 0.52);
    playHyoshigiClack(ctx, bus, t0 + 0.25, 1.1, 0.6);
    playTsuzumiHit(ctx, bus, t0 + 0.06, "tsuzumi", 0.34);
    playTsuzumiHit(ctx, bus, t0 + 0.26, "taiko", 0.54);
    playTsuzumiHit(ctx, bus, t0 + 0.54, "tsuzumi", 0.32);
    playTsuzumiHit(ctx, bus, t0 + 0.72, "taiko", 0.48);
    playTsuzumiHit(ctx, bus, t0 + 1.08, "taiko", 0.52);
    const sweepNotes = [
      293.66,
      // D4
      329.63,
      // E4
      392,
      // G4
      440,
      // A4
      493.88,
      // B4
      587.33,
      // D5
      659.25,
      // E5
      783.99,
      // G5
      880,
      // A5
      1174.66
      // D6
    ];
    const sweepStart = t0 + 0.28;
    const step = 0.062;
    sweepNotes.forEach((freq, idx) => {
      const isLast = idx === sweepNotes.length - 1;
      const nt = sweepStart + idx * step;
      const dur = isLast ? 1.6 : 0.72 + idx * 0.03;
      const vol = isLast ? 0.26 : 0.17 + idx * 8e-3;
      playKotoPluck(ctx, bus, freq, nt, dur, vol, isLast);
    });
    const chordAt = t0 + 1.04;
    playKotoPluck(ctx, bus, 293.66, chordAt, 1.75, 0.22, false);
    playKotoPluck(ctx, bus, 440, chordAt + 0.03, 1.65, 0.2, false);
    playKotoPluck(ctx, bus, 587.33, chordAt + 0.06, 1.75, 0.24, true);
    playKotoPluck(ctx, bus, 880, chordAt + 0.09, 1.65, 0.19, true);
    playKotoPluck(ctx, bus, 1174.66, chordAt + 0.13, 1.55, 0.15, true);
    playSuzuShimmer(ctx, bus, t0 + 0.34, 0.15, true);
    playSuzuShimmer(ctx, bus, t0 + 1.06, 0.16, true);
  }
  function playWafuuDefeatFinale(ctx, dest) {
    const t0 = ctx.currentTime + 0.02;
    const bus = createShimmerBus(ctx, dest, false);
    playTsuzumiHit(ctx, bus, t0, "taiko", 0.44);
    playTsuzumiHit(ctx, bus, t0 + 0.36, "tsuzumi", 0.24);
    const phrase = [
      { freq: 587.33, offset: 0.12, dur: 0.85, vol: 0.2, yuri: false },
      // D5
      { freq: 466.16, offset: 0.28, dur: 0.85, vol: 0.19, yuri: true },
      // Bb4
      { freq: 440, offset: 0.44, dur: 0.9, vol: 0.2, yuri: false },
      // A4
      { freq: 392, offset: 0.62, dur: 0.95, vol: 0.19, yuri: false },
      // G4
      { freq: 311.13, offset: 0.78, dur: 1, vol: 0.18, yuri: true },
      // Eb4
      { freq: 293.66, offset: 0.98, dur: 1.45, vol: 0.22, yuri: true },
      // D4 (grounding root)
      { freq: 440, offset: 1.04, dur: 1.35, vol: 0.14, yuri: false }
      // A4 (open fifth hope)
    ];
    for (const n of phrase) {
      playKotoPluck(ctx, bus, n.freq, t0 + n.offset, n.dur, n.vol, n.yuri);
    }
    playHyoshigiClack(ctx, bus, t0 + 0.96, 0.92, 0.36);
  }
  function playWafuuDrawFinale(ctx, dest) {
    const t0 = ctx.currentTime + 0.02;
    const bus = createShimmerBus(ctx, dest, false);
    playHyoshigiClack(ctx, bus, t0, 0.98, 0.46);
    playHyoshigiClack(ctx, bus, t0 + 0.16, 0.98, 0.46);
    playTsuzumiHit(ctx, bus, t0 + 0.1, "tsuzumi", 0.32);
    playTsuzumiHit(ctx, bus, t0 + 0.42, "taiko", 0.4);
    const notes = [293.66, 392, 440, 587.33, 659.25, 587.33];
    notes.forEach((freq, idx) => {
      const isLast = idx === notes.length - 1;
      playKotoPluck(
        ctx,
        bus,
        freq,
        t0 + 0.22 + idx * 0.095,
        isLast ? 1.35 : 0.75,
        isLast ? 0.23 : 0.18,
        isLast
      );
    });
    playKotoPluck(ctx, bus, 440, t0 + 0.8, 1.25, 0.17, false);
    playSuzuShimmer(ctx, bus, t0 + 0.45, 0.12, false);
  }
  function playWafuuMissionClearSfx(ctx, dest) {
    const t0 = ctx.currentTime + 0.015;
    const bus = createShimmerBus(ctx, dest, true);
    playHyoshigiClack(ctx, bus, t0, 1.12, 0.52);
    playHyoshigiClack(ctx, bus, t0 + 0.11, 1.22, 0.48);
    playTsuzumiHit(ctx, bus, t0 + 0.07, "tsuzumi", 0.34);
    const notes = [659.25, 783.99, 880, 987.77, 1174.66, 1318.51];
    notes.forEach((freq, idx) => {
      const isLast = idx === notes.length - 1;
      playKotoPluck(
        ctx,
        bus,
        freq,
        t0 + 0.15 + idx * 0.055,
        isLast ? 1.1 : 0.58,
        isLast ? 0.24 : 0.17,
        isLast
      );
    });
    playSuzuShimmer(ctx, bus, t0 + 0.26, 0.15, true);
  }

  // src/ui/audioManager.ts
  var GameAudio = class {
    audio;
    loaded = false;
    unlocked = false;
    lastSynthFanfareAt = 0;
    constructor() {
      let instance = null;
      try {
        instance = createAudio({
          bgmVolume: 0.34,
          sfxVolume: 0.72,
          muteStorageKey: "rekishi_fuda_muted",
          defaultSfxMinGapMs: 40
        });
      } catch {
        instance = null;
      }
      this.audio = instance;
    }
    async init() {
      if (this.loaded || !this.audio) return;
      this.loaded = true;
      await this.audio.load({
        bgm: "assets/audio/bgm_history.mp3",
        draw: "assets/audio/card_draw.wav",
        discard: "assets/audio/card_discard.wav",
        select: "assets/audio/card_select.wav",
        paper: "assets/audio/paper_rustle.wav",
        yaku: "assets/audio/yaku_fanfare.wav",
        connection: "assets/audio/connection_fanfare.wav",
        catalyst: "assets/audio/catalyst_chime.wav",
        turn: "assets/audio/turn_chime.wav"
      });
    }
    unlockAndStartBgm() {
      if (!this.audio) return;
      if (!this.unlocked) {
        this.unlocked = true;
        try {
          void this.audio.unlock();
          this.audio.playBgm("bgm", { loop: true, volume: 0.34, fadeMs: 600 });
        } catch {
        }
      } else if (this.audio.context?.state === "suspended") {
        try {
          void this.audio.context.resume();
        } catch {
        }
      }
    }
    playSfx(name) {
      if (!this.unlocked || !this.audio) return;
      const isSynthName = name === "connection" || name === "grand_connection" || name === "mission_clear" || name === "round_result" || name === "round_result_final" || name === "victory_fanfare" || name === "defeat_finale" || name === "draw_finale";
      if (isSynthName) {
        if (this.isMuted()) return;
        const now = performance.now();
        if (name !== "mission_clear" && now - this.lastSynthFanfareAt < 140) return;
        this.lastSynthFanfareAt = now;
        try {
          const ctx = this.audio.context;
          const sfxGain = this.audio.sfxGain;
          if (ctx && sfxGain) {
            if (ctx.state === "suspended") {
              void ctx.resume().catch(() => {
              });
            }
            if (name === "connection" || name === "grand_connection") {
              playWafuuConnectionFanfare(ctx, sfxGain, name);
            } else if (name === "mission_clear") {
              playWafuuMissionClearSfx(ctx, sfxGain);
            } else if (name === "round_result" || name === "round_result_final") {
              playWafuuRoundResultSfx(ctx, sfxGain, name === "round_result_final");
            } else if (name === "victory_fanfare") {
              playWafuuVictoryFanfare(ctx, sfxGain);
            } else if (name === "defeat_finale") {
              playWafuuDefeatFinale(ctx, sfxGain);
            } else if (name === "draw_finale") {
              playWafuuDrawFinale(ctx, sfxGain);
            }
          }
        } catch {
        }
        return;
      }
      const rateJitter = name === "select" || name === "draw" ? 0.06 : 0.02;
      try {
        this.audio.playSfx(name, { jitter: rateJitter });
      } catch {
      }
    }
    toggleMute() {
      if (!this.audio) return true;
      try {
        this.audio.toggleMute();
        return this.audio.isMuted();
      } catch {
        return false;
      }
    }
    isMuted() {
      if (!this.audio) return true;
      try {
        return this.audio.isMuted();
      } catch {
        return false;
      }
    }
  };

  // src/main.ts
  function installImageFallback() {
    document.addEventListener("error", (ev) => {
      const el = ev.target;
      if (!el || el.tagName !== "IMG") return;
      const img = el;
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = "1";
      const label = (img.alt || "歴史札").slice(0, 8);
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="420" viewBox="0 0 300 420"><rect width="300" height="420" rx="18" fill="#f7ecd2"/><rect x="14" y="14" width="272" height="392" rx="12" fill="none" stroke="#b98a4a" stroke-width="4"/><text x="150" y="200" font-size="72" text-anchor="middle" fill="#8a5a2b" font-family="serif" font-weight="bold">札</text><text x="150" y="270" font-size="26" text-anchor="middle" fill="#5b3a1a" font-family="sans-serif" font-weight="bold">${label}</text></svg>`;
      img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }, true);
  }
  function bootstrap() {
    installImageFallback();
    const ambientHost = document.getElementById("ambient-fx");
    const appRoot = document.getElementById("app-root");
    const modalRoot = document.getElementById("modal-root");
    if (!appRoot || !modalRoot) {
      throw new Error("Required root DOM elements missing");
    }
    const audio = new GameAudio();
    const collection = new CollectionStore();
    const missionStore = new MissionStore();
    const engine = new HistoricalCardEngine(missionStore);
    const view = new AppView(appRoot, modalRoot, engine, audio, collection, missionStore);
    let ambient = null;
    const syncHandleState = (snap3) => {
      const active = snap3.players[snap3.activePlayer] ?? snap3.players[0];
      const p1 = snap3.players[0];
      const p2 = snap3.players[1] ?? snap3.players[0];
      handle.state.screen = snap3.screen;
      handle.state.score = active.score;
      handle.state.lives = Math.max(1, snap3.maxRounds - active.roundsCompleted);
      handle.state.player = {
        x: 240 + snap3.activePlayer * 220,
        y: 540,
        activePlayer: snap3.activePlayer,
        handCount: active.hand.length
      };
      handle.state.playerCount = snap3.playerCount;
      handle.state.maxRounds = snap3.maxRounds;
      handle.state.aiDifficulty = snap3.aiDifficulty;
      handle.state.missionsEnabled = snap3.missionsEnabled;
      handle.state.activeMissionsCount = snap3.matchMissions.length;
      handle.state.completedMissionsCount = p1.completedMissionIds.length;
      handle.state.currentRound = snap3.currentRound;
      handle.state.isFinalRound = snap3.isFinalRound;
      handle.state.roundMultiplier = snap3.roundMultiplier;
      handle.state.noChangeBonusActive = snap3.noChangeBonusActive;
      handle.state.p1Rounds = p1.roundsCompleted;
      handle.state.p2Rounds = p2.roundsCompleted;
      handle.state.phase = snap3.phase;
      handle.state.deckRemaining = snap3.deckRemaining;
      handle.state.p1Score = p1.score;
      handle.state.p2Score = p2.score;
      handle.state.scores = snap3.players.map((p) => p.score);
      handle.state.playerNames = snap3.players.map((p) => p.name);
      handle.state.p1YakuCount = p1.yakuCount;
      handle.state.p2YakuCount = p2.yakuCount;
      handle.state.mode = snap3.mode;
      handle.state.cardCount = CARD_MASTER.length;
    };
    const handle = {
      state: {
        screen: "title",
        score: 0,
        lives: 5,
        player: { x: 240, y: 540, activePlayer: 0, handCount: 0 },
        playerCount: 2,
        maxRounds: 5,
        aiDifficulty: "normal",
        missionsEnabled: true,
        activeMissionsCount: 0,
        completedMissionsCount: 0,
        currentRound: 1,
        isFinalRound: false,
        roundMultiplier: 1,
        noChangeBonusActive: false,
        p1Rounds: 0,
        p2Rounds: 0,
        phase: "exchange",
        deckRemaining: 0,
        p1Score: 0,
        p2Score: 0,
        scores: [0, 0],
        playerNames: [],
        p1YakuCount: 0,
        p2YakuCount: 0,
        mode: "vs_ai",
        cardCount: CARD_MASTER.length
      },
      sim(seconds) {
        const steps = Math.max(1, Math.round(seconds * 60));
        const dt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          ambient?.step(dt);
        }
      },
      pause() {
        ambient?.setPaused(true);
        engine.setPaused(true);
      },
      resume() {
        ambient?.setPaused(false);
        engine.setPaused(false);
      },
      startGame(mode, options) {
        if (mode) {
          engine.startNewMatch(mode, options);
        } else if (options) {
          engine.startNewMatch(options);
        } else {
          engine.startNewMatch();
        }
      },
      getMatchConfig() {
        return engine.getMatchConfig();
      },
      setMatchConfig(partial) {
        engine.setMatchConfig(partial);
      },
      selectCards(indices) {
        const snap3 = engine.getSnapshot();
        const hand = snap3.players[snap3.activePlayer].hand;
        const uids = indices.map((idx) => hand[idx]?.uid).filter((u) => Boolean(u));
        engine.selectCardUids(uids);
      },
      exchangeCards(indices) {
        if (indices && indices.length > 0) {
          const snap3 = engine.getSnapshot();
          const hand = snap3.players[snap3.activePlayer].hand;
          const uids = indices.map((idx) => hand[idx]?.uid).filter((u) => Boolean(u));
          engine.exchangeCards(uids);
        } else {
          engine.exchangeCards();
        }
      },
      skipExchange() {
        engine.skipExchange();
      },
      playYaku() {
        engine.playYaku();
      },
      playBestYaku() {
        const snap3 = engine.getSnapshot();
        if (snap3.suggestedYakus.length > 0) {
          engine.playYaku(snap3.suggestedYakus[0].uids);
        }
      },
      passTurn() {
        engine.passTurn();
      },
      confirmHandoff() {
        engine.confirmHandoff();
      },
      closeScroll() {
        engine.closeScrollEvent();
      },
      setTestHand(cardIds) {
        engine.setActivePlayerHandForTest(cardIds);
      },
      openAlbum(tab) {
        view.openAlbumModal(tab ?? "cards");
      },
      closeAlbum() {
        view.closeAllModals();
      },
      getSnapshot() {
        return engine.getSnapshot();
      }
    };
    window.game = handle;
    engine.on("sfx", (name) => {
      audio.playSfx(name);
    });
    engine.on("burst", (kind) => {
      ambient?.triggerBurst(kind);
    });
    engine.on("change", (snap3) => {
      syncHandleState(snap3);
      view.render(snap3);
    });
    const unlockOnce = () => {
      audio.unlockAndStartBgm();
      window.removeEventListener("pointerdown", unlockOnce);
      window.removeEventListener("keydown", unlockOnce);
    };
    window.addEventListener("pointerdown", unlockOnce, { passive: true });
    window.addEventListener("keydown", unlockOnce);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (view.isAnyModalOpen()) {
          e.preventDefault();
          audio.playSfx("select");
          view.closeAllModals();
          return;
        }
        const snap3 = engine.getSnapshot();
        if (snap3.scrollEvent) {
          engine.closeScrollEvent();
        } else if (snap3.selectedUids.length > 0) {
          engine.clearSelection();
        }
        return;
      }
      if (view.isAnyModalOpen()) return;
      if (e.key === " " || e.key === "Enter") {
        const snap3 = engine.getSnapshot();
        if (snap3.screen === "title") {
          e.preventDefault();
          audio.unlockAndStartBgm();
          engine.startNewMatch();
          return;
        }
        if (snap3.screen !== "playing") return;
        if (snap3.phase === "handoff") {
          e.preventDefault();
          engine.confirmHandoff();
        } else if (snap3.scrollEvent) {
          e.preventDefault();
          engine.closeScrollEvent();
        } else if (snap3.phase === "exchange" && !snap3.players[snap3.activePlayer].isAi) {
          e.preventDefault();
          if (snap3.selectedUids.length > 0) {
            engine.exchangeCards();
          } else {
            engine.skipExchange();
          }
        } else if (snap3.phase === "make_yaku" && !snap3.players[snap3.activePlayer].isAi && snap3.selectedYaku) {
          e.preventDefault();
          engine.playYaku();
        }
      }
    });
    const initialSnap = engine.getSnapshot();
    syncHandleState(initialSnap);
    view.render(initialSnap);
    if (ambientHost) {
      try {
        ambient = new AmbientTableCanvas(ambientHost);
        view.setAmbient(ambient);
      } catch {
        ambient = null;
      }
    }
    void Promise.all([collection.hydrate(), missionStore.hydrate()]).then(() => {
      const current = engine.getSnapshot();
      if (current.screen === "title") {
        view.render(current);
      }
    }).catch(() => {
    });
    void audio.init().catch(() => {
    });
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => bootstrap(), { once: true });
  } else {
    bootstrap();
  }
})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
