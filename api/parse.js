(function(){
// All the content in this article is only for learning and communication use, not for any other purpose, strictly prohibited for commercial use and illegal use, otherwise all the consequences are irrelevant to the author!
function rc4_encrypt(plaintext, key) {
    var s = [];
    for (var i = 0; i < 256; i++) {
        s[i] = i;
    }
    var j = 0;
    for (var i = 0; i < 256; i++) {
        j = (j + s[i] + key.charCodeAt(i % key.length)) % 256;
        var temp = s[i];
        s[i] = s[j];
        s[j] = temp;
    }

    var i = 0;
    var j = 0;
    var cipher = [];
    for (var k = 0; k < plaintext.length; k++) {
        i = (i + 1) % 256;
        j = (j + s[i]) % 256;
        var temp = s[i];
        s[i] = s[j];
        s[j] = temp;
        var t = (s[i] + s[j]) % 256;
        cipher.push(String.fromCharCode(s[t] ^ plaintext.charCodeAt(k)));
    }
    return cipher.join('');
}

function le(e, r) {
    return (e << (r %= 32) | e >>> 32 - r) >>> 0
}

function de(e) {
    return 0 <= e && e < 16 ? 2043430169 : 16 <= e && e < 64 ? 2055708042 : void console['error']("invalid j for constant Tj")
}

function pe(e, r, t, n) {
    return 0 <= e && e < 16 ? (r ^ t ^ n) >>> 0 : 16 <= e && e < 64 ? (r & t | r & n | t & n) >>> 0 : (console['error']('invalid j for bool function FF'),
        0)
}

function he(e, r, t, n) {
    return 0 <= e && e < 16 ? (r ^ t ^ n) >>> 0 : 16 <= e && e < 64 ? (r & t | ~r & n) >>> 0 : (console['error']('invalid j for bool function GG'),
        0)
}

function reset() {
    this.reg[0] = 1937774191,
        this.reg[1] = 1226093241,
        this.reg[2] = 388252375,
        this.reg[3] = 3666478592,
        this.reg[4] = 2842636476,
        this.reg[5] = 372324522,
        this.reg[6] = 3817729613,
        this.reg[7] = 2969243214,
        this["chunk"] = [],
        this["size"] = 0
}

function write(e) {
    var a = "string" == typeof e ? function (e) {
        n = encodeURIComponent(e)['replace'](/%([0-9A-F]{2})/g, (function (e, r) {
                return String['fromCharCode']("0x" + r)
            }
        ))
            , a = new Array(n['length']);
        return Array['prototype']['forEach']['call'](n, (function (e, r) {
                a[r] = e.charCodeAt(0)
            }
        )),
            a
    }(e) : e;
    this.size += a.length;
    var f = 64 - this['chunk']['length'];
    if (a['length'] < f)
        this['chunk'] = this['chunk'].concat(a);
    else
        for (this['chunk'] = this['chunk'].concat(a.slice(0, f)); this['chunk'].length >= 64;)
            this['_compress'](this['chunk']),
                f < a['length'] ? this['chunk'] = a['slice'](f, Math['min'](f + 64, a['length'])) : this['chunk'] = [],
                f += 64
}

function sum(e, t) {
    e && (this['reset'](),
        this['write'](e)),
        this['_fill']();
    for (var f = 0; f < this.chunk['length']; f += 64)
        this._compress(this['chunk']['slice'](f, f + 64));
    var i = null;
    if (t == 'hex') {
        i = "";
        for (f = 0; f < 8; f++)
            i += se(this['reg'][f]['toString'](16), 8, "0")
    } else
        for (i = new Array(32),
                 f = 0; f < 8; f++) {
            var c = this.reg[f];
            i[4 * f + 3] = (255 & c) >>> 0,
                c >>>= 8,
                i[4 * f + 2] = (255 & c) >>> 0,
                c >>>= 8,
                i[4 * f + 1] = (255 & c) >>> 0,
                c >>>= 8,
                i[4 * f] = (255 & c) >>> 0
        }
    return this['reset'](),
        i
}

function _compress(t) {
    if (t < 64)
        console.error("compress error: not enough data");
    else {
        for (var f = function (e) {
            for (var r = new Array(132), t = 0; t < 16; t++)
                r[t] = e[4 * t] << 24,
                    r[t] |= e[4 * t + 1] << 16,
                    r[t] |= e[4 * t + 2] << 8,
                    r[t] |= e[4 * t + 3],
                    r[t] >>>= 0;
            for (var n = 16; n < 68; n++) {
                var a = r[n - 16] ^ r[n - 9] ^ le(r[n - 3], 15);
                a = a ^ le(a, 15) ^ le(a, 23),
                    r[n] = (a ^ le(r[n - 13], 7) ^ r[n - 6]) >>> 0
            }
            for (n = 0; n < 64; n++)
                r[n + 68] = (r[n] ^ r[n + 4]) >>> 0;
            return r
        }(t), i = this['reg'].slice(0), c = 0; c < 64; c++) {
            var o = le(i[0], 12) + i[4] + le(de(c), c)
                , s = ((o = le(o = (4294967295 & o) >>> 0, 7)) ^ le(i[0], 12)) >>> 0
                , u = pe(c, i[0], i[1], i[2]);
            u = (4294967295 & (u = u + i[3] + s + f[c + 68])) >>> 0;
            var b = he(c, i[4], i[5], i[6]);
            b = (4294967295 & (b = b + i[7] + o + f[c])) >>> 0,
                i[3] = i[2],
                i[2] = le(i[1], 9),
                i[1] = i[0],
                i[0] = u,
                i[7] = i[6],
                i[6] = le(i[5], 19),
                i[5] = i[4],
                i[4] = (b ^ le(b, 9) ^ le(b, 17)) >>> 0
        }
        for (var l = 0; l < 8; l++)
            this['reg'][l] = (this['reg'][l] ^ i[l]) >>> 0
    }
}

function _fill() {
    var a = 8 * this['size']
        , f = this['chunk']['push'](128) % 64;
    for (64 - f < 8 && (f -= 64); f < 56; f++)
        this.chunk['push'](0);
    for (var i = 0; i < 4; i++) {
        var c = Math['floor'](a / 4294967296);
        this['chunk'].push(c >>> 8 * (3 - i) & 255)
    }
    for (i = 0; i < 4; i++)
        this['chunk']['push'](a >>> 8 * (3 - i) & 255)

}

function SM3() {
    this.reg = [];
    this.chunk = [];
    this.size = 0;
    this.reset()
}
SM3.prototype.reset = reset;
SM3.prototype.write = write;
SM3.prototype.sum = sum;
SM3.prototype._compress = _compress;
SM3.prototype._fill = _fill;

function result_encrypt(long_str, num = null) {
    let s_obj = {
        "s0": "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",
        "s1": "Dkdpgh4ZKsQB80/Mfvw36XI1R25+WUAlEi7NLboqYTOPuzmFjJnryx9HVGcaStCe=",
        "s2": "Dkdpgh4ZKsQB80/Mfvw36XI1R25-WUAlEi7NLboqYTOPuzmFjJnryx9HVGcaStCe=",
        "s3": "ckdp1h4ZKsUB80/Mfvw36XIgR25+WQAlEi7NLboqYTOPuzmFjJnryx9HVGDaStCe",
        "s4": "Dkdpgh2ZmsQB80/MfvV36XI1R45-WUAlEixNLwoqYTOPuzKFjJnry79HbGcaStCe"
    }
    let constant = {
        "0": 16515072,
        "1": 258048,
        "2": 4032,
        "str": s_obj[num],
    }

    let result = "";
    let lound = 0;
    let long_int = get_long_int(lound, long_str);
    for (let i = 0; i < long_str.length / 3 * 4; i++) {
        if (Math.floor(i / 4) !== lound) {
            lound += 1;
            long_int = get_long_int(lound, long_str);
        }
        let key = i % 4;
        switch (key) {
            case 0:
                temp_int = (long_int & constant["0"]) >> 18;
                result += constant["str"].charAt(temp_int);
                break;
            case 1:
                temp_int = (long_int & constant["1"]) >> 12;
                result += constant["str"].charAt(temp_int);
                break;
            case 2:
                temp_int = (long_int & constant["2"]) >> 6;
                result += constant["str"].charAt(temp_int);
                break;
            case 3:
                temp_int = long_int & 63;
                result += constant["str"].charAt(temp_int);
                break;
            default:
                break;
        }
    }
    return result;
}

function get_long_int(round, long_str) {
    round = round * 3;
    return (long_str.charCodeAt(round) << 16) | (long_str.charCodeAt(round + 1) << 8) | (long_str.charCodeAt(round + 2));
}

function gener_random(random, option) {
    return [
        (random & 255 & 170) | option[0] & 85, // 163
        (random & 255 & 85) | option[0] & 170, //87
        (random >> 8 & 255 & 170) | option[1] & 85, //37
        (random >> 8 & 255 & 85) | option[1] & 170, //41
    ]
}

//////////////////////////////////////////////
function generate_rc4_bb_str(url_search_params, user_agent, window_env_str, suffix = "cus", Arguments = [0, 1, 14]) {
    let sm3 = new SM3()
    let start_time = Date.now()
    /**
     * 进行3次加密处理
     * 1: url_search_params两次sm3之的结果
     * 2: 对后缀两次sm3之的结果
     * 3: 对ua处理之后的结果
     */
        // url_search_params两次sm3之的结果
    let url_search_params_list = sm3.sum(sm3.sum(url_search_params + suffix))
    // 对后缀两次sm3之的结果
    let cus = sm3.sum(sm3.sum(suffix))
    // 对ua处理之后的结果
    let ua = sm3.sum(result_encrypt(rc4_encrypt(user_agent, String.fromCharCode.apply(null, [0.00390625, 1, Arguments[2]])), "s3"))
    //
    let end_time = Date.now()
    // b
    let b = {
        8: 3, // 固定
        10: end_time, //3次加密结束时间
        15: {
            "aid": 6383,
            "pageId": 6241,
            "boe": false,
            "ddrt": 7,
            "paths": {
                "include": [
                    {},
                    {},
                    {},
                    {},
                    {},
                    {},
                    {}
                ],
                "exclude": []
            },
            "track": {
                "mode": 0,
                "delay": 300,
                "paths": []
            },
            "dump": true,
            "rpU": ""
        },
        16: start_time, //3次加密开始时间
        18: 44, //固定
        19: [1, 0, 1, 5],
    }

    //3次加密开始时间
    b[20] = (b[16] >> 24) & 255
    b[21] = (b[16] >> 16) & 255
    b[22] = (b[16] >> 8) & 255
    b[23] = b[16] & 255
    b[24] = (b[16] / 256 / 256 / 256 / 256) >> 0
    b[25] = (b[16] / 256 / 256 / 256 / 256 / 256) >> 0

    // 参数Arguments [0, 1, 14, ...]
    // let Arguments = [0, 1, 14]
    b[26] = (Arguments[0] >> 24) & 255
    b[27] = (Arguments[0] >> 16) & 255
    b[28] = (Arguments[0] >> 8) & 255
    b[29] = Arguments[0] & 255

    b[30] = (Arguments[1] / 256) & 255
    b[31] = (Arguments[1] % 256) & 255
    b[32] = (Arguments[1] >> 24) & 255
    b[33] = (Arguments[1] >> 16) & 255

    b[34] = (Arguments[2] >> 24) & 255
    b[35] = (Arguments[2] >> 16) & 255
    b[36] = (Arguments[2] >> 8) & 255
    b[37] = Arguments[2] & 255

    // (url_search_params + "cus") 两次sm3之的结果
    /**let url_search_params_list = [
     91, 186,  35,  86, 143, 253,   6,  76,
     34,  21, 167, 148,   7,  42, 192, 219,
     188,  20, 182,  85, 213,  74, 213, 147,
     37, 155,  93, 139,  85, 118, 228, 213
     ]*/
    b[38] = url_search_params_list[21]
    b[39] = url_search_params_list[22]

    // ("cus") 对后缀两次sm3之的结果
    /**
     * let cus = [
     136, 101, 114, 147,  58,  77, 207, 201,
     215, 162, 154,  93, 248,  13, 142, 160,
     105,  73, 215, 241,  83,  58,  51,  43,
     255,  38, 168, 141, 216, 194,  35, 236
     ]*/
    b[40] = cus[21]
    b[41] = cus[22]

    // 对ua处理之后的结果
    /**
     * let ua = [
     129, 190,  70, 186,  86, 196, 199,  53,
     99,  38,  29, 209, 243,  17, 157,  69,
     147, 104,  53,  23, 114, 126,  66, 228,
     135,  30, 168, 185, 109, 156, 251,  88
     ]*/
    b[42] = ua[23]
    b[43] = ua[24]

    //3次加密结束时间
    b[44] = (b[10] >> 24) & 255
    b[45] = (b[10] >> 16) & 255
    b[46] = (b[10] >> 8) & 255
    b[47] = b[10] & 255
    b[48] = b[8]
    b[49] = (b[10] / 256 / 256 / 256 / 256) >> 0
    b[50] = (b[10] / 256 / 256 / 256 / 256 / 256) >> 0


    // object配置项
    b[51] = b[15]['pageId']
    b[52] = (b[15]['pageId'] >> 24) & 255
    b[53] = (b[15]['pageId'] >> 16) & 255
    b[54] = (b[15]['pageId'] >> 8) & 255
    b[55] = b[15]['pageId'] & 255

    b[56] = b[15]['aid']
    b[57] = b[15]['aid'] & 255
    b[58] = (b[15]['aid'] >> 8) & 255
    b[59] = (b[15]['aid'] >> 16) & 255
    b[60] = (b[15]['aid'] >> 24) & 255

    // 中间进行了环境检测
    // 代码索引:  2496 索引值:  17 （索引64关键条件）
    // '1536|747|1536|834|0|30|0|0|1536|834|1536|864|1525|747|24|24|Win32'.charCodeAt()得到65位数组
    /**
     * let window_env_list = [49, 53, 51, 54, 124, 55, 52, 55, 124, 49, 53, 51, 54, 124, 56, 51, 52, 124, 48, 124, 51,
     * 48, 124, 48, 124, 48, 124, 49, 53, 51, 54, 124, 56, 51, 52, 124, 49, 53, 51, 54, 124, 56,
     * 54, 52, 124, 49, 53, 50, 53, 124, 55, 52, 55, 124, 50, 52, 124, 50, 52, 124, 87, 105, 110,
     * 51, 50]
     */
    let window_env_list = [];
    for (let index = 0; index < window_env_str.length; index++) {
        window_env_list.push(window_env_str.charCodeAt(index))
    }
    b[64] = window_env_list.length
    b[65] = b[64] & 255
    b[66] = (b[64] >> 8) & 255

    b[69] = [].length
    b[70] = b[69] & 255
    b[71] = (b[69] >> 8) & 255

    b[72] = b[18] ^ b[20] ^ b[26] ^ b[30] ^ b[38] ^ b[40] ^ b[42] ^ b[21] ^ b[27] ^ b[31] ^ b[35] ^ b[39] ^ b[41] ^ b[43] ^ b[22] ^
        b[28] ^ b[32] ^ b[36] ^ b[23] ^ b[29] ^ b[33] ^ b[37] ^ b[44] ^ b[45] ^ b[46] ^ b[47] ^ b[48] ^ b[49] ^ b[50] ^ b[24] ^
        b[25] ^ b[52] ^ b[53] ^ b[54] ^ b[55] ^ b[57] ^ b[58] ^ b[59] ^ b[60] ^ b[65] ^ b[66] ^ b[70] ^ b[71]
    let bb = [
        b[18], b[20], b[52], b[26], b[30], b[34], b[58], b[38], b[40], b[53], b[42], b[21], b[27], b[54], b[55], b[31],
        b[35], b[57], b[39], b[41], b[43], b[22], b[28], b[32], b[60], b[36], b[23], b[29], b[33], b[37], b[44], b[45],
        b[59], b[46], b[47], b[48], b[49], b[50], b[24], b[25], b[65], b[66], b[70], b[71]
    ]
    bb = bb.concat(window_env_list).concat(b[72])
    return rc4_encrypt(String.fromCharCode.apply(null, bb), String.fromCharCode.apply(null, [121]));
}

function generate_random_str() {
    let random_str_list = []
    random_str_list = random_str_list.concat(gener_random(Math.random() * 10000, [3, 45]))
    random_str_list = random_str_list.concat(gener_random(Math.random() * 10000, [1, 0]))
    random_str_list = random_str_list.concat(gener_random(Math.random() * 10000, [1, 5]))
    return String.fromCharCode.apply(null, random_str_list)
}

function sign(url_search_params, user_agent, arguments) {
    /**
     * url_search_params："device_platform=webapp&aid=6383&channel=channel_pc_web&update_version_code=170400&pc_client_type=1&version_code=170400&version_name=17.4.0&cookie_enabled=true&screen_width=1536&screen_height=864&browser_language=zh-CN&browser_platform=Win32&browser_name=Chrome&browser_version=123.0.0.0&browser_online=true&engine_name=Blink&engine_version=123.0.0.0&os_name=Windows&os_version=10&cpu_core_num=16&device_memory=8&platform=PC&downlink=10&effective_type=4g&round_trip_time=50&webid=7362810250930783783&msToken=VkDUvz1y24CppXSl80iFPr6ez-3FiizcwD7fI1OqBt6IICq9RWG7nCvxKb8IVi55mFd-wnqoNkXGnxHrikQb4PuKob5Q-YhDp5Um215JzlBszkUyiEvR"
     * user_agent："Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36"
     */
    let result_str = generate_random_str() + generate_rc4_bb_str(
        url_search_params,
        user_agent,
        "1536|747|1536|834|0|30|0|0|1536|834|1536|864|1525|747|24|24|Win32",
        "cus",
        arguments
    );
    return result_encrypt(result_str, "s4") + "=";
}

function sign_datail(params, userAgent) {
    return sign(params, userAgent, [0, 1, 14])
}

function sign_reply(params, userAgent) {
    return sign(params, userAgent, [0, 1, 8])
}
globalThis.sign_datail = sign_datail;
globalThis.sign = sign;
})();
const UA = 'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
const DY_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
const UA_WECHAT = 'Mozilla/5.0 (Linux; Android 12; Pixel 6 Build/SQ3A.220705.003.A1) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/107.0.5304.141 Mobile Safari/537.36 XWEB/5060 MMWEBSDK/20221206 MMWEBID/8060 MicroMessenger/8.0.32.2380(0x28002034) WeChat/arm64 Weixin NetType/WIFI Language/zh_CN ABI/arm64';

// ===== parse cache (by itemId, TTL 30min) =====
const _parseCache = new Map();
const _CACHE_TTL = 30 * 60 * 1000;
function _cacheGet(key) {
  const hit = _parseCache.get(key);
  if (hit && (Date.now() - hit.t) < (hit.ttl || _CACHE_TTL)) return hit.v;
  if (hit) _parseCache.delete(key);
  return null;
}
function _cacheSet(key, val, ttl) {
  if (_parseCache.size > 500) _parseCache.clear();
  _parseCache.set(key, { t: Date.now(), v: val, ttl: ttl || _CACHE_TTL });
}



// 
const PLATFORM_NAMES = {
  douyin: '抖音',
  tiktok: 'TikTok',
  bilibili: 'bilibili',
  acfun: 'AcFun',
  ixigua: '西瓜视频',
  toutiao: '今日头条',
  kuaishou: '快手',
  xiaohongshu: '小红书',
  weibo: '微博',
  weixin: '微信视频',
  facebook: 'Facebook',
  instagram: 'Instagram',
};

function ok(platform, data) {
  return { code: 200, msg: '解析成功', platform, platformName: PLATFORM_NAMES[platform] || platform, data };
}
function fail(msg, code = 500) {
  return { code, msg };
}

function detectPlatform(url) {
  if (/douyin\.com|iesdouyin\.com/.test(url)) return 'douyin';
  if (/tiktok\.com|vt\.tiktok\.com/.test(url)) return 'tiktok';
  if (/bilibili\.com|b23\.tv/.test(url)) return 'bilibili';
  if (/acfun\.cn/.test(url)) return 'acfun';
  if (/ixigua\.com/.test(url)) return 'ixigua';
  if (/toutiao\.com|m\.toutiao\.com/.test(url)) return 'toutiao';
  if (/kuaishou\.com|gifshow\.com|kwai/.test(url)) return 'kuaishou';
  if (/xiaohongshu\.com|xhslink\.com|xhslink\.cn|xhs\.cn/.test(url)) return 'xiaohongshu';
  if (/weibo\.com/.test(url) || /t\.cn/.test(url)) return 'weibo';
  if (/weixin\.qq\.com\/sph/.test(url) || /channels\.weixin\.qq\.com/.test(url) || /finder\.video\.qq\.com/.test(url)) return 'weixin';
  if (/instagram\.com|instagr\.am/.test(url)) return 'instagram';
  if (/facebook\.com|fb\.watch|fb\.me/.test(url)) return 'facebook';
  return 'unknown';
}

async function resolveRedirect(url) {
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(5000) });
    return res.url || url;
  } catch (e) { return url; }
}

async function fetchHtml(url, extraHeaders = {}) {
  // First request - get cookies from Set-Cookie
  const res1 = await fetch(url, {
    headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Accept-Language': 'zh-CN,zh;q=0.9', ...extraHeaders },
    redirect: 'manual',
    signal: AbortSignal.timeout(7000),
  });
  var cookies = '';
  if (res1.headers) {
    const setCookie = res1.headers.get('Set-Cookie');
    if (setCookie) cookies = setCookie.split(';')[0];
  }
  var text = await res1.text();
  
  // Check if page has obfuscated JS (anti-bot) - need second request with cookies
  if (text.indexOf('_$jsvmprt') >= 0 && cookies) {
    const res2 = await fetch(url, {
      headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Accept-Language': 'zh-CN,zh;q=0.9', 'Cookie': cookies, ...extraHeaders },
      redirect: 'follow',
      signal: AbortSignal.timeout(5000),
    });
    if (res2.ok) {
      text = await res2.text();
    }
  }
  
  // Try a third retry as simple follow-redirect
  if (text.indexOf('reload') >= 0 && text.indexOf('_$jsvmprt') >= 0) {
    try {
      const res3 = await fetch(url, {
        headers: { 'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Accept-Language': 'zh-CN,zh;q=0.9', ...extraHeaders },
        redirect: 'follow',
        signal: AbortSignal.timeout(5000),
      });
      if (res3.ok) {
        const text3 = await res3.text();
        if (text3.indexOf('_$jsvmprt') < 0) text = text3;
      }
    } catch(e) {}
  }
  
  return text;
}

// ===== 通用媒体探测：读取 MP4 的真实宽高 =====
// 之前 TikTok 直接把 TikVid 的 "HD" 标成 1080p，抖音直接把 play 重定向结果当原画，
// 都没有校验文件本身。这里通过 Range 读取 MP4 的 moov/tkhd，拿到真实分辨率。
function mediaQualityFromDims(width, height) {
  var w = Number(width) || 0;
  var h = Number(height) || 0;
  if (!w || !h) return 0;
  // 竖屏 1080x1920 和横屏 1920x1080 都是 1080p，取短边作为档位
  return Math.min(w, h);
}
function mediaDimsFromMp4(buf) {
  if (!buf || buf.length < 16) return null;
  var best = null;
  function parseBoxes(start, end, depth) {
    if (depth > 6) return;
    var off = start;
    while (off + 8 <= end) {
      var size = buf.readUInt32BE(off);
      var type = buf.toString('ascii', off + 4, off + 8);
      var hdr = 8;
      if (size === 1) {
        if (off + 16 > end) break;
        size = Number(buf.readBigUInt64BE(off + 8));
        hdr = 16;
      } else if (size === 0) {
        size = end - off;
      }
      if (size < hdr) break;
      var boxEnd = off + size;
      if (type === 'tkhd') {
        if (boxEnd > end) break;
        var version = buf[off + hdr];
        if (version === 0 || version === 1) {
          var w = Math.round(buf.readUInt32BE(off + size - 8) / 65536);
          var h = Math.round(buf.readUInt32BE(off + size - 4) / 65536);
          if (w > 0 && h > 0 && w < 20000 && h < 20000) {
            if (!best || w * h > best.width * best.height) best = { width: w, height: h };
          }
        }
      } else if (type === 'moov' || type === 'trak' || type === 'mdia' || type === 'minf' || type === 'stbl') {
        // 允许容器盒被 Range 截断：只要 tkhd 已经在缓冲区里就先解析出来
        parseBoxes(off + hdr, Math.min(boxEnd, end), depth + 1);
      }
      if (boxEnd > end) break;
      off = boxEnd;
    }
  }
  parseBoxes(0, buf.length, 0);
  // Range 从文件尾部开始时可能落在 mdat 中间，无法从 offset 0 解析；
  // 直接搜索 moov 盒再解析它的子盒。
  if (!best) {
    var at = buf.indexOf('moov');
    while (at >= 4) {
      var boxStart = at - 4;
      var boxSize = buf.readUInt32BE(boxStart);
      if (boxSize >= 8) {
        parseBoxes(boxStart + 8, Math.min(boxStart + boxSize, buf.length), 1);
        if (best) break;
      }
      at = buf.indexOf('moov', at + 4);
    }
  }
  return best;
}
async function fetchRangeBounded(url, range, headers, maxBytes, timeoutMs) {
  var reqHeaders = Object.assign({}, headers || {}, { 'Range': range });
  var res = await fetch(url, {
    method: 'GET',
    headers: reqHeaders,
    redirect: 'follow',
    signal: AbortSignal.timeout(timeoutMs || 3500)
  });
  var total = 0;
  var cr = res.headers.get('content-range') || '';
  var m = cr.match(/\/(\d+)\s*$/);
  if (m) total = Number(m[1]) || 0;
  if (!total) {
    var cl = res.headers.get('content-length');
    if (res.status === 200 && cl) total = Number(cl) || 0;
  }
  if (res.status !== 200 && res.status !== 206) {
    try { if (res.body && res.body.cancel) await res.body.cancel(); } catch (e) {}
    return { buf: null, total: total };
  }
  var limit = Math.max(0, Number(maxBytes) || 0);
  if (!limit) {
    try { if (res.body && res.body.cancel) await res.body.cancel(); } catch (e) {}
    return { buf: Buffer.alloc(0), total: total };
  }
  var chunks = [];
  var got = 0;
  if (res.body && typeof res.body.getReader === 'function') {
    var reader = res.body.getReader();
    try {
      while (got < limit) {
        var part = await reader.read();
        if (part.done) break;
        var chunk = Buffer.from(part.value);
        if (got + chunk.length > limit) chunk = chunk.subarray(0, limit - got);
        chunks.push(chunk);
        got += chunk.length;
      }
    } finally {
      try { await reader.cancel(); } catch (e) {}
    }
  } else {
    var whole = Buffer.from(await res.arrayBuffer());
    if (whole.length > limit) whole = whole.subarray(0, limit);
    chunks.push(whole);
  }
  return { buf: Buffer.concat(chunks), total: total };
}
async function probeVideoDimensions(url, headers, timeoutMs) {
  var budget = Number(timeoutMs) || 3500;
  var started = Date.now();
  try {
    var head = await fetchRangeBounded(url, 'bytes=0-131071', headers, 131072, budget);
    var dims = mediaDimsFromMp4(head.buf);
    if (dims) {
      return { width: dims.width, height: dims.height, quality: mediaQualityFromDims(dims.width, dims.height), size: head.total || 0 };
    }
    // 抖音的 MP4 通常 mdat 在前、moov 在文件末尾，需要再读一小段尾部
    if (head.total && head.total > 131072) {
      var remain = budget - (Date.now() - started);
      if (remain > 1000) {
        var tailSize = Math.min(262144, head.total);
        var tailStart = head.total - tailSize;
        var tail = await fetchRangeBounded(url, 'bytes=' + tailStart + '-' + (head.total - 1), headers, tailSize, remain);
        var dims2 = mediaDimsFromMp4(tail.buf);
        if (dims2) {
          return { width: dims2.width, height: dims2.height, quality: mediaQualityFromDims(dims2.width, dims2.height), size: head.total || 0 };
        }
      }
    }
    return { width: 0, height: 0, quality: 0, size: head.total || 0 };
  } catch (e) {
    return null;
  }
}

// ===== 抖音 =====
function extractDouyinItemId(url) {
  var m = url.match(/\/(?:share\/)?video\/(\d{6,})/);
  if (m) return m[1];
  m = url.match(/item_ids?=(\d{6,})/);
  if (m) return m[1];
  m = url.match(/modal_id=(\d{6,})/);
  if (m) return m[1];
  m = url.match(/\/note\/(\d{6,})/);
  if (m) return m[1];
  m = url.match(/\/slides\/(\d{6,})/);
  if (m) return m[1];
  m = url.match(/aweme_id=(\d+)/);
  if (m) return m[1];
  return null;
}

function extractDouyinDataFromHtml(html) {
  var start = html.indexOf('"item_list":[');
  if (start < 0) return null;
  start += '"item_list":['.length;
  var depth = 1, inStr = false, escape = false;
  for (var i = start; i < html.length && depth > 0; i++) {
    var ch = html[i];
    if (escape) { escape = false; continue; }
    if (ch === '\\' && inStr) { escape = true; continue; }
    if (ch === '"' && !escape) { inStr = !inStr; continue; }
    if (inStr) continue;
    if (ch === '[') depth++;
    if (ch === ']') depth--;
  }
  if (depth !== 0) return null;
  try {
    var arr = JSON.parse('[' + html.substring(start, i - 1) + ']');
    return arr.length ? arr[0] : null;
  } catch(e) { return null; }
}

function dyRandomStr(len) {
  var c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789=";
  var s = "";
  for (var i = 0; i < len; i++) s += c[Math.floor(Math.random() * c.length)];
  return s;
}
function dyRc4(pt, key) {
  var s = [];
  for (var i = 0; i < 256; i++) s[i] = i;
  var j = 0;
  for (var i = 0; i < 256; i++) {
    j = (j + s[i] + key.charCodeAt(i % key.length)) % 256;
    var t = s[i]; s[i] = s[j]; s[j] = t;
  }
  var i = 0; j = 0;
  var out = [];
  for (var k = 0; k < pt.length; k++) {
    i = (i + 1) % 256; j = (j + s[i]) % 256;
    var t = s[i]; s[i] = s[j]; s[j] = t;
    out.push(String.fromCharCode(s[(s[i] + s[j]) % 256] ^ pt.charCodeAt(k)));
  }
  return out.join("");
}
function dyLe(e, r) { return ((e << (r % 32)) | (e >>> (32 - (r % 32)))) >>> 0; }
function dyDe(e) { return e < 16 ? 2043430169 : 2055708042; }
function dyPe(e, r, t, n) { return e < 16 ? (r ^ t ^ n) >>> 0 : ((r & t) | (r & n) | (t & n)) >>> 0; }
function dyHe(e, r, t, n) { return e < 16 ? (r ^ t ^ n) >>> 0 : ((r & t) | (~r & n)) >>> 0; }

function dySM3Reset(self) {
  self.reg = [1937774191, 1226093241, 388252375, 3666478592, 2842636476, 372324522, 3817729613, 2969243214];
  self.chunk = []; self.size = 0;
}
function dySM3Write(self, input) {
  var bytes = typeof input === "string"
    ? Array.from(encodeURIComponent(input).replace(/%([0-9A-F]{2})/g, function(_, h) { return String.fromCharCode(parseInt("0x" + h)); }), function(ch) { return ch.charCodeAt(0); })
    : input;
  self.size += bytes.length;
  var free = 64 - self.chunk.length;
  if (bytes.length < free) { self.chunk = self.chunk.concat(bytes); return; }
  self.chunk = self.chunk.concat(bytes.slice(0, free));
  while (self.chunk.length >= 64) {
    dySM3Compress(self, self.chunk);
    if (free < bytes.length) self.chunk = bytes.slice(free, Math.min(free + 64, bytes.length));
    else self.chunk = [];
    free += 64;
  }
}
function dySM3Compress(self, t) {
  var w = new Array(132);
  for (var i = 0; i < 16; i++) w[i] = ((t[4*i] << 24) | (t[4*i+1] << 16) | (t[4*i+2] << 8) | t[4*i+3]) >>> 0;
  for (var i = 16; i < 68; i++) {
    var a = w[i-16] ^ w[i-9] ^ dyLe(w[i-3], 15);
    a = a ^ dyLe(a, 15) ^ dyLe(a, 23);
    w[i] = (a ^ dyLe(w[i-13], 7) ^ w[i-6]) >>> 0;
  }
  for (var i = 0; i < 64; i++) w[i+68] = (w[i] ^ w[i+4]) >>> 0;
  var state = self.reg.slice(0);
  for (var i = 0; i < 64; i++) {
    var ss1 = dyLe((((dyLe(state[0], 12) + state[4] + dyLe(dyDe(i), i)) >>> 0) & 0xffffffff) >>> 0, 7);
    var ss2 = (ss1 ^ dyLe(state[0], 12)) >>> 0;
    var tt1 = (dyPe(i, state[0], state[1], state[2]) + state[3] + ss2 + w[i+68]) >>> 0;
    var tt2 = (dyHe(i, state[4], state[5], state[6]) + state[7] + ss1 + w[i]) >>> 0;
    state[3] = state[2]; state[2] = dyLe(state[1], 9); state[1] = state[0]; state[0] = tt1;
    state[7] = state[6]; state[6] = dyLe(state[5], 19); state[5] = state[4];
    state[4] = (tt2 ^ dyLe(tt2, 9) ^ dyLe(tt2, 17)) >>> 0;
  }
  for (var i = 0; i < 8; i++) self.reg[i] = (self.reg[i] ^ state[i]) >>> 0;
}
function dySM3Fill(self) {
  var totalBits = 8 * self.size;
  var mod = self.chunk.push(128) % 64;
  if (64 - mod < 8) mod -= 64;
  while (mod < 56) { self.chunk.push(0); mod += 1; }
  for (var i = 0; i < 4; i++) self.chunk.push((Math.floor(totalBits / 4294967296) >>> (8 * (3 - i))) & 255);
  for (var i = 0; i < 4; i++) self.chunk.push((totalBits >>> (8 * (3 - i))) & 255);
}
function dySM3Sum(input) {
  var self = {};
  dySM3Reset(self);
  if (input) dySM3Write(self, input);
  dySM3Fill(self);
  for (var i = 0; i < self.chunk.length; i += 64) dySM3Compress(self, self.chunk.slice(i, i + 64));
  var result = new Array(32);
  for (var i = 0; i < 8; i++) {
    var c = self.reg[i];
    result[4*i+3] = (c & 255) >>> 0; c >>>= 8;
    result[4*i+2] = (c & 255) >>> 0; c >>>= 8;
    result[4*i+1] = (c & 255) >>> 0; c >>>= 8;
    result[4*i] = (c & 255) >>> 0;
  }
  return result;
}
function dyResultEncryptTable(longStr, table) {
  var result = "", round = -1;
  for (var i = 0; i < (longStr.length / 3) * 4; i++) {
    if (Math.floor(i / 4) !== round) round++;
    var off = round * 3;
    var n = (longStr.charCodeAt(off) << 16) | (longStr.charCodeAt(off+1) << 8) | longStr.charCodeAt(off+2);
    var k = i % 4;
    if (k === 0) result += table[(n & 16515072) >> 18];
    else if (k === 1) result += table[(n & 258048) >> 12];
    else if (k === 2) result += table[(n & 4032) >> 6];
    else result += table[n & 63];
  }
  return result;
}
function dyGenRandom(rand, opt) {
  return [
    ((rand & 255 & 170) | (opt[0] & 85)) >>> 0,
    ((rand & 255 & 85) | (opt[0] & 170)) >>> 0,
    (((rand >> 8) & 255 & 170) | (opt[1] & 85)) >>> 0,
    (((rand >> 8) & 255 & 85) | (opt[1] & 170)) >>> 0,
  ];
}
function dyGenerateABogus(query, ua) {
  var st = Date.now();
  var urlHash = dySM3Sum(dySM3Sum(query + "cus"));
  // urlHash is array of bytes
  var cusHash = dySM3Sum(dySM3Sum("cus"));
  var uaHash = dySM3Sum(dyResultEncryptTable(dyRc4(ua, String.fromCharCode(0.00390625, 1, 14)), "ckdp1h4ZKsUB80/Mfvw36XIgR25+WQAlEi7NLboqYTOPuzmFjJnryx9HVGDaStCe"));
  var et = Date.now();
  var b = [];
  b[8] = 3; b[10] = et; b[16] = st; b[18] = 44; b[19] = [1, 0, 1, 5];
  b[20] = (st >> 24) & 255; b[21] = (st >> 16) & 255; b[22] = (st >> 8) & 255; b[23] = st & 255;
  b[24] = Math.floor(st / 4294967296); b[25] = Math.floor(st / 1099511627776);
  b[31] = 1; b[37] = 14;
  b[38] = urlHash[21]; b[39] = urlHash[22];
  b[40] = cusHash[21]; b[41] = cusHash[22];
  b[42] = uaHash[23]; b[43] = uaHash[24];
  b[44] = (et >> 24) & 255; b[45] = (et >> 16) & 255; b[46] = (et >> 8) & 255; b[47] = et & 255;
  b[48] = 3; b[49] = Math.floor(et / 4294967296); b[50] = Math.floor(et / 1099511627776);
  b[51] = 6241; b[52] = (6241 >> 24) & 255; b[53] = (6241 >> 16) & 255; b[54] = (6241 >> 8) & 255; b[55] = 6241 & 255;
  b[56] = 6383; b[57] = 6383 & 255; b[58] = (6383 >> 8) & 255; b[59] = (6383 >> 16) & 255; b[60] = (6383 >> 24) & 255;
  var we = "1536|747|1536|834|0|30|0|0|1536|834|1536|864|1525|747|24|24|Win32";
  var wb = [];
  for (var i = 0; i < we.length; i++) wb.push(we.charCodeAt(i));
  b[64] = wb.length; b[65] = wb.length & 255; b[66] = (wb.length >> 8) & 255;
  b[72] = b[18]^b[20]^b[26]^b[30]^b[38]^b[40]^b[42]^b[21]^b[27]^b[31]^b[35]^b[39]^b[41]^b[43]^b[22]^b[28]^b[32]^b[36]^b[23]^b[29]^b[33]^b[37]^b[44]^b[45]^b[46]^b[47]^b[48]^b[49]^b[50]^b[24]^b[25]^b[52]^b[53]^b[54]^b[55]^b[57]^b[58]^b[59]^b[60]^b[65]^b[66]^b[70]^b[71];
  var bb = [b[18],b[20],b[52],b[26],b[30],b[34],b[58],b[38],b[40],b[53],b[42],b[21],b[27],b[54],b[55],b[31],b[35],b[57],b[39],b[41],b[43],b[22],b[28],b[32],b[60],b[36],b[23],b[29],b[33],b[37],b[44],b[45],b[59],b[46],b[47],b[48],b[49],b[50],b[24],b[25],b[65],b[66],b[70],b[71]];
  bb = bb.concat(wb).concat(b[72]);
  var randomPart = String.fromCharCode.apply(null, dyGenRandom(Math.random()*10000,[3,45])) + String.fromCharCode.apply(null, dyGenRandom(Math.random()*10000,[1,0])) + String.fromCharCode.apply(null, dyGenRandom(Math.random()*10000,[1,5]));
  var rc4Part = dyRc4(String.fromCharCode.apply(null, bb), String.fromCharCode(121));
  return dyResultEncryptTable(randomPart + rc4Part, "Dkdpgh2ZmsQB80/MfvV36XI1R45-WUAlEixNLwoqYTOPuzKFjJnry79HbGcaStCe=") + "=";
}

async function dyFollowRedirects(startUrl) {
  var cur = startUrl;
  for (var i = 0; i < 8; i++) {
    try { if (new URL(cur).host === "www.douyin.com" || new URL(cur).host === "www.iesdouyin.com") return cur; } catch(e) {}
    try {
      var res = await fetch(cur, { method: "GET", redirect: "manual", headers: { "User-Agent": DY_UA }, signal: AbortSignal.timeout(5000) });
      if (!res || res.status < 300 || res.status >= 400) break;
      var loc = res.headers.get("location");
      if (!loc) break;
      cur = new URL(loc, cur).toString();
    } catch(e) { break; }
  }
  return cur;
}
function dyGetVideoId(url) {
  try {
    var u = new URL(url);
    var k;
    var keys = ["modal_id", "aweme_id", "id", "vid"];
    for (var ki = 0; ki < keys.length; ki++) {
      k = u.searchParams.get(keys[ki]);
      if (k && /^\d{15,}/.test(k)) return k;
    }
    var m = u.pathname.match(/\/video\/(\d+)/);
    if (m) return m[1];
    m = u.pathname.match(/\/(\d{18,})/);
    if (m) return m[1];
    return null;
  } catch(e) { return null; }
}
async function dyGetTtwid() {
  try {
    var res = await fetch("https://ttwid.bytedance.com/ttwid/union/register/", {
      method: "POST",
      headers: { "content-type": "application/json", "User-Agent": DY_UA },
      body: JSON.stringify({ region: "cn", aid: 6383, need_t: 1, service: "www.douyin.com", domain: ".douyin.com" }),
      signal: AbortSignal.timeout(3500)
    });
    var sc = res.headers.get("set-cookie") || "";
    var m = sc.match(/(?:^|,\s*)ttwid=([^;\s]+)/i);
    return m ? decodeURIComponent(m[1]) : null;
  } catch(e) { return null; }
}
async function dyFetchAwemeDetail(awemeId) {
  // ★官方开放平台嵌入播放器同源通道（无需 Cookie / a_bogus / UIFID）：
  //   抖音只对来源为 open.douyin.com 嵌入播放器的详情请求放行，返回完整 aweme_detail，
  //   其中 video.bit_rate / video.play_addr 带有可直接下载的 douyinvod CDN 直链。
  var embedReferer = "https://open.douyin.com/player/video?vid=" + awemeId;
  var apiUrl = "https://www.douyin.com/aweme/v1/web/aweme/detail/?aweme_id=" + encodeURIComponent(awemeId) + "&aid=6383";
  async function requestOnce() {
    var res = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "User-Agent": UA,
        "Accept": "application/json, text/plain, */*",
        "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
        "Referer": embedReferer,
        "Origin": "https://open.douyin.com"
      },
      signal: AbortSignal.timeout(6000)
    });
    var text = await res.text();
    var json = null;
    try { json = JSON.parse(text); } catch(e) {}
    if (json && json.aweme_detail) return { ok: true, detail: json };
    var msg = "";
    if (json) {
      msg = json.status_msg || (json.filter_detail && json.filter_detail.filter_reason) || ("API未返回作品数据(status=" + (json.status_code != null ? json.status_code : res.status) + ")");
    } else {
      msg = "HTTP " + res.status + (text ? " " + text.replace(/\s+/g, " ").slice(0, 80) : "");
    }
    return { ok: false, reason: msg };
  }
  try {
    var first = await requestOnce();
    if (first.ok) return first;
    // 重试前先走一次官方嵌入播放器的作品鉴权接口（正式流程会先调用它）
    try {
      await fetch("https://open.douyin.com/api/douyin/v1/open/auth/embed_video/", {
        method: "POST",
        headers: {
          "User-Agent": UA,
          "Content-Type": "application/json",
          "Accept": "application/json",
          "Referer": embedReferer,
          "Origin": "https://open.douyin.com"
        },
        body: JSON.stringify({ item_id: awemeId }),
        signal: AbortSignal.timeout(2500)
      });
    } catch(e) {}
    var second = await requestOnce();
    return second.ok ? second : (second.reason ? second : first);
  } catch(e) {
    return { ok: false, reason: e && e.message ? e.message : "网络请求失败" };
  }
}
function dyIsDirectVideoUrl(u) {
  if (!u || !/^https?:\/\//i.test(u)) return false;
  if (u.indexOf('/aweme/v1/play') >= 0 || u.indexOf('/playwm') >= 0) return false;
  var host = '';
  try { host = new URL(u).hostname.toLowerCase(); } catch (e) { return false; }
  if (!/(^|\.)(douyinvod\.com|snssdk\.com|zjcdn\.com|ixigua\.com|amemv\.com)$/.test(host) &&
      host.indexOf('douyinvod.com') < 0 && host.indexOf('zjcdn.com') < 0 && host.indexOf('ixigua.com') < 0) {
    return false;
  }
  return u.indexOf('/video/tos/') >= 0 || /\.mp4(\?|$)/i.test(u) || host.indexOf('douyinvod.com') >= 0;
}
async function dyResolveOriginal(vid, ratio) {
  // Vercel(iad1) 出口实测：aweme.snssdk.com 会 502；www.douyin.com / api.amemv.com 等可直接 302 到原画 CDN
  var hosts = ["https://www.douyin.com", "https://api.amemv.com", "https://aweme-hl.snssdk.com", "https://www.iesdouyin.com"];
  var deadline = Date.now() + 7000;
  var qRatio = ratio || "default";
  for (var h = 0; h < hosts.length; h++) {
    if (Date.now() >= deadline) break;
    var cur = hosts[h] + "/aweme/v1/play/?video_id=" + encodeURIComponent(vid) + "&ratio=" + encodeURIComponent(qRatio) + "&line=0";
    var okCdn = false;
    for (var i = 0; i < 4; i++) {
      var left = deadline - Date.now();
      if (left < 500) break;
      try {
        var res = await fetch(cur, { method: "GET", redirect: "manual", headers: { "User-Agent": DY_UA }, signal: AbortSignal.timeout(Math.min(3500, left)) });
        if (res && res.status >= 300 && res.status < 400) {
          var loc = res.headers.get("location");
          if (!loc) break;
          cur = new URL(loc, cur).toString();
          if (dyIsDirectVideoUrl(cur)) { okCdn = true; break; }
          continue;
        }
        // 只有落到真正的视频 CDN 才算成功，避免把验证页/登录页当成视频直链
        if (dyIsDirectVideoUrl(cur)) okCdn = true;
        break;
      } catch(e) { break; }
    }
    if (okCdn && dyIsDirectVideoUrl(cur)) return cur.replace(/^http:\/\//, "https://");
  }
  return "";
}

// 原画接口会按线路/带宽随机给出不同 CDN 节点，单次 ratio=default 很可能抽到 540/720，
// 或抽到 DNS 不可用的 *-cold.douyinvod.com。并发多抽几次 default/1080p，
// 后面再用真实文件大小和分辨率裁决，避免一次随机结果决定整条输出。
async function dyResolveOriginalCandidates(vid) {
  if (!vid) return [];
  var ratios = ["default", "1080p", "default", "default"];
  var results = await Promise.all(ratios.map(function(ratio) {
    return dyResolveOriginal(vid, ratio).then(function(u) {
      return (u && dyIsDirectVideoUrl(u)) ? { url: u, ratio: ratio } : null;
    }).catch(function() { return null; });
  }));
  var out = [], seen = {};
  for (var i = 0; i < results.length; i++) {
    var r = results[i];
    if (!r || seen[r.url]) continue;
    seen[r.url] = 1;
    out.push(r);
  }
  return out;
}

function dyQualityFromGear(gear, addr, video) {
  var g = String(gear || '');
  var m = g.match(/_(\d{3,4})_/);
  if (m) {
    var q = parseInt(m[1], 10);
    if (q >= 240 && q <= 4320) return q;
  }
  if (addr) {
    var qa = mediaQualityFromDims(Number(addr.width || addr.Width) || 0, Number(addr.height || addr.Height) || 0);
    if (qa) return qa;
  }
  if (video) {
    var qv = mediaQualityFromDims(Number(video.width) || 0, Number(video.height) || 0);
    if (qv) return qv;
  }
  return 0;
}

function dyCollectVideoCandidates(video) {
  var out = [];
  if (!video) return out;
  function pushUrl(u, br, size, gear, quality, width, height) {
    if (!u || typeof u !== "string") return;
    if (!dyIsDirectVideoUrl(u)) return; // 过滤掉需要跳转/签名的 play 接口
    out.push({
      url: u.replace(/^http:\/\//, "https://"),
      br: Number(br) || 0,
      size: Number(size) || 0,
      gear: gear || "",
      quality: Number(quality) || 0,
      width: Number(width) || 0,
      height: Number(height) || 0
    });
  }
  function pushAddr(addr, br, gear, fallbackSize) {
    if (!addr) return;
    var urls = addr.url_list || addr.urlList || [];
    var size = addr.data_size || addr.dataSize || fallbackSize || 0;
    var bit = Number(br) || Number(addr.bit_rate) || Number(addr.bitRate) || 0;
    var w = Number(addr.width || addr.Width) || 0;
    var h = Number(addr.height || addr.Height) || 0;
    var q = dyQualityFromGear(gear, addr, video);
    for (var i = 0; i < urls.length; i++) pushUrl(urls[i], bit, size, gear, q, w, h);
  }
  if (Array.isArray(video.bit_rate)) {
    for (var i = 0; i < video.bit_rate.length; i++) {
      var b = video.bit_rate[i];
      pushAddr(b.play_addr, b.bit_rate || b.bitRate || 0, b.gear_name || b.gearName || "bit_rate", b.play_addr && b.play_addr.data_size);
    }
  }
  if (Array.isArray(video.bitRateList)) {
    for (var j = 0; j < video.bitRateList.length; j++) {
      var c = video.bitRateList[j];
      pushAddr(c.play_addr || c.playAddr, c.bitRate || c.bit_rate || 0, c.gear_name || c.gearName || "bitRateList", c.play_addr && c.play_addr.data_size);
    }
  }
  pushAddr(video.play_addr_h264, 0, "play_addr_h264", 0);
  pushAddr(video.play_addr, 0, "play_addr", 0);
  pushAddr(video.play_addr_265, 0, "play_addr_265", 0);
  var seen = {}, uniq = [];
  for (var k = 0; k < out.length; k++) {
    if (seen[out[k].url]) continue;
    seen[out[k].url] = 1;
    uniq.push(out[k]);
  }
  uniq.sort(function(a, b) { return (b.quality - a.quality) || (b.size - a.size) || (b.br - a.br); });
  return uniq;
}

async function dyPickUsableCandidate(cands) {
  if (!cands || !cands.length) return null;
  function probe(c, withReferer) {
    var h = { "User-Agent": UA, "Range": "bytes=0-0" };
    if (withReferer) { h["Referer"] = "https://www.douyin.com/"; h["Origin"] = "https://www.douyin.com"; }
    return fetch(c.url, { headers: h, redirect: "manual", signal: AbortSignal.timeout(6000) }).then(async function(r) {
      try { if (r.body && r.body.cancel) await r.body.cancel(); } catch(e) {}
      var ct = (r.headers.get("content-type") || "").toLowerCase();
      if (r.status !== 200 && r.status !== 206) return false;
      return ct.indexOf("video") >= 0 || ct.indexOf("octet-stream") >= 0 || !!r.headers.get("content-range");
    }).catch(function() { return false; });
  }
  // 先选无需 Referer 就能直接下载的节点（部分 v26-web 节点校验 Referer，v11-weba 等节点不校验）
  var top = cands.slice(0, 8);
  var plain = await Promise.all(top.map(function(c) { return probe(c, false); }));
  for (var i = 0; i < top.length; i++) {
    if (plain[i]) return top[i];
  }
  // 全部需要 Referer 时再带 Referer 复测，优先返回可用直链
  var head = top.slice(0, 4);
  var withRef = await Promise.all(head.map(function(c) { return probe(c, true); }));
  for (var j = 0; j < head.length; j++) {
    if (withRef[j]) return head[j];
  }
  return null;
}

async function dyPickBestVideoUrl(video) {
  var cands = dyCollectVideoCandidates(video);
  if (!cands.length) {
    var pa = video && video.play_addr && video.play_addr.url_list;
    return (pa && pa[0]) ? pa[0].replace(/^http:\/\//, "https://") : "";
  }
  var usable = await dyPickUsableCandidate(cands);
  if (usable) return usable.url;
  // 兜底返回码率最高的一条，下载端带 Referer 仍可下载
  return cands[0].url;
}

async function parseDouyinDirect(originalUrl) {
  var resolved = await dyFollowRedirects(originalUrl);
  var awemeId = dyGetVideoId(resolved) || dyGetVideoId(originalUrl) || extractDouyinItemId(originalUrl);
  if (!awemeId) return fail("无法提取抖音视频ID");
  var detail = await dyFetchAwemeDetail(awemeId);
  if (!detail.ok) return fail(detail.reason || "抖音API请求失败");
  var d = detail.detail.aweme_detail;
  var author = d.author || {};
  var images = d.images || d.image_list || [];
  var result = {
    type: images.length ? "image" : "video",
    title: d.desc || "",
    desc: d.desc || "",
    author: {
      name: author.nickname || "",
      id: author.unique_id || author.short_id || author.uid || "",
      sec_uid: author.sec_uid || "",
      avatar: (author.avatar_thumb && author.avatar_thumb.url_list && author.avatar_thumb.url_list[0]) || ""
    },
    cover: "",
    url: "", images: [], live_photo: [],
    duration: d.video ? Math.round((d.video.duration || 0) / 1000) : 0
  };
  if (d.video) {
    result.cover = (d.video.origin_cover && d.video.origin_cover.url_list && d.video.origin_cover.url_list[0]) ||
                   (d.video.cover && d.video.cover.url_list && d.video.cover.url_list[0]) || "";
  }
  if (images.length) {
    for (var ii = 0; ii < images.length; ii++) {
      var img = images[ii];
      var imgUrl = (img.url_list && img.url_list[0]) || "";
      if (imgUrl) result.images.push(imgUrl);
      if (img.video && img.video.play_addr) {
        var liveUrl = await dyPickBestVideoUrl(img.video);
        if (liveUrl) result.live_photo.push({ image: imgUrl, video: liveUrl });
      }
    }
    if (result.live_photo.length) result.type = "live";
  } else if (d.video) {
    // 详情接口的 bit_rate 列表对部分作品只给到 720P；
    // 官方 /aweme/v1/play/?ratio=default 重定向会按最高码率分发（实测可拿到 1080P 原画）
    var dyCandidates = dyCollectVideoCandidates(d.video);
    var videoUri = (d.video.play_addr && d.video.play_addr.uri) || "";
    if (!videoUri && Array.isArray(d.video.bit_rate)) {
      for (var bri = 0; bri < d.video.bit_rate.length; bri++) {
        var bra = d.video.bit_rate[bri] && d.video.bit_rate[bri].play_addr;
        if (bra && bra.uri) { videoUri = bra.uri; break; }
      }
    }
    var dyOptions = [];
    if (videoUri) {
      try {
        // 并发多抽 default / 1080p，抽到的每条都探测真实分辨率与体积。
        var officialCands = await dyResolveOriginalCandidates(videoUri);
        var officialProbed = await Promise.all(officialCands.map(function(o) {
          return probeVideoDimensions(o.url, { "User-Agent": DY_UA }, 3500).then(function(dims) {
            var host = "";
            try { host = new URL(o.url).hostname; } catch (e) {}
            return {
              url: o.url,
              quality: dims && dims.quality ? dims.quality : 0,
              width: dims && dims.width ? dims.width : 0,
              height: dims && dims.height ? dims.height : 0,
              size: dims && dims.size ? dims.size : 0,
              br: 0,
              explicit: false,
              cold: host.indexOf('-cold') >= 0,
              source: "aweme/play?ratio=" + o.ratio
            };
          });
        }));
        for (var opi = 0; opi < officialProbed.length; opi++) {
          if (officialProbed[opi].quality > 0) dyOptions.push(officialProbed[opi]);
        }
        // 全部探测失败时也别丢掉官方地址，留给最后兜底
        if (!dyOptions.length && officialProbed.length) dyOptions.push(officialProbed[0]);
      } catch (e) {}
    }
    for (var dci = 0; dci < dyCandidates.length; dci++) {
      var dc = dyCandidates[dci];
      var dchost = "";
      try { dchost = new URL(dc.url).hostname; } catch (e) {}
      dyOptions.push({
        url: dc.url,
        quality: dc.quality || 0,
        width: dc.width || 0,
        height: dc.height || 0,
        size: dc.size || 0,
        br: dc.br || 0,
        explicit: true,
        cold: dchost.indexOf('-cold') >= 0,
        source: "bit_rate:" + (dc.gear || "")
      });
    }
    var dyChosen = "", dyChosenQuality = 0, dyChosenWidth = 0, dyChosenHeight = 0, dyChosenSource = "";
    if (!dyOptions.length) {
      var pageBestUrl = await dyPickBestVideoUrl(d.video);
      if (pageBestUrl) {
        var matched = null;
        for (var dci2 = 0; dci2 < dyCandidates.length; dci2++) {
          if (dyCandidates[dci2].url === pageBestUrl) { matched = dyCandidates[dci2]; break; }
        }
        if (!matched && dyCandidates.length) matched = dyCandidates[0];
        dyChosen = pageBestUrl;
        dyChosenQuality = matched ? (matched.quality || 0) : 0;
        dyChosenWidth = matched ? (matched.width || 0) : 0;
        dyChosenHeight = matched ? (matched.height || 0) : 0;
        dyChosenSource = matched ? ("bit_rate:" + (matched.gear || "")) : "play_addr";
      } else {
        dyChosen = ((d.video.play_addr && d.video.play_addr.url_list && d.video.play_addr.url_list[0]) || "");
        dyChosenSource = "play_addr";
      }
    } else {
      // 先按真实分辨率取最高档；同档内优先非冷存储节点，再按文件体积/码率取最大。
      var dyTargetQuality = 0;
      for (var dqi = 0; dqi < dyOptions.length; dqi++) {
        if ((dyOptions[dqi].quality || 0) > dyTargetQuality) dyTargetQuality = dyOptions[dqi].quality || 0;
      }
      var dyTop = dyOptions.filter(function(o) { return (o.quality || 0) === dyTargetQuality; });
      dyTop.sort(function(a, b) {
        if (!!a.cold !== !!b.cold) return a.cold ? 1 : -1;
        if ((b.size || 0) !== (a.size || 0)) return (b.size || 0) - (a.size || 0);
        return (b.br || 0) - (a.br || 0);
      });
      var dyChosenObj = null;
      if (dyTop.length && dyTop[0].explicit) {
        // 码率列表里的直链不一定都能下载，先在当前最高档里找可用节点
        var explicitTop = dyTop.filter(function(o) { return o.explicit; });
        dyChosenObj = await dyPickUsableCandidate(explicitTop);
        if (!dyChosenObj) {
          var officialTop = dyTop.filter(function(o) { return !o.explicit; });
          dyChosenObj = officialTop.length ? officialTop[0] : dyTop[0];
        }
      } else {
        dyChosenObj = dyTop.length ? dyTop[0] : dyOptions[0];
      }
      dyChosen = dyChosenObj.url;
      dyChosenQuality = dyChosenObj.quality || 0;
      dyChosenWidth = dyChosenObj.width || 0;
      dyChosenHeight = dyChosenObj.height || 0;
      dyChosenSource = dyChosenObj.source || "";
    }
    result.url = dyChosen;
    if (dyChosenQuality) result.quality = dyChosenQuality + "p";
    if (dyChosenWidth) result.width = dyChosenWidth;
    if (dyChosenHeight) result.height = dyChosenHeight;
    if (dyChosenSource) result.source = dyChosenSource;
  }
  return ok('douyin', result);
}


async function parseDouyin(originalUrl) {
  var itemId = extractDouyinItemId(originalUrl);
  var cacheKey = itemId ? ('dy:' + itemId) : ('dy:url:' + originalUrl);
  var cached = _cacheGet(cacheKey);
  if (cached) return cached;

  // 优先自抓取（免 Cookie、无第三方依赖）
  try {
    var direct = await parseDouyinDirect(originalUrl);
    if (direct && direct.code === 200 && direct.data && (direct.data.url || (direct.data.images && direct.data.images.length))) {
      // ★标明来源，便于判断走的是哪条路
      direct.msg = '解析成功【自抓取】';
      direct.source = 'self';
      _cacheSet(cacheKey, direct);
      return direct;
    }
    if (direct && direct.msg) console.log('抖音自抓取未成功: ' + direct.msg);
  } catch(e) { console.error('抖音自抓取异常:', e && e.message ? e.message : e); }

  return fail('抖音解析失败: ' + ((direct && direct.msg) || '自抓取未成功'));
}
async function parseBilibili(originalUrl) {
  var realUrl = originalUrl;
  if (realUrl.includes('b23.tv')) realUrl = await resolveRedirect(realUrl);

  var bvMatch = realUrl.match(/BV[0-9A-Za-z]+/);
  if (!bvMatch) {
    var avMatch = realUrl.match(/av(\d+)/i);
    if (!avMatch) return fail('未识别到BV号');
    bvMatch = { 0: avMatch[0] };
  }
  var bvid = bvMatch[0];
  var info = null;
  var videoUrl = '';

  // 
  try {
    var vr = await fetch('https://api.bilibili.com/x/web-interface/view?bvid=' + bvid, {
      headers: { 'User-Agent': UA, 'Referer': 'https://www.bilibili.com/', 'Accept': 'application/json' },
    });
    if (vr.ok) {
      var vj = await vr.json();
      if (vj.data) {
        var vd = vj.data;
        info = {
          title: vd.title || '', desc: vd.desc || '', pic: vd.pic || '',
          owner: vd.owner || { name: '', mid: '', face: '' },
          cid: vd.cid || 0, aid: vd.aid || 0,
        };
      }
    }
  } catch(e) {}


  if (!info) return fail('获取B站视频信息失败');

  // 
  if (!videoUrl && info.cid && info.aid) {
    try {
      var pr = await fetch('https://api.bilibili.com/x/player/playurl?avid=' + info.aid + '&cid=' + info.cid + '&qn=80&fnval=16&fourk=1', {
        headers: { 'User-Agent': UA, 'Referer': 'https://www.bilibili.com/', 'Accept': 'application/json' },
      });
      if (pr.ok) {
        var pj = await pr.json();
        if (pj.code === 0 && pj.data) {
          var d = pj.data;
          if (d.dash && d.dash.video && d.dash.video.length) videoUrl = d.dash.video[0].baseUrl || d.dash.video[0].base_url || '';
          if (!videoUrl && d.durl && d.durl.length) videoUrl = d.durl[0].url;
        }
      }
    } catch(e) {}
  }
  // 
  if (info && (!info.owner || !info.owner.mid) && bvid) {
    try {
      var midRes = await fetch('https://api.bilibili.com/x/web-interface/view?bvid=' + bvid, {
        headers: { 'User-Agent': UA, 'Referer': 'https://www.bilibili.com/', 'Accept': 'application/json' },
      });
      if (midRes.ok) {
        var midJson = await midRes.json();
        if (midJson.data && midJson.data.owner && midJson.data.owner.mid) {
          if (!info.owner) info.owner = {};
          info.owner.mid = midJson.data.owner.mid;
          if (!info.owner.name) info.owner.name = midJson.data.owner.name || '';
          if (!info.owner.face) info.owner.face = midJson.data.owner.face || '';
        }
      }
    } catch(e) {}
  }


  return ok('bilibili', {
    type: 'video', title: info.title || '', desc: info.desc || '',
    author: { name: (info.owner && info.owner.name) || '', id: (info.owner && info.owner.mid && String(info.owner.mid)) || '', avatar: (info.owner && info.owner.face) || '' },
    cover: info.pic || '', url: videoUrl || '', images: [],
  });
}

// ===== 快手 =====

async function parseKuaishou(originalUrl) {
  var realUrl = await resolveRedirect(originalUrl);
  var html = await fetchHtml(realUrl, { Referer: 'https://www.kuaishou.com/' });
  var photoIdMatch = realUrl.match(/photoId[=\/](\d+)/);
  var currentPhotoId = photoIdMatch ? photoIdMatch[1] : null;

  var isValidUid = function (v) { return !!v && /^\d+$/.test(String(v)); };

  // 
  // 
  var BAD_NAMES = ['快手用户', '神秘用户', '热门用户', '已注销', '账号已注销', '未知用户', '佚名', 'kwai user', 'KuaiShou User', 'null', 'undefined'];
  // 
  var GARBAGE_PATTERN = /^[\?？\uFFFD\*\-_=.\s]+$/;
  var isGarbageName = function (v) {
    if (v === null || v === undefined) return true;
    var s = String(v).trim();
    if (!s) return true;
    if (BAD_NAMES.indexOf(s) !== -1) return true;
    if (GARBAGE_PATTERN.test(s)) return true;
    return false;
  };
  var isValidName = function (v) { return !isGarbageName(v); };

  // 
  function decodeText(s) {
    if (!s) return s;
    try {
      return String(s)
        .replace(/\\u([0-9a-fA-F]{4})/g, function (_, hex) { return String.fromCharCode(parseInt(hex, 16)); })
        .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/&lt;/g, '<').replace(/&gt;/g, '>');
    } catch (e) { return s; }
  }

  function normalizeUrl(u) {
    if (!u) return u;
    u = String(u).replace(/\\u002F/g, '/').replace(/\\\//g, '/');
    if (u.indexOf('http://') === 0) u = 'https://' + u.substring(7);
    return u;
  }

  // 
  function validAuthor(user) {
    if (!user || typeof user !== 'object') return null;
    var uid = user.id || user.userId || user.eid;
    var name = decodeText(user.name || user.nickname || '');
    if (!isValidUid(uid)) return null;
    if (!isValidName(name)) return null;
    if (user.photoId && currentPhotoId && String(user.photoId) !== String(currentPhotoId)) return null;
    return { id: String(uid), name: name || '', avatar: normalizeUrl(user.avatar || user.headUrl || user.headerUrl || '') };
  }

  // 
  function extractVideo(html) {
    var videoUrl = '', title = '', cover = '';
    var patterns = [/"srcUrl"\s*:\s*"([^"]+)"/, /"playUrl"\s*:\s*"([^"]+)"/, /"url"\s*:\s*"([^"]*\.(?:mp4|m3u8)[^"]*)"/, /video-url="([^"]+)"/, /data-url="([^"']+)"/];
    for (var i = 0; i < patterns.length; i++) {
      var m = html.match(patterns[i]);
      if (m) { videoUrl = m[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); break; }
    }
    var ogT = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]+)"/);
    if (ogT) title = ogT[1];
    var ogI = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]+)"/);
    if (ogI) cover = ogI[1];
    var ogV = html.match(/<meta[^>]*property="og:video"[^>]*content="([^"]+)"/);
    if (ogV && !videoUrl) videoUrl = ogV[1];
    var ogVU = html.match(/<meta[^>]*property="og:video:url"[^>]*content="([^"]+)"/);
    if (ogVU && !videoUrl) videoUrl = ogVU[1];
    if (!cover) { var c2 = html.match(/"coverUrl"\s*:\s*"([^"]+)"/); if (c2) cover = c2[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); }
    if (!cover) { var c3 = html.match(/"poster"\s*:\s*"([^"]+)"/); if (c3) cover = c3[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); }
    if (!cover) { var c4 = html.match(/"cover"\s*:\s*"([^"]+)"/); if (c4) cover = c4[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); }
    if (!cover) { var c5 = html.match(/"thumbnail"\s*:\s*"([^"]+)"/); if (c5) cover = c5[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); }
    if (!cover) { var c6 = html.match(/"thumb"\s*:\s*"([^"]+)"/); if (c6) cover = c6[1].replace(/\\u002F/g, '/').replace(/\\\//g, '/'); }
    if (!cover) { var upic = html.match(/https?:\/\/[^"']*yximgs\.com\/upic\/[^"']+\.jpg[^"']*/i); if (upic) cover = upic[0].replace(/&amp;/g, '&'); }
    if (!title) {
      var tMatch = html.match(/"caption"\s*:\s*"([^"]+)"/);
      if (!tMatch) tMatch = html.match(/"title"\s*:\s*"([^"]+)"\s*,\s*"coverUrl"/);
      if (tMatch) title = tMatch[1];
    }
    return { videoUrl: videoUrl || '', title: title || '', cover: cover || '' };
  }

  // 
  function fillAvatarIfMissing(author, html) {
    if (!author || author.avatar) return author;
    var av = html.match(/"avatar"\s*:\s*"([^"]+)"/) || html.match(/"headUrl"\s*:\s*"([^"]+)"/) || html.match(/"userAvatar"\s*:\s*"([^"]+)"/) || html.match(/"headerUrl"\s*:\s*"([^"]+)"/);
    if (av) author.avatar = normalizeUrl(av[1]);
    return author;
  }

  // 
  function deepFindAuthorInJSON(obj, depth) {
    if (!obj || typeof obj !== 'object' || depth > 15) return null;
    var author = validAuthor(obj);
    if (author) return author;
    if (obj.photo && obj.photo.user) { var r = validAuthor(obj.photo.user); if (r) return r; }
    if (obj.photoAuthor) { var r = validAuthor(obj.photoAuthor); if (r) return r; }
    if (obj.author && obj.photoId) { var r = validAuthor(obj.author); if (r) return r; }
    if (obj.video && obj.video.author) { var r = validAuthor(obj.video.author); if (r) return r; }
    if (obj.post && obj.post.author) { var r = validAuthor(obj.post.author); if (r) return r; }
    for (var k in obj) {
      if (k === 'comment' || k === 'comments' || k === 'music' || k === 'feed' || k === 'related') continue;
      var r = deepFindAuthorInJSON(obj[k], depth + 1);
      if (r) return r;
    }
    return null;
  }

  function findFromNextData(html) {
    var jsonMatch = html.match(/<script[^>]*id="__NEXT_DATA__"[^>]*>([\s\S]*?)<\/script>/);
    if (!jsonMatch) return null;
    try {
      var nd = JSON.parse(jsonMatch[1].replace(/undefined/g, 'null'));
      return deepFindAuthorInJSON(nd, 0);
    } catch (e) { return null; }
  }

  // 
  function findFromInitState(html) {
    var initMatch = html.match(/window\.INIT_STATE\s*=\s*(\{[\s\S]*?\});/);
    if (!initMatch) return null;
    try {
      var initRaw = initMatch[1].replace(/\\u002F/g, "/").replace(/\\u003E/g, ">").replace(/\\u003C/g, "<");
      var photoMatch = initRaw.match(/"userId"\s*:\s*(\d+)[\s\S]{0,300}?"userName"\s*:\s*"([^"]+)"/);
      if (!photoMatch) return null;
      var avatar = '';
      var avMatch = initRaw.match(/"avatar"\s*:\s*"([^"]+)"/) || initRaw.match(/"headUrl"\s*:\s*"([^"]+)"/) || initRaw.match(/"userAvatar"\s*:\s*"([^"]+)"/);
      if (avMatch) avatar = avMatch[1];
      return validAuthor({ id: photoMatch[1], name: photoMatch[2], avatar: avatar });
    } catch (e) {}
    return null;
  }

  // 
  function findFromHtmlMeta(html) {
    var m = html.match(/"user"\s*:\s*\{[\s\S]{0,500}?"id"\s*:\s*"(\d+)"/);
    if (!m) return null;
    var name = '';
    var ogA = html.match(/<meta[^>]*name="author"[^>]*content="([^"]+)"/);
    if (ogA) name = decodeText(ogA[1]);
    return validAuthor({ id: m[1], name: name });
  }

  var video = extractVideo(html);
  var finalAuthor = null;

  // 
  finalAuthor = findFromNextData(html);
  if (!finalAuthor) finalAuthor = findFromInitState(html);
  if (!finalAuthor) finalAuthor = findFromHtmlMeta(html);


  // 新增：直接正则匹配 snake_case 字段（v.m.chenzhongtech.com 页面格式）
  // snake_case 匹配：用重定向URL里的 userId= 参数精确定位作者 profile 对象
  if (!finalAuthor || !finalAuthor.name || !finalAuthor.id) {
    var scName = '', scId = '', scAvatar = '';
    var eidMatch = realUrl.match(/[?&]userId=([^&]+)/);
    if (eidMatch) {
      var authorEid = eidMatch[1];
      // 找 "profile":{"eid":"<authorEid>" 精确位置
      var profileMarker = '"profile":{"eid":"' + authorEid + '"';
      var profPos = html.indexOf(profileMarker);
      if (profPos < 0) {
        // 兜底1：只找 "eid":"<authorEid>"
        profPos = html.indexOf('"eid":"' + authorEid + '"');
      }
      if (profPos < 0) {
        // 兜底2：找 userEid，往后找 profile
        var uePos = html.indexOf('"userEid":"' + authorEid + '"');
        if (uePos >= 0) {
          var afterRegion = html.substring(uePos, uePos + 5000);
          var profInAfter = afterRegion.indexOf('"profile":{"eid":"' + authorEid + '"');
          if (profInAfter >= 0) profPos = uePos + profInAfter;
        }
      }
      if (profPos >= 0) {
        // 从 profile 开始取 2000 字符，提取字段
        var region = html.substring(profPos, profPos + 2000);
        var mName = region.match(/"user_name"\s*:\s*"([^"]+)"/);
        var mId = region.match(/"user_id"\s*:\s*(\d{5,15})/);
        var mAv = region.match(/"headurl"\s*:\s*"([^"]+)"/);
        if (mName) scName = mName[1];
        if (mId) scId = mId[1];
        if (mAv) scAvatar = mAv[1];
      }
    }
    // 兜底：用 isSubscribe 锚点找
    if (!scId) {
      var anchorPos = html.indexOf('"isSubscribe"');
      if (anchorPos < 0) anchorPos = html.indexOf('"isFollowing"');
      if (anchorPos > 0) {
        var region2 = html.substring(Math.max(0, anchorPos - 2000), anchorPos);
        var mName2 = region2.match(/"user_name"\s*:\s*"([^"]+)"/);
        var mId2 = region2.match(/"user_id"\s*:\s*(\d{5,15})/);
        var mAv2 = region2.match(/"headurl"\s*:\s*"([^"]+)"/);
        if (mName2) scName = mName2[1];
        if (mId2) scId = mId2[1];
        if (mAv2) scAvatar = mAv2[1];
      }
    }
    // 最终兜底：取最后一个 user_id/user_name
    if (!scId) {
      var allIdMatches = [...html.matchAll(/"user_id"\s*:\s*(\d{5,15})/g)];
      var allNameMatches = [...html.matchAll(/"user_name"\s*:\s*"([^"]+)"/g)];
      if (allIdMatches.length) scId = allIdMatches[allIdMatches.length - 1][1];
      if (allNameMatches.length) scName = allNameMatches[allNameMatches.length - 1][1];
    }
    if (scName || scId) {
      if (!finalAuthor) finalAuthor = { name: '', id: '', avatar: '' };
      if (!finalAuthor.name && scName) finalAuthor.name = decodeText(scName);
      if (!finalAuthor.id && scId) finalAuthor.id = String(scId);
      if (!finalAuthor.avatar && scAvatar) finalAuthor.avatar = normalizeUrl(scAvatar);
    }
  }

  // 
  finalAuthor = fillAvatarIfMissing(finalAuthor, html);

  if (!video.videoUrl && !video.cover) return fail('未提取到快手视频地址');
  // 从页面 JSON 数据中取真实图片
  if ((!video.images || !video.images.length) && !video.videoUrl) {
    var photoMatch = html.match(/\"photo\"\s*:\s*\{[^}]+\"coverUrls\"\s*:\s*\[([^\]]+)\]/);
    if (photoMatch) {
      var urls = photoMatch[1].match(/\"url\"\s*:\s*\"([^\"]+)\"/g);
      if (urls && urls.length > 0) {
        video.images = [];
        urls.forEach(function(u) {
          var pu = u.match(/\"url\"\s*:\s*\"([^\"]+)\"/);
          if (pu) video.images.push(pu[1].replace(/\\u002F/g, '/'));
        });
      }
    }
    if ((!video.images || !video.images.length) && video.cover && video.cover.indexOf('yximgs') >= 0) {
      video.images = [video.cover];
    }
  }

    var ksImages = (video.images && video.images.length > 0) ? video.images : [];
  var ksVideoList = (video.videoList && video.videoList.length > 0) ? video.videoList : [];
  var ksRet = {
    type: (video.videoUrl || ksVideoList.length) ? 'video' : (ksImages.length ? 'image' : 'video'),
    title: video.title || '',
    desc: video.title || '',
    author: finalAuthor || { name: '', id: '', avatar: '' },
    cover: video.cover || '',
    url: (video.videoUrl || ksVideoList.length) ? (video.videoUrl || ksVideoList[0] || '') : (ksImages.length ? '' : (video.videoUrl || '')),
    images: ksImages,
  };
  if (ksVideoList.length) ksRet.videoList = ksVideoList;
  return ok('kuaishou', ksRet);
}



// ===== 抖音笔记/图集解析 =====
function extractRENDER_DATA(html) {
  if (!html) return null;
  // Try multiple RENDER_DATA ID patterns
  var patterns = ['id="RENDER_DATA"', "id='RENDER_DATA'", 'id="__RENDER_DATA__"', "id='__RENDER_DATA__'", 'id="__NEXT_DATA__"'];
  for (var pi = 0; pi < patterns.length; pi++) {
    var idx = html.indexOf(patterns[pi]);
    if (idx >= 0) {
      var start = html.indexOf('>', idx) + 1;
      if (start > 0) {
        var end = html.indexOf('</script>', start);
        if (end > start) {
          return [null, html.substring(start, end)];
        }
      }
    }
  }
  return null;
}

async function parseDouyinNote(noteId) {
var title = "", cover = "", authorName = "", authorAvatar = "", authorId = "", images = [], videoUrl = "", videoList = [];

  // Step 1: Try douyin note API endpoint first (works from Cloudflare Workers IP)
  try {
    var apiRes = await fetch('https://www.douyin.com/aweme/v1/web/note/detail/?note_id=' + noteId, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://www.douyin.com/',
        'Accept': 'application/json',
      },
    });
    if (apiRes.ok) {
      var apiJson = await apiRes.json();
      var noteDetail = apiJson.note || apiJson.data || apiJson;
      var noteData = null;
      if (noteDetail && noteDetail.noteDetailMap) {
        var ndKeys = Object.keys(noteDetail.noteDetailMap);
        if (ndKeys.length) noteData = noteDetail.noteDetailMap[ndKeys[0]].note;
      } else if (noteDetail && noteDetail.note) {
        noteData = noteDetail.note;
      }
      if (noteData) {
        if (!title) title = noteData.title || noteData.desc || '';
        if (!authorName) authorName = (noteData.user && noteData.user.nickname) || '';
        if (!authorAvatar) authorAvatar = (noteData.user && noteData.user.avatar) || '';
        if (!authorId) authorId = (noteData.user && (noteData.user.userId || noteData.user.id)) || '';
        if (!cover) cover = (noteData.cover && (noteData.cover.urlDefault || noteData.cover.url)) || '';
        if (noteData.imageList && noteData.imageList.length) {
          noteData.imageList.forEach(function(img) {
            var hasVideoInImg = img.video && img.video.media && img.video.media.stream;
            if (hasVideoInImg) {
              var vidCandidates = img.video.media.stream.h264 || img.video.media.stream.h265 || [];
              var foundVid = '';
              for (var vi = 0; vi < vidCandidates.length; vi++) {
                var vc = vidCandidates[vi];
                if (vc.masterUrl || vc.url) { 
                foundVid = vc.masterUrl || vc.url; 
                // For note imageList items, also check play_addr and other fields
                if (vc.play_addr && vc.play_addr.url_list && vc.play_addr.url_list[0]) {
                  foundVid = vc.play_addr.url_list[0];
                }
                break;
              }
              }
              if (foundVid) { videoList.push(foundVid); if (!videoUrl) videoUrl = foundVid; }
            }
            var imgUrl = img.urlDefault || img.url || '';
            if (imgUrl && images.indexOf(imgUrl) < 0) images.push(imgUrl);
          });
        }
      }
    }
  } catch(e) {}

  // Also try iesdouyin note detail endpoint
      if (images.length === 0 && !videoUrl) {
        var altRes = await fetch('https://www.iesdouyin.com/aweme/v1/web/note/detail/?note_id=' + noteId, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            'Referer': 'https://www.douyin.com/',
            'Accept': 'application/json',
          },
        });
        if (altRes.ok) {
          var altJson = await altRes.json();
          var altDetail = altJson.note || altJson.data || altJson;
          var altData = null;
          if (altDetail && altDetail.noteDetailMap) {
            var ak = Object.keys(altDetail.noteDetailMap);
            if (ak.length) altData = altDetail.noteDetailMap[ak[0]].note;
          } else if (altDetail && altDetail.note) {
            altData = altDetail.note;
          }
          if (altData) {
            if (!title) title = altData.title || altData.desc || '';
            if (!authorName) authorName = (altData.user && altData.user.nickname) || '';
            if (!authorAvatar) authorAvatar = (altData.user && altData.user.avatar) || '';
            if (!authorId) authorId = (altData.user && (altData.user.userId || altData.user.id)) || '';
            if (!cover) cover = (altData.cover && (altData.cover.urlDefault || altData.cover.url)) || '';
            if (altData.imageList && altData.imageList.length) {
              altData.imageList.forEach(function(img) {
                var hv = img.video && img.video.media && img.video.media.stream;
                if (hv) {
                  var vc2 = img.video.media.stream.h264 || img.video.media.stream.h265 || [];
                  var fv = '';
                  for (var vi2 = 0; vi2 < vc2.length; vi2++) {
                    if (vc2[vi2].masterUrl || vc2[vi2].url) { fv = vc2[vi2].masterUrl || vc2[vi2].url; break; }
                  }
                  if (fv) { videoList.push(fv); if (!videoUrl) videoUrl = fv; }
                }
                var iu = img.urlDefault || img.url || '';
                if (iu && images.indexOf(iu) < 0) images.push(iu);
              });
            }
          }
        }
      }


  // Step 2: Try iesdouyin aweme detail API
  if (images.length === 0 && !videoUrl) {
    try {
      var apiRes2 = await fetch('https://www.iesdouyin.com/aweme/v1/web/aweme/detail/?aweme_id=' + noteId, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Referer': 'https://www.douyin.com/',
          'Accept': 'application/json',
        },
      });
      if (apiRes2.ok) {
        var apiJson2 = await apiRes2.json();
        var itemData = apiJson2.aweme_detail || apiJson2.data || apiJson2;
        if (itemData && itemData.images && itemData.images.length) {
          itemData.images.forEach(function(img) {
            // Extract embedded video from each image item (for 动图/mixed works)
            if (img.video && img.video.media && img.video.media.stream) {
              var vidCandidates = img.video.media.stream.h264 || img.video.media.stream.h265 || [];
              var foundVid = '';
              for (var vi = 0; vi < vidCandidates.length; vi++) {
                var vc = vidCandidates[vi];
                var vUrls = [vc.masterUrl, vc.url].concat(vc.backupUrls || []);
                for (var vu = 0; vu < vUrls.length; vu++) {
                  if (vUrls[vu] && (vUrls[vu].indexOf("sns-video-zl") > 0 || vUrls[vu].indexOf("sns-video-hw") > 0 || vUrls[vu].indexOf('.zjcdn.com') > 0 || vUrls[vu].indexOf('.douyinvod') > 0 || vUrls[vu].indexOf('365yg.com') > 0 || vUrls[vu].indexOf('ixigua.com') > 0)) {
                    foundVid = vUrls[vu]; break;
                  }
                }
                if (foundVid) break;
              }
              if (!foundVid && vidCandidates.length > 0) {
                foundVid = vidCandidates[0].masterUrl || vidCandidates[0].url || '';
              }
              if (foundVid) {
                videoList.push(foundVid);
                if (!videoUrl) videoUrl = foundVid;
              }
            }
            var imgUrl = img.url_list && img.url_list[0];
            if (imgUrl && images.indexOf(imgUrl) < 0) images.push(imgUrl);
          });
        }
        if (!title) title = itemData.desc || '';
        if (!authorName) authorName = (itemData.author && itemData.author.nickname) || '';
        if (!authorAvatar) authorAvatar = (itemData.author && (itemData.author.avatar_larger && itemData.author.avatar_larger.url_list && itemData.author.avatar_larger.url_list[0])) || '';
        if (!authorId) authorId = (itemData.author && (itemData.author.unique_id || itemData.author.uid)) || '';
        if (!cover) cover = (itemData.video && itemData.video.origin_cover && itemData.video.origin_cover.url_list && itemData.video.origin_cover.url_list[0]) || '';
      }
    } catch(e) {}
  }

  // Step 3: Fall back to page scraping (RENDER_DATA from HTML)
  if (images.length === 0 && !videoUrl) {
  var noteUrl = "https://www.douyin.com/note/" + noteId + "/";
  var html;
  try { html = await fetchHtml(noteUrl, { Referer: "https://www.douyin.com/" }); } catch(e) { if (images.length > 0 || videoUrl) { return { type: videoUrl ? "video" : "image", title: title, desc: title || "", author: { name: authorName, id: authorId, avatar: authorAvatar }, cover: cover, url: videoUrl || "", images: images, videoList: videoList }; } return null; }
  var rdMatch = extractRENDER_DATA(html);
  if (rdMatch) {
    try {
      var decoded = decodeURIComponent(rdMatch[1]);
      var state = JSON.parse(decoded);
      var noteDetail = state && state.note && state.note.noteDetailMap;
      if (noteDetail) {
        var keys = Object.keys(noteDetail);
        if (keys.length) {
          var note = noteDetail[keys[0]] && noteDetail[keys[0]].note;
          if (note) {
            if (!title) title = note.title || note.desc || "";
            if (!authorName) authorName = (note.user && note.user.nickname) || "";
            if (!authorAvatar) authorAvatar = (note.user && note.user.avatar) || "";
            if (!authorId) authorId = (note.user && note.user.userId) || "";
            if (!cover && note.cover) cover = note.cover.urlDefault || note.cover.url || "";
            if (note.imageList && note.imageList.length) {
              note.imageList.forEach(function(img) {
                var hasVideoData = img.video && img.video.media && img.video.media.stream;
                if (hasVideoData) {
                  var vidCandidates = img.video.media.stream.h264 || img.video.media.stream.h265 || [];
                  var foundVid = '';
                  for (var vi = 0; vi < vidCandidates.length; vi++) {
                    var vc = vidCandidates[vi];
                    var vUrls = [vc.masterUrl, vc.url].concat(vc.backupUrls || []);
                    for (var vu = 0; vu < vUrls.length; vu++) {
                      if (vUrls[vu] && (vUrls[vu].indexOf("sns-video-zl") > 0 || vUrls[vu].indexOf("sns-video-hw") > 0 || vUrls[vu].indexOf('.zjcdn.com') > 0 || vUrls[vu].indexOf('.douyinvod') > 0 || vUrls[vu].indexOf('365yg.com') > 0 || vUrls[vu].indexOf('ixigua.com') > 0)) {
                        foundVid = vUrls[vu]; break;
                      }
                    }
                    if (foundVid) break;
                  }
                  if (!foundVid && vidCandidates.length > 0) {
                    foundVid = vidCandidates[0].masterUrl || vidCandidates[0].url || '';
                  }
                  if (foundVid) {
                    videoList.push(foundVid);
                    if (!videoUrl) videoUrl = foundVid;
                  }
                }
                var imgUrl = img.urlDefault || img.url || '';
                if (imgUrl) images.push(imgUrl);
              });
            }
            var audioUrl = "";
            if (note.music && note.music.playUrl) {
              var muList = note.music.playUrl.urlList || note.music.playUrl.url_list || [];
              if (muList.length > 0) audioUrl = muList[0];
            }
            if (!audioUrl && note.music && note.music.mid) {
              audioUrl = "https://sf6-cdn-tos.douyinstatic.com/obj/" + note.music.mid;
            }
            if (note.video && note.video.media && note.video.media.stream) {
              var candidates = note.video.media.stream.h264 || note.video.media.stream.h265 || [];
              for (var ci = 0; ci < candidates.length; ci++) {
                var cdd = candidates[ci];
                var urls = [cdd.masterUrl, cdd.url].concat(cdd.backupUrls || []);
                for (var ui = 0; ui < urls.length; ui++) {
                  if (urls[ui] && (urls[ui].indexOf("sns-video-zl") > 0 || urls[ui].indexOf("sns-video-hw") > 0 || urls[ui].indexOf('.zjcdn.com') > 0 || urls[ui].indexOf('.douyinvod') > 0 || urls[ui].indexOf('365yg.com') > 0 || urls[ui].indexOf('ixigua.com') > 0)) {
                    videoUrl = urls[ui]; break;
                  }
                }
                if (videoUrl) break;
              }
              if (!videoUrl && candidates.length > 0) {
                videoUrl = candidates[0].masterUrl || candidates[0].url || "";
              }
            }
            if (!videoUrl && audioUrl) videoUrl = audioUrl;
          }
        }
      }
    } catch(e) {}
  }
  }

  if (images.length > 0 || videoUrl) {
    return { type: videoUrl ? "video" : "image", title: title, desc: title || "",
      author: { name: authorName, id: authorId, avatar: authorAvatar },
      cover: cover, url: videoUrl || "", images: images, videoList: videoList };
  }
  return null;
}

async function parseXiaohongshu(originalUrl) {
  var realUrl = await resolveRedirect(originalUrl);
  var videoUrl = '', title = '', cover = '', authorName = '', authorAvatar = '', authorId = '', images = [], xhsVideoList = [];
  var html = await fetchHtml(realUrl, { Referer: 'https://www.xiaohongshu.com/' });

  // 
  var stateStart = html.indexOf('__INITIAL_STATE__=');
  var noteIsVideoType = false;
  if (stateStart >= 0) {
    stateStart += '__INITIAL_STATE__='.length;
    while (stateStart < html.length && (html[stateStart] === ' ' || html[stateStart] === '"')) stateStart++;
    if (html[stateStart] === '{') {
      var depth = 1, inStr = false, escape = false, endIdx = stateStart + 1;
      for (; endIdx < html.length && depth > 0; endIdx++) {
        var ch = html[endIdx];
        if (escape) { escape = false; continue; }
        if (ch === '\\' && inStr) { escape = true; continue; }
        if (ch === '"' && !escape) { inStr = !inStr; continue; }
        if (inStr) continue;
        if (ch === '{') depth++;
        if (ch === '}') depth--;
      }
      if (depth === 0) {
        try {
          var state = JSON.parse(html.substring(stateStart, endIdx).replace(/undefined/g, 'null'));
          var noteIdFromUrl = (realUrl || originalUrl).match(/\/(?:explore|discovery\/)?item\/([a-f0-9]+)/);
          var noteData = null;
          if (state.noteData && state.noteData.data && state.noteData.data.noteData) {
            noteData = state.noteData.data.noteData;
          }
          if (!noteData && state.note && state.note.noteDetailMap) {
            var noteDetail = state.note.noteDetailMap;
            var keys = Object.keys(noteDetail);
            var targetKey = null, matchedByUrl = false;
            if (noteIdFromUrl) {
              var urlNoteId = noteIdFromUrl[1];
              if (noteDetail[urlNoteId]) { targetKey = urlNoteId; matchedByUrl = true; }
              else {
                for (var ki = 0; ki < keys.length; ki++) {
                  var kv = keys[ki];
                  var innerNote = noteDetail[kv] && noteDetail[kv].note;
                  if (innerNote) {
                    var innerId = innerNote.noteId || innerNote.id || innerNote.note_id || '';
                    if (innerId === urlNoteId || kv.indexOf(urlNoteId) >= 0 || urlNoteId.indexOf(kv) >= 0) { targetKey = kv; matchedByUrl = true; break; }
                  }
                }
              }
            }
            if (targetKey && matchedByUrl) {
              noteData = noteDetail[targetKey] && noteDetail[targetKey].note;
            }
          }
          if (noteData) {
            if (noteData.type === 'video') noteIsVideoType = true;
            if (!title) title = noteData.title || noteData.desc || '';
            if (noteData.user) {
              if (!authorName) authorName = noteData.user.nickname || noteData.user.nickName || noteData.user.name || '';
              if (!authorAvatar) authorAvatar = noteData.user.avatar || noteData.user.headUrl || noteData.user.avatarUrl || '';
              if (!authorId) authorId = noteData.user.userId || noteData.user.user_id || noteData.user.id || noteData.userId || '';
              if (authorAvatar && authorAvatar.indexOf('http') !== 0 && authorAvatar.indexOf('//') !== 0) {
                authorAvatar = 'https://sns-avatar-qc.xhscdn.com/avatar/' + authorAvatar + '?imageView2/2/w/120/format/jpg';
              }
            }
            if (!cover && noteData.cover) cover = noteData.cover.urlDefault || noteData.cover.url || noteData.cover.urlDefault || '';
            if (!videoUrl && noteData.video) {
              if (noteData.video.consumer && noteData.video.consumer.originVideoKey) {
                videoUrl = 'https://sns-video-hw.xhscdn.com/' + noteData.video.consumer.originVideoKey;
              }
            }
            if (noteData.imageList && noteData.imageList.length) {
              noteData.imageList.forEach(function(img) {
                var iu = img.urlDefault || img.url || '';
                if (iu) images.push( iu.indexOf('sns-webpic-qc.xhscdn.com') >= 0 ? iu.replace(/^(?:https?:)?\/\/sns-webpic-qc\.xhscdn\.com\/[^/]+\/[^/]+\/([^!]+)(?:!\w+)?$/, 'https://ci.xiaohongshu.com/$1?imageView2/2/w/0/format/jpg/v3&c=v1') : iu );
                // 动图/实况照片：提取视频URL（直接取第一个masterUrl，不经过pickBestVideoUrl）
                if (img.livePhoto && img.stream) {
                  var lpVid = '';
                  if (img.stream.h264 && img.stream.h264.length) {
                    lpVid = img.stream.h264[0].masterUrl || img.stream.h264[0].url || '';
                  }
                  if (!lpVid && img.stream.h265 && img.stream.h265.length) {
                    lpVid = img.stream.h265[0].masterUrl || img.stream.h265[0].url || '';
                  }
                  if (lpVid) {
                    lpVid = lpVid.replace(/\\u002F/g, '/').replace(/\\\//g, '/');
                    if (lpVid.indexOf('http://') === 0) lpVid = 'https://' + lpVid.substring(7);
                  }
                  if (lpVid && xhsVideoList.indexOf(lpVid) < 0) xhsVideoList.push(lpVid);
                }
              });
            }
          }
        } catch(e) {}
      }
    }
  }


  // 
  if (!title) {
    var h1Match = html.match(/note-card-title[^>]*><!--\[-->([^<]+)/);
    if (h1Match && h1Match[1].trim()) title = h1Match[1].trim();
  }
  if (!cover) {
    var posterMatch = html.match(/id=["']video_note_poster["'][^>]*src=["']([^"']+)["']/);
    if (posterMatch) cover = posterMatch[1];
    if (!cover) { var ogI = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/); if (ogI) cover = ogI[1]; }
  }
  if (title && (!authorName || !authorId)) {
    var uidPos = html.indexOf('"userId"');
    if (uidPos >= 0) {
      var userChunk = html.substring(Math.max(0, uidPos - 8000), Math.min(html.length, uidPos + 8000));
      if (!authorName) { var nMatch = userChunk.match(/"(?:nickname|nickName)"\s*:\s*"([^"]+)"/); if (nMatch) authorName = nMatch[1]; }
      if (!authorId) { var uMatch = userChunk.match(/"userId"\s*:\s*"([^"]+)"/); if (uMatch) authorId = uMatch[1]; }
      if (!authorAvatar) { var aMatch = userChunk.match(/"(?:avatar|avatar_url|headUrl)"\s*:\s*"([^"]+)"/); if (aMatch) authorAvatar = aMatch[1]; }
    }
  }

  if (!videoUrl && !images.length && !cover) return fail('未提取到小红书内容');


  // De-watermark all Xiaohongshu images regardless of extraction path
  for (var di = 0; di < images.length; di++) {
    var iu = images[di];
    if (iu.indexOf('sns-webpic-qc.xhscdn.com') >= 0) {
      images[di] = iu.replace(/^(?:https?:)?\/\/sns-webpic-qc\.xhscdn\.com\/[^\/]+\/[^\/]+\/([^!]+)(?:!\w+)?$/, 'https://ci.xiaohongshu.com/$1?imageView2/2/w/0/format/jpg/v3&c=v1');
    }
  }

  var dataType = noteIsVideoType ? 'video' : (videoUrl || xhsVideoList.length ? 'video' : (images.length ? 'image' : 'video'));

  var xhsRet = {
    type: dataType, title: title || '', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: videoUrl || (xhsVideoList.length ? xhsVideoList[0] : ''), images: images,
  };
  if (xhsVideoList.length) xhsRet.videoList = xhsVideoList;
  return ok('xiaohongshu', xhsRet);
}

// 
function pickBestVideoUrl(candidates) {
  var best309 = '', best258 = '';
  for (var ti = 0; ti < candidates.length; ti++) {
    var cdd = candidates[ti];
    var allUrls = [cdd.masterUrl, cdd.url].concat(cdd.backupUrls || []);
    for (var ui = 0; ui < allUrls.length; ui++) {
      var u = allUrls[ui];
      if (u) {
        u = u.replace(/\\u002F/g, '/').replace(/\\\//g, '/');
        if (u.indexOf('http://') === 0) u = 'https://' + u.substring(7);
        if (u.indexOf('_309') > 0 && (u.indexOf('.mp4') > 0 || u.indexOf('.m3u8') > 0)) { if (!best309) best309 = u; }
        else if (u.indexOf('_258') > 0 && (u.indexOf('.mp4') > 0 || u.indexOf('.m3u8') > 0)) { if (!best258) best258 = u; }
      }
    }
  }
  return best309 || best258 || '';
}



// ===== TikTok 免登录免 Cookie 解析（官方页面/Embed + TikVid 原画 + TikWM 兜底） =====
const TT_WEB_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const TT_TIKVID_UA = 'Mozilla/5.0 (Linux; Android 14; OnePlus 15R) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Mobile Safari/537.36';
const TT_APP_UA = 'com.zhiliaoapp.musically/2023501030 (Linux; U; Android 13; en_US; Pixel 7; Build/TD1A.220804.031; Cronet/58.0.2991.0)';

function ttRandomHex(len) {
  var s = '';
  var chars = '0123456789abcdef';
  for (var i = 0; i < len; i++) s += chars.charAt(Math.floor(Math.random() * chars.length));
  return s;
}
var TT_APP_DEVICE_ID = '';
function ttAppDeviceId() {
  if (TT_APP_DEVICE_ID) return TT_APP_DEVICE_ID;
  var s = '7';
  for (var i = 0; i < 18; i++) s += String(Math.floor(Math.random() * 10));
  TT_APP_DEVICE_ID = s;
  return s;
}
// TikTok App 详情接口：返回的 video.bit_rate 才是 App 实际下发的多档码率（常含 1080P）。
// 参数与 yt-dlp 当前 TikTokIE._extract_aweme_app / _build_api_query 保持一致，
// X-Argus 传空即可；不需要登录 Cookie。
async function ttFetchAwemeApp(vid) {
  if (!vid) return null;
  var now = Date.now();
  var query = {
    device_platform: 'android', os: 'android', ssmix: 'a',
    _rticket: String(now),
    cdid: ttRandomHex(8) + '-' + ttRandomHex(4) + '-' + ttRandomHex(4) + '-' + ttRandomHex(4) + '-' + ttRandomHex(12),
    channel: 'googleplay', aid: '0', app_name: 'musical_ly',
    version_code: '350103', version_name: '35.1.3',
    manifest_version_code: '2023501030', update_version_code: '2023501030',
    ab_version: '35.1.3', resolution: '1080*2400', dpi: '420',
    device_type: 'Pixel 7', device_brand: 'Google', language: 'en', os_api: '29',
    os_version: '13', ac: 'wifi', is_pad: '0', current_region: 'US', app_type: 'normal',
    sys_region: 'US', last_install_time: String(Math.floor(now / 1000) - 86400 * 5),
    timezone_name: 'America/New_York', residence: 'US', app_language: 'en',
    timezone_offset: '-14400', host_abi: 'armeabi-v7a', locale: 'en', ac2: 'wifi5g',
    uoo: '1', carrier_region: 'US', op_region: 'US', build_number: '35.1.3',
    region: 'US', ts: String(Math.floor(now / 1000)),
    device_id: ttAppDeviceId(), openudid: ttRandomHex(16)
  };
  var qs = Object.keys(query).map(function(k) { return encodeURIComponent(k) + '=' + encodeURIComponent(query[k]); }).join('&');
  var body = 'aweme_ids=' + encodeURIComponent('[' + vid + ']') + '&request_source=0';
  var hosts = ['api16-normal-c-useast1a.tiktokv.com', 'api22-normal-c-useast2a.tiktokv.com'];
  var attempts = hosts.map(function(host) {
    return fetch('https://' + host + '/aweme/v1/multi/aweme/detail/?' + qs, {
      method: 'POST',
      headers: {
        'User-Agent': TT_APP_UA,
        'Accept': 'application/json',
        'Content-Type': 'application/x-www-form-urlencoded',
        'X-Argus': '',
        'Cookie': 'odin_tt=' + ttRandomHex(160)
      },
      body: body,
      signal: AbortSignal.timeout(5000)
    }).then(function(res) {
      return res.text().then(function(text) {
        if (!text) return null;
        var json = null;
        try { json = JSON.parse(text); } catch (e) { return null; }
        var item = json && ((json.aweme_details && json.aweme_details[0]) || json.aweme_detail);
        return item || null;
      });
    }).catch(function() { return null; });
  });
  var results = await Promise.all(attempts);
  for (var i = 0; i < results.length; i++) if (results[i]) return results[i];
  return null;
}

function ttQualityFromText(s) {
  if (!s) return 0;
  var t = String(s);
  var m = t.match(/(?:^|[^0-9])(\d{3,4})p(?:[^0-9a-z]|$)/i);
  if (m) {
    var qp = parseInt(m[1], 10);
    if (qp >= 240 && qp <= 4320) return qp;
  }
  m = t.match(/_(\d{3,4})(?:_|$)/);
  if (m) {
    var qn = parseInt(m[1], 10);
    if (qn >= 240 && qn <= 4320) return qn;
  }
  return 0;
}
function ttQualityGuess(height) {
  var h = Number(height) || 0;
  if (h >= 1700) return 1080;
  if (h >= 1200) return 720;
  if (h >= 900) return 576;
  if (h >= 700) return 480;
  if (h >= 500) return 360;
  return 0;
}
function tiktokMergeCandidates(list) {
  var map = {}, out = [];
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    if (!c || !c.url) continue;
    var old = map[c.url];
    if (!old) {
      map[c.url] = c;
      out.push(c);
      continue;
    }
    if ((c.quality || 0) > (old.quality || 0)) {
      old.quality = c.quality;
      old.width = c.width || old.width;
      old.height = c.height || old.height;
      old.src = c.src || old.src;
    }
    if ((c.width || 0) * (c.height || 0) > (old.width || 0) * (old.height || 0)) {
      old.width = c.width;
      old.height = c.height;
    }
    if ((c.bitrate || 0) > (old.bitrate || 0)) {
      old.bitrate = c.bitrate;
      old.src = c.src || old.src;
    }
    if (!c.wm) old.wm = false;
  }
  return out;
}
function ttWaitFor(promise, ms) {
  return new Promise(function(resolve) {
    var done = false;
    var timer = setTimeout(function() {
      if (!done) { done = true; resolve(null); }
    }, ms);
    promise.then(function(v) {
      if (!done) { done = true; clearTimeout(timer); resolve(v); }
    }, function() {
      if (!done) { done = true; clearTimeout(timer); resolve(null); }
    });
  });
}

// TikVid 的搜索接口在 Cloudflare 后面对非浏览器请求较敏感：
// 实测用 Node http2 + 精简请求头可稳定拿到解析结果（多带 Origin/Referer/X-Requested-With 反而会触发 403）
function ttH2PostForm(host, path, body, timeoutMs) {
  return new Promise(function(resolve, reject) {
    var http2 = null;
    try { if (typeof require === 'function') http2 = require('http2'); } catch(e) {}
    if (!http2) { reject(new Error('http2 unavailable')); return; }
    var client = http2.connect('https://' + host);
    var done = false;
    var timer = setTimeout(function() { finish(new Error('timeout')); }, timeoutMs || 7000);
    function finish(err, out) {
      if (done) return;
      done = true;
      clearTimeout(timer);
      try { client.close(); } catch(e) {}
      try { client.destroy(); } catch(e) {}
      if (err) reject(err); else resolve(out);
    }
    client.on('error', function(e) { finish(e); });
    try {
      var req = client.request({
        ':method': 'POST',
        ':path': path,
        'user-agent': TT_TIKVID_UA,
        'accept': '*/*',
        'content-type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'content-length': Buffer.byteLength(body)
      });
      var status = 0;
      var chunks = [];
      req.on('response', function(h) { status = h[':status'] || 0; });
      req.on('data', function(c) { chunks.push(c); });
      req.on('end', function() { finish(null, { status: status, body: Buffer.concat(chunks).toString('utf8') }); });
      req.on('error', function(e) { finish(e); });
      req.write(body);
      req.end();
    } catch(e) { finish(e); }
  });
}

function ttDecodeTikvidToken(href) {
  href = String(href || '').replace(/&amp;/g, '&');
  if (!/^https?:\/\//i.test(href)) return '';
  var candidate = href;
  try {
    var u = new URL(href);
    var tok = u.searchParams.get('token');
    if (tok && tok.split('.').length === 3) {
      var b64 = tok.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      var payload = JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));
      if (payload && payload.url) candidate = String(payload.url);
    }
  } catch(e) {}
  candidate = candidate.replace(/&amp;/g, '&').replace(/\\u002F/g, '/').replace(/\\\//g, '/');
  if (/^https?:\/\//i.test(candidate) && (/\.mp4(\?|$)/i.test(candidate) || candidate.indexOf('/video/tos/') >= 0)) return candidate;
  return '';
}

// tikvid.app 对 Vercel 出口未被 Cloudflare 拦截（GET/POST 实测可达）；普通 fetch POST 即可
async function ttFetchPostForm(host, path, body, timeoutMs) {
  try {
    var res = await fetch('https://' + host + path, {
      method: 'POST',
      headers: {
        'User-Agent': TT_TIKVID_UA,
        'Accept': '*/*',
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
      },
      body: body,
      signal: AbortSignal.timeout(timeoutMs || 5000)
    });
    return { status: res.status, body: await res.text() };
  } catch(e) {
    return { status: 0, body: '', error: e && e.message ? e.message : 'fetch error' };
  }
}

async function tikvidResolve(link) {
  if (!link) return null;
  var body = 'q=' + encodeURIComponent(link) + '&lang=en';
  var decodeTvEntities = function (s) {
    return String(s || '').replace(/&amp;/g, '&').replace(/&#x([0-9a-f]+);/gi, function (_, h) {
      try { return String.fromCodePoint(parseInt(h, 16)); } catch (e) { return ''; }
    }).replace(/&#(\d+);/g, function (_, d) {
      try { return String.fromCodePoint(parseInt(d, 10)); } catch (e) { return ''; }
    }).replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').trim();
  };
  function parseResult(r) {
    if (!r || r.status !== 200 || !r.body) return null;
    try {
      var j = JSON.parse(r.body);
      if (!j || j.status !== 'ok' || !j.data) return null;
      var html = String(j.data);
      var hdHref = '';
      var re = /<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
      var mm;
      while ((mm = re.exec(html)) !== null) {
        var label = mm[2].replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
        if (/Download\s+MP4\s+HD/i.test(label)) {
          hdHref = mm[1];
          break;
        }
      }
      if (!hdHref) return null;
      var hdUrl = ttDecodeTikvidToken(hdHref);
      if (!hdUrl) return null;
      var h3 = html.match(/<h3[^>]*>([\s\S]*?)<\/h3>/i);
      var tvTitle = h3 ? decodeTvEntities(h3[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')) : '';
      var img = html.match(/<div[^>]*class="[^"]*thumbnail[^"]*"[\s\S]*?<img[^>]+src="([^"]+)"/i) || html.match(/<img[^>]+src="([^"]+)"/i);
      var tvCover = img ? decodeTvEntities(img[1]) : '';
      return { url: hdUrl, title: tvTitle, cover: tvCover };
    } catch(e) { return null; }
  }
  // 1) 主力：tikvid.app（Vercel 出口可达），先普通 fetch，再 http2 兜底
  var r1 = await ttFetchPostForm('tikvid.app', '/api/ajaxSearch', body, 5000);
  var out1 = parseResult(r1);
  if (out1) return out1;
  try {
    var o2 = parseResult(await ttH2PostForm('tikvid.app', '/api/ajaxSearch', body, 4500));
    if (o2) return o2;
  } catch(e) {}
  // 2) 旧域名兜底（Cloudflare 对 Vercel 出口可能 403；本地 http2 可用）
  try {
    var o3 = parseResult(await ttH2PostForm('tikvid.io', '/api/ajaxSearch', body, 3500));
    if (o3) return o3;
  } catch(e) {}
  return null;
}

function tiktokIdFromUrl(u) {
  if (!u) return '';
  var m = String(u).match(/\/(?:video|photo|v)\/(\d{6,})/);
  if (m) return m[1];
  m = String(u).match(/[?&](?:item_id|aweme_id)=(\d{6,})/);
  return m ? m[1] : '';
}

function tiktokUrlFromField(field) {
  if (typeof field === 'string') return field;
  if (!field) return '';
  if (Array.isArray(field.urlList) && field.urlList.length) return field.urlList[0];
  if (Array.isArray(field.UrlList) && field.UrlList.length) return field.UrlList[0];
  if (field.imageURL) {
    if (typeof field.imageURL === 'string') return field.imageURL;
    if (Array.isArray(field.imageURL.urlList) && field.imageURL.urlList.length) return field.imageURL.urlList[0];
  }
  return '';
}

function tiktokUnescapeUrl(s) {
  if (!s) return '';
  return String(s).split('\\u002F').join('/').split('\\/').join('/').replace(/&amp;/g, '&');
}

function tiktokItemFromHtml(html) {
  if (!html) return null;
  try {
    var marker = '__UNIVERSAL_DATA_FOR_REHYDRATION__';
    var idx = html.indexOf(marker);
    if (idx >= 0) {
      var scriptEnd = html.indexOf('</script>', idx);
      var jsonStart = html.indexOf('>', idx);
      if (scriptEnd > jsonStart && jsonStart >= 0) {
        var raw = html.substring(jsonStart + 1, scriptEnd).trim();
        var uni = JSON.parse(raw);
        var scope = (uni && uni.__DEFAULT_SCOPE__) || uni || {};
        var detailKeys = ['webapp.video-detail', 'webapp.reflow.video.detail', 'webapp.reflow.photo.detail'];
        for (var dk = 0; dk < detailKeys.length; dk++) {
          var det = scope[detailKeys[dk]];
          var dit = det && det.itemInfo && det.itemInfo.itemStruct;
          if (dit) return dit;
        }
      }
    }
  } catch (e) {}
  try {
    var si = html.indexOf('id="SIGI_STATE"');
    if (si < 0) si = html.indexOf("id='SIGI_STATE'");
    if (si >= 0) {
      var a = html.indexOf('>', si) + 1;
      var b = html.indexOf('</script>', a);
      if (a > 0 && b > a) {
        var sj = JSON.parse(html.substring(a, b).trim());
        var im = sj.ItemModule || {};
        var ks = Object.keys(im);
        if (ks.length) return im[ks[0]];
      }
    }
  } catch (e) {}
  return null;
}

function tiktokCollectVideo(item, html) {
  var out = [];
  function add(url, width, height, quality, bitrate, src, wm) {
    url = tiktokUnescapeUrl(url);
    if (!url || url.indexOf('http') !== 0) return;
    for (var i = 0; i < out.length; i++) if (out[i].url === url) return;
    out.push({
      url: url,
      width: Number(width) || 0,
      height: Number(height) || 0,
      quality: Number(quality) || 0,
      bitrate: Number(bitrate) || 0,
      src: src || '',
      wm: !!wm
    });
  }
  var baseW = 0, baseH = 0, baseQ = 0;
  if (item && item.video) {
    var v = item.video;
    baseW = Number(v.width) || 0;
    baseH = Number(v.height) || 0;
    baseQ = mediaQualityFromDims(baseW, baseH) || ttQualityGuess(baseH);
    var bi = v.bitrateInfo || v.bitRateInfo || [];
    if (Array.isArray(bi)) {
      for (var i = 0; i < bi.length; i++) {
        var b = bi[i] || {};
        var pa = b.PlayAddr || b.playAddr || b.play_addr || null;
        var w = pa ? Number(pa.Width || pa.width || 0) : 0;
        var h = pa ? Number(pa.Height || pa.height || 0) : 0;
        var br = Number(b.Bitrate || b.bitrate || 0);
        var q = ttQualityFromText(pa && (pa.UrlKey || pa.url_key)) ||
                ttQualityFromText(b.GearName || b.gearName || b.QualityType) ||
                mediaQualityFromDims(w, h) || baseQ;
        var urls = [];
        if (pa) {
          if (Array.isArray(pa.UrlList)) urls = pa.UrlList;
          else if (Array.isArray(pa.urlList)) urls = pa.urlList;
          else if (Array.isArray(pa.url_list)) urls = pa.url_list;
          else if (typeof pa === 'string') urls = [pa];
        }
        if (Array.isArray(b.UrlList)) urls = b.UrlList;
        if (!urls.length && b.PlayAddr && Array.isArray(b.PlayAddr.UrlList)) urls = b.PlayAddr.UrlList;
        for (var j = 0; j < urls.length; j++) add(urls[j], w || baseW, h || baseH, q, br, 'bitrate', false);
      }
    }
    var playUrls = [
      tiktokUrlFromField(v.playAddr),
      tiktokUrlFromField(v.playAddrNoWatermark),
      tiktokUrlFromField(v.playAddrH264)
    ];
    for (var pi = 0; pi < playUrls.length; pi++) {
      if (playUrls[pi]) add(playUrls[pi], baseW, baseH, baseQ, 0, 'play', false);
    }
    add(tiktokUrlFromField(v.downloadAddr), baseW, baseH, baseQ, 0, 'download', true);
  }
  if (html) {
    var re = /"(playAddr|downloadAddr|playAddrNoWatermark)"\s*:\s*"([^"]+)"/g;
    var mm;
    while ((mm = re.exec(html)) !== null) {
      var u = mm[2];
      try { u = JSON.parse('"' + u.replace(/"/g, '\\"') + '"'); } catch (e) {}
      add(u, baseW, baseH, baseQ, 0, 'html-' + mm[1], mm[1] === 'downloadAddr');
    }
  }
  return out;
}

// App 详情接口的 video.bit_rate / play_addr 结构：去水印、码率更高，通常有 1080P 档。
function tiktokCollectAppVideo(aweme) {
  var out = [];
  if (!aweme || !aweme.video) return out;
  var v = aweme.video;
  var baseW = Number(v.width) || 0;
  var baseH = Number(v.height) || 0;
  var baseQ = mediaQualityFromDims(baseW, baseH) || ttQualityGuess(baseH);
  function add(url, width, height, quality, bitrate, src, wm, codec) {
    url = tiktokUnescapeUrl(url);
    if (!url || url.indexOf('http') !== 0) return;
    for (var i = 0; i < out.length; i++) if (out[i].url === url) return;
    out.push({
      url: url,
      width: Number(width) || 0,
      height: Number(height) || 0,
      quality: Number(quality) || 0,
      bitrate: Number(bitrate) || 0,
      src: src || '',
      wm: !!wm,
      codec: codec || 'h264'
    });
  }
  function addAddr(addr, fallbackQ, bitrate, src, wm, codec) {
    if (!addr) return;
    var urls = addr.url_list || addr.urlList || addr.UrlList || [];
    if (!Array.isArray(urls)) urls = [];
    var w = Number(addr.width || addr.Width) || baseW;
    var h = Number(addr.height || addr.Height) || baseH;
    var q = ttQualityFromText(addr.url_key || addr.UrlKey || addr.gear_name || addr.GearName) ||
            mediaQualityFromDims(w, h) || fallbackQ || baseQ;
    for (var i = 0; i < urls.length; i++) add(urls[i], w, h, q, bitrate, src, wm, codec);
  }
  var bitRates = Array.isArray(v.bit_rate) ? v.bit_rate : (Array.isArray(v.bitRate) ? v.bitRate : []);
  for (var i = 0; i < bitRates.length; i++) {
    var b = bitRates[i] || {};
    var codec = (b.is_bytevc1 || b.is_h265 || b.H265) ? 'h265' : 'h264';
    var bq = ttQualityFromText(b.gear_name || b.gearName || b.url_key || b.UrlKey);
    var br = Number(b.bit_rate || b.bitrate || b.Bitrate || 0);
    addAddr(b.play_addr || b.playAddr || b.play_addr_h264, bq, br, 'app-bitrate', false, codec);
    addAddr(b.play_addr_bytevc1 || b.play_addr_265, bq, br, 'app-bitrate-h265', false, 'h265');
  }
  addAddr(v.play_addr, 0, 0, 'app-play', false, (v.is_bytevc1 || v.is_h265) ? 'h265' : 'h264');
  addAddr(v.play_addr_h264, 0, 0, 'app-play-h264', false, 'h264');
  addAddr(v.play_addr_bytevc1 || v.play_addr_265, 0, 0, 'app-play-h265', false, 'h265');
  addAddr(v.download_addr, 0, 0, 'app-download', true, 'h264');
  return out;
}

function tiktokPickBest(list) {
  if (!list || !list.length) return null;
  var best = null;
  for (var i = 0; i < list.length; i++) {
    var c = list[i];
    var q = c.quality || mediaQualityFromDims(c.width, c.height) || ttQualityGuess(c.height);
    var score = q * 1000000 + (c.bitrate || 0);
    c._score = score;
    if (!best) { best = c; continue; }
    if (score > best._score || (score === best._score && best.wm && !c.wm)) { best = c; }
  }
  return best;
}

async function parseTiktok(originalUrl) {
  var realUrl = originalUrl;
  // 短链展开（vt/vm/tiktok.com/t/）
  if (/vt\.tiktok\.com|vm\.tiktok\.com/i.test(realUrl) || /tiktok\.com\/t\//i.test(realUrl)) {
    try {
      // 只取 301/302 的 Location，不下载整页 HTML，节省 2-3 秒
      var rr = await fetch(realUrl, { method: 'GET', redirect: 'manual', headers: { 'User-Agent': TT_WEB_UA, 'Accept': 'text/html,application/xhtml+xml' }, signal: AbortSignal.timeout(3500) });
      var loc = rr && rr.headers && rr.headers.get ? (rr.headers.get('location') || '') : '';
      if (loc) {
        try { realUrl = new URL(loc, realUrl).toString(); } catch (e1) { realUrl = loc; }
      } else if (rr && rr.url && rr.url !== realUrl) {
        realUrl = rr.url;
      }
    } catch (e) {}
  }
  if (!tiktokIdFromUrl(realUrl)) {
    try { var rd = await resolveRedirect(realUrl); if (rd) realUrl = rd; } catch (e) {}
  }
  var vid = tiktokIdFromUrl(realUrl) || tiktokIdFromUrl(originalUrl);
  var ttCacheKey = vid ? ('tt:' + vid) : ('tt:url:' + originalUrl);
  var ttCached = _cacheGet(ttCacheKey);
  if (ttCached) return ttCached;
  // TikVid / 页面 / TikTok App 三路并行。TikVid 的 "HD" 是第三方转码结果，实测常见 720P/480P，
  // 不能再把它固定标成 1080P；真实档位来自 App 的 bit_rate 或对文件本身做 MP4 探测。
  var tikvidPromise = vid ? tikvidResolve(originalUrl || realUrl).catch(function () { return null; }) : Promise.resolve(null);
  var appPromise = vid ? ttFetchAwemeApp(vid).catch(function () { return null; }) : Promise.resolve(null);
  var pagePromise = fetchHtml(realUrl, { 'User-Agent': TT_WEB_UA, 'Referer': 'https://www.tiktok.com/' }).catch(function () { return ''; });
  // fetchHtml 内部可能因反爬重试最多十几秒，这里限制总等待，避免拖到 Vercel 30 秒上限
  var fetched = await Promise.all([ttWaitFor(pagePromise, 7500), appPromise]);
  var pageHtml = fetched[0] || '';
  var appItem = fetched[1] || null;
  var item = tiktokItemFromHtml(pageHtml);

  var title = '', cover = '', authorName = '', authorId = '', authorAvatar = '';
  var images = [];
  if (item) {
    var a = item.author || {};
    authorName = a.nickname || '';
    authorId = a.uniqueId || a.id || '';
    authorAvatar = a.avatarLarger || a.avatarMedium || a.avatarThumb || '';
    if (item.desc) title = item.desc;
    var ip = item.imagePost;
    if (ip && Array.isArray(ip.images) && ip.images.length) {
      for (var i = 0; i < ip.images.length; i++) {
        var u = tiktokUrlFromField(ip.images[i] && ip.images[i].imageURL);
        if (u) images.push(tiktokUnescapeUrl(u));
      }
      if (!cover) cover = tiktokUrlFromField(ip.cover);
    }
    if (item.video && item.video.cover) cover = cover || tiktokUnescapeUrl(item.video.cover);
    if (item.video && item.video.originCover) cover = cover || tiktokUnescapeUrl(item.video.originCover);
  }
  // App 详情接口补元数据/图片（同时它的 video.bit_rate 是真正可能带 1080P 的档位）
  var appVideo = appItem && appItem.video ? appItem.video : null;
  if (appItem) {
    var aa = appItem.author || {};
    if (!title && appItem.desc) title = appItem.desc;
    if (!authorName && aa.nickname) authorName = aa.nickname;
    if (!authorId && (aa.unique_id || aa.short_id)) authorId = aa.unique_id || aa.short_id;
    if (!authorAvatar) {
      var aaAvatar = aa.avatar_thumb || aa.avatar_medium || aa.avatar_larger;
      if (aaAvatar && aaAvatar.url_list && aaAvatar.url_list[0]) authorAvatar = aaAvatar.url_list[0];
    }
    if (!cover && appVideo) {
      cover = (appVideo.origin_cover && appVideo.origin_cover.url_list && appVideo.origin_cover.url_list[0]) ||
              (appVideo.cover && appVideo.cover.url_list && appVideo.cover.url_list[0]) || '';
    }
    if (Array.isArray(appItem.images)) {
      for (var ai = 0; ai < appItem.images.length; ai++) {
        var ag = appItem.images[ai] || {};
        var au = (ag.url_list && ag.url_list[0]) || '';
        if (au && images.indexOf(au) < 0) images.push(au);
      }
    }
  }
  if (!images.length && appItem && appItem.image_post_info && Array.isArray(appItem.image_post_info.images)) {
    for (var aip = 0; aip < appItem.image_post_info.images.length; aip++) {
      var aipImg = appItem.image_post_info.images[aip] || {};
      var aipUrl = (aipImg.display_image && aipImg.display_image.url_list && aipImg.display_image.url_list[0]) || '';
      if (aipUrl && images.indexOf(aipUrl) < 0) images.push(aipUrl);
    }
  }
  if (!cover && pageHtml) {
    var ogi = pageHtml.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/);
    if (ogi) cover = ogi[1];
  }
  if (!authorId) {
    var urlUid = String(realUrl).match(/@([^/?]+)/);
    if (urlUid) authorId = decodeURIComponent(urlUid[1]);
  }
  // 图片帖兜底
  if (!images.length && pageHtml) {
    var urlListRe = /"urlList":\["([^"]+)"/g;
    var um, seen = {};
    while ((um = urlListRe.exec(pageHtml)) !== null) {
      var u2 = tiktokUnescapeUrl(um[1]);
      if (u2.indexOf('photomode') >= 0) {
        var km = u2.match(/photomode-sg\/([^~?]+)/);
        var k = km ? km[1] : u2;
        if (!seen[k]) { seen[k] = true; images.push(u2); }
      }
    }
  }
  if (images.length) {
    return ok('tiktok', {
      type: 'image', title: title || '', desc: title || '',
      author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
      cover: cover || images[0], url: '', images: images,
    });
  }

  var candidates = tiktokCollectVideo(item, pageHtml);
  if (appItem) candidates = candidates.concat(tiktokCollectAppVideo(appItem));
  var coverFromEmbed = '';
  var waitSignal = function (ms) {
    try { if (typeof AbortSignal !== 'undefined' && AbortSignal.timeout) return AbortSignal.timeout(ms); } catch (e) {}
    return undefined;
  };
  var metaMissing = !title || !authorName || !authorId || !cover;
  var needTikwmNow = !title || !authorName || !authorId || !cover;

  var runTikwm = function () {
    return fetch('https://www.tikwm.com/api/?url=' + encodeURIComponent(originalUrl || realUrl) + '&hd=1', {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36', 'Accept': 'application/json' },
      signal: waitSignal(3000),
    }).then(function (tr) {
      if (!tr.ok) return null;
      return tr.json();
    }).then(function (tj) {
      if (!tj || tj.code !== 0 || !tj.data) return;
      var td = tj.data;
      if (!title && td.title) title = td.title;
      if (!cover && td.cover) cover = td.cover;
      if (td.author) {
        if (!authorName && td.author.nickname) authorName = td.author.nickname;
        if (!authorId && td.author.unique_id) authorId = td.author.unique_id;
        if (!authorAvatar && td.author.avatar) authorAvatar = td.author.avatar;
      }
      if (Array.isArray(td.images) && td.images.length && !images.length) {
        for (var ii = 0; ii < td.images.length; ii++) if (td.images[ii]) images.push(td.images[ii]);
      }
      // TikWM 的 hdplay 在不同时期/视频上是 1080P 或 720P，不能写死；先记为未知档位，
      // 真正要选它时再探测文件分辨率。
      if (td.hdplay) candidates.push({ url: td.hdplay, width: 0, height: 0, quality: 0, bitrate: 0, src: 'tikwm-hd', wm: false });
      if (td.play) candidates.push({ url: td.play, width: 0, height: 0, quality: 0, bitrate: 0, src: 'tikwm-play', wm: false });
    }).catch(function () {});
  };

  var extraTasks = [];
  // 1) 官方 embed 页（仅在页面 SSR 信息不全时补抓，避免拖慢 1080P 成功路径）
  if (vid && metaMissing) {
    extraTasks.push((async function () {
      try {
        var er = await fetch('https://www.tiktok.com/embed/v2/' + vid, { headers: { 'User-Agent': TT_WEB_UA, 'Accept': 'text/html', 'Referer': 'https://www.tiktok.com/' }, signal: waitSignal(2500) });
        if (!er.ok) return;
        var eh = await er.text();
        var eitem = tiktokItemFromHtml(eh);
        if (eitem) {
          candidates = candidates.concat(tiktokCollectVideo(eitem, eh));
          if (!title && eitem.desc) title = eitem.desc;
          var ea = eitem.author || {};
          if (!authorName && ea.nickname) authorName = ea.nickname;
          if (!authorId && ea.uniqueId) authorId = ea.uniqueId;
          if (!authorAvatar && (ea.avatarLarger || ea.avatarMedium)) authorAvatar = ea.avatarLarger || ea.avatarMedium;
          if (eitem.video && (eitem.video.cover || eitem.video.originCover)) coverFromEmbed = eitem.video.cover || eitem.video.originCover;
        } else if (eh) {
          candidates = candidates.concat(tiktokCollectVideo(null, eh));
        }
      } catch (e) {}
    })());
  }
  // 2) oEmbed 补作者/标题/封面（仅在缺字段时）
  if (metaMissing) {
    extraTasks.push((async function () {
      try {
        var target = (authorId && vid) ? ('https://www.tiktok.com/@' + authorId + '/video/' + vid) : realUrl;
        var or = await fetch('https://www.tiktok.com/oembed?url=' + encodeURIComponent(target), { headers: { 'User-Agent': TT_WEB_UA, 'Accept': 'application/json' }, signal: waitSignal(2000) });
        if (!or.ok) return;
        var oj = await or.json();
        if (!title && oj.title) title = oj.title;
        if (!authorName && oj.author_name) authorName = oj.author_name;
        if (!authorId && oj.author_unique_id) authorId = oj.author_unique_id;
        if (!authorId && oj.author_url) { var hm = String(oj.author_url).match(/@([A-Za-z0-9._-]+)/); if (hm) authorId = hm[1]; }
        if (!cover && oj.thumbnail_url) cover = oj.thumbnail_url;
      } catch (e) {}
    })());
  }
  // 3) TikWM 兜底（页面信息不全时并行；否则仅在 TikVid 失败后补跑）
  if (needTikwmNow) extraTasks.push(runTikwm());

  var bestQualityOf = function (c) {
    if (!c) return 0;
    return c.quality || mediaQualityFromDims(c.width, c.height) || ttQualityGuess(c.height) || 0;
  };
  var knownCandidates = tiktokMergeCandidates(candidates.slice());
  var knownBest = tiktokPickBest(knownCandidates);
  var knownQuality = bestQualityOf(knownBest);
  var knownHas1080 = knownQuality >= 1080;

  // 已有明确 1080P 时，不再等待 TikVid 的慢请求，也不让第三方低清源覆盖它。
  // 没有 1080P 时再等 TikVid/TikWM，并对未知档位做一次真实文件分辨率探测。
  if (knownHas1080) {
    await Promise.all(extraTasks);
    if (!title || !cover) {
      var tvFast = await ttWaitFor(tikvidPromise, 1500);
      if (tvFast) {
        if (!title && tvFast.title) title = tvFast.title;
        if (!cover && tvFast.cover) cover = tvFast.cover;
      }
    }
  } else {
    var tv = await ttWaitFor(tikvidPromise, 9000);
    var tvUrl = tv && tv.url ? tv.url : '';
    if (tv) {
      if (!title && tv.title) title = tv.title;
      if (!cover && tv.cover) cover = tv.cover;
    }
    if (tvUrl) {
      // 不假设它是 1080P；等下面探测出真实宽高后再参与排序
      candidates.push({ url: tvUrl, width: 0, height: 0, quality: 0, bitrate: 0, src: 'tikvid-hd', wm: false });
    }
    await Promise.all(extraTasks);
    if (!tvUrl && !needTikwmNow) await runTikwm();
  }
  if (!cover) cover = coverFromEmbed;
  if (!authorName && authorId) authorName = authorId;
  if (images.length) {
    return ok('tiktok', {
      type: 'image', title: title || '', desc: title || '',
      author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
      cover: cover || images[0], url: '', images: images,
    });
  }
  candidates = tiktokMergeCandidates(candidates);
  if (!knownHas1080) {
    var unknownCandidates = [];
    for (var ci = 0; ci < candidates.length && unknownCandidates.length < 6; ci++) {
      if (!bestQualityOf(candidates[ci])) unknownCandidates.push(candidates[ci]);
    }
    await Promise.all(unknownCandidates.map(function (c) {
      return probeVideoDimensions(c.url, { 'User-Agent': TT_WEB_UA, 'Referer': 'https://www.tiktok.com/' }, 6000).then(function (d) {
        if (d && d.width && d.height) {
          c.width = d.width;
          c.height = d.height;
          c.quality = d.quality || mediaQualityFromDims(d.width, d.height) || 0;
          if (d.size) c.size = d.size;
        }
      }).catch(function () {});
    }));
  }
  var best = tiktokPickBest(candidates);
  if (!best) return fail('TikTok 解析失败（未获取到视频地址，链接可能无效或已被删除）');
  var bestQuality = bestQualityOf(best);
  var ttResult = ok('tiktok', {
    type: 'video', title: title || '', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: best ? best.url : '', images: [],
    quality: bestQuality ? bestQuality + 'p' : '',
    width: best.width || 0,
    height: best.height || 0,
    source: best.src || ''
  });
  _cacheSet(ttCacheKey, ttResult, bestQuality >= 1080 ? _CACHE_TTL : 5 * 60 * 1000);
  return ttResult;
}

// ===== Instagram 免登录解析（media info API + embed 页兜底） =====
const IG_WEB_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const IG_APP_ID = '936619743392459';
function igUnescape(s) {
  if (!s) return '';
  return String(s).split('\\u002F').join('/').split('\\u0026').join('&').split('\\/').join('/').split('\\u003D').join('=').split('\\u003F').join('?').replace(/&amp;/g, '&');
}
function igShortcodeFromUrl(u) {
  if (!u) return '';
  var m = String(u).match(/\/(?:reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
  return m ? m[1] : '';
}
function igMediaId(sc) {
  var abc = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  try {
    var n = BigInt(0);
    for (var i = 0; i < sc.length; i++) {
      var v = abc.indexOf(sc.charAt(i));
      if (v < 0) return '';
      n = n * BigInt(64) + BigInt(v);
    }
    return n.toString();
  } catch (e) { return ''; }
}
async function parseInstagram(originalUrl) {
  var target = originalUrl;
  if (/instagram\.com\/share\/|instagr\.am/i.test(target)) {
    try { var rd = await resolveRedirect(target); if (rd) target = rd; } catch (e) {}
  }
  var shortcode = igShortcodeFromUrl(target) || igShortcodeFromUrl(originalUrl);
  if (!shortcode) return fail('无法从链接中提取 Instagram shortcode');
  var mid = igMediaId(shortcode);
  var title = '', cover = '', videoUrl = '', authorName = '', authorId = '', authorAvatar = '';
  var images = [], videoList = [];
  var item = null;
  if (mid) {
    var probes = [
      { u: 'https://www.instagram.com/api/v1/media/' + mid + '/info/', ua: IG_WEB_UA },
      { u: 'https://i.instagram.com/api/v1/media/' + mid + '/info/', ua: 'Instagram 275.0.0.27.98 Android (33/13; 420dpi; 1080x2400; Google/google; Pixel 7; cheetah; cheetah; en_US; 458649479)' }
    ];
    for (var pi = 0; pi < probes.length; pi++) {
      try {
        var r = await fetch(probes[pi].u, { headers: { 'User-Agent': probes[pi].ua, 'Accept': '*/*', 'Accept-Language': 'en-US,en;q=0.9', 'X-IG-App-ID': IG_APP_ID, 'Referer': 'https://www.instagram.com/', 'Origin': 'https://www.instagram.com' } });
        if (!r.ok) continue;
        var j = await r.json();
        var it = j && j.items && j.items[0];
        if (it) { item = it; break; }
      } catch (e) {}
    }
  }
  function pickIgMedia(it) {
    if (!it) return;
    var u = it.user || {};
    if (!authorName) authorName = u.full_name || u.username || '';
    if (!authorId) authorId = u.username || '';
    if (!authorAvatar) authorAvatar = igUnescape(u.profile_pic_url || '');
    if (!title && it.caption && it.caption.text) title = it.caption.text;
    var bestU = '', bestH = -1;
    var vv = it.video_versions || [];
    for (var i = 0; i < vv.length; i++) {
      var v = vv[i];
      if (v && v.url && (Number(v.height) || 0) > bestH) { bestH = Number(v.height) || 0; bestU = igUnescape(v.url); }
    }
    if (bestU) { videoList.push(bestU); if (!videoUrl) videoUrl = bestU; }
    var cands = (it.image_versions2 && it.image_versions2.candidates) || [];
    if (cands.length && cands[0].url) {
      var cu = igUnescape(cands[0].url);
      if (!cover) cover = cu;
      if (!bestU && images.indexOf(cu) < 0) images.push(cu);
    }
  }
  if (item) {
    if (Array.isArray(item.carousel_media) && item.carousel_media.length) {
      for (var ci = 0; ci < item.carousel_media.length; ci++) pickIgMedia(item.carousel_media[ci]);
      var uu = item.user || {};
      if (!authorName) authorName = uu.full_name || uu.username || '';
      if (!authorId) authorId = uu.username || '';
      if (!authorAvatar) authorAvatar = igUnescape(uu.profile_pic_url || '');
      if (!title && item.caption && item.caption.text) title = item.caption.text;
    } else {
      pickIgMedia(item);
    }
  }
  if (!videoUrl && !images.length) {
    try {
      var er = await fetch('https://www.instagram.com/p/' + shortcode + '/embed/captioned/', { headers: { 'User-Agent': IG_WEB_UA, 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' } });
      if (er.ok) {
        var eh = await er.text();
        var ev = eh.match(/"video_url"\s*:\s*"([^"]+)"/i) || eh.match(/\\"video_url\\"\s*:\s*\\"([^\\"]+)\\"/i) || eh.match(/(https:\/\/[^"\s\\]*\.cdninstagram\.com\/[^"\s\\]*\.mp4[^"\s\\]*)/i) || eh.match(/<video[^>]+src="([^"]+)"/i);
        if (ev) videoUrl = igUnescape(ev[1]);
        var ed = eh.match(/"display_url"\s*:\s*"([^"]+)"/i);
        if (ed && !cover) cover = igUnescape(ed[1]);
        var ean = eh.match(/"author_name"\s*:\s*"([^"]+)"/i); if (ean && !authorName) authorName = ean[1];
        var eaid = eh.match(/"username"\s*:\s*"([^"]+)"/i); if (eaid && !authorId) authorId = eaid[1];
        var eava = eh.match(/"profile_pic_url"\s*:\s*"([^"]+)"/i); if (eava && !authorAvatar) authorAvatar = igUnescape(eava[1]);
      }
    } catch (e) {}
  }
  if (!videoUrl && !images.length && !cover) return fail('Instagram 解析失败（可能需要登录或内容不可见）');
  var ret = {
    type: videoUrl ? 'video' : 'image', title: title || 'Instagram', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: videoUrl || '', images: images,
  };
  if (videoList.length > 1) ret.videoList = videoList;
  return ok('instagram', ret);
}

// ===== Facebook 免登录解析（video/embed 页 + 移动页兜底） =====
const FB_WEB_UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';
const FB_BOT_UA = 'facebookexternalhit/1.1 (+http://www.facebook.com/externalhit_uatext.php)';
function fbIdFromUrl(u) {
  if (!u) return '';
  var s = String(u);
  var m = s.match(/(?:[?&]v=|\/videos?\/|\/reel\/)(\d{6,})/i);
  if (m) return m[1];
  m = s.match(/\/watch\/?\?v=(\d{6,})/i);
  if (m) return m[1];
  return '';
}
function fbClean(u) {
  if (!u) return '';
  return igUnescape(u).replace(/\\u0025/g, '%').replace(/\\u0026/g, '&');
}
function fbExtractVideo(html) {
  if (!html) return '';
  var keys = ['playable_url_quality_hd', 'browser_native_hd_url', 'playable_url', 'browser_native_sd_url'];
  for (var i = 0; i < keys.length; i++) {
    var re1 = new RegExp('"' + keys[i] + '"\\s*:\\s*"([^"]+)"');
    var m = html.match(re1);
    if (m && m[1]) return fbClean(m[1]);
  }
  var hs = html.match(/(?:^|[^A-Za-z0-9_])hd_src\s*:\s*"([^"]+)"/);
  if (hs && hs[1]) return fbClean(hs[1]);
  var ss = html.match(/(?:^|[^A-Za-z0-9_])sd_src\s*:\s*"([^"]+)"/);
  if (ss && ss[1]) return fbClean(ss[1]);
  var raw = html.match(/https:\\?\/\\?\/video[^"'\s\\]+\.mp4[^"'\s\\]*/);
  if (raw) return fbClean(raw[0].split('\\/').join('/'));
  return '';
}
async function parseFacebook(originalUrl) {
  var cur = originalUrl;
  var pageHtml = '';
  try {
    var r0 = await fetch(cur, { redirect: 'follow', headers: { 'User-Agent': FB_BOT_UA, 'Accept': 'text/html,application/xhtml+xml' } });
    if (r0.url) cur = r0.url;
    try { pageHtml = await r0.text(); } catch (e) {}
  } catch (e) {
    try { var rd = await resolveRedirect(cur); if (rd) cur = rd; } catch (e2) {}
  }
  var id = fbIdFromUrl(cur) || fbIdFromUrl(originalUrl);
  if (!id && pageHtml) {
    var im = pageHtml.match(/"video_id":"(\d{6,})"/) || pageHtml.match(/\/videos\/(\d{6,})/);
    if (im) id = im[1];
  }
  if (!id) return fail('无法从 Facebook 链接中提取视频 ID');
  var videoUrl = fbExtractVideo(pageHtml);
  var title = '', cover = '', authorName = '', authorId = '', authorAvatar = '';
  var htmls = [pageHtml];

  if (!videoUrl || !title) {
    var tryUrls = [
      'https://www.facebook.com/video/embed?video_id=' + id,
      'https://m.facebook.com/watch/?v=' + id
    ];
    for (var i = 0; i < tryUrls.length; i++) {
      try {
        var r = await fetch(tryUrls[i], { headers: { 'User-Agent': i === 0 ? FB_WEB_UA : 'Mozilla/5.0 (Linux; Android 10; SM-G975F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Mobile Safari/537.36', 'Accept': 'text/html,application/xhtml+xml', 'Accept-Language': 'en-US,en;q=0.9' } });
        if (!r.ok) continue;
        var h = await r.text();
        htmls.push(h);
        if (!videoUrl) videoUrl = fbExtractVideo(h);
        if (videoUrl) break;
      } catch (e) {}
    }
  }
  var all = htmls.join('\n');
  if (all) {
    var ogt = all.match(/<meta[^>]+property=["']og:title["'][^>]+content=["']([^"']+)["']/i) || all.match(/<title[^>]*>([^<]+)<\/title>/i);
    if (ogt) title = ogt[1].trim();
    var ogi = all.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i);
    if (ogi) cover = fbClean(ogi[1]);
    var own = all.match(/"owner"\s*:\s*\{[^{}]*"name"\s*:\s*"([^"]+)"/) || all.match(/"owner_name"\s*:\s*"([^"]+)"/);
    if (own) authorName = own[1];
    var oid = all.match(/"owner"\s*:\s*\{[^{}]*"id"\s*:\s*"(\d+)"/);
    if (oid) authorId = oid[1];
    if (!cover) {
      var pim = all.match(/"preview_image"\s*:\s*\{\s*"uri"\s*:\s*"([^"]+)"/);
      if (pim) cover = fbClean(pim[1]);
    }
  }
  if (!videoUrl) return fail('Facebook 视频解析失败（可能需要登录或内容不可见）');
  return ok('facebook', {
    type: 'video', title: title || 'Facebook', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: videoUrl, images: [],
  });
}

// ===== 西瓜视频 =====
async function parseXigua(originalUrl) {
  var realUrl = await resolveRedirect(originalUrl);
  var html = await fetchHtml(realUrl, { Referer: 'https://www.ixigua.com/' });

  var videoUrl = '', title = '', cover = '', authorName = '', authorAvatar = '', authorId = '';

  // 
  var tMatch = html.match(/<meta[^>]*name="og:title"[^>]*content="([^"]+)"/);
  if (tMatch) title = tMatch[1].replace(/\|\s*西瓜视频$/, '').trim();
  var iMatch = html.match(/<meta[^>]*name="og:image"[^>]*content="([^"]+)"/);
  if (iMatch) cover = iMatch[1];

  // 
  var muMatch = html.match(/"media_user":\{[^}]+\}/);
  if (muMatch) {
    var mu = muMatch[0];
    var sn = mu.match(/"screen_name":"([^"]+)"/);
    if (sn) authorName = sn[1];
    var av = mu.match(/"avatar_url":"([^"]+)"/);
    if (av) authorAvatar = av[1].replace(/\\u002F/g, '/');
    var idM = mu.match(/"id":"(\d+)"/);
    if (idM) authorId = idM[1];
  }

  // ALAPI paid API
  try {
    var alapiRes = await fetch('https://v3.alapi.cn/api/video/url?token=earvoy1f8sopbwnqftgdzszla3swvm&url=' + encodeURIComponent(originalUrl) + '&format=json', {
      headers: { 'User-Agent': UA, 'Content-Type': 'application/json', 'Accept': 'application/json' },
    });
    if (alapiRes.ok) {
      var alapi = await alapiRes.json();
      if (alapi.code === 200 && alapi.data && alapi.data.video_url) {
        if (!videoUrl) videoUrl = alapi.data.video_url;
        if (!title && alapi.data.title) title = alapi.data.title;
        if (!cover && alapi.data.cover_url) cover = alapi.data.cover_url;
      }
    }
  } catch(e) {}

  // HTML fallback
  if (!videoUrl) {
    var patterns = [/\x22srcUrl\x22\s*:\s*\x22([^\x22]+)\x22/, /\x22videoUrl\x22\s*:\s*\x22([^\x22]+)\x22/, /\x22play_url\x22\s*:\s*\x22([^\x22]+)\x22/];
    for (var pi = 0; pi < patterns.length; pi++) { var vm = html.match(patterns[pi]); if (vm) { videoUrl = vm[1].replace(/\\u002F/g, '/'); break; } }
  }

  if (!title && !cover && !videoUrl) return fail('西瓜解析失败');

  return ok('ixigua', {
    type: 'video', title: title || '', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: videoUrl || '', images: [],
  });
}

// ===== Toutiao =====
async function parseToutiao(originalUrl) {
  try {
    var itemId = '';
    var directMatch = originalUrl.match(/\/(video|i|w)\/(\d+)/);
    if (directMatch) {
      itemId = directMatch[2];
    } else {
      var redirectResp = await fetch(originalUrl, {
        method: 'GET', redirect: 'manual',
        headers: { 'User-Agent': UA }
      });
      var location = redirectResp.headers.get('location') || '';
      var m = location.match(/\/(video|i|w)\/(\d+)/);
      if (m) itemId = m[2];
    }
    if (!itemId) return fail('toutiao item_id not found');

    var infoUrl = 'https://m.toutiao.com/i' + itemId + '/info/';
    var infoResp = await fetch(infoUrl, { headers: { 'User-Agent': UA } });
    var info = await infoResp.json();
    var infoData = info.data || {};

    // ===== 图集（微头条）=====
    var threadBase = infoData.thread && infoData.thread.thread_base;
    var imageList = threadBase && threadBase.large_image_list;
    if (imageList && imageList.length > 0) {
      var imgTitle = threadBase.title || threadBase.content || '';
      var imgDesc = threadBase.content || imgTitle;
      var imgAuthorName = '', imgAuthorId = '', imgAuthorAvatar = '';
      var userInfo = threadBase.user && threadBase.user.info;
      if (userInfo) {
        imgAuthorName = userInfo.name || '';
        var authorIdStr = userInfo.user_url || userInfo.schema || '';
        var uidMatch = authorIdStr.match(/uid=(\d+)/) || authorIdStr.match(/\/profile\/(\d+)/);
        imgAuthorId = uidMatch ? uidMatch[1] : '';
        imgAuthorAvatar = userInfo.avatar_url || userInfo.avatar || '';
      }
      if (!imgAuthorAvatar) {
        var avMatch = JSON.stringify(infoData).match(/(https?:\/\/[^"\s]+user-avatar[^"\s]+)/);
        if (avMatch) imgAuthorAvatar = avMatch[1];
      }
      var images = [];
      for (var ii = 0; ii < imageList.length; ii++) {
        var imgUrl = imageList[ii].url || (imageList[ii].url_list && imageList[ii].url_list[0] && imageList[ii].url_list[0].url);
        if (imgUrl) images.push(imgUrl);
      }
      if (images.length === 0) return fail('toutiao images empty');
      return ok('toutiao', {
        type: 'image', title: imgTitle, desc: imgDesc,
        author: { name: imgAuthorName, id: imgAuthorId, avatar: imgAuthorAvatar },
        cover: images[0], url: '', images: images
      });
    }

    // ===== 视频 =====
    var title = infoData.title || '';
    var cover = infoData.poster_url || '';
    var authorName = '', authorId = '', authorAvatar = '';
    var mu = infoData.media_user;
    if (mu) {
      authorName = mu.name || mu.screen_name || '';
      authorId = mu.user_id || mu.id || '';
      authorAvatar = mu.avatar_url || '';
    }

    var htmlContent = infoData.content || '';
    var tokenMatch = htmlContent.match(/data-token='([^']+)'/);
    if (!tokenMatch) return fail('toutiao data-token not found');

    var dataToken = tokenMatch[1];
    var binary = atob(dataToken);
    var bytes = new Uint8Array(binary.length);
    for (var ti = 0; ti < binary.length; ti++) bytes[ti] = binary.charCodeAt(ti);
    var decoded = JSON.parse(new TextDecoder('utf-8').decode(bytes));
    var playToken = (decoded.GetPlayInfoToken || '').replace(/\\u0026/g, '&');
    if (!playToken) return fail('toutiao play token invalid');

    var playUrl = 'https://vod.bytedanceapi.com/?' + playToken;
    var playResp = await fetch(playUrl, {
      headers: { 'User-Agent': UA, 'Referer': 'https://m.toutiao.com/' }
    });
    var playData = await playResp.json();
    var playList = playData.Result && playData.Result.Data && playData.Result.Data.PlayInfoList;
    if (!playList || playList.length === 0) return fail('toutiao playlist empty');

    var best = playList[0];
    for (var pi = 1; pi < playList.length; pi++) {
      if (playList[pi].Bitrate > best.Bitrate) best = playList[pi];
    }
    var videoUrl = best.MainPlayUrl || best.BackupPlayUrl || '';
    if (!videoUrl) return fail('toutiao video url not found');

    return ok('toutiao', {
      type: 'video', title: title, desc: title,
      author: { name: authorName, id: authorId, avatar: authorAvatar },
      cover: cover, url: videoUrl, images: []
    });
  } catch (e) {
    return fail('今日头条解析失败');
  }
}
// ===== AcFun=====
async function parseAcfun(originalUrl) {
  var realUrl = await resolveRedirect(originalUrl);
  var html = await fetchHtml(realUrl, { Referer: 'https://www.acfun.cn/' });

  var videoUrl = '', title = '', cover = '', authorName = '', authorAvatar = '', authorId = '';

  // 
  var acMatch = realUrl.match(/[?&]ac=(\d+)/);
  if (!acMatch) return fail('未识别到AC号');

  // 
  var viStart = html.indexOf('window.videoInfo =');
  if (viStart >= 0) {
    var vs = viStart + 'window.videoInfo ='.length;
    var depth = 0, inStr = false, escape = false, ve = vs;
    for (; ve < html.length; ve++) {
      var ch = html[ve];
      if (escape) { escape = false; continue; }
      if (ch === '\\' && inStr) { escape = true; continue; }
      if (ch === '"' && !escape) { inStr = !inStr; continue; }
      if (inStr) continue;
      if (ch === '{') depth++;
      if (ch === '}') depth--;
      if (depth === 0 && ch === '}') { ve++; break; }
    }
    try {
      var vi = JSON.parse(html.substring(vs, ve));
      title = vi.title || '';
      cover = vi.cover || vi.videoCover || '';
    } catch(e) {}
  }

  // 
  var piStart = html.indexOf('var playInfo =');
  if (piStart >= 0) {
    var ps = piStart + 'var playInfo ='.length;
    var dep2 = 0, ins2 = false, esc2 = false, pe = ps;
    for (; pe < html.length; pe++) {
      var ch2 = html[pe];
      if (esc2) { esc2 = false; continue; }
      if (ch2 === '\\' && ins2) { esc2 = true; continue; }
      if (ch2 === '"' && !esc2) { ins2 = !ins2; continue; }
      if (ins2) continue;
      if (ch2 === '{') dep2++;
      if (ch2 === '}') dep2--;
      if (dep2 === 0 && ch2 === '}') { pe++; break; }
    }
    try {
      var pi = JSON.parse(html.substring(ps, pe));
      if (pi.streams && pi.streams.length) {
             // 
        for (var si = 0; si < pi.streams.length; si++) {
          if (pi.streams[si].playUrls && pi.streams[si].playUrls.length) {
            videoUrl = pi.streams[si].playUrls[0];
            break;
          }
        }
      }
    } catch(e) {}
  }

  // 
  var nameMatch = html.match(/<span\s+class="up-name">([^<]+)<\/span>/);
  if (nameMatch) authorName = nameMatch[1].trim();
  var avatarMatch = html.match(/<span class="up-avatar"><img src="([^"]+)"/);
  if (avatarMatch) authorAvatar = avatarMatch[1];
  var uidMatch = html.match(/\/upPage\/(\d+)/);
  if (uidMatch) authorId = uidMatch[1];

  if (!title && !cover) return fail('未提取到A站视频信息');

  return ok('acfun', {
    type: 'video', title: title || '', desc: title || '',
    author: { name: authorName || '', id: authorId || '', avatar: authorAvatar || '' },
    cover: cover || '', url: videoUrl || '', images: [],
  });
}

// ===== 微博 =====
async function parseWeibo(originalUrl) {
  return fail('微博解析暂不支持（本版本已移除全部第三方解析接口）');
}

// ===== 微信视频号 =====
async function parseWeixin(originalUrl) {
  return fail('微信视频号解析暂不支持（本版本已移除全部第三方解析接口）');
}

async function handleRequest(request) {
const url = new URL(request.url);
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Content-Type': 'application/json; charset=utf-8',
  };

  if (request.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers });
  }

  // action=proxy 优先处理（不需�?url 参数�?
  var action = url.searchParams.get('action');
  if (action === 'proxy') {
      var videoUrl = url.searchParams.get('video');
      if (!videoUrl) return new Response(JSON.stringify(fail('缺少 video 参数')), { status: 400, headers });
      var proxyUA = 'Mozilla/5.0 (Linux; Android 12; Pixel 6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36';
      var proxyReqHeaders = { 'User-Agent': proxyUA, 'Referer': 'https://www.tiktok.com/', 'Origin': 'https://www.tiktok.com' };
      if (videoUrl.indexOf('finder.video.qq.com') >= 0 || videoUrl.indexOf('weixin.qq.com') >= 0) {
        proxyReqHeaders = { 'User-Agent': UA_WECHAT, 'Referer': 'https://channels.weixin.qq.com/', 'Origin': 'https://channels.weixin.qq.com' };
      } else if (videoUrl.indexOf('douyinvod.com') >= 0 || videoUrl.indexOf('douyin.com') >= 0 || videoUrl.indexOf('iesdouyin.com') >= 0) {
        proxyReqHeaders = { 'User-Agent': UA, 'Referer': 'https://www.douyin.com/', 'Origin': 'https://www.douyin.com' };
      }
      var proxyRes = await fetch(videoUrl, { headers: proxyReqHeaders });
      if (!proxyRes.ok) return new Response(JSON.stringify(fail('代理下载失败: HTTP ' + proxyRes.status)), { status: 502, headers });
      var proxyHeaders = new Headers({
        'Access-Control-Allow-Origin': '*',
        'Content-Type': proxyRes.headers.get('Content-Type') || 'video/mp4',
        'Content-Disposition': proxyRes.headers.get('Content-Disposition') || 'inline',
        'Cache-Control': 'public, max-age=3600',
      });
      return new Response(proxyRes.body, { status: 200, headers: proxyHeaders });
    }


  // �?proxy 模式：需�?url 参数进行解析
  const targetUrl = url.searchParams.get('url');
  if (!targetUrl) {
    return new Response(JSON.stringify(fail('缺少 url 参数', 400)), { status: 400, headers });
  }

  try {
      // ===== 调试模式：返回原始item_list数据 =====
  var debug = url.searchParams.get('debug');
  if (debug === '1' || debug === 'douyin') {
    var dbgTargetUrl = url.searchParams.get('url') || targetUrl;
    try {
      var dbgItemId = extractDouyinItemId(dbgTargetUrl);
      if (!dbgItemId) {
        var dbgRealUrl = await resolveRedirect(dbgTargetUrl);
        dbgItemId = extractDouyinItemId(dbgRealUrl) || extractDouyinItemId(dbgTargetUrl);
      }
      if (dbgItemId) {
        // 尝试iesdouyin跳转
        var dbgFinalUrl = dbgTargetUrl;
        var dbgShareUrl = 'https://www.iesdouyin.com/share/video/' + dbgItemId + '/';
        var dbgResolved = await resolveRedirect(dbgShareUrl);
        if (dbgResolved && dbgResolved.indexOf('douyin.com') >= 0) dbgFinalUrl = dbgResolved;

        var dbgHtml = await fetchHtml(dbgFinalUrl || dbgTargetUrl, { Referer: 'https://www.douyin.com/' });
        var dbgItem = extractDouyinDataFromHtml(dbgHtml);
        
        // 提取关键字段
        var dbgInfo = { itemId: dbgItemId, hasItem: !!dbgItem };
        if (dbgItem) {
          var v = dbgItem.video || {};
          dbgInfo.hasDownloadAddr = !!v.download_addr;
          dbgInfo.hasBitRate = !!(v.bit_rate && v.bit_rate.length > 0);
          dbgInfo.bitRateCount = (v.bit_rate || []).length;
          dbgInfo.playAddrUrlCount = (v.play_addr && v.play_addr.url_list || []).length;
          dbgInfo.playAddrUrls = (v.play_addr && v.play_addr.url_list || []).map(function(u) { return u.replace(/\\u002F/g, '/').substring(0, 120); });
          if (v.download_addr) {
            dbgInfo.downloadAddrUrls = (v.download_addr.url_list || []).map(function(u) { return u.replace(/\\u002F/g, '/').substring(0, 120); });
          }
          if (v.bit_rate && v.bit_rate.length > 0) {
            dbgInfo.bitRates = v.bit_rate.map(function(br) { 
              return { gear: br.gear_name || '', bitrate: br.bit_rate || 0, urlCount: (br.play_addr && br.play_addr.url_list || []).length };
            });
          }
        }
        // 也尝试iesdouyin API
        try {
          var dbgApiRes = await fetch('https://www.iesdouyin.com/aweme/v1/web/aweme/detail/?aweme_id=' + dbgItemId, {
            headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36', 'Referer': 'https://www.douyin.com/' },
          });
          dbgInfo.iesdouyinApiStatus = dbgApiRes.status;
          if (dbgApiRes.ok) {
            var dbgApiJson = await dbgApiRes.json();
            var dbgApiData = dbgApiJson.aweme_detail || dbgApiJson.data || dbgApiJson;
            if (dbgApiData && dbgApiData.video) {
              var av = dbgApiData.video;
              dbgInfo.apiHasDownloadAddr = !!av.download_addr;
              dbgInfo.apiHasBitRate = !!(av.bit_rate && av.bit_rate.length > 0);
              dbgInfo.apiPlayAddrUrlCount = (av.play_addr && av.play_addr.url_list || []).length;
              dbgInfo.apiBitRateCount = (av.bit_rate || []).length;
              if (av.bit_rate && av.bit_rate.length > 0) {
                dbgInfo.apiBitRates = av.bit_rate.map(function(br) { 
                  return { gear: br.gear_name || '', bitrate: br.bit_rate || 0, urlCount: (br.play_addr && br.play_addr.url_list || []).length };
                });
              }
            }
          }
        } catch(e) { dbgInfo.iesdouyinApiError = String(e);
        
        // 检查iesdouyin.com/share/video/页面数据
        try {
          var iesdUrl2 = "https://www.iesdouyin.com/share/video/" + dbgItemId + "/";
          var iesdHtml2 = await fetchHtml(iesdUrl2, { Referer: "https://www.douyin.com/" });
          var iesdItem2 = extractDouyinDataFromHtml(iesdHtml2);
          dbgInfo.iesdHasItem = !!iesdItem2;
          if (iesdItem2) {
            var iesdV2 = iesdItem2.video || {};
            dbgInfo.iesdHasDownloadAddr = !!iesdV2.download_addr;
            dbgInfo.iesdHasBitRate = !!(iesdV2.bit_rate && iesdV2.bit_rate.length > 0);
            dbgInfo.iesdBitRateCount = (iesdV2.bit_rate || []).length;
            dbgInfo.iesdPlayAddrUrlCount = (iesdV2.play_addr && iesdV2.play_addr.url_list || []).length;
            dbgInfo.iesdPlayAddrUrls = (iesdV2.play_addr && iesdV2.play_addr.url_list || []).map(function(u) { return u.replace(/\\u002F/g, "/").substring(0, 120); });
            if (iesdV2.bit_rate && iesdV2.bit_rate.length > 0) {
              dbgInfo.iesdBitRates = iesdV2.bit_rate.map(function(br) { 
                return { gear: br.gear_name || "", bitrate: br.bit_rate || 0, urlCount: (br.play_addr && br.play_addr.url_list || []).length };
              });
            }
            if (iesdV2.download_addr) {
              dbgInfo.iesdDownloadAddrUrls = (iesdV2.download_addr.url_list || []).map(function(u) { return u.replace(/\\u002F/g, "/").substring(0, 120); });
            }
          }
        } catch(e) { dbgInfo.iesdError = String(e); }
 }
        return new Response(JSON.stringify({ code: 200, msg: '调试信息', debug: dbgInfo }), { status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8' } });
      } else {
        return new Response(JSON.stringify({ code: 400, msg: '无法提取视频ID', debug: { targetUrl: dbgTargetUrl } }), { status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8' } });
      }
    } catch(e) {
      return new Response(JSON.stringify({ code: 500, msg: '调试失败: ' + String(e) }), { status: 200, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json; charset=utf-8' } });
    }
  }
const platform = detectPlatform(targetUrl);
    let result;
    switch (platform) {
      case 'douyin': result = await parseDouyin(targetUrl); break;
      case 'bilibili': result = await parseBilibili(targetUrl); break;
      case 'kuaishou': result = await parseKuaishou(targetUrl); break;
      case 'xiaohongshu': result = await parseXiaohongshu(targetUrl); break;
      case 'tiktok': result = await parseTiktok(targetUrl); break;
      case 'ixigua': result = await parseXigua(targetUrl); break;
      case 'toutiao': result = await parseToutiao(targetUrl); break;
      case 'acfun': result = await parseAcfun(targetUrl); break;
      case 'weibo': result = await parseWeibo(targetUrl); break;
      case 'weixin': result = await parseWeixin(targetUrl); break;
      case 'instagram': result = await parseInstagram(targetUrl); break;
      case 'facebook': result = await parseFacebook(targetUrl); break;
      default: return new Response(JSON.stringify(fail('暂不支持该平台链接', 400)), { status: 400, headers });
    }
    return new Response(JSON.stringify(result), { status: 200, headers });
  } catch (e) {
    return new Response(JSON.stringify(fail('解析失败: ' + (e && e.message ? e.message : String(e)))), { status: 500, headers });
  }
}


// Vercel Node.js 入口
if (typeof module !== "undefined" && module.exports) {
module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS, HEAD");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Range");
  res.setHeader("Content-Type", "application/json; charset=utf-8");

  if (req.method === "OPTIONS") { res.statusCode = 200; res.end(); return; }

  const request = {
    method: req.method || "GET",
    url: (req.url || "").startsWith("http") ? req.url : "https://" + (req.headers.host || "localhost") + (req.url || "/"),
    headers: {
      get: (name) => {
        const v = req.headers[(name || "").toLowerCase()];
        return Array.isArray(v) ? v[0] : (v === undefined ? null : v);
      }
    }
  };

  try {
    const response = await handleRequest(request);
    const ct = response.headers.get("Content-Type") || "application/json; charset=utf-8";
    res.statusCode = response.status;
    res.setHeader("Content-Type", ct);
    if (/video|audio|octet-stream|image/.test(ct)) {
      res.end(Buffer.from(await response.arrayBuffer()));
    } else {
      res.end(await response.text());
    }
  } catch (e) {
    res.statusCode = 500;
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify({ code: 500, msg: "解析失败: " + (e && e.message ? e.message : String(e)) }));
  }
};
}
