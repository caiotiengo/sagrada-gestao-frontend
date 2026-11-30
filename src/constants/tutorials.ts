// ARQUIVO GERADO por scripts/build-tutorials.mjs. Não edite à mão:
// rode `node scripts/build-tutorials.mjs [pasta-das-capturas]`.
// Sem imports de runtime: é lido também pelo sitemap.

export type TutorialPlatform = 'app' | 'web'
export type TutorialAudience = 'casa' | 'filhos'

export interface TutorialImage {
  src: string
  width: number
  height: number
}

export interface TutorialStep {
  text: string
  action: 'click' | 'type' | 'view'
  image: TutorialImage
  /** Texto digitado (action "type"). */
  typed?: string
  /** Área a tocar/clicar, em fração da imagem: [x, y, largura, altura]. */
  box?: [number, number, number, number]
}

export interface TutorialVideo extends TutorialImage {
  poster: string
}

export interface TutorialContent {
  steps: TutorialStep[]
  video?: TutorialVideo
}

export interface Tutorial {
  number: number
  slug: string
  title: string
  /** Título na versão Computador, quando muda. */
  titleWeb?: string
  summary: string
  audience: TutorialAudience
  platforms: Partial<Record<TutorialPlatform, TutorialContent>>
}

export const TUTORIALS: Tutorial[] = [
  {
    "number": 1,
    "slug": "cadastrar-casa",
    "title": "Criar a conta e cadastrar a casa",
    "summary": "Crie a conta grátis e deixe a casa pronta para usar em poucos minutos.",
    "audience": "casa",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Cadastrar minha casa, embaixo da tela de entrada",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.3184,
              0.9073,
              0.3632,
              0.032
            ]
          },
          {
            "text": "Digite seu nome completo",
            "action": "type",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "Marta Exemplo",
            "box": [
              0.0597,
              0.2597,
              0.8806,
              0.0549
            ]
          },
          {
            "text": "Preencha e-mail, celular e CPF",
            "action": "type",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "marta.tutorial@exemplo.test · (21) 98765-0000 · 529.982.247-25",
            "box": [
              0.0597,
              0.3673,
              0.8806,
              0.2689
            ]
          },
          {
            "text": "Digite o nome da sua casa",
            "action": "type",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "Casa das Águas Exemplo",
            "box": [
              0.0597,
              0.6888,
              0.8806,
              0.0549
            ]
          },
          {
            "text": "Crie uma senha com pelo menos 8 caracteres",
            "action": "type",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "••••••••••••",
            "box": [
              0.0597,
              0.7963,
              0.8806,
              0.0538
            ]
          },
          {
            "text": "Toque em Criar casa",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/06.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0597,
              0.8776,
              0.8806,
              0.0549
            ]
          },
          {
            "text": "Pronto: a casa está criada e você já entra no Início",
            "action": "view",
            "image": {
              "src": "/tutoriais/cadastrar-casa/app/07.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/cadastrar-casa/app.mp4",
          "poster": "/tutoriais/cadastrar-casa/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Criar conta da casa",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.7701,
              0.0156,
              0.1132,
              0.04
            ]
          },
          {
            "text": "Preencha seus dados e clique em Continuar",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5951,
              0.72,
              0.3097,
              0.0489
            ]
          },
          {
            "text": "Digite o nome da casa",
            "action": "type",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "Casa de Luz Exemplo",
            "box": [
              0.5951,
              0.2844,
              0.3097,
              0.04
            ]
          },
          {
            "text": "Marque os dias de gira",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.6736,
              0.5956,
              0.0743,
              0.0378
            ]
          },
          {
            "text": "Clique em Cadastrar",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/05.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.7542,
              0.7711,
              0.1507,
              0.0489
            ]
          },
          {
            "text": "Pronto, a casa foi criada. Para ver o teste grátis, clique em A casa",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/06.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.3189,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Clique em Plano e cobrança",
            "action": "click",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/07.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0229,
              0.4433,
              0.1361,
              0.04
            ]
          },
          {
            "text": "Pronto: a casa tem 14 dias grátis para testar tudo",
            "action": "view",
            "image": {
              "src": "/tutoriais/cadastrar-casa/web/08.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/cadastrar-casa/web.mp4",
          "poster": "/tutoriais/cadastrar-casa/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 2,
    "slug": "chave-pix",
    "title": "Cadastrar a chave PIX da casa",
    "summary": "Coloque a chave PIX da casa para os filhos pagarem direto para ela.",
    "audience": "casa",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Gestão, no menu de baixo",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6269,
              0.9039,
              0.1493,
              0.0595
            ]
          },
          {
            "text": "Role até o fim e toque em Chave PIX da casa",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.7815,
              0.9055,
              0.0767
            ]
          },
          {
            "text": "Toque no tipo da chave (aqui, E-mail)",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6617,
              0.2025,
              0.1766,
              0.04
            ]
          },
          {
            "text": "Digite a chave PIX da casa",
            "action": "type",
            "image": {
              "src": "/tutoriais/chave-pix/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "pix.casadasaguas@exemplo.test",
            "box": [
              0.0796,
              0.333,
              0.8383,
              0.0526
            ]
          },
          {
            "text": "Digite o nome de quem recebe (opcional)",
            "action": "type",
            "image": {
              "src": "/tutoriais/chave-pix/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "Casa das Águas Exemplo",
            "box": [
              0.0796,
              0.4245,
              0.8383,
              0.0538
            ]
          },
          {
            "text": "Toque em Salvar chave",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/app/06.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0796,
              0.516,
              0.8383,
              0.0469
            ]
          },
          {
            "text": "Pronto: veja embaixo como os filhos enxergam a chave",
            "action": "view",
            "image": {
              "src": "/tutoriais/chave-pix/app/07.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/chave-pix/app.mp4",
          "poster": "/tutoriais/chave-pix/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em A casa, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.3189,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Clique em Chave PIX",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0229,
              0.4022,
              0.1361,
              0.04
            ]
          },
          {
            "text": "Digite a chave PIX da casa",
            "action": "type",
            "image": {
              "src": "/tutoriais/chave-pix/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "tesouraria@casadeluzexemplo.org",
            "box": [
              0.3535,
              0.5656,
              0.4597,
              0.04
            ]
          },
          {
            "text": "Digite o nome de quem recebe",
            "action": "type",
            "image": {
              "src": "/tutoriais/chave-pix/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "Casa de Luz Exemplo",
            "box": [
              0.3535,
              0.6456,
              0.4597,
              0.04
            ]
          },
          {
            "text": "Clique em Salvar chave",
            "action": "click",
            "image": {
              "src": "/tutoriais/chave-pix/web/05.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.7382,
              0.7033,
              0.075,
              0.0356
            ]
          },
          {
            "text": "Pronto: os filhos já veem a chave para pagar",
            "action": "view",
            "image": {
              "src": "/tutoriais/chave-pix/web/06.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/chave-pix/web.mp4",
          "poster": "/tutoriais/chave-pix/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 3,
    "slug": "convidar-filhos",
    "title": "Convidar os filhos por link",
    "summary": "Gere o link de convite e mande no grupo. Cada um cria o próprio acesso.",
    "audience": "casa",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Gestão, no menu de baixo",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6269,
              0.9039,
              0.1493,
              0.0595
            ]
          },
          {
            "text": "Role a tela e toque em Convites",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.4199,
              0.9055,
              0.0767
            ]
          },
          {
            "text": "Toque em Novo convite",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.1625,
              0.9055,
              0.0458
            ]
          },
          {
            "text": "Toque em Membro",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.7494,
              0.9055,
              0.087
            ]
          },
          {
            "text": "Toque em Compartilhar",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.8902,
              0.4428,
              0.0469
            ]
          },
          {
            "text": "Escolha o WhatsApp e mande o link para os filhos",
            "action": "view",
            "image": {
              "src": "/tutoriais/convidar-filhos/app/06.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/convidar-filhos/app.mp4",
          "poster": "/tutoriais/convidar-filhos/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Pessoas, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.1522,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Clique em Convites",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0229,
              0.2356,
              0.1361,
              0.04
            ]
          },
          {
            "text": "Clique em Novo Convite",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.8278,
              0.0356,
              0.0889,
              0.0311
            ]
          },
          {
            "text": "Digite quantas pessoas podem usar o link",
            "action": "type",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "30",
            "box": [
              0.359,
              0.2867,
              0.2819,
              0.04
            ]
          },
          {
            "text": "Clique em Criar Convite",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/05.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5674,
              0.8956,
              0.0764,
              0.0356
            ]
          },
          {
            "text": "Clique no botão de copiar o link",
            "action": "click",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/06.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.6188,
              0.4644,
              0.0222,
              0.0356
            ]
          },
          {
            "text": "Pronto: o link foi copiado. Mande no grupo da casa",
            "action": "view",
            "image": {
              "src": "/tutoriais/convidar-filhos/web/07.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/convidar-filhos/web.mp4",
          "poster": "/tutoriais/convidar-filhos/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 4,
    "slug": "lancar-mensalidade",
    "title": "Lançar a mensalidade",
    "summary": "Lance a mensalidade de todo mundo de uma vez, sem caderno.",
    "audience": "casa",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Gestão, no menu de baixo",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6269,
              0.9039,
              0.1493,
              0.0595
            ]
          },
          {
            "text": "Toque em Receber",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.4359,
              0.9055,
              0.0767
            ]
          },
          {
            "text": "Toque em Nova mensalidade",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.1625,
              0.9055,
              0.0458
            ]
          },
          {
            "text": "Toque em Escolher membro",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.5332,
              0.9055,
              0.0515
            ]
          },
          {
            "text": "Toque no nome do filho",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.8741,
              0.9055,
              0.0629
            ]
          },
          {
            "text": "Digite o valor da mensalidade",
            "action": "type",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/06.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "80,00",
            "box": [
              0.0473,
              0.7243,
              0.9055,
              0.0538
            ]
          },
          {
            "text": "Confira o mês e o vencimento e toque em Criar mensalidade",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/07.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.8902,
              0.9055,
              0.0481
            ]
          },
          {
            "text": "Pronto: a mensalidade foi lançada e já aparece para o filho",
            "action": "view",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/app/08.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/lancar-mensalidade/app.mp4",
          "poster": "/tutoriais/lancar-mensalidade/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Dinheiro, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.1933,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Clique em Mensalidades e caixa",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0229,
              0.2356,
              0.1361,
              0.04
            ]
          },
          {
            "text": "Clique em Gerar em Lote",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.8243,
              0.2811,
              0.0924,
              0.0311
            ]
          },
          {
            "text": "Escolha o mês e o ano",
            "action": "type",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "Novembro 2026",
            "box": [
              0.3813,
              0.3944,
              0.2375,
              0.04
            ]
          },
          {
            "text": "Digite o valor da mensalidade",
            "action": "type",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/05.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "R$ 50,00",
            "box": [
              0.3813,
              0.4767,
              0.2375,
              0.04
            ]
          },
          {
            "text": "Digite a data de vencimento",
            "action": "type",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/06.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "30/11/2026",
            "box": [
              0.3813,
              0.5589,
              0.2375,
              0.04
            ]
          },
          {
            "text": "Clique em Gerar",
            "action": "click",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/07.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5806,
              0.6444,
              0.041,
              0.0356
            ]
          },
          {
            "text": "Pronto: a mensalidade foi lançada para todos os filhos",
            "action": "view",
            "image": {
              "src": "/tutoriais/lancar-mensalidade/web/08.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/lancar-mensalidade/web.mp4",
          "poster": "/tutoriais/lancar-mensalidade/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 5,
    "slug": "marcar-gira",
    "title": "Marcar a gira na agenda (e avisar todo mundo)",
    "summary": "Coloque a gira na agenda e a casa inteira recebe o aviso no celular.",
    "audience": "casa",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Gestão, no menu de baixo",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6269,
              0.9039,
              0.1493,
              0.0595
            ]
          },
          {
            "text": "Role a tela e toque em Calendário",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.6018,
              0.9055,
              0.0755
            ]
          },
          {
            "text": "Toque em Novo evento",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.1625,
              0.9055,
              0.0458
            ]
          },
          {
            "text": "Digite o nome da gira",
            "action": "type",
            "image": {
              "src": "/tutoriais/marcar-gira/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "Gira de Caboclo",
            "box": [
              0.1095,
              0.3638,
              0.7811,
              0.0561
            ]
          },
          {
            "text": "Digite a data",
            "action": "type",
            "image": {
              "src": "/tutoriais/marcar-gira/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "05/12/2026",
            "box": [
              0.1095,
              0.46,
              0.3781,
              0.0561
            ]
          },
          {
            "text": "Digite a hora",
            "action": "type",
            "image": {
              "src": "/tutoriais/marcar-gira/app/06.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "20:00",
            "box": [
              0.5124,
              0.476,
              0.3781,
              0.0561
            ]
          },
          {
            "text": "Toque em Criar evento. Os filhos recebem o aviso no celular",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/app/07.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.1095,
              0.6442,
              0.7811,
              0.0469
            ]
          },
          {
            "text": "Pronto: a gira está na agenda da casa",
            "action": "view",
            "image": {
              "src": "/tutoriais/marcar-gira/app/08.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/marcar-gira/app.mp4",
          "poster": "/tutoriais/marcar-gira/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Calendário, nas Ações Rápidas",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5035,
              0.5933,
              0.0764,
              0.1111
            ]
          },
          {
            "text": "Clique em Novo Evento",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.8313,
              0.0356,
              0.0854,
              0.0311
            ]
          },
          {
            "text": "Digite o nome da gira",
            "action": "type",
            "image": {
              "src": "/tutoriais/marcar-gira/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "Gira de Caboclo",
            "box": [
              0.3813,
              0.3511,
              0.2375,
              0.04
            ]
          },
          {
            "text": "Preencha a data e a hora e clique em Criar Evento",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5493,
              0.7078,
              0.0722,
              0.0356
            ]
          },
          {
            "text": "Agora, para avisar todo mundo, clique em Avisos",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/05.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0229,
              0.3189,
              0.1361,
              0.04
            ]
          },
          {
            "text": "Clique em Novo aviso",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/06.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.8375,
              0.0356,
              0.0792,
              0.0311
            ]
          },
          {
            "text": "Escreva o aviso e clique em Publicar",
            "action": "click",
            "image": {
              "src": "/tutoriais/marcar-gira/web/07.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.5681,
              0.73,
              0.0535,
              0.0356
            ]
          },
          {
            "text": "Pronto: a gira está na agenda e todos recebem o aviso",
            "action": "view",
            "image": {
              "src": "/tutoriais/marcar-gira/web/08.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/marcar-gira/web.mp4",
          "poster": "/tutoriais/marcar-gira/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 6,
    "slug": "baixar-app-entrar",
    "title": "Baixar o app e entrar",
    "titleWeb": "Entrar pelo site",
    "summary": "Instale o app no celular, ou entre pelo site, e acesse a sua casa.",
    "audience": "filhos",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Digite o e-mail do seu cadastro",
            "action": "type",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "pedro.tutorial@exemplo.test",
            "box": [
              0.0597,
              0.3261,
              0.8781,
              0.0538
            ]
          },
          {
            "text": "Digite sua senha",
            "action": "type",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "typed": "••••••••••••",
            "box": [
              0.0597,
              0.4256,
              0.8781,
              0.0538
            ]
          },
          {
            "text": "Toque em Entrar",
            "action": "click",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0597,
              0.5458,
              0.8781,
              0.0538
            ]
          },
          {
            "text": "Pronto: no Início você vê a próxima gira, o que deve e os avisos",
            "action": "view",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/app/04.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/baixar-app-entrar/app.mp4",
          "poster": "/tutoriais/baixar-app-entrar/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Entrar, no alto da página",
            "action": "click",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.7201,
              0.0156,
              0.0444,
              0.04
            ]
          },
          {
            "text": "Digite o seu e-mail",
            "action": "type",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "marina.tutorial@exemplo.test",
            "box": [
              0.6396,
              0.4567,
              0.2208,
              0.04
            ]
          },
          {
            "text": "Digite a sua senha",
            "action": "type",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "typed": "••••••••",
            "box": [
              0.6396,
              0.5367,
              0.2208,
              0.04
            ]
          },
          {
            "text": "Clique em Entrar",
            "action": "click",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/web/04.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.6396,
              0.63,
              0.2208,
              0.0489
            ]
          },
          {
            "text": "Pronto: você está na área do filho da casa",
            "action": "view",
            "image": {
              "src": "/tutoriais/baixar-app-entrar/web/05.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/baixar-app-entrar/web.mp4",
          "poster": "/tutoriais/baixar-app-entrar/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 7,
    "slug": "pagar-mensalidade",
    "title": "Pagar a mensalidade e mandar o comprovante",
    "summary": "Veja o que está em aberto, pague no PIX da casa e envie o comprovante.",
    "audience": "filhos",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Copiar e pague o PIX no app do seu banco",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.6716,
              0.6922,
              0.2015,
              0.0389
            ]
          },
          {
            "text": "Depois de pagar, toque em Detalhes, em O que eu devo",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.8159,
              0.4245,
              0.1393,
              0.0297
            ]
          },
          {
            "text": "Toque em Enviar comprovante",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.4188,
              0.9055,
              0.0538
            ]
          },
          {
            "text": "Toque em Escolher da galeria",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.7037,
              0.9055,
              0.0709
            ]
          },
          {
            "text": "Toque no print do comprovante",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0,
              0.2059,
              0.3284,
              0.151
            ]
          },
          {
            "text": "Toque em Enviar comprovante",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/06.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.8009,
              0.9055,
              0.0538
            ]
          },
          {
            "text": "Pronto: o app leu o comprovante e deu baixa na mensalidade",
            "action": "view",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/app/07.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/pagar-mensalidade/app.mp4",
          "poster": "/tutoriais/pagar-mensalidade/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em O que eu devo, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.2356,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Veja a mensalidade e clique em Copiar para pegar a chave PIX",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.8479,
              0.5211,
              0.0569,
              0.0311
            ]
          },
          {
            "text": "Pague no app do banco e clique em Enviar comprovante",
            "action": "click",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.2618,
              0.6311,
              0.1229,
              0.0356
            ]
          },
          {
            "text": "Pronto: o comprovante foi aceito e a mensalidade está paga",
            "action": "view",
            "image": {
              "src": "/tutoriais/pagar-mensalidade/web/04.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/pagar-mensalidade/web.mp4",
          "poster": "/tutoriais/pagar-mensalidade/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  },
  {
    "number": 8,
    "slug": "agenda-avisos",
    "title": "Ver a agenda e os avisos",
    "summary": "Confira as próximas giras, confirme presença e leia os avisos da casa.",
    "audience": "filhos",
    "platforms": {
      "app": {
        "steps": [
          {
            "text": "Toque em Agenda, no menu de baixo",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/01.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.2985,
              0.9039,
              0.1542,
              0.0595
            ]
          },
          {
            "text": "Toque em Vou para confirmar presença na gira",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/02.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.097,
              0.3066,
              0.8109,
              0.0458
            ]
          },
          {
            "text": "Toque em Início",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/03.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0498,
              0.9039,
              0.1542,
              0.0595
            ]
          },
          {
            "text": "Toque no sino, no alto da tela",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/04.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.7413,
              0.0984,
              0.0945,
              0.0435
            ]
          },
          {
            "text": "Toque no aviso para ler",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/05.webp",
              "width": 720,
              "height": 1565
            },
            "box": [
              0.0473,
              0.2231,
              0.9055,
              0.1156
            ]
          },
          {
            "text": "Pronto: o aviso da liderança aparece completo",
            "action": "view",
            "image": {
              "src": "/tutoriais/agenda-avisos/app/06.webp",
              "width": 720,
              "height": 1565
            }
          }
        ],
        "video": {
          "src": "/tutoriais/agenda-avisos/app.mp4",
          "poster": "/tutoriais/agenda-avisos/app-poster.webp",
          "width": 1080,
          "height": 1920
        }
      },
      "web": {
        "steps": [
          {
            "text": "Clique em Calendário, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/web/01.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.1933,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Veja a gira e clique em Confirmar presença",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/web/02.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.7896,
              0.3478,
              0.1153,
              0.0311
            ]
          },
          {
            "text": "Clique em Mural de avisos, no menu",
            "action": "click",
            "image": {
              "src": "/tutoriais/agenda-avisos/web/03.webp",
              "width": 1440,
              "height": 900
            },
            "box": [
              0.0069,
              0.1522,
              0.1521,
              0.04
            ]
          },
          {
            "text": "Pronto: aqui ficam os avisos da casa",
            "action": "view",
            "image": {
              "src": "/tutoriais/agenda-avisos/web/04.webp",
              "width": 1440,
              "height": 900
            }
          }
        ],
        "video": {
          "src": "/tutoriais/agenda-avisos/web.mp4",
          "poster": "/tutoriais/agenda-avisos/web-poster.webp",
          "width": 1920,
          "height": 1080
        }
      }
    }
  }
]
