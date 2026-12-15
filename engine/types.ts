// Adapted from Renhuai123/ziwei-doushu. See LICENSE.
export interface BirthInfo {
    year: number;
    month: number;
    day: number;
    hour: number;
    gender: 'male' | 'female';
    name?: string;
    province?: string;
    city?: string;
    longitude?: number;
    origInput?: {
        year: number;
        month: number;
        day: number;
        clockHour: number;
        clockMinute: number;
    };
}
export interface LunarInfo {
    lunarYear: number;
    lunarMonth: number;
    lunarDay: number;
    yearStem: number;
    yearBranch: number;
    isLeapMonth: boolean;
    fourPillars?: [
        string,
        string,
        string,
        string
    ];
    fourPillarsLunar?: [
        string,
        string,
        string,
        string
    ];
}
export type SiHua = '禄' | '权' | '科' | '忌';
export type StarBrightness = '庙' | '旺' | '得' | '利' | '平' | '不' | '闲' | '陷' | '地';
export interface Star {
    name: string;
    type: 'major' | 'minor' | 'lucky' | 'sha';
    siHua?: SiHua;
    brightness?: 'bright' | 'normal' | 'dim';
    brightnessRaw?: StarBrightness;
}
export interface SelfSihuaMark {
    siHua: SiHua;
    starName: string;
}
export interface Palace {
    branch: number;
    stem: number;
    name: string;
    stars: Star[];
    daXianAge?: [
        number,
        number
    ];
    isCurrentDaXian?: boolean;
    isMingGong?: boolean;
    isShenGong?: boolean;
    selfSihua?: SelfSihuaMark[];
    oppositeBranch?: number;
    isEmpty?: boolean;
    borrowedFromBranch?: number;
    borrowedFromName?: string;
    borrowedStars?: string[];
}
export interface DaXianSiHua {
    stemIndex: number;
    stemName: string;
    lu: string;
    quan: string;
    ke: string;
    ji: string;
}
export interface DaXian {
    startAge: number;
    endAge: number;
    palaceBranch: number;
    palaceName: string;
    stemIndex?: number;
    stemName?: string;
    siHua?: DaXianSiHua;
}
export interface ZiweiChart {
    birthInfo: BirthInfo;
    lunarInfo: LunarInfo;
    mingGongBranch: number;
    shenGongBranch: number;
    wuxingJu: number;
    wuxingJuName: string;
    ziweiPos: number;
    palaces: Palace[];
    daXians: DaXian[];
    currentAge: number;
    currentDaXianIndex: number;
    analysisCacheProfile?: string;
    mingZhu?: string;
    shenZhu?: string;
    yinYangGender?: string;
}
