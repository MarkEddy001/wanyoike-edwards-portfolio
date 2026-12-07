import type { Locale } from "./LanguageProvider";

type ControlsCopy = {
  quickControls:string; theme:string; systemTheme:string; lightTheme:string; darkTheme:string;
  replay:string; replayCount:string; graduated:string; ongoing:string; monthAbbr:string; yearAbbr:string;
};

const en:ControlsCopy={quickControls:"Quick page controls",theme:"Theme",systemTheme:"System theme",lightTheme:"Light theme",darkTheme:"Dark theme",replay:"Replay ↻",replayCount:"Replay count-up for",graduated:"Graduated",ongoing:"Ongoing",monthAbbr:"mo",yearAbbr:"yr"};
const translations:Partial<Record<Locale,ControlsCopy>>={
"zh-CN":{quickControls:"页面快捷控件",theme:"主题",systemTheme:"跟随系统",lightTheme:"浅色主题",darkTheme:"深色主题",replay:"重播 ↻",replayCount:"重新播放计数动画：",graduated:"已毕业",ongoing:"进行中",monthAbbr:"个月",yearAbbr:"年"},
ja:{quickControls:"ページ操作",theme:"テーマ",systemTheme:"システム設定",lightTheme:"ライトテーマ",darkTheme:"ダークテーマ",replay:"再生 ↻",replayCount:"カウントアップを再生：",graduated:"修了",ongoing:"継続中",monthAbbr:"か月",yearAbbr:"年"},
ar:{quickControls:"عناصر التحكم السريعة بالصفحة",theme:"المظهر",systemTheme:"مظهر النظام",lightTheme:"المظهر الفاتح",darkTheme:"المظهر الداكن",replay:"إعادة التشغيل ↻",replayCount:"إعادة تشغيل العدّ لـ",graduated:"تخرج",ongoing:"مستمر",monthAbbr:"شهر",yearAbbr:"سنة"},
es:{quickControls:"Controles rápidos de página",theme:"Tema",systemTheme:"Tema del sistema",lightTheme:"Tema claro",darkTheme:"Tema oscuro",replay:"Repetir ↻",replayCount:"Repetir el contador de",graduated:"Graduado",ongoing:"En curso",monthAbbr:"mes",yearAbbr:"año"},
fr:{quickControls:"Commandes rapides de la page",theme:"Thème",systemTheme:"Thème du système",lightTheme:"Thème clair",darkTheme:"Thème sombre",replay:"Rejouer ↻",replayCount:"Relancer le compteur pour",graduated:"Diplômé",ongoing:"En cours",monthAbbr:"mois",yearAbbr:"an"},
pt:{quickControls:"Controlos rápidos da página",theme:"Tema",systemTheme:"Tema do sistema",lightTheme:"Tema claro",darkTheme:"Tema escuro",replay:"Repetir ↻",replayCount:"Repetir a contagem de",graduated:"Concluído",ongoing:"Em curso",monthAbbr:"mês",yearAbbr:"ano"},
ko:{quickControls:"빠른 페이지 제어",theme:"테마",systemTheme:"시스템 테마",lightTheme:"라이트 테마",darkTheme:"다크 테마",replay:"다시 재생 ↻",replayCount:"카운트업 다시 재생:",graduated:"졸업",ongoing:"진행 중",monthAbbr:"개월",yearAbbr:"년"},
de:{quickControls:"Schnellsteuerung der Seite",theme:"Design",systemTheme:"Systemdesign",lightTheme:"Helles Design",darkTheme:"Dunkles Design",replay:"Wiederholen ↻",replayCount:"Zähler erneut abspielen für",graduated:"Abgeschlossen",ongoing:"Laufend",monthAbbr:"Mon.",yearAbbr:"J."},
hi:{quickControls:"त्वरित पेज नियंत्रण",theme:"थीम",systemTheme:"सिस्टम थीम",lightTheme:"लाइट थीम",darkTheme:"डार्क थीम",replay:"फिर चलाएँ ↻",replayCount:"काउंट-अप फिर चलाएँ:",graduated:"स्नातक",ongoing:"जारी",monthAbbr:"माह",yearAbbr:"वर्ष"},
it:{quickControls:"Controlli rapidi della pagina",theme:"Tema",systemTheme:"Tema di sistema",lightTheme:"Tema chiaro",darkTheme:"Tema scuro",replay:"Ripeti ↻",replayCount:"Ripeti il conteggio per",graduated:"Diplomato",ongoing:"In corso",monthAbbr:"mesi",yearAbbr:"anni"}
};
export function getHomeControlsCopy(locale:Locale):ControlsCopy{return translations[locale]??en;}
