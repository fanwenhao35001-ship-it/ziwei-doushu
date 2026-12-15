// Adapted from Renhuai123/ziwei-doushu. See LICENSE.
import { SCHOOL_AX } from './school-tables.generated';
export const SCHOOL_STAR_ID_TO_NAME: Record<number, string> = {
    1: '紫微', 2: '天机', 3: '太阳', 4: '武曲', 5: '天同', 6: '廉贞',
    7: '天府', 8: '太阴', 9: '贪狼', 10: '巨门', 11: '天相', 12: '天梁',
    13: '七杀', 14: '破军',
    15: '文昌', 16: '文曲', 17: '左辅', 18: '右弼', 19: '天魁', 20: '天钺',
    21: '禄存', 22: '天马', 23: '火星', 24: '铃星', 25: '擎羊', 26: '陀罗',
    27: '地空', 28: '地劫',
    29: '天福', 30: '天官', 31: '天刑', 32: '八座', 33: '三台', 34: '天才',
    37: '天空', 38: '天姚', 39: '天哭', 40: '天喜', 41: '天虚', 42: '天贵', 43: '天寿',
    45: '天德', 48: '孤辰', 51: '红鸾',
    52: '恩光', 53: '破碎', 55: '华盖', 56: '解神', 57: '寡宿', 58: '凤阁',
    59: '蜚廉', 60: '龙池', 62: '大耗', 64: '天使', 65: '天伤',
    77: '截空',
    78: '副旬',
    79: '年解', 80: '阴煞', 81: '龙德', 82: '咸池',
};
export const SCHOOL_MING_ZHU_BY_DIZHI: Record<number, string> = {
    1: '贪狼',
    2: '巨门',
    3: '禄存',
    4: '文曲',
    5: '廉贞',
    6: '武曲',
    7: '破军',
    8: '武曲',
    9: '廉贞',
    10: '文曲',
    11: '禄存',
    12: '巨门',
};
export const SCHOOL_SHEN_ZHU_BY_DIZHI: Record<number, string> = {
    1: '火星',
    2: '天相',
    3: '天梁',
    4: '天同',
    5: '文昌',
    6: '天机',
    7: '火星',
    8: '天相',
    9: '天梁',
    10: '天同',
    11: '文昌',
    12: '天机',
};
export const SCHOOL_WUXING_JU_TABLE: number[][] = [
    [0, 0, 0, 0, 0, 0, 0],
    [0, 2, 6, 3, 5, 4, 6],
    [0, 6, 5, 4, 3, 2, 5],
    [0, 5, 3, 2, 4, 6, 3],
    [0, 3, 4, 6, 2, 5, 4],
    [0, 4, 2, 5, 6, 3, 2],
];
export const SCHOOL_SIHUA_DEFAULT: number[][] = [
    [0, 0, 0, 0, 0],
    [0, 6, 14, 4, 3],
    [0, 2, 12, 1, 8],
    [0, 5, 2, 15, 6],
    [0, 8, 5, 2, 10],
    [0, 9, 8, 18, 2],
    [0, 4, 9, 12, 16],
    [0, 3, 4, 8, 5],
    [0, 10, 3, 16, 15],
    [0, 12, 1, 17, 4],
    [0, 14, 10, 8, 9],
];
export const SCHOOL_SIHUA_GENG_VARIANTS = {
    GYWYT: [0, 3, 4, 8, 5],
    GYWTY: [0, 3, 4, 5, 8],
    GYWFT: [0, 3, 4, 7, 5],
    GYWFX: [0, 3, 4, 7, 11],
    GYWTX: [0, 3, 4, 5, 11],
} as const;
export const SCHOOL_ZIWEI_TIANFU_PAIR: number[] = [
    0, 5, 4, 3, 2, 1, 12, 11, 10, 9, 8, 7, 6,
];
export type BrightnessSchool = 'QS' | 'XD1' | 'ZZ' | 'XD2';
export const SCHOOL_BRIGHTNESS_QS: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 5, 1, 2, 2, 3, 2, 1, 1, 2, 2, 3, 2],
    [0, 1, 7, 3, 2, 4, 5, 1, 7, 3, 2, 4, 5],
    [0, 7, 6, 2, 1, 2, 2, 2, 3, 3, 5, 6, 7],
    [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 4, 1, 5],
    [0, 2, 6, 4, 5, 5, 1, 7, 6, 2, 5, 5, 1],
    [0, 5, 4, 1, 5, 4, 7, 5, 4, 1, 5, 4, 7],
    [0, 1, 1, 1, 3, 1, 3, 2, 1, 3, 2, 1, 3],
    [0, 1, 1, 2, 7, 7, 7, 6, 6, 4, 2, 2, 1],
    [0, 2, 1, 5, 4, 1, 7, 2, 1, 5, 4, 1, 7],
    [0, 2, 6, 1, 1, 7, 2, 2, 6, 1, 1, 7, 2],
    [0, 1, 1, 1, 7, 3, 3, 1, 3, 1, 7, 3, 3],
    [0, 1, 2, 1, 1, 1, 3, 1, 2, 7, 3, 1, 7],
    [0, 2, 1, 1, 2, 1, 5, 2, 1, 1, 2, 1, 5],
    [0, 1, 2, 3, 7, 2, 5, 1, 2, 3, 7, 2, 5],
];
export const SCHOOL_BRIGHTNESS_XD1: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 5, 1, 1, 2, 3, 2, 1, 1, 2, 2, 3, 2],
    [0, 1, 7, 3, 2, 4, 5, 1, 7, 3, 2, 4, 5],
    [0, 7, 6, 2, 1, 2, 2, 1, 3, 4, 5, 7, 7],
    [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 4, 1, 5],
    [0, 2, 6, 4, 1, 5, 1, 7, 6, 2, 5, 5, 1],
    [0, 5, 4, 1, 5, 4, 7, 5, 4, 1, 5, 4, 7],
    [0, 1, 1, 1, 3, 2, 3, 2, 1, 3, 2, 2, 3],
    [0, 1, 1, 6, 7, 7, 7, 7, 5, 4, 2, 2, 1],
    [0, 2, 1, 5, 3, 1, 7, 2, 1, 5, 4, 1, 7],
    [0, 2, 6, 1, 1, 5, 5, 2, 5, 1, 1, 5, 2],
    [0, 1, 1, 1, 7, 5, 3, 3, 3, 1, 7, 3, 3],
    [0, 1, 2, 1, 2, 1, 7, 1, 2, 7, 3, 1, 7],
    [0, 2, 1, 1, 2, 3, 5, 2, 1, 1, 2, 1, 5],
    [0, 1, 2, 3, 7, 2, 5, 1, 2, 3, 7, 2, 5],
];
export const SCHOOL_BRIGHTNESS_ZZ: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 3, 1, 1, 2, 5, 2, 1, 1, 2, 3, 4, 2],
    [0, 1, 5, 2, 2, 1, 3, 1, 5, 3, 2, 1, 3],
    [0, 5, 5, 2, 1, 2, 2, 1, 3, 4, 4, 5, 5],
    [0, 2, 1, 4, 5, 1, 3, 2, 1, 3, 2, 1, 3],
    [0, 2, 5, 4, 1, 3, 1, 5, 5, 2, 3, 3, 1],
    [0, 3, 2, 1, 4, 2, 5, 3, 1, 1, 3, 2, 5],
    [0, 1, 1, 1, 3, 1, 3, 2, 1, 3, 5, 1, 2],
    [0, 1, 1, 4, 5, 4, 5, 5, 3, 3, 2, 2, 1],
    [0, 2, 1, 3, 4, 1, 5, 2, 1, 3, 3, 1, 5],
    [0, 2, 2, 1, 1, 3, 3, 2, 5, 1, 1, 2, 2],
    [0, 1, 1, 1, 5, 2, 3, 2, 4, 1, 5, 4, 3],
    [0, 1, 2, 1, 1, 2, 5, 1, 2, 5, 4, 2, 5],
    [0, 2, 1, 1, 5, 2, 3, 2, 2, 1, 4, 1, 3],
    [0, 1, 2, 5, 2, 2, 4, 1, 1, 5, 5, 2, 3],
];
export const SCHOOL_BRIGHTNESS_XD2: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 4, 1, 1, 2, 4, 2, 1, 1, 2, 3, 5, 2],
    [0, 1, 5, 2, 2, 2, 3, 1, 5, 2, 2, 2, 3],
    [0, 5, 5, 2, 1, 2, 2, 1, 2, 3, 3, 5, 5],
    [0, 2, 1, 3, 5, 1, 3, 2, 1, 3, 2, 1, 3],
    [0, 2, 5, 3, 1, 2, 1, 5, 5, 2, 3, 3, 1],
    [0, 3, 2, 1, 4, 2, 5, 3, 1, 1, 3, 2, 5],
    [0, 2, 1, 1, 3, 1, 2, 2, 1, 2, 3, 1, 2],
    [0, 1, 1, 5, 5, 5, 5, 5, 5, 2, 2, 1, 1],
    [0, 2, 1, 3, 2, 1, 5, 2, 1, 3, 2, 1, 5],
    [0, 2, 5, 1, 2, 5, 1, 2, 5, 1, 2, 5, 1],
    [0, 1, 1, 1, 5, 2, 3, 2, 3, 1, 5, 5, 3],
    [0, 1, 2, 1, 1, 2, 5, 1, 2, 5, 3, 2, 5],
    [0, 2, 2, 1, 5, 1, 3, 2, 2, 1, 3, 1, 3],
    [0, 1, 1, 5, 2, 2, 3, 1, 1, 5, 5, 2, 3],
];
export function getSchoolBrightnessTable(school: BrightnessSchool = 'XD1'): number[][] {
    switch (school) {
        case 'QS': return SCHOOL_BRIGHTNESS_QS;
        case 'XD1': return SCHOOL_BRIGHTNESS_XD1;
        case 'ZZ': return SCHOOL_BRIGHTNESS_ZZ;
        case 'XD2': return SCHOOL_BRIGHTNESS_XD2;
    }
}
export const BRIGHTNESS_NUM_TO_CN: Record<number, string> = {
    1: '庙', 2: '旺', 3: '得', 4: '利', 5: '平', 6: '不', 7: '陷',
};
export const BRIGHTNESS_NUM_TO_CN_5: Record<number, string> = {
    1: '庙', 2: '旺', 3: '平', 4: '闲', 5: '陷',
};
export const BRIGHTNESS_NUM_TO_CN_BY_SCHOOL: Record<BrightnessSchool, Record<number, string>> = {
    QS: BRIGHTNESS_NUM_TO_CN, XD1: BRIGHTNESS_NUM_TO_CN,
    ZZ: BRIGHTNESS_NUM_TO_CN_5, XD2: BRIGHTNESS_NUM_TO_CN_5,
};
export function schoolBrightnessTableToIztroFormat(school: BrightnessSchool): Record<string, string[]> {
    const table = getSchoolBrightnessTable(school);
    const starIds = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];
    const result: Record<string, string[]> = {};
    for (const sid of starIds) {
        const row = table[sid];
        if (!row)
            continue;
        const name = SCHOOL_STAR_ID_TO_NAME[sid];
        if (!name)
            continue;
        result[name] = row.slice(1, 13).map((v) => BRIGHTNESS_NUM_TO_CN[v] ?? '');
    }
    return result;
}
const SCHOOL_NAME_TO_ID: Record<string, number> = {};
for (const k in SCHOOL_STAR_ID_TO_NAME)
    SCHOOL_NAME_TO_ID[SCHOOL_STAR_ID_TO_NAME[Number(k)]] = Number(k);
const SCHOOL_NAME_ALIAS: Record<string, number> = { 副截: 77, 旬空: 78 };
for (const [n, id] of Object.entries(SCHOOL_NAME_ALIAS))
    SCHOOL_NAME_TO_ID[n] = id;
const SB_BY_SCHOOL: Record<BrightnessSchool, readonly (readonly number[])[]> = {
    QS: SCHOOL_AX.SB_QS, XD1: SCHOOL_AX.SB_XD1, ZZ: SCHOOL_AX.SB_ZZ, XD2: SCHOOL_AX.SB_XD2,
};
export function schoolStarBrightness(starName: string, branchIdx: number, school: BrightnessSchool = 'QS'): string | undefined {
    const id = SCHOOL_NAME_TO_ID[starName];
    if (id == null)
        return undefined;
    const v = SB_BY_SCHOOL[school]?.[id]?.[branchIdx + 1];
    if (v == null || v === 0)
        return undefined;
    return BRIGHTNESS_NUM_TO_CN_BY_SCHOOL[school][v];
}
export const SCHOOL_CHANGSHENG_QIDIAN: number[][] = [
    [0, 0], [11, 5], [10, 6], [9, 7], [8, 8], [7, 9],
    [6, 10], [5, 11], [4, 12], [3, 1], [2, 2], [1, 3], [12, 4],
];
export const SCHOOL_HONGLUAN_TIANXI: number[][] = [
    [0, 0], [3, 11], [4, 11], [2, 4], [10, 11], [3, 11],
    [4, 11], [2, 4], [10, 11], [3, 11], [4, 11], [2, 4], [10, 11],
];
export const SCHOOL_GUCHEN_GUASU: number[][] = [
    [0, 0], [3, 11], [3, 11], [6, 2], [6, 2], [6, 2],
    [9, 5], [9, 5], [9, 5], [12, 8], [12, 8], [12, 8], [3, 11],
];
export const SCHOOL_JIEKONG_VARIANTS = {
    v1: [0, 9, 7, 5, 3, 1, 10, 8, 6, 4, 2],
    v2: [[0, 0], [9, 10], [8, 7], [5, 6], [4, 3], [1, 2], [10, 9], [7, 8], [6, 5], [3, 4], [2, 1]],
    v3: [0, 9, 7, 5, 3, 11, 10, 8, 6, 4, 12],
} as const;
export const SCHOOL_XUNKONG: number[] = [0, 3, 1, 11, 9, 7, 5, 3, 1, 11, 9, 7, 5];
export const SCHOOL_TIANYAO: number[] = [0, 11, 6, 5, 3, 8, 4, 12, 8, 3, 7, 11, 3];
export const SCHOOL_TIANWU: number[] = [0, 6, 9, 3, 12, 6, 9, 3, 12, 6, 9, 3, 12];
export const SCHOOL_JIESHEN: number[] = [0, 9, 9, 11, 11, 1, 1, 3, 3, 5, 5, 7, 7];
export const SCHOOL_FENGGAO: number[] = [0, 9, 10, 11, 6, 7, 8, 3, 4, 5, 12, 1, 2];
export const SCHOOL_POSUI: number[] = [0, 6, 2, 10, 6, 2, 10, 6, 2, 10, 6, 2, 10];
export const SCHOOL_HUAGAI: number[] = [0, 5, 2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8];
export const SCHOOL_XIANCHI: number[] = [0, 10, 7, 4, 1, 10, 7, 4, 1, 10, 7, 4, 1];
export const SCHOOL_TIANCHU: number[] = [0, 6, 7, 1, 6, 7, 9, 3, 7, 10, 12];
export const SCHOOL_LIUNIAN_SUIQIAN: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1],
    [0, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2],
    [0, 4, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3],
    [0, 5, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4],
    [0, 6, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5],
    [0, 7, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6],
    [0, 8, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7],
    [0, 9, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8],
    [0, 10, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    [0, 11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    [0, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
];
export const SCHOOL_LIUNIAN_JIANGQIAN: number[][] = [
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [0, 1, 10, 7, 4, 1, 10, 7, 4, 1, 10, 7, 4],
    [0, 2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5],
    [0, 3, 12, 9, 6, 3, 12, 9, 6, 3, 12, 9, 6],
    [0, 4, 1, 10, 7, 4, 1, 10, 7, 4, 1, 10, 7],
    [0, 5, 2, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8],
    [0, 6, 3, 12, 9, 6, 3, 12, 9, 6, 3, 12, 9],
    [0, 7, 4, 1, 10, 7, 4, 1, 10, 7, 4, 1, 10],
    [0, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5, 2, 11],
    [0, 9, 6, 3, 12, 9, 6, 3, 12, 9, 6, 3, 12],
    [0, 10, 7, 4, 1, 10, 7, 4, 1, 10, 7, 4, 1],
    [0, 11, 8, 5, 2, 11, 8, 5, 2, 11, 8, 5, 2],
    [0, 12, 9, 6, 3, 12, 9, 6, 3, 12, 9, 6, 3],
];
export function validateSchoolData(): {
    ok: boolean;
    errors: string[];
} {
    const errors: string[] = [];
    if (Object.keys(SCHOOL_MING_ZHU_BY_DIZHI).length !== 12) {
        errors.push(`MING_ZHU expected 12 entries, got ${Object.keys(SCHOOL_MING_ZHU_BY_DIZHI).length}`);
    }
    if (Object.keys(SCHOOL_SHEN_ZHU_BY_DIZHI).length !== 12) {
        errors.push(`SHEN_ZHU expected 12 entries, got ${Object.keys(SCHOOL_SHEN_ZHU_BY_DIZHI).length}`);
    }
    for (const [name, tbl] of Object.entries({
        QS: SCHOOL_BRIGHTNESS_QS,
        XD1: SCHOOL_BRIGHTNESS_XD1,
        ZZ: SCHOOL_BRIGHTNESS_ZZ,
        XD2: SCHOOL_BRIGHTNESS_XD2,
    })) {
        if (tbl.length !== 15)
            errors.push(`亮度表 ${name}: 期望 15 行（含占位），实际 ${tbl.length}`);
        if (tbl[1].length !== 13)
            errors.push(`亮度表 ${name}: 期望每行 13 列，实际 ${tbl[1].length}`);
    }
    if (SCHOOL_SIHUA_DEFAULT.length !== 11)
        errors.push(`四化表: 期望 11 行，实际 ${SCHOOL_SIHUA_DEFAULT.length}`);
    return { ok: errors.length === 0, errors };
}
