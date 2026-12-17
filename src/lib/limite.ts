const JANELA_MS = 15 * 60 * 1000;
const MAXIMO_POR_IP = 5;
const MAXIMO_GERAL = 50;
const GERAL = "*";

type Contagem = { total: number; expira: number };
const tentativas = new Map<string, Contagem>();

function atual(chave: string, agora: number): Contagem {
  const c = tentativas.get(chave);
  if (c && c.expira > agora) return c;
  const nova = { total: 0, expira: agora + JANELA_MS };
  tentativas.set(chave, nova);
  return nova;
}

/**
 * Conta a tentativa antes de conferir a senha, para que requisições em paralelo
 * não passem juntas. O limite geral cobre quem forja ou troca de IP.
 * Vale por processo: reiniciar o servidor zera as contagens.
 */
export function registrarTentativa(ip: string, agora = Date.now()): boolean {
  for (const [chave, c] of tentativas) if (c.expira <= agora) tentativas.delete(chave);

  const doIp = atual(ip, agora);
  if (doIp.total >= MAXIMO_POR_IP) return false;
  const geral = atual(GERAL, agora);
  if (geral.total >= MAXIMO_GERAL) return false;
  doIp.total++;
  geral.total++;
  return true;
}

/** Login correto: zera o IP e devolve a tentativa ao limite geral. */
export function liberarTentativas(ip: string): void {
  tentativas.delete(ip);
  const geral = tentativas.get(GERAL);
  if (geral && geral.total > 0) geral.total--;
}

export function zerarLimites(): void {
  tentativas.clear();
}
