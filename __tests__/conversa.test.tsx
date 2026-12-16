import { render, screen, within } from "@testing-library/react";
import { SiteView } from "@/components/site/SiteView";
import { conteudoPadrao } from "@/lib/conteudo-padrao";
import { siteSchema, type Site } from "@/lib/schema";

const clonar = (): Site => structuredClone(conteudoPadrao);

describe("conversa do topo", () => {
  it("mostra todas as mensagens quando não há animação (sem JS / reduzir movimento)", () => {
    const site = clonar();
    site.topo.conversa = ["Olá!", "Tudo bem?"];
    render(<SiteView site={site} />);
    const topo = document.getElementById("inicio")!;
    for (const m of site.topo.conversa) expect(within(topo).getByText(m)).toBeVisible();
    expect(topo.querySelector(".msg--oculta")).toBeNull();
    expect(within(topo).getByRole("link", { name: conteudoPadrao.topo.botaoTexto })).toBeInTheDocument();
  });

  it("usa o subtítulo quando a conversa está vazia", () => {
    const site = clonar();
    site.topo.conversa = [];
    render(<SiteView site={site} />);
    expect(screen.getByText(site.topo.subtitulo)).toBeInTheDocument();
    expect(document.querySelector("#inicio .msg--ela")).toBeNull();
  });

  it("mostra a logo no cabeçalho com o nome como rótulo", () => {
    render(<SiteView site={conteudoPadrao} />);
    expect(screen.getByRole("link", { name: conteudoPadrao.info.nome })).toContainElement(document.querySelector(".logo__img"));
  });
});

describe("Sobre mim em formato de conversa", () => {
  it("cada parágrafo vira um balão quando o estilo é conversa", () => {
    const site = clonar();
    const sobre = site.secoes.find((x) => x.id === "sobre")!;
    if (sobre.tipo !== "texto") throw new Error("sobre deveria ser texto");
    sobre.estilo = "conversa";
    render(<SiteView site={site} />);
    const el = document.getElementById("sobre")!;
    expect(el.querySelectorAll(".msg--ela").length).toBe(sobre.texto.split(/\n\s*\n/).length);
  });

  it("no padrão, o Sobre mim é texto corrido em largura total", () => {
    render(<SiteView site={conteudoPadrao} />);
    const el = document.getElementById("sobre")!;
    expect(el.querySelector(".msg")).toBeNull();
    expect(el.querySelector(".texto-colunas p")).toHaveTextContent(/Sou Juliana Cerqueira/);
  });
});

describe("pergunta do visitante", () => {
  it("aparece como balão antes da seção", () => {
    const site = clonar();
    site.secoes[1].pergunta = "Como você pode me ajudar?";
    render(<SiteView site={site} />);
    const servicos = document.getElementById(site.secoes[1].id)!;
    expect(within(servicos).getByText("Como você pode me ajudar?").closest(".msg--visitante")).not.toBeNull();
  });

  it("site.json antigo, sem os campos novos, continua válido", () => {
    const antigo = JSON.parse(JSON.stringify(conteudoPadrao));
    delete antigo.topo.conversa;
    delete antigo.info.logo;
    delete antigo.info.especialidades;
    for (const s of antigo.secoes) delete s.pergunta;
    const r = siteSchema.safeParse(antigo);
    expect(r.success).toBe(true);
    expect(r.data!.topo.conversa).toEqual([]);
    expect(r.data!.secoes[0].pergunta).toBe("");
  });
});
