import { useState, useRef, useEffect } from "react";

const LANGS = ["繁體中文", "Português", "English"];

const DEPTS = [
  "行政長官辦公室","政府總部事務局","政策研究和區域發展局","澳門基金會","新聞局","個人資料保護局",
  "公共資產監督管理局","澳門特別行政區駐北京辦事處","在台灣澳門經濟文化辦事處",
  "澳門駐里斯本經濟貿易辦事處","澳門駐布魯塞爾歐盟經濟貿易辦事處","澳門駐世界貿易組織經濟貿易辦事處",
  "人才發展委員會","行政會秘書處",
  "行政公職局","法務局","身份證明局","市政署","退休基金會","法律及司法培訓中心",
  "經濟及科技發展局","財政局","旅遊局","博彩監察協調局","勞工事務局","招商投資促進局",
  "澳門金融管理局","科學技術發展基金","統計暨普查局","消費者委員會",
  "警察總局","中華人民共和國澳門特別行政區海關","治安警察局","司法警察局","消防局",
  "懲教管理局","澳門保安部隊事務局","澳門保安部隊高等學校",
  "教育及青年發展局","文化局","體育局","衛生局","藥物監督管理局",
  "離島醫療綜合體北京協和醫院澳門醫學中心","社會工作局","社會保障基金",
  "澳門大學","澳門理工大學","澳門旅遊大學",
  "土地工務局","公共建設局","海事及水務局","環境保護局","交通事務局",
  "民航局","郵電局","房屋局","地圖繪製暨地籍局","地球物理氣象局",
  "廉政公署","審計署","立法會","檢察院","終審法院","中級法院","初級法院","行政法院",
  "社會保障基金","文化發展基金","科學技術發展基金","教育基金"
];

const labels = {
  "繁體中文": {
    title: "索取資料信件生成器",
    step1: "第一步：基本設定", step2: "第二步：申請人資料",
    step3: "第三步：索取資料說明", step4: "第四步：附件清單", step5: "生成信件",
    lang: "信件語言", type: "申請人身份", personal: "個人", company: "公司／機構",
    dept: "收件機關", deptPH: "輸入部門名稱搜尋或選擇…", deptLink: "政府部門名稱查詢",
    name: "申請人姓名", namePH: "例：何百堅",
    idNo: "身份證號碼", idPH: "例：1XXXXXXX",
    coName: "公司全名", coPH: "例：波士人力資源有限公司",
    licNo: "業務准照編號", licPH: "例：2024009",
    regNo: "商業及動產登記局編號", regPH: "例：SO103584",
    role: "申請人身份", rolePH: "法定代表人 / 授權代理人",
    caseNo: "個案／卷宗編號", casePH: "例：2025001628",
    purpose: "事由或補充說明（選填）", purposePH: "簡述索取資料之用途或背景",
    tel: "聯絡電話", telPH: "例：+853 6322 3166",
    telType: "電話持有人", self: "本人", other: "其他聯絡人",
    otherName: "其他聯絡人姓名及關係／職銜", otherPH: "例：陳大文（助理）",
    attachments: "附件（可多選）",
    att1: "身份證明文件複印本", att2: "商業登記證明文件複印本",
    att3: "授權書", att4: "其他",
    attOther: "其他附件說明", attOtherPH: "請說明",
    date: "信件日期", generate: "生成信件", copy: "複製信件",
    copied: "已複製！", reset: "重新填寫", next: "下一步", back: "上一步", required: "此欄為必填",
  },
  "Português": {
    title: "Gerador de Carta de Pedido de Acesso",
    step1: "Passo 1: Configuração", step2: "Passo 2: Dados do Requerente",
    step3: "Passo 3: Informação do Pedido", step4: "Passo 4: Lista de Anexos", step5: "Gerar Carta",
    lang: "Idioma da carta", type: "Tipo de requerente", personal: "Individual", company: "Empresa / Instituição",
    dept: "Serviço destinatário", deptPH: "Pesquisar ou seleccionar serviço…", deptLink: "Consulta de serviços públicos",
    name: "Nome do requerente", namePH: "Ex.: Ho Pak Kin",
    idNo: "N.º do BI", idPH: "Ex.: 1XXXXXXX",
    coName: "Nome completo da empresa", coPH: "Ex.: Boss Human Resources Limited",
    licNo: "N.º de licença de agência de emprego", licPH: "Ex.: 2024009",
    regNo: "N.º do Registo Comercial e de Bens Móveis", regPH: "Ex.: SO103584",
    role: "Qualidade do requerente", rolePH: "Representante Legal / Mandatário Autorizado",
    caseNo: "N.º do processo", casePH: "Ex.: 2025001628",
    purpose: "Motivo ou informação complementar (opcional)", purposePH: "Descreva brevemente a finalidade",
    tel: "Contacto telefónico", telPH: "Ex.: +853 6322 3166",
    telType: "Titular do contacto", self: "Próprio requerente", other: "Outro contacto",
    otherName: "Nome e relação / cargo do outro contacto", otherPH: "Ex.: Chan Tai Man (Assistente)",
    attachments: "Anexos (selecção múltipla)",
    att1: "Cópia do documento de identificação", att2: "Cópia da certidão de registo comercial",
    att3: "Procuração", att4: "Outros",
    attOther: "Especificar outros anexos", attOtherPH: "Especifique",
    date: "Data da carta", generate: "Gerar Carta", copy: "Copiar Carta",
    copied: "Copiado!", reset: "Recomeçar", next: "Próximo", back: "Anterior", required: "Campo obrigatório",
  },
  "English": {
    title: "Request Letter Generator",
    step1: "Step 1: Basic Settings", step2: "Step 2: Applicant Information",
    step3: "Step 3: Request Details", step4: "Step 4: Attachments", step5: "Generate Letter",
    lang: "Letter language", type: "Applicant type", personal: "Individual", company: "Company / Institution",
    dept: "Recipient department", deptPH: "Search or select department…", deptLink: "Government department directory",
    name: "Applicant name", namePH: "e.g.: Ho Pak Kin",
    idNo: "ID Card number", idPH: "e.g.: 1XXXXXXX",
    coName: "Full company name", coPH: "e.g.: Boss Human Resources Limited",
    licNo: "Employment agency licence no.", licPH: "e.g.: 2024009",
    regNo: "Commercial and Movable Property Registry no.", regPH: "e.g.: SO103584",
    role: "Applicant capacity", rolePH: "Legal Representative / Authorised Representative",
    caseNo: "Case / file number", casePH: "e.g.: 2025001628",
    purpose: "Purpose or additional information (optional)", purposePH: "Briefly describe the purpose",
    tel: "Contact number", telPH: "e.g.: +853 6322 3166",
    telType: "Contact holder", self: "Applicant personally", other: "Other contact person",
    otherName: "Name and relationship / position of other contact", otherPH: "e.g.: Chan Tai Man (Assistant)",
    attachments: "Attachments (multiple selection)",
    att1: "Copy of identity document", att2: "Copy of commercial registration certificate",
    att3: "Power of Attorney", att4: "Others",
    attOther: "Specify other attachments", attOtherPH: "Please specify",
    date: "Letter date", generate: "Generate Letter", copy: "Copy Letter",
    copied: "Copied!", reset: "Start Over", next: "Next", back: "Back", required: "This field is required",
  }
};

function generateLetter(f: typeof initialForm, uiLang: string) {
  const d = new Date(f.date);
  const day = d.getDate(), month = d.getMonth() + 1, year = d.getFullYear();
  const months_pt = ["Janeiro","Fevereiro","Março","Abril","Maio","Junho","Julho","Agosto","Setembro","Outubro","Novembro","Dezembro"];
  const months_en = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  const attList: string[] = [];
  if (f.att1) attList.push(uiLang==="繁體中文"?"身份證明文件（身份證／護照）複印本":uiLang==="Português"?"Cópia do documento de identificação (BI / Passaporte)":"Copy of identity document (ID Card / Passport)");
  if (f.att2) attList.push(uiLang==="繁體中文"?"商業登記證明文件複印本":uiLang==="Português"?"Cópia da certidão de registo comercial":"Copy of commercial registration certificate");
  if (f.att3) attList.push(uiLang==="繁體中文"?"授權書":uiLang==="Português"?"Procuração":"Power of Attorney");
  if (f.att4 && f.attOther) attList.push(f.attOther);
  const attStr = attList.map((a,i)=>`${i+1}. ${a}`).join("\n");
  const telLine = f.telType==="self"
    ?(uiLang==="繁體中文"?`${f.tel}（本人）`:uiLang==="Português"?`${f.tel} (próprio requerente)`:`${f.tel} (applicant personally)`)
    :(uiLang==="繁體中文"?`${f.tel}（其他聯絡人：${f.otherName}）`:uiLang==="Português"?`${f.tel} (outro contacto: ${f.otherName})`:`${f.tel} (other contact: ${f.otherName})`);
  const purposeLine = f.purpose?(uiLang==="繁體中文"?`\n事由：${f.purpose}\n`:uiLang==="Português"?`\nMotivo: ${f.purpose}\n`:`\nPurpose: ${f.purpose}\n`):"";
  const deptFull = `澳門特別行政區${f.dept}`;
  if (uiLang==="繁體中文") {
    const intro = f.type==="personal"
      ?`本人${f.name}，持澳門居民身份證編號${f.idNo}。`
      :`本人為${f.coName}（職業介紹所業務准照編號：${f.licNo}　商業及動產登記局編號：${f.regNo}）之${f.role}${f.name}。`;
    return `${deptFull} 台鑒\n\n${intro}\n\n根據第 57/99/M 號法令《行政程序法典》第六十四及六十五條之規定，特此向 貴局申請查閱個案編號：${f.caseNo} 之卷宗，並按本人的要求在查閱後依法提供相關資料之副本。${purposeLine}\n隨函附上聯絡電話：${telLine}，以便 貴局通知後續領取或查閱事宜。\n\n如蒙 貴局依法儘速辦理，不勝感激。\n\n順頌\n鈞安\n\n\n申請人：${f.name}\n\n_______________\n${year}年${month}月${day}日\n\n附件清單：\n${attStr}`;
  }
  if (uiLang==="Português") {
    const intro = f.type==="personal"
      ?`O(A) abaixo assinado(a), ${f.name}, titular do Bilhete de Identidade de Residente de Macau n.º ${f.idNo}, vem, nos termos dos artigos 64.º e 65.º do Decreto-Lei n.º 57/99/M, que aprova o Código do Procedimento Administrativo, requerer a consulta do processo n.º ${f.caseNo} e a obtenção de cópias dos respectivos documentos, de acordo com o pedido do requerente e nos termos legais aplicáveis.`
      :`O(A) abaixo assinado(a), ${f.name}, na qualidade de ${f.role} da empresa ${f.coName} (Licença n.º: ${f.licNo}　Registo Comercial n.º: ${f.regNo}), vem, nos termos dos artigos 64.º e 65.º do Decreto-Lei n.º 57/99/M, requerer a consulta do processo n.º ${f.caseNo} e a obtenção de cópias dos respectivos documentos, de acordo com o pedido do requerente e nos termos legais aplicáveis.`;
    return `Exmo(a). Senhor(a) Diretor(a) de\n${deptFull}\n\n${intro}\n${purposeLine}\nPara efeitos de notificação, indica-se o seguinte contacto: ${telLine}.\n\nAguardando deferimento nos termos legais, apresento os melhores cumprimentos.\n\n\nRequerente: ${f.name}\n\n_______________\nMacau, ${day} de ${months_pt[month-1]} de ${year}\n\nLista de anexos:\n${attStr}`;
  }
  const intro = f.type==="personal"
    ?`I, ${f.name}, holder of Macau Resident Identity Card No. ${f.idNo}, hereby apply, pursuant to Articles 64 and 65 of Decree-Law No. 57/99/M (Administrative Procedure Code), for access to the file under case number ${f.caseNo} and for copies of the relevant documents, in accordance with my request and applicable legislation.`
    :`I, ${f.name}, acting as ${f.role} of ${f.coName} (Licence No.: ${f.licNo}　Registry No.: ${f.regNo}), hereby apply, pursuant to Articles 64 and 65 of Decree-Law No. 57/99/M (Administrative Procedure Code), for access to the file under case number ${f.caseNo} and for copies of the relevant documents, in accordance with my request and applicable legislation.`;
  return `To the Director of\n${deptFull}\n\n${intro}\n${purposeLine}\nFor notification purposes, the following contact is provided: ${telLine}.\n\nI trust this request will be processed in accordance with the applicable legislation.\n\nYours faithfully,\n\n\nApplicant: ${f.name}\n\n_______________\n${day} ${months_en[month-1]} ${year}\n\nList of attachments:\n${attStr}`;
}

function DeptSelector({ value, onChange, placeholder, error }: { value: string; onChange: (v: string) => void; placeholder: string; error?: boolean }) {
  const [query, setQuery] = useState(value || "");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const filtered = query.length > 0
    ? DEPTS.filter(d => d.includes(query) && d !== query)
    : [];

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const select = (d: string) => { setQuery(d); onChange(d); setOpen(false); };

  return (
    <div ref={ref} className="relative">
      <input
        className={`w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${error ? "border-red-400 bg-red-50" : ""}`}
        placeholder={placeholder}
        value={query}
        onChange={e => { setQuery(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        autoComplete="off"
      />
      {open && filtered.length > 0 && (
        <ul className="absolute z-20 w-full bg-white border rounded shadow-lg mt-1 max-h-52 overflow-y-auto text-sm">
          {filtered.map(d => (
            <li key={d} className="px-3 py-2 hover:bg-blue-50 cursor-pointer" onMouseDown={() => select(d)}>
              {d}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

const initialForm = {
  lang: "繁體中文" as string, type: "personal" as string,
  dept: "", name: "", idNo: "",
  coName: "", licNo: "", regNo: "", role: "",
  caseNo: "", purpose: "",
  tel: "", telType: "self" as string, otherName: "",
  att1: true, att2: false, att3: false, att4: false, attOther: "",
  date: new Date().toISOString().split("T")[0],
};

export default function App() {
  const [uiLang, setUiLang] = useState("繁體中文");
  const L = labels[uiLang as keyof typeof labels];
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [form, setForm] = useState(initialForm);
  const [letter, setLetter] = useState("");
  const set = (k: string, v: string | boolean) => setForm(f => ({ ...f, [k]: v }));

  const validate = (s: number) => {
    const e: Record<string, boolean> = {};
    if (s===1 && !form.dept) e.dept = true;
    if (s===2) {
      if (!form.name) e.name = true;
      if (form.type==="personal" && !form.idNo) e.idNo = true;
      if (form.type==="company") { if (!form.coName) e.coName=true; if (!form.role) e.role=true; }
    }
    if (s===3) {
      if (!form.caseNo) e.caseNo=true;
      if (!form.tel) e.tel=true;
      if (form.telType==="other" && !form.otherName) e.otherName=true;
    }
    setErrors(e);
    return Object.keys(e).length===0;
  };

  const next = () => { if (validate(step)) setStep(s=>s+1); };
  const back = () => { setErrors({}); setStep(s=>s-1); };
  const generate = () => { if (!validate(4)) return; setLetter(generateLetter(form, form.lang)); setStep(5); };
  const copyLetter = () => { navigator.clipboard.writeText(letter); setCopied(true); setTimeout(()=>setCopied(false),2000); };

  const inp = "w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400";
  const err = "border-red-400 bg-red-50";
  const lbl = "block text-sm font-medium text-gray-700 mb-1";
  const fld = "mb-4";
  const steps = [L.step1, L.step2, L.step3, L.step4, L.step5];

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4">
      <div className="max-w-xl mx-auto bg-white rounded-2xl shadow-md p-6">
        <div className="flex gap-2 justify-end mb-4">
          {LANGS.map(l=>(
            <button key={l} onClick={()=>setUiLang(l)}
              className={`text-xs px-2 py-1 rounded-full border ${uiLang===l?"bg-blue-600 text-white border-blue-600":"text-gray-500 border-gray-300"}`}>{l}</button>
          ))}
        </div>
        <h1 className="text-xl font-bold text-gray-800 mb-4">{L.title}</h1>

        {step<5&&(
          <div className="flex items-center mb-6 gap-1">
            {steps.slice(0,4).map((_,i)=>(
              <div key={i} className="flex items-center flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${step>i+1?"bg-green-500 text-white":step===i+1?"bg-blue-600 text-white":"bg-gray-200 text-gray-500"}`}>{step>i+1?"✓":i+1}</div>
                {i<3&&<div className={`h-1 flex-1 mx-1 rounded ${step>i+1?"bg-green-400":"bg-gray-200"}`}/>}
              </div>
            ))}
          </div>
        )}

        {step===1&&(
          <div>
            <p className="text-sm font-semibold text-blue-700 mb-4">{L.step1}</p>
            <div className={fld}>
              <label className={lbl}>{L.lang}</label>
              <select className={inp} value={form.lang} onChange={e=>set("lang",e.target.value)}>
                {LANGS.map(l=><option key={l}>{l}</option>)}
              </select>
            </div>
            <div className={fld}>
              <label className={lbl}>{L.type}</label>
              <div className="flex gap-3">
                {["personal","company"].map(t=>(
                  <button key={t} onClick={()=>set("type",t)}
                    className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.type===t?"bg-blue-600 text-white border-blue-600":"text-gray-600 border-gray-300"}`}>
                    {t==="personal"?L.personal:L.company}
                  </button>
                ))}
              </div>
            </div>
            <div className={fld}>
              <div className="flex items-center justify-between mb-1">
                <label className={lbl} style={{margin:0}}>{L.dept}</label>
                <a href="https://www.gov.mo/zh-hant/about-government/apm/apm-entity-index/" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-blue-500 underline hover:text-blue-700">{L.deptLink}</a>
              </div>
              <DeptSelector value={form.dept} onChange={v=>set("dept",v)} placeholder={L.deptPH} error={errors.dept} />
              {errors.dept&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
            </div>
            <div className={fld}>
              <label className={lbl}>{L.date}</label>
              <input type="date" className={inp} value={form.date} onChange={e=>set("date",e.target.value)} />
            </div>
          </div>
        )}

        {step===2&&(
          <div>
            <p className="text-sm font-semibold text-blue-700 mb-4">{L.step2}</p>
            <div className={fld}>
              <label className={lbl}>{L.name}</label>
              <input className={`${inp} ${errors.name?err:""}`} placeholder={L.namePH} value={form.name} onChange={e=>set("name",e.target.value)} />
              {errors.name&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
            </div>
            {form.type==="personal"&&(
              <div className={fld}>
                <label className={lbl}>{L.idNo}</label>
                <input className={`${inp} ${errors.idNo?err:""}`} placeholder={L.idPH} value={form.idNo} onChange={e=>set("idNo",e.target.value)} />
                {errors.idNo&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
              </div>
            )}
            {form.type==="company"&&(<>
              <div className={fld}>
                <label className={lbl}>{L.coName}</label>
                <input className={`${inp} ${errors.coName?err:""}`} placeholder={L.coPH} value={form.coName} onChange={e=>set("coName",e.target.value)} />
                {errors.coName&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
              </div>
              <div className={fld}>
                <label className={lbl}>{L.licNo}</label>
                <input className={inp} placeholder={L.licPH} value={form.licNo} onChange={e=>set("licNo",e.target.value)} />
              </div>
              <div className={fld}>
                <label className={lbl}>{L.regNo}</label>
                <input className={inp} placeholder={L.regPH} value={form.regNo} onChange={e=>set("regNo",e.target.value)} />
              </div>
              <div className={fld}>
                <label className={lbl}>{L.role}</label>
                <input className={`${inp} ${errors.role?err:""}`} placeholder={L.rolePH} value={form.role} onChange={e=>set("role",e.target.value)} />
                {errors.role&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
              </div>
            </>)}
          </div>
        )}

        {step===3&&(
          <div>
            <p className="text-sm font-semibold text-blue-700 mb-4">{L.step3}</p>
            <div className={fld}>
              <label className={lbl}>{L.caseNo}</label>
              <input className={`${inp} ${errors.caseNo?err:""}`} placeholder={L.casePH} value={form.caseNo} onChange={e=>set("caseNo",e.target.value)} />
              {errors.caseNo&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
            </div>
            <div className={fld}>
              <label className={lbl}>{L.purpose}</label>
              <textarea className={`${inp} h-20 resize-none`} placeholder={L.purposePH} value={form.purpose} onChange={e=>set("purpose",e.target.value)} />
            </div>
            <div className={fld}>
              <label className={lbl}>{L.tel}</label>
              <input className={`${inp} ${errors.tel?err:""}`} placeholder={L.telPH} value={form.tel} onChange={e=>set("tel",e.target.value)} />
              {errors.tel&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
            </div>
            <div className={fld}>
              <label className={lbl}>{L.telType}</label>
              <div className="flex gap-3">
                {["self","other"].map(t=>(
                  <button key={t} onClick={()=>set("telType",t)}
                    className={`flex-1 py-2 rounded-lg border text-sm font-medium ${form.telType===t?"bg-blue-600 text-white border-blue-600":"text-gray-600 border-gray-300"}`}>
                    {t==="self"?L.self:L.other}
                  </button>
                ))}
              </div>
            </div>
            {form.telType==="other"&&(
              <div className={fld}>
                <label className={lbl}>{L.otherName}</label>
                <input className={`${inp} ${errors.otherName?err:""}`} placeholder={L.otherPH} value={form.otherName} onChange={e=>set("otherName",e.target.value)} />
                {errors.otherName&&<p className="text-red-500 text-xs mt-1">{L.required}</p>}
              </div>
            )}
          </div>
        )}

        {step===4&&(
          <div>
            <p className="text-sm font-semibold text-blue-700 mb-4">{L.step4}</p>
            <p className="text-sm text-gray-500 mb-3">{L.attachments}</p>
            {[["att1",L.att1],["att2",L.att2],["att3",L.att3],["att4",L.att4]].map(([k,lb])=>(
              <label key={k} className="flex items-center gap-2 mb-3 cursor-pointer">
                <input type="checkbox" checked={form[k as keyof typeof form] as boolean} onChange={e=>set(k,e.target.checked)} className="w-4 h-4 accent-blue-600" />
                <span className="text-sm text-gray-700">{lb}</span>
              </label>
            ))}
            {form.att4&&(
              <div className={fld}>
                <label className={lbl}>{L.attOther}</label>
                <input className={inp} placeholder={L.attOtherPH} value={form.attOther} onChange={e=>set("attOther",e.target.value)} />
              </div>
            )}
          </div>
        )}

        {step===5&&(
          <div>
            <p className="text-sm font-semibold text-green-700 mb-3">{L.step5}</p>
            <pre className="whitespace-pre-wrap text-sm bg-gray-50 border rounded-lg p-4 leading-relaxed font-sans text-gray-800 max-h-96 overflow-y-auto">{letter}</pre>
            <div className="flex gap-2 mt-4">
              <button onClick={copyLetter} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700">
                {copied?L.copied:L.copy}
              </button>
              <button onClick={()=>{setStep(1);setLetter("");setErrors({});}} className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">
                {L.reset}
              </button>
            </div>
          </div>
        )}

        {step<5&&(
          <div className="flex gap-3 mt-6">
            {step>1&&<button onClick={back} className="flex-1 border border-gray-300 text-gray-600 py-2 rounded-lg text-sm font-medium hover:bg-gray-50">{L.back}</button>}
            {step<4&&<button onClick={next} className="flex-1 bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700">{L.next}</button>}
            {step===4&&<button onClick={generate} className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-green-700">{L.generate}</button>}
          </div>
        )}
      </div>
    </div>
  );
}
