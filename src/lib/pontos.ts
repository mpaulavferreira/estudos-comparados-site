// Continentes em pontos para o mapa noturno. Calculado uma vez por tamanho de mapa durante o build
// (o mesmo mapa aparece em dezenas de páginas, então guardamos o resultado).
import { geoContains, geoBounds, type GeoProjection } from 'd3-geo';

const PASSO = 8, LADO = 3.2;
const guardado = new Map<string, Map<string, string>>();

export function pontosDoMapa(W: number, H: number, proj: GeoProjection, paises: any[], daRede: Set<string>) {
  const chaveCache = `${W}x${H}`;
  if (guardado.has(chaveCache)) return guardado.get(chaveCache)!;
  const caixas = paises.map((f) => ({ f, b: geoBounds(f) }));
  const dentro = (lon: number, lat: number, b: number[][]) =>
    lat >= b[0][1] && lat <= b[1][1] && (b[0][0] <= b[1][0] ? lon >= b[0][0] && lon <= b[1][0] : lon >= b[0][0] || lon <= b[1][0]);
  const listas = new Map<string, string[]>();
  for (let y = PASSO / 2; y < H; y += PASSO) {
    const desloca = Math.round(y / PASSO - 0.5) % 2 ? PASSO / 2 : 0; // linhas alternadas, como uma colmeia
    for (let x = PASSO / 2 + desloca; x < W; x += PASSO) {
      const ll = proj.invert!([x, y]);
      if (!ll || !isFinite(ll[0])) continue;
      const achado = caixas.find(({ f, b }) => dentro(ll[0], ll[1], b) && geoContains(f, ll));
      if (!achado) continue;
      const chave = daRede.has(achado.f.id) ? achado.f.id : 'outro';
      if (!listas.has(chave)) listas.set(chave, []);
      listas.get(chave)!.push(`M${(x - LADO / 2).toFixed(1)} ${(y - LADO / 2).toFixed(1)}h${LADO}v${LADO}h-${LADO}z`);
    }
  }
  const pontos = new Map([...listas].map(([k, v]) => [k, v.join('')]));
  guardado.set(chaveCache, pontos);
  return pontos;
}
