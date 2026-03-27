# 🚀 Guia Rápido - Como Usar

## ✅ Tudo está pronto para uso!

Seu projeto agora possui:

- ✨ **Bootstrap 5** para layout
- 🎨 **Font Awesome** para ícones
- 🎬 **AOS** para animações ao scroll
- 🎠 **Swiper** para carousels (disponível)

---

## 📖 Como Usar as Bibliotecas

### 1. Adicionar Novo Card (com AOS)

```html
<div
  class="col-lg-4 col-md-6 col-sm-12"
  data-aos="fade-up"
  data-aos-delay="600"
>
  <a
    href="https://api.whatsapp.com/send?phone=..."
    class="text-decoration-none"
  >
    <div class="card cartoes h-100 shadow-lg">
      <div
        class="card-img-top position-relative overflow-hidden"
        style="background-image: url('./Imagem/NovaImagem.jpg'); 
                  background-size: cover; height: 222px;"
      >
        <div class="overlay-card"></div>
        <div class="icon-overlay">
          <i class="fas fa-nome-icone"></i>
        </div>
      </div>
      <div class="card-body">
        <h5 class="card-title">Nome do Serviço</h5>
        <p class="card-text">Descrição do serviço...</p>
      </div>
      <div class="card-footer bg-transparent border-top-0 text-center pb-3">
        <span class="badge bg-custom">Agendar</span>
      </div>
    </div>
  </a>
</div>
```

### 2. Mudar Ícone

Vá em https://fontawesome.com/icons e procure um ícone. Copie o código:

```html
<i class="fas fa-novo-icone"></i>
```

### 3. Adicionar Animação Diferente

Troque `data-aos="fade-up"` por:

- `fade-down`
- `fade-left`
- `fade-right`
- `zoom-in`
- `zoom-out`
- `flip-left`
- `flip-right`

### 4. Mudar Delay da Animação

```html
<div data-aos="fade-up" data-aos-delay="700">
  <!-- Aumentar para 700ms -->
</div>
```

---

## 🎯 Exemplo Prático: Adicionar um Card

**Passo 1**: Copie este código no HTML (dentro da seção de cards):

```html
<div
  class="col-lg-4 col-md-6 col-sm-12"
  data-aos="fade-up"
  data-aos-delay="600"
>
  <a
    href="https://api.whatsapp.com/send?phone=5511960649928&text=Quero%20agendar%20um%20*novo-servico*"
    class="text-decoration-none"
    target="_blank"
  >
    <div class="card cartoes h-100 shadow-lg">
      <div
        class="card-img-top position-relative overflow-hidden"
        style="background-image: url('./Imagem/sua-imagem.jpg'); background-size: cover; height: 222px;"
      >
        <div class="overlay-card"></div>
        <div class="icon-overlay">
          <i class="fas fa-star"></i>
        </div>
      </div>
      <div class="card-body">
        <h5 class="card-title">Novo Serviço</h5>
        <p class="card-text">Descrição do novo serviço aqui.</p>
      </div>
      <div class="card-footer bg-transparent border-top-0 text-center pb-3">
        <span class="badge bg-custom">Agendar</span>
      </div>
    </div>
  </a>
</div>
```

**Passo 2**: Adicione a imagem na pasta `./Imagem/`

**Passo 3**: Customize:

- Mude `sua-imagem.jpg` pelo nome real
- Mude `<i class="fas fa-star"></i>` pelo ícone desejado
- Altere o texto dos títulos e descrições
- Ajuste o delay (600 → 700 por exemplo)

---

## 🎨 Classes Bootstrap Úteis

| Classe        | Uso                             |
| ------------- | ------------------------------- |
| `col-lg-4`    | 4 colunas em desktop            |
| `col-md-6`    | 6 colunas em tablet             |
| `col-sm-12`   | Coluna cheia em mobile          |
| `card`        | Componente card                 |
| `card-title`  | Título do card                  |
| `card-text`   | Parágrafo do card               |
| `badge`       | Badge/etiqueta                  |
| `shadow-lg`   | Sombra grande                   |
| `h-100`       | Altura 100%                     |
| `text-center` | Texto centralizado              |
| `pb-3`        | Padding bottom                  |
| `g-4`         | Gap de 4 unidades entre colunas |

---

## 🚀 Como Testar Localmente

1. Abra `index.html` em seu navegador
2. Veja as animações ao fazer scroll
3. Passe o mouse nos cards para ver overlay e ícones
4. Clique em um card para abrir o WhatsApp

---

## 🔧 Troubleshooting

### Cards não estão aparecendo com animação?

- Verifique se `data-aos` está correto
- Confirme que AOS está sendo carregado (veja no console do browser)

### Ícones não aparecem?

- Verifique o nome do ícone em https://fontawesome.com
- Confirme que Font Awesome CSS está carregado

### Layout quebrado no mobile?

- Verifique se tem `col-sm-12` ou `col-md-6`
- Teste em DevTools do browser

---

## 📚 Documentação Adicional

Veja os arquivos:

- `MELHORIAS.md` - Todas as melhorias aplicadas
- `BIBLIOTECAS.md` - Documentação completa das bibliotecas
- `BIBLIOTECAS_RESUMO.md` - Resumo rápido

---

## 💡 Dicas

1. **AOS não ativa?** → Adicione `data-aos="fade-up"` ao elemento
2. **Quer mais spacing?** → Use `g-5` em vez de `g-4` no `.row`
3. **Quer menos delay?** → Reduza o valor de `data-aos-delay`
4. **Quer mudar cores?** → Edite as variáveis no CSS ou use `bg-custom`

---

✨ **Pronto para começar!**
