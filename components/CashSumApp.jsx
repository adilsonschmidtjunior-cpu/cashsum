"use client";

import React, { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ABOUT_LABELS = {
  en: "About",
  "pt-BR": "Sobre",
  "pt-PT": "Sobre",
  de: "Über",
  fr: "À propos",
  es: "Acerca de",
  it: "Chi siamo",
  nl: "Over",
};

const PRIVACY_LABELS = {
  en: "Privacy",
  "pt-BR": "Privacidade",
  "pt-PT": "Privacidade",
  de: "Datenschutz",
  fr: "Confidentialité",
  es: "Privacidad",
  it: "Privacy",
  nl: "Privacy",
};

const EURO_LANGS = [
  { slug: "eur", label: "English", abbr: "EN" },
  { slug: "euro-de", label: "Deutsch", abbr: "DE" },
  { slug: "euro-fr", label: "Français", abbr: "FR" },
  { slug: "euro-es", label: "Español", abbr: "ES" },
  { slug: "euro-it", label: "Italiano", abbr: "IT" },
  { slug: "euro-nl", label: "Nederlands", abbr: "NL" },
  { slug: "euro-pt", label: "Português", abbr: "PT" },
  { slug: "euro-el", label: "Ελληνικά", abbr: "EL" },
  { slug: "euro-fi", label: "Suomi", abbr: "FI" },
  { slug: "euro-sk", label: "Slovenčina", abbr: "SK" },
  { slug: "euro-sl", label: "Slovenščina", abbr: "SL" },
  { slug: "euro-hr", label: "Hrvatski", abbr: "HR" },
  { slug: "euro-et", label: "Eesti", abbr: "ET" },
  { slug: "euro-lv", label: "Latviešu", abbr: "LV" },
  { slug: "euro-lt", label: "Lietuvių", abbr: "LT" },
  { slug: "euro-bg", label: "Български", abbr: "BG" },
];
import { CURRENCIES } from "@/lib/currencies";

const DISPLAY_ORDER = [
  "eur", "usd", "won", "cad", "peso", "real", "rupiah", "jpy",
  "libra", "lira", "yuan", "rupee", "ngn", "php", "ars", "dong",
];

const COLORS = {
  bg: "#FFFDB4",
  card: "#FFFFFF",
  cardBorder: "#E3D9A0",
  ink: "#23003F",
  sub: "#5A3E78",
  subDim: "#8B7AA0",
  red: "#F94500",
  indigo: "#23003F",
  purple: "#BCACCE",
};

function formatMoeda(v, simbolo) {
  return `${simbolo} ${v.toLocaleString("pt-PT", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function AdSlot({ slot, format = "auto", style }) {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {}
  }, []);

  return (
    <ins
      className="adsbygoogle"
      style={{ display: "block", ...style }}
      data-ad-client="ca-pub-1120468337160701"
      data-ad-slot={slot}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}

function TotalCard({ config, total, onClear }) {
  return (
    <div
      style={{
        background: COLORS.card,
        borderRadius: 20,
        padding: "26px 28px",
        marginBottom: 20,
        border: `1.5px solid ${COLORS.cardBorder}`,
        boxShadow: "0 10px 30px rgba(35,0,63,0.10)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: 12,
      }}
    >
      <div>
        <p
          style={{
            fontFamily: "Inter, system-ui, sans-serif",
            fontSize: 13,
            color: COLORS.sub,
            margin: "0 0 6px",
            fontWeight: 700,
          }}
        >
          {config.ui.total}
        </p>
        <div
          style={{
            fontFamily: "Sora, sans-serif",
            fontSize: 46,
            fontWeight: 800,
            lineHeight: 1,
            color: COLORS.red,
          }}
        >
          {formatMoeda(total, config.simbolo)}
        </div>
      </div>
      <button
        onClick={onClear}
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontWeight: 700,
          fontSize: 13,
          padding: "10px 16px",
          borderRadius: 10,
          border: `1.5px solid ${COLORS.cardBorder}`,
          background: "#FFFFFF",
          color: COLORS.ink,
          cursor: "pointer",
        }}
      >
        {config.ui.clear}
      </button>
    </div>
  );
}

function LinhaDenominacao({ valor, simbolo, quantidade, onChange }) {
  const subtotal = valor * quantidade;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 8,
        padding: "10px 0",
        borderBottom: `1px solid ${COLORS.cardBorder}`,
      }}
    >
      <div
        style={{
          fontFamily: "Sora, sans-serif",
          fontWeight: 700,
          fontSize: 13,
          color: COLORS.ink,
          width: 64,
          flexShrink: 0,
        }}
      >
        {formatMoeda(valor, simbolo)}
      </div>
      <input
        type="number"
        min={0}
        inputMode="numeric"
        value={quantidade === 0 ? "" : quantidade}
        placeholder="0"
        onChange={(e) => onChange(parseInt(e.target.value) || 0)}
        style={{
          width: 52,
          flexShrink: 0,
          padding: "8px 6px",
          fontSize: 14,
          borderRadius: 10,
          border: `1.5px solid ${COLORS.cardBorder}`,
          background: "#FFFFFF",
          color: COLORS.ink,
          fontFamily: "Inter, system-ui, sans-serif",
          textAlign: "center",
          outline: "none",
        }}
      />
      <div
        style={{
          marginLeft: "auto",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 700,
          color: subtotal > 0 ? COLORS.red : COLORS.subDim,
          textAlign: "right",
          whiteSpace: "nowrap",
        }}
      >
        {formatMoeda(subtotal, simbolo)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Fechamento de caixa (till closing)
// Textos por idioma; idiomas sem tradução usam o inglês.
// ---------------------------------------------------------------------------
const TILL_TEXT = {
  en: { title: "Closing the till", intro: "Enter your opening float and the cash sales shown by your register to check whether the drawer balances and how much to take out.", float: "Opening float", sales: "Cash sales (register)", expected: "Expected in drawer", counted: "Counted", diff: "Difference", over: "Over", short: "Short", balanced: "Balanced", deposit: "To take out (leaves the float)", copy: "Copy summary", copied: "Copied!", whatsapp: "Send via WhatsApp", summary: "Till closing" },
  "pt-BR": { title: "Fechamento de caixa", intro: "Informe o fundo de troco e as vendas em dinheiro do sistema para ver se o caixa bateu e quanto retirar.", float: "Fundo de troco", sales: "Vendas em dinheiro (sistema)", expected: "Esperado no caixa", counted: "Contado", diff: "Diferença", over: "Sobra", short: "Falta", balanced: "Caixa bateu", deposit: "Para retirar (mantém o troco)", copy: "Copiar resumo", copied: "Copiado!", whatsapp: "Enviar pelo WhatsApp", summary: "Fechamento de caixa" },
  "pt-PT": { title: "Fecho de caixa", intro: "Indica o fundo de maneio e as vendas em numerário do sistema para ver se a caixa bate certo e quanto retirar.", float: "Fundo de maneio", sales: "Vendas em numerário (sistema)", expected: "Esperado na caixa", counted: "Contado", diff: "Diferença", over: "Sobra", short: "Falta", balanced: "Caixa certa", deposit: "A retirar (mantém o fundo)", copy: "Copiar resumo", copied: "Copiado!", whatsapp: "Enviar por WhatsApp", summary: "Fecho de caixa" },
  es: { title: "Cierre de caja", intro: "Introduce el fondo de caja y las ventas en efectivo de tu sistema para ver si la caja cuadra y cuánto retirar.", float: "Fondo de caja", sales: "Ventas en efectivo (sistema)", expected: "Esperado en caja", counted: "Contado", diff: "Diferencia", over: "Sobrante", short: "Faltante", balanced: "La caja cuadra", deposit: "A retirar (deja el fondo)", copy: "Copiar resumen", copied: "¡Copiado!", whatsapp: "Enviar por WhatsApp", summary: "Cierre de caja" },
  de: { title: "Kassenabschluss", intro: "Gib den Wechselgeldbestand und die Barumsätze laut Kasse ein, um zu prüfen, ob die Kasse stimmt und wie viel entnommen werden kann.", float: "Wechselgeld (Anfangsbestand)", sales: "Barumsätze (Kassensystem)", expected: "Soll-Bestand", counted: "Gezählt", diff: "Differenz", over: "Überschuss", short: "Fehlbetrag", balanced: "Kasse stimmt", deposit: "Zu entnehmen (Wechselgeld bleibt)", copy: "Zusammenfassung kopieren", copied: "Kopiert!", whatsapp: "Per WhatsApp senden", summary: "Kassenabschluss" },
  fr: { title: "Clôture de caisse", intro: "Saisissez le fond de caisse et les ventes en espèces indiquées par votre caisse pour vérifier si elle est juste et combien retirer.", float: "Fond de caisse", sales: "Ventes en espèces (caisse)", expected: "Attendu en caisse", counted: "Compté", diff: "Écart", over: "Excédent", short: "Manque", balanced: "Caisse juste", deposit: "À retirer (garde le fond)", copy: "Copier le résumé", copied: "Copié !", whatsapp: "Envoyer par WhatsApp", summary: "Clôture de caisse" },
  it: { title: "Chiusura di cassa", intro: "Inserisci il fondo cassa e gli incassi in contanti registrati per verificare se la cassa quadra e quanto prelevare.", float: "Fondo cassa", sales: "Incassi in contanti (registratore)", expected: "Atteso in cassa", counted: "Contato", diff: "Differenza", over: "Eccedenza", short: "Ammanco", balanced: "La cassa quadra", deposit: "Da prelevare (lascia il fondo)", copy: "Copia riepilogo", copied: "Copiato!", whatsapp: "Invia su WhatsApp", summary: "Chiusura di cassa" },
  nl: { title: "Kas afsluiten", intro: "Vul het wisselgeld en de contante omzet volgens je kassa in om te zien of de kas klopt en hoeveel je kunt afromen.", float: "Wisselgeld (begin)", sales: "Contante omzet (kassa)", expected: "Verwacht in kas", counted: "Geteld", diff: "Verschil", over: "Overschot", short: "Tekort", balanced: "Kas klopt", deposit: "Af te romen (wisselgeld blijft)", copy: "Samenvatting kopiëren", copied: "Gekopieerd!", whatsapp: "Versturen via WhatsApp", summary: "Kasafsluiting" },
  el: { title: "Κλείσιμο ταμείου", intro: "Συμπληρώστε το αρχικό ρευστό και τις πωλήσεις μετρητών της ταμειακής για να δείτε αν το ταμείο βγαίνει και πόσα να αφαιρέσετε.", float: "Αρχικό ρευστό", sales: "Πωλήσεις μετρητών (ταμειακή)", expected: "Αναμενόμενο στο ταμείο", counted: "Μετρημένο", diff: "Διαφορά", over: "Πλεόνασμα", short: "Έλλειμμα", balanced: "Το ταμείο βγαίνει", deposit: "Προς αφαίρεση (μένει το ρευστό)", copy: "Αντιγραφή σύνοψης", copied: "Αντιγράφηκε!", whatsapp: "Αποστολή μέσω WhatsApp", summary: "Κλείσιμο ταμείου" },
  fi: { title: "Kassan sulkeminen", intro: "Syötä vaihtokassa ja kassajärjestelmän käteismyynti nähdäksesi, täsmääkö kassa ja paljonko otetaan pois.", float: "Vaihtokassa", sales: "Käteismyynti (kassajärjestelmä)", expected: "Odotettu kassassa", counted: "Laskettu", diff: "Erotus", over: "Ylijäämä", short: "Vajaus", balanced: "Kassa täsmää", deposit: "Otetaan pois (vaihtokassa jää)", copy: "Kopioi yhteenveto", copied: "Kopioitu!", whatsapp: "Lähetä WhatsAppilla", summary: "Kassan sulkeminen" },
  sk: { title: "Uzávierka pokladne", intro: "Zadajte počiatočný stav a hotovostné tržby z pokladne, aby ste videli, či pokladňa sedí a koľko vybrať.", float: "Počiatočný stav (drobné)", sales: "Hotovostné tržby (pokladňa)", expected: "Očakávané v pokladni", counted: "Napočítané", diff: "Rozdiel", over: "Prebytok", short: "Manko", balanced: "Pokladňa sedí", deposit: "Na výber (drobné zostanú)", copy: "Kopírovať súhrn", copied: "Skopírované!", whatsapp: "Poslať cez WhatsApp", summary: "Uzávierka pokladne" },
  sl: { title: "Zaključek blagajne", intro: "Vnesite začetni drobiž in gotovinski promet iz blagajne, da preverite, ali se blagajna ujema in koliko vzeti ven.", float: "Začetni drobiž", sales: "Gotovinski promet (blagajna)", expected: "Pričakovano v blagajni", counted: "Prešteto", diff: "Razlika", over: "Presežek", short: "Primanjkljaj", balanced: "Blagajna se ujema", deposit: "Za dvig (drobiž ostane)", copy: "Kopiraj povzetek", copied: "Kopirano!", whatsapp: "Pošlji prek WhatsAppa", summary: "Zaključek blagajne" },
  hr: { title: "Zaključak blagajne", intro: "Unesite početni polog i gotovinski promet iz blagajne da provjerite slaže li se blagajna i koliko izdvojiti.", float: "Početni polog", sales: "Gotovinski promet (blagajna)", expected: "Očekivano u blagajni", counted: "Prebrojano", diff: "Razlika", over: "Višak", short: "Manjak", balanced: "Blagajna se slaže", deposit: "Za izdvojiti (polog ostaje)", copy: "Kopiraj sažetak", copied: "Kopirano!", whatsapp: "Pošalji WhatsAppom", summary: "Zaključak blagajne" },
  et: { title: "Kassa sulgemine", intro: "Sisesta vahetusraha ja kassasüsteemi sularahamüük, et näha, kas kassa klapib ja kui palju välja võtta.", float: "Vahetusraha", sales: "Sularahamüük (kassasüsteem)", expected: "Oodatud kassas", counted: "Loendatud", diff: "Vahe", over: "Ülejääk", short: "Puudujääk", balanced: "Kassa klapib", deposit: "Välja võtta (vahetusraha jääb)", copy: "Kopeeri kokkuvõte", copied: "Kopeeritud!", whatsapp: "Saada WhatsAppiga", summary: "Kassa sulgemine" },
  lv: { title: "Kases slēgšana", intro: "Ievadiet sākuma maiņas naudu un kases sistēmas skaidras naudas pārdošanu, lai redzētu, vai kase sakrīt un cik izņemt.", float: "Maiņas nauda", sales: "Skaidras naudas pārdošana (kase)", expected: "Gaidāms kasē", counted: "Saskaitīts", diff: "Starpība", over: "Pārpalikums", short: "Iztrūkums", balanced: "Kase sakrīt", deposit: "Izņemt (maiņas nauda paliek)", copy: "Kopēt kopsavilkumu", copied: "Nokopēts!", whatsapp: "Sūtīt ar WhatsApp", summary: "Kases slēgšana" },
  lt: { title: "Kasos uždarymas", intro: "Įveskite pradinį grąžos fondą ir kasos sistemos grynųjų pardavimus, kad pamatytumėte, ar kasa sutampa ir kiek išimti.", float: "Grąžos fondas", sales: "Grynųjų pardavimai (kasa)", expected: "Tikėtina kasoje", counted: "Suskaičiuota", diff: "Skirtumas", over: "Perteklius", short: "Trūkumas", balanced: "Kasa sutampa", deposit: "Išimti (grąža lieka)", copy: "Kopijuoti suvestinę", copied: "Nukopijuota!", whatsapp: "Siųsti per WhatsApp", summary: "Kasos uždarymas" },
  bg: { title: "Приключване на касата", intro: "Въведете началната наличност и продажбите в брой от касовия апарат, за да видите дали касата излиза и колко да изтеглите.", float: "Начална наличност", sales: "Продажби в брой (каса)", expected: "Очаквано в касата", counted: "Преброено", diff: "Разлика", over: "Излишък", short: "Липса", balanced: "Касата излиза", deposit: "За изтегляне (наличността остава)", copy: "Копирай обобщението", copied: "Копирано!", whatsapp: "Изпрати по WhatsApp", summary: "Приключване на касата" },
  ja: { title: "レジ締め", intro: "釣り銭準備金とレジの現金売上を入力すると、過不足と取り出す金額がわかります。", float: "釣り銭準備金", sales: "現金売上（レジ）", expected: "レジ内の想定額", counted: "実際の金額", diff: "過不足", over: "過剰", short: "不足", balanced: "過不足なし", deposit: "取り出す額（準備金は残す）", copy: "概要をコピー", copied: "コピーしました", whatsapp: "WhatsAppで送信", summary: "レジ締め" },
  zh: { title: "收银结算", intro: "输入备用零钱和收银系统的现金销售额，即可查看现金是否对账以及应取出多少。", float: "备用零钱", sales: "现金销售额（系统）", expected: "应有金额", counted: "实点金额", diff: "差额", over: "长款", short: "短款", balanced: "账款相符", deposit: "应取出（保留备用零钱）", copy: "复制摘要", copied: "已复制！", whatsapp: "通过 WhatsApp 发送", summary: "收银结算" },
  id: { title: "Tutup kasir", intro: "Masukkan modal awal (uang kembalian) dan penjualan tunai dari sistem kasir untuk melihat apakah kas cocok dan berapa yang disetor.", float: "Modal awal kasir", sales: "Penjualan tunai (sistem)", expected: "Seharusnya di laci", counted: "Hasil hitung", diff: "Selisih", over: "Lebih", short: "Kurang", balanced: "Kas cocok", deposit: "Untuk disetor (modal tetap)", copy: "Salin ringkasan", copied: "Tersalin!", whatsapp: "Kirim via WhatsApp", summary: "Tutup kasir" },
  ko: { title: "마감 정산", intro: "거스름돈 준비금과 POS 현금 매출을 입력하면 시재가 맞는지, 얼마를 빼야 하는지 확인할 수 있습니다.", float: "거스름돈 준비금", sales: "현금 매출 (POS)", expected: "예상 시재", counted: "실제 시재", diff: "차액", over: "과잉", short: "부족", balanced: "시재 일치", deposit: "입금할 금액 (준비금 제외)", copy: "요약 복사", copied: "복사됨!", whatsapp: "WhatsApp으로 보내기", summary: "마감 정산" },
  tr: { title: "Kasa kapanışı", intro: "Kasanın tutup tutmadığını ve ne kadar çekileceğini görmek için başlangıç bozuk parasını ve sistemdeki nakit satışları girin.", float: "Başlangıç bozuk para", sales: "Nakit satışlar (sistem)", expected: "Kasada olması gereken", counted: "Sayılan", diff: "Fark", over: "Fazla", short: "Eksik", balanced: "Kasa tuttu", deposit: "Çekilecek (bozuk para kalır)", copy: "Özeti kopyala", copied: "Kopyalandı!", whatsapp: "WhatsApp ile gönder", summary: "Kasa kapanışı" },
  vi: { title: "Kết ca thu ngân", intro: "Nhập tiền lẻ đầu ca và doanh thu tiền mặt trên máy tính tiền để xem quỹ có khớp không và cần rút bao nhiêu.", float: "Tiền lẻ đầu ca", sales: "Doanh thu tiền mặt (máy)", expected: "Số tiền phải có", counted: "Đã đếm", diff: "Chênh lệch", over: "Thừa", short: "Thiếu", balanced: "Quỹ khớp", deposit: "Cần rút (giữ lại tiền lẻ)", copy: "Sao chép tóm tắt", copied: "Đã sao chép!", whatsapp: "Gửi qua WhatsApp", summary: "Kết ca thu ngân" },
};

function parseValor(s) {
  if (!s) return 0;
  const limpo = String(s).replace(/\s/g, "").replace(/[^\d.,-]/g, "");
  // "1.234,56" ou "1,234.56" ou "12,5" — o último separador é o decimal
  const ultimo = Math.max(limpo.lastIndexOf(","), limpo.lastIndexOf("."));
  if (ultimo === -1) return parseFloat(limpo) || 0;
  const inteiro = limpo.slice(0, ultimo).replace(/[.,]/g, "");
  const decimal = limpo.slice(ultimo + 1);
  // "1.000" com 3 dígitos depois do ponto = milhar, não decimal
  if (decimal.length === 3 && !/[.,]/.test(limpo.slice(0, ultimo))) {
    return parseFloat(inteiro + decimal) || 0;
  }
  return parseFloat(`${inteiro}.${decimal}`) || 0;
}

function CampoValor({ label, value, onChange, simbolo }) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 0",
        fontFamily: "Inter, system-ui, sans-serif",
        fontSize: 14,
        color: COLORS.ink,
        fontWeight: 600,
      }}
    >
      <span style={{ flex: 1 }}>{label}</span>
      <span style={{ color: COLORS.subDim, fontWeight: 700 }}>{simbolo}</span>
      <input
        type="text"
        inputMode="decimal"
        value={value}
        placeholder="0"
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: 110,
          padding: "8px 10px",
          fontSize: 14,
          borderRadius: 10,
          border: `1.5px solid ${COLORS.cardBorder}`,
          background: "#FFFFFF",
          color: COLORS.ink,
          fontFamily: "Inter, system-ui, sans-serif",
          textAlign: "right",
          outline: "none",
        }}
      />
    </label>
  );
}

function LinhaResultado({ label, valor, cor, forte }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        gap: 10,
        padding: "8px 0",
        borderTop: `1px solid ${COLORS.cardBorder}`,
        fontFamily: "Inter, system-ui, sans-serif",
        fontSize: forte ? 16 : 14,
        fontWeight: forte ? 800 : 600,
        color: cor || COLORS.ink,
      }}
    >
      <span>{label}</span>
      <span style={{ whiteSpace: "nowrap" }}>{valor}</span>
    </div>
  );
}

function FechamentoCaixa({ slug, config, total, qtdMoedas, qtdNotas }) {
  const t = TILL_TEXT[config.lang] || TILL_TEXT.en;
  const storageKey = `cashsum-float-${slug}`;
  const [fundo, setFundo] = useState("");
  const [vendas, setVendas] = useState("");
  const [copiado, setCopiado] = useState(false);

  // O fundo de troco costuma ser fixo: lembrar o último valor neste navegador.
  useEffect(() => {
    try {
      const salvo = window.localStorage.getItem(storageKey);
      if (salvo) setFundo(salvo);
    } catch (e) {}
  }, [storageKey]);

  function mudarFundo(v) {
    setFundo(v);
    try {
      window.localStorage.setItem(storageKey, v);
    } catch (e) {}
  }

  const fundoNum = parseValor(fundo);
  const vendasNum = parseValor(vendas);
  const esperado = fundoNum + vendasNum;
  const diferenca = Math.round((total - esperado) * 100) / 100;
  const retirar = Math.max(0, total - fundoNum);
  const preenchido = fundo !== "" || vendas !== "";

  let estado = t.balanced;
  let corDif = "#1F7A3A";
  if (diferenca > 0) {
    estado = t.over;
    corDif = "#B26A00";
  } else if (diferenca < 0) {
    estado = t.short;
    corDif = COLORS.red;
  }
  const sinal = diferenca > 0 ? "+" : diferenca < 0 ? "−" : "";
  const fm = (v) => formatMoeda(v, config.simbolo);

  function montarResumo() {
    let data = "";
    try {
      data = new Date().toLocaleString(config.lang);
    } catch (e) {
      data = new Date().toLocaleString();
    }
    const linhas = [`${t.summary} — ${data}`, ""];
    const moedas = config.moedas.filter((v) => (qtdMoedas[v] || 0) > 0);
    const notas = config.notas.filter((v) => (qtdNotas[v] || 0) > 0);
    if (notas.length) {
      linhas.push(`${config.ui.notes}:`);
      notas.forEach((v) => linhas.push(`  ${qtdNotas[v]} × ${fm(v)} = ${fm(v * qtdNotas[v])}`));
    }
    if (moedas.length) {
      linhas.push(`${config.ui.coins}:`);
      moedas.forEach((v) => linhas.push(`  ${qtdMoedas[v]} × ${fm(v)} = ${fm(v * qtdMoedas[v])}`));
    }
    linhas.push("");
    linhas.push(`${t.counted}: ${fm(total)}`);
    if (preenchido) {
      linhas.push(`${t.float}: ${fm(fundoNum)}`);
      linhas.push(`${t.sales}: ${fm(vendasNum)}`);
      linhas.push(`${t.expected}: ${fm(esperado)}`);
      linhas.push(`${t.diff}: ${sinal}${fm(Math.abs(diferenca))} (${estado})`);
      linhas.push(`${t.deposit}: ${fm(retirar)}`);
    }
    linhas.push("");
    linhas.push("cashsum.app");
    return linhas.join("\n");
  }

  async function copiar() {
    const texto = montarResumo();
    let ok = false;
    try {
      await navigator.clipboard.writeText(texto);
      ok = true;
    } catch (e) {
      try {
        const ta = document.createElement("textarea");
        ta.value = texto;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch (e2) {}
    }
    if (ok) {
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2000);
    }
  }

  function whatsapp() {
    const url = `https://wa.me/?text=${encodeURIComponent(montarResumo())}`;
    window.open(url, "_blank", "noopener");
  }

  const botao = {
    fontFamily: "Inter, system-ui, sans-serif",
    fontWeight: 700,
    fontSize: 13,
    padding: "10px 16px",
    borderRadius: 10,
    cursor: "pointer",
  };

  return (
    <div
      style={{
        background: COLORS.card,
        borderRadius: 20,
        padding: 20,
        border: `1.5px solid ${COLORS.cardBorder}`,
        marginBottom: 20,
      }}
    >
      <h2
        style={{
          fontFamily: "Sora, sans-serif",
          fontSize: 17,
          fontWeight: 700,
          margin: "0 0 6px",
          color: COLORS.indigo,
        }}
      >
        🧾 {t.title}
      </h2>
      <p
        style={{
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 13,
          lineHeight: 1.5,
          color: COLORS.sub,
          margin: "0 0 8px",
        }}
      >
        {t.intro}
      </p>

      <CampoValor label={t.float} value={fundo} onChange={mudarFundo} simbolo={config.simbolo} />
      <CampoValor label={t.sales} value={vendas} onChange={setVendas} simbolo={config.simbolo} />

      <LinhaResultado label={t.expected} valor={fm(esperado)} />
      <LinhaResultado label={t.counted} valor={fm(total)} />
      {preenchido && (
        <>
          <LinhaResultado
            label={`${t.diff} · ${estado}`}
            valor={`${sinal}${fm(Math.abs(diferenca))}`}
            cor={corDif}
            forte
          />
          <LinhaResultado label={t.deposit} valor={fm(retirar)} />
        </>
      )}

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 14 }}>
        <button
          onClick={copiar}
          style={{ ...botao, border: `1.5px solid ${COLORS.cardBorder}`, background: "#FFFFFF", color: COLORS.ink }}
        >
          {copiado ? `✓ ${t.copied}` : t.copy}
        </button>
        <button
          onClick={whatsapp}
          style={{ ...botao, border: "none", background: "#1F7A3A", color: "#FFFFFF" }}
        >
          {t.whatsapp}
        </button>
      </div>
    </div>
  );
}

export default function CashSumApp({ slug }) {
  const router = useRouter();
  const config = CURRENCIES[slug];
  const [qtdNotas, setQtdNotas] = useState({});
  const [qtdMoedas, setQtdMoedas] = useState({});
  const [showAllCurrencies, setShowAllCurrencies] = useState(false);

  const totalNotas = useMemo(
    () => config.notas.reduce((acc, v) => acc + v * (qtdNotas[v] || 0), 0),
    [config, qtdNotas]
  );
  const totalMoedas = useMemo(
    () => config.moedas.reduce((acc, v) => acc + v * (qtdMoedas[v] || 0), 0),
    [config, qtdMoedas]
  );
  const total = totalNotas + totalMoedas;

  function limpar() {
    setQtdNotas({});
    setQtdMoedas({});
  }

  const visibleCurrencies = Object.entries(CURRENCIES)
    .filter(([k, m]) => !m.hidden)
    .sort((a, b) => DISPLAY_ORDER.indexOf(a[0]) - DISPLAY_ORDER.indexOf(b[0]));

  return (
    <div style={{ minHeight: "100vh", background: COLORS.bg, color: COLORS.ink }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=Inter:wght@400;500;600;700&display=swap');
        .cs-layout { position: relative; }
        .cs-main { max-width: 640px; margin: 0 auto; }
        .cs-rail { display: none; }
        .cs-cols { display: block; }
        @media (min-width: 1100px) {
          .cs-rail {
            display: block;
            position: absolute;
            top: 24px;
            left: calc(50% + 340px);
            width: 160px;
          }
        }
        @media (min-width: 640px) {
          .cs-cols { display: flex; gap: 20px; }
          .cs-cols > div { flex: 1; }
        }
      `}</style>

      {/* Header */}
      <div
        style={{
          background: COLORS.indigo,
          padding: "26px 24px 30px",
          position: "relative",
        }}
      >
        {config.simbolo === "€" && (
          <select
            value={slug}
            onChange={(e) => router.push(`/${e.target.value}`)}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              fontFamily: "Inter, system-ui, sans-serif",
              fontWeight: 700,
              fontSize: 13,
              padding: "6px 10px",
              borderRadius: 999,
              border: "none",
              background: COLORS.red,
              color: "#FFFFFF",
              cursor: "pointer",
            }}
          >
            {EURO_LANGS.map((l) => (
              <option key={l.slug} value={l.slug}>
                🌐 {l.abbr}
              </option>
            ))}
          </select>
        )}
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "Sora, sans-serif",
              fontSize: 40,
              fontWeight: 800,
              color: COLORS.bg,
              margin: 0,
              lineHeight: 1.05,
            }}
          >
            CashSum
          </h1>
          <p
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: COLORS.red,
              marginTop: 6,
              maxWidth: 440,
            }}
          >
            {config.tagline}
          </p>
          <p
            style={{
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 14,
              color: "#DCEAE0",
              marginTop: 4,
              maxWidth: 440,
            }}
          >
            {config.description}
          </p>
        </div>
      </div>

      <div className="cs-layout" style={{ maxWidth: 1000, margin: "24px auto 0", padding: "0 24px" }}>
        <div className="cs-main">
          {/* Currency selector — all currencies stay in the HTML, extras hidden via CSS until expanded */}
          <div style={{ display: "flex", gap: 8, marginBottom: 20, flexWrap: "wrap" }}>
            {visibleCurrencies.map(([k, m], idx) => {
              const active = k === slug;
              const isExtra = idx >= 8;
              return (
                <Link
                  key={k}
                  href={`/${k}`}
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontWeight: 700,
                    fontSize: 14,
                    padding: "10px 16px",
                    borderRadius: 999,
                    border: active ? "none" : `1.5px solid ${COLORS.cardBorder}`,
                    background: active ? COLORS.purple : COLORS.card,
                    color: COLORS.ink,
                    textDecoration: "none",
                    boxShadow: active ? "0 6px 16px rgba(188,172,206,0.6)" : "none",
                    display: isExtra && !showAllCurrencies ? "none" : "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <img
                    src={`https://flagcdn.com/24x18/${m.flagCode}.png`}
                    alt=""
                    width="20"
                    height="15"
                    style={{ borderRadius: 2, flexShrink: 0 }}
                  />
                  {m.nome}
                </Link>
              );
            })}
            {visibleCurrencies.length > 8 && (
              <button
                onClick={() => setShowAllCurrencies((v) => !v)}
                style={{
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  padding: "10px 16px",
                  borderRadius: 999,
                  border: `1.5px dashed ${COLORS.subDim}`,
                  background: "transparent",
                  color: COLORS.sub,
                  cursor: "pointer",
                }}
              >
                {showAllCurrencies ? "− Show less" : "+ More currencies"}
              </button>
            )}
          </div>

          {/* Total — top */}
          <TotalCard config={config} total={total} onClear={limpar} />

          {/* Coins + Notes side by side */}
          <div className="cs-cols" style={{ marginBottom: 20 }}>
            <div
              style={{
                background: COLORS.card,
                borderRadius: 20,
                padding: 18,
                border: `1.5px solid ${COLORS.cardBorder}`,
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  margin: "0 0 8px",
                  color: COLORS.indigo,
                }}
              >
                🪙 {config.ui.coins}
              </h2>
              {config.moedas.map((v) => (
                <LinhaDenominacao
                  key={v}
                  valor={v}
                  simbolo={config.simbolo}
                  quantidade={qtdMoedas[v] || 0}
                  onChange={(q) => setQtdMoedas((s) => ({ ...s, [v]: q }))}
                />
              ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: COLORS.ink,
                }}
              >
                <span>{config.ui.coinsSub}</span>
                <span>{formatMoeda(totalMoedas, config.simbolo)}</span>
              </div>
            </div>

            <div
              style={{
                background: COLORS.card,
                borderRadius: 20,
                padding: 18,
                border: `1.5px solid ${COLORS.cardBorder}`,
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: 15,
                  fontWeight: 700,
                  margin: "0 0 8px",
                  color: COLORS.indigo,
                }}
              >
                💵 {config.ui.notes}
              </h2>
              {config.notas.map((v) => (
                <LinhaDenominacao
                  key={v}
                  valor={v}
                  simbolo={config.simbolo}
                  quantidade={qtdNotas[v] || 0}
                  onChange={(q) => setQtdNotas((s) => ({ ...s, [v]: q }))}
                />
              ))}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingTop: 12,
                  fontFamily: "Inter, system-ui, sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: COLORS.ink,
                }}
              >
                <span>{config.ui.notesSub}</span>
                <span>{formatMoeda(totalNotas, config.simbolo)}</span>
              </div>
            </div>
          </div>

          {/* Total — bottom, so you don't have to scroll back up after filling everything in */}
          <TotalCard config={config} total={total} onClear={limpar} />

          <FechamentoCaixa
            slug={slug}
            config={config}
            total={total}
            qtdMoedas={qtdMoedas}
            qtdNotas={qtdNotas}
          />

          <div style={{ marginBottom: 20 }}>
            <AdSlot slot="3789125205" format="horizontal" style={{ minHeight: 90 }} />
          </div>

          {config.article && (
            <div
              style={{
                background: COLORS.card,
                borderRadius: 20,
                padding: 24,
                border: `1.5px solid ${COLORS.cardBorder}`,
                marginBottom: 20,
              }}
            >
              <h2
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  margin: "0 0 12px",
                  color: COLORS.indigo,
                }}
              >
                {config.article.heading}
              </h2>
              {config.article.paragraphs.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontFamily: "Inter, system-ui, sans-serif",
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: COLORS.sub,
                    marginBottom: 12,
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="cs-rail">
          <AdSlot slot="6415288544" style={{ minHeight: 600 }} />
        </div>
      </div>

      <div
        style={{
          textAlign: "center",
          fontFamily: "Inter, system-ui, sans-serif",
          fontSize: 12,
          color: COLORS.subDim,
          padding: "32px 0 40px",
        }}
      >
        CashSum © {new Date().getFullYear()} · {config.ui.footer}
        <div style={{ marginTop: 8 }}>
          <Link
            href="/guides"
            style={{ color: COLORS.red, fontWeight: 700, textDecoration: "underline" }}
          >
            {config.lang === "es" ? "Guías" : config.lang === "pt-BR" ? "Guias" : "Guides"}
          </Link>
          {" · "}
          <Link
            href={`/about?lang=${config.lang}&from=${slug}`}
            style={{ color: COLORS.red, fontWeight: 700, textDecoration: "underline" }}
          >
            {ABOUT_LABELS[config.lang] || "About"}
          </Link>
          {" · "}
          <Link
            href={`/faq?lang=${config.lang}&from=${slug}`}
            style={{ color: COLORS.red, fontWeight: 700, textDecoration: "underline" }}
          >
            FAQ
          </Link>
          {" · "}
          <Link
            href="/privacy"
            style={{ color: COLORS.red, fontWeight: 700, textDecoration: "underline" }}
          >
            {PRIVACY_LABELS[config.lang] || "Privacy"}
          </Link>
        </div>
      </div>
    </div>
  );
}
