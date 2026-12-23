export const encartes = [
  {
    "id": "natal-2026-12-23-1",
    "titulo": "Natal de Ofertas — 23 e 24 de dezembro — página 1",
    "imagem": "assets/encartes/natal-2026-12-23-1.jpg",
    "inicio": "2026-12-23T00:00:00-03:00",
    "fim": "2026-12-25T00:00:00-03:00"
  },
  {
    "id": "natal-2026-12-23-2",
    "titulo": "Natal de Ofertas — 23 e 24 de dezembro — página 2",
    "imagem": "assets/encartes/natal-2026-12-23-2.jpg",
    "inicio": "2026-12-23T00:00:00-03:00",
    "fim": "2026-12-25T00:00:00-03:00"
  },
  {
    "id": "quarta-2026-12-16",
    "titulo": "Quarta-feira da Economia — ofertas para 16 de dezembro",
    "imagem": "assets/encartes/quarta-2026-12-16.jpg",
    "inicio": "2026-12-15T00:00:00-03:00",
    "fim": "2026-12-17T00:00:00-03:00"
  },
  {
    "id": "quarta-2026-12-09",
    "titulo": "Quarta-feira da Economia — ofertas para 9 de dezembro",
    "imagem": "assets/encartes/quarta-2026-12-09.jpg",
    "inicio": "2026-12-08T00:00:00-03:00",
    "fim": "2026-12-10T00:00:00-03:00"
  },
  {
    "id": "dia-d-2026-12-02-1",
    "titulo": "Dia D — ofertas para 02 de dezembro — página 1",
    "imagem": "assets/encartes/dia-d-2026-12-02-1.jpg",
    "inicio": "2026-12-01T00:00:00-03:00",
    "fim": "2026-12-03T00:00:00-03:00"
  },
  {
    "id": "dia-d-2026-12-02-2",
    "titulo": "Dia D — ofertas para 02 de dezembro — página 2",
    "imagem": "assets/encartes/dia-d-2026-12-02-2.jpg",
    "inicio": "2026-12-01T00:00:00-03:00",
    "fim": "2026-12-03T00:00:00-03:00"
  },
  {
    "id": "dia-d-2026-12-02-3",
    "titulo": "Dia D — ofertas para 02 de dezembro — página 3",
    "imagem": "assets/encartes/dia-d-2026-12-02-3.jpg",
    "inicio": "2026-12-01T00:00:00-03:00",
    "fim": "2026-12-03T00:00:00-03:00"
  },
  {
    "id": "dia-d-2026-12-02-4",
    "titulo": "Dia D — ofertas para 02 de dezembro — página 4",
    "imagem": "assets/encartes/dia-d-2026-12-02-4.jpg",
    "inicio": "2026-12-01T00:00:00-03:00",
    "fim": "2026-12-03T00:00:00-03:00"
  }
];

export function encarteAtivo(encarte, agora = Date.now()) {
  const inicio = Date.parse(encarte.inicio);
  const fim = Date.parse(encarte.fim);
  return Number.isFinite(inicio) && Number.isFinite(fim)
    && inicio < fim && agora >= inicio && agora < fim;
}
