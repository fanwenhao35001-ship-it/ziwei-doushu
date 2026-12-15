// Adapted from Renhuai123/ziwei-doushu. See LICENSE.
import type { BrightnessSchool } from './school-data';
export type BrightnessSchoolOption = 'default' | BrightnessSchool;
export type GengYearSihua = 'GYWYT' | 'GYWTY' | 'GYWFT' | 'GYWFX' | 'GYWTX';
export type TianmaSchool = 'year-branch' | 'month-branch';
export type TiankongSchool = 'normal' | 'shun-jia-shi';
export type JiekongSchool = 'single' | 'double' | 'zhanyan';
export type KuiyueSchool = 'qs1' | 'qs2' | 'zhong-yiming' | 'network';
export type TianshiTianshangSchool = 'normal' | 'zhongzhou';
export type ChangshengSchool = 'yin-yang-shun-ni' | 'shui-tu' | 'huo-tu';
export type LateZishi = 'next-day' | 'current-day' | 'all-current' | 'day-cur-time-next';
export type LeapMonth = 'split' | 'next-month' | 'prev-month' | 'origin-month';
export interface SchoolConfig {
    brightnessSchool: BrightnessSchoolOption;
    gengYearSihua: GengYearSihua;
    tianmaSchool: TianmaSchool;
    tiankongSchool: TiankongSchool;
    jiekongSchool: JiekongSchool;
    kuiyueSchool: KuiyueSchool;
    tianshiTianshang: TianshiTianshangSchool;
    changshengSchool: ChangshengSchool;
    lateZishi: LateZishi;
    leapMonth: LeapMonth;
}
export const DEFAULT_LEAP_MONTH: LeapMonth = 'split';
export const SCHOOL_DEFAULT_CONFIG: SchoolConfig = {
    brightnessSchool: 'default',
    gengYearSihua: 'GYWYT',
    tianmaSchool: 'year-branch',
    tiankongSchool: 'normal',
    jiekongSchool: 'double',
    kuiyueSchool: 'qs1',
    tianshiTianshang: 'normal',
    changshengSchool: 'yin-yang-shun-ni',
    lateZishi: 'next-day',
    leapMonth: DEFAULT_LEAP_MONTH,
};
export const SCHOOL_CONFIG_LS_KEY = 'ziwei-school-config-v1';
export const SCHOOL_LEAP_MIGRATED_KEY = 'ziwei-school-leap-split-migrated';
function migrateLegacyKeys(): void {
    try {
        const keys: string[] = [];
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k)
                keys.push(k);
        }
        if (localStorage.getItem(SCHOOL_CONFIG_LS_KEY) === null) {
            for (const k of keys) {
                if (k === SCHOOL_CONFIG_LS_KEY || !/^ziwei-[a-z]+-config-v1$/.test(k))
                    continue;
                const raw = localStorage.getItem(k);
                let parsed: unknown = null;
                try {
                    parsed = raw ? JSON.parse(raw) : null;
                }
                catch { }
                if (!parsed || typeof parsed !== 'object' || !('brightnessSchool' in parsed))
                    continue;
                localStorage.setItem(SCHOOL_CONFIG_LS_KEY, raw as string);
                localStorage.removeItem(k);
                break;
            }
        }
        for (const k of keys) {
            if (k === SCHOOL_LEAP_MIGRATED_KEY || !/^ziwei-[a-z]+-leap-split-migrated$/.test(k))
                continue;
            if (localStorage.getItem(SCHOOL_LEAP_MIGRATED_KEY) === null)
                localStorage.setItem(SCHOOL_LEAP_MIGRATED_KEY, localStorage.getItem(k) ?? '1');
            localStorage.removeItem(k);
        }
    }
    catch { }
}
export function loadSchoolConfig(): SchoolConfig {
    if (typeof window === 'undefined')
        return SCHOOL_DEFAULT_CONFIG;
    migrateLegacyKeys();
    try {
        const raw = localStorage.getItem(SCHOOL_CONFIG_LS_KEY);
        if (!raw)
            return SCHOOL_DEFAULT_CONFIG;
        const parsed = JSON.parse(raw) as Partial<SchoolConfig>;
        if (parsed.leapMonth === 'prev-month' && !localStorage.getItem(SCHOOL_LEAP_MIGRATED_KEY)) {
            parsed.leapMonth = DEFAULT_LEAP_MONTH;
            try {
                localStorage.setItem(SCHOOL_LEAP_MIGRATED_KEY, '1');
                localStorage.setItem(SCHOOL_CONFIG_LS_KEY, JSON.stringify({ ...SCHOOL_DEFAULT_CONFIG, ...parsed }));
            }
            catch { }
        }
        return normalizeBrightness({ ...SCHOOL_DEFAULT_CONFIG, ...parsed });
    }
    catch {
        return SCHOOL_DEFAULT_CONFIG;
    }
}
function normalizeBrightness(cfg: SchoolConfig): SchoolConfig {
    return cfg.brightnessSchool === 'QS' ? { ...cfg, brightnessSchool: 'default' } : cfg;
}
export function saveSchoolConfig(cfg: SchoolConfig): void {
    if (typeof window === 'undefined')
        return;
    try {
        localStorage.setItem(SCHOOL_CONFIG_LS_KEY, JSON.stringify(cfg));
    }
    catch { }
}
export function resetSchoolConfig(): void {
    if (typeof window === 'undefined')
        return;
    try {
        localStorage.removeItem(SCHOOL_CONFIG_LS_KEY);
    }
    catch { }
}
export const SCHOOL_PARAM_KEYS = ['bs', 'gys', 'tm', 'tk', 'jk', 'ky', 'tst', 'cs', 'lz', 'lm'] as const;
export function configToParams(cfg: SchoolConfig): Record<string, string> {
    const out: Record<string, string> = {};
    if (cfg.brightnessSchool !== 'default')
        out.bs = cfg.brightnessSchool;
    if (cfg.gengYearSihua !== 'GYWYT')
        out.gys = cfg.gengYearSihua;
    if (cfg.tianmaSchool !== 'year-branch')
        out.tm = cfg.tianmaSchool;
    if (cfg.tiankongSchool !== 'normal')
        out.tk = cfg.tiankongSchool;
    if (cfg.jiekongSchool !== 'double')
        out.jk = cfg.jiekongSchool;
    if (cfg.kuiyueSchool !== 'qs1')
        out.ky = cfg.kuiyueSchool;
    if (cfg.tianshiTianshang !== 'normal')
        out.tst = cfg.tianshiTianshang;
    if (cfg.changshengSchool !== 'yin-yang-shun-ni')
        out.cs = cfg.changshengSchool;
    if (cfg.lateZishi !== 'next-day')
        out.lz = cfg.lateZishi;
    if (cfg.leapMonth !== DEFAULT_LEAP_MONTH)
        out.lm = cfg.leapMonth;
    return out;
}
export function paramsToConfig(params: URLSearchParams): SchoolConfig {
    return normalizeBrightness({
        brightnessSchool: (params.get('bs') as BrightnessSchoolOption) || SCHOOL_DEFAULT_CONFIG.brightnessSchool,
        gengYearSihua: (params.get('gys') as GengYearSihua) || SCHOOL_DEFAULT_CONFIG.gengYearSihua,
        tianmaSchool: (params.get('tm') as TianmaSchool) || SCHOOL_DEFAULT_CONFIG.tianmaSchool,
        tiankongSchool: (params.get('tk') as TiankongSchool) || SCHOOL_DEFAULT_CONFIG.tiankongSchool,
        jiekongSchool: (params.get('jk') as JiekongSchool) || SCHOOL_DEFAULT_CONFIG.jiekongSchool,
        kuiyueSchool: (params.get('ky') as KuiyueSchool) || SCHOOL_DEFAULT_CONFIG.kuiyueSchool,
        tianshiTianshang: (params.get('tst') as TianshiTianshangSchool) || SCHOOL_DEFAULT_CONFIG.tianshiTianshang,
        changshengSchool: (params.get('cs') as ChangshengSchool) || SCHOOL_DEFAULT_CONFIG.changshengSchool,
        lateZishi: (params.get('lz') as LateZishi) || SCHOOL_DEFAULT_CONFIG.lateZishi,
        leapMonth: (params.get('lm') as LeapMonth) || SCHOOL_DEFAULT_CONFIG.leapMonth,
    });
}
export const SCHOOL_OPTIONS = {
    brightnessSchool: [
        { value: 'default', label: '《斗数全书》派', desc: '默认 · 与主流排盘软件默认一致' },
        { value: 'XD2', label: '现代修正 v2', desc: '现代修订亮度表（第二版）' },
        { value: 'XD1', label: '现代修正 v1', desc: '现代修订亮度表（第一版）' },
        { value: 'ZZ', label: '中州派', desc: '中州派理论' },
    ],
    gengYearSihua: [
        { value: 'GYWYT', label: '阳武阴同', desc: '默认 · 与 iztro / 主流一致' },
        { value: 'GYWTY', label: '阳武同阴', desc: '科忌互换说' },
        { value: 'GYWFT', label: '阳武府同' },
        { value: 'GYWFX', label: '阳武府相' },
        { value: 'GYWTX', label: '阳武同相' },
    ],
    tianmaSchool: [
        { value: 'year-branch', label: '依据年支', desc: '默认 · 年支起天马' },
        { value: 'month-branch', label: '依据月支' },
    ],
    tiankongSchool: [
        { value: 'normal', label: '常规排法', desc: '默认 · 常规起天空' },
        { value: 'shun-jia-shi', label: '顺加生时' },
    ],
    jiekongSchool: [
        { value: 'double', label: '正副双星', desc: '默认 · 正副双星并用' },
        { value: 'single', label: '常规单星' },
        { value: 'zhanyan', label: '占验派' },
    ],
    kuiyueSchool: [
        { value: 'qs1', label: '《斗数全书》理解 1', desc: '默认 · 全书歌诀理解一' },
        { value: 'qs2', label: '《斗数全书》理解 2', desc: '差异仅在庚辛壬癸年生人' },
        { value: 'zhong-yiming', label: '钟义明先生书籍排法' },
        { value: 'network', label: '网络流传排法' },
    ],
    tianshiTianshang: [
        { value: 'normal', label: '常规排法', desc: '默认 · 身宫 ±5 位' },
        { value: 'zhongzhou', label: '中州派排法', desc: '生月奇偶 × 性别 交换' },
    ],
    changshengSchool: [
        { value: 'yin-yang-shun-ni', label: '区分阴阳顺逆', desc: '默认 · 阴阳顺逆起长生' },
        { value: 'shui-tu', label: '水土共长生', desc: '土五局起点 = 水二局起点 (申)' },
        { value: 'huo-tu', label: '火土共长生', desc: '土五局起点 = 火六局起点 (寅)' },
    ],
    lateZishi: [
        { value: 'next-day', label: '视为次日', desc: '默认 · 主流做法' },
        { value: 'current-day', label: '视为当日', desc: '倪师派' },
        { value: 'all-current', label: '日柱当日 / 时柱当日（八字）' },
        { value: 'day-cur-time-next', label: '日柱当日 / 时柱次日（八字）' },
    ],
    leapMonth: [
        { value: 'split', label: '视为分半', desc: '默认 · 「月中分界」，与主流排盘软件默认一致（前 15 天归本月 / 后 15 天归下月，150 组对照盘验证）' },
        { value: 'prev-month', label: '视为本月', desc: '闰四月整月当四月普通月排' },
        { value: 'next-month', label: '视为下月', desc: '倪师派（闰四月整月当五月排）' },
        { value: 'origin-month', label: '保持闰月', desc: '不调整，闰四月仍标闰月' },
    ],
} as const;
export const SCHOOL_LABELS: Record<keyof SchoolConfig, string> = {
    brightnessSchool: '星曜亮度表',
    gengYearSihua: '庚年四化',
    tianmaSchool: '安天马',
    tiankongSchool: '安天空',
    jiekongSchool: '安截空旬空',
    kuiyueSchool: '安魁钺',
    tianshiTianshang: '安天使天伤',
    changshengSchool: '长生十二神',
    lateZishi: '晚子时',
    leapMonth: '闰月归属',
};
