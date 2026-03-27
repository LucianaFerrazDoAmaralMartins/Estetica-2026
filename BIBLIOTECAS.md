# 📚 Integrações de Bibliotecas - Documentação

## Bibliotecas Implementadas

### 1. **Bootstrap 5.3.2**

- **CDN**: `https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/bootstrap.min.css`
- **JS**: `https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.2/bootstrap.bundle.min.js`
- **Função**: Framework CSS para criação de componentes responsivos
- **Uso no Projeto**:
  - Sistema de grid (12 colunas)
  - Cards componentes
  - Badges
  - Alerts
  - Sistema de spacing (padding, margin)
  - Utilidades responsivas (col-lg-4, col-md-6, col-sm-12)

**Estrutura Bootstrap Utilizada**:

```html
<div class="row g-4">
  <div class="col-lg-4 col-md-6 col-sm-12">
    <div class="card"></div>
  </div>
</div>
```

---

### 2. **Font Awesome 6.4.0**

- **CDN**: `https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css`
- **Função**: Biblioteca de ícones
- **Ícones Utilizados**:
  - `fas fa-syringe` - Acupuntura
  - `fas fa-hand-holding-heart` - Massagem Terapêutica
  - `fas fa-foot` - Reflexologia Podal
  - `fas fa-droplet` - Ventosaterapia
  - `fas fa-fire` - Moxabustão
  - `fas fa-spa` - Reiki
  - `fas fa-water` - Drenagem Linfática
  - `fas fa-face-smile` - Limpeza de Pele
  - `fas fa-leaf` - Aromaterapia
  - `fas fa-body` - Redução de Medidas
  - `fas fa-heart-pulse` - Estrias e Celulites
  - `fas fa-mortar-pestle` - Homeopatia

**Como Usar Novos Ícones**:

```html
<i class="fas fa-nome-do-icone"></i>
```

Veja mais em: https://fontawesome.com/icons

---

### 3. **AOS (Animate On Scroll) 2.3.4**

- **CDN**: `https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css`
- **JS**: `https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js`
- **Função**: Bibliotecaanimações ao scroll
- **Inicialização**:

```javascript
AOS.init({
  duration: 1000, // Duração em ms
  easing: "ease-in-out", // Easing
  once: true, // Animar apenas uma vez
  offset: 100, // Trigger antes do elemento aparecer
});
```

**Animações Disponíveis**:

- `fade-up` - Fade + movimento para cima
- `fade-down` - Fade + movimento para baixo
- `fade-left` - Fade + movimento para esquerda
- `fade-right` - Fade + movimento para direita
- `zoom-in` - Zoom de entrada
- `zoom-out` - Zoom de saída
- `flip-left` - Rotação para esquerda
- `flip-right` - Rotação para direita

**Atributos HTML**:

```html
<div data-aos="fade-up" data-aos-duration="1000" data-aos-delay="100">
  Conteúdo
</div>
```

**Atributos**:

- `data-aos` - Tipo de animação
- `data-aos-duration` - Duração em ms (padrão 400)
- `data-aos-delay` - Delay em ms
- `data-aos-easing` - Easing customizado
- `data-aos-offset` - Offset customizado

---

### 4. **Swiper 9.4.1** (Disponível para uso)

- **CDN**: `https://cdnjs.cloudflare.com/ajax/libs/Swiper/9.4.1/swiper-bundle.min.css`
- **JS**: `https://cdnjs.cloudflare.com/ajax/libs/Swiper/9.4.1/swiper-bundle.min.js`
- **Função**: Carousel/slider moderno
- \*_Ainda não está utilizado, mas pode ser ativado para_:
  - Criar um carrossel de depoimentos
  - Galeria de imagens
  - Slider de especialidades

**Exemplo de Uso**:

```html
<div class="swiper">
  <div class="swiper-wrapper">
    <div class="swiper-slide">Slide 1</div>
    <div class="swiper-slide">Slide 2</div>
  </div>
  <div class="swiper-pagination"></div>
  <div class="swiper-button-prev"></div>
  <div class="swiper-button-next"></div>
</div>

<script>
  const swiper = new Swiper(".swiper", {
    loop: true,
    pagination: {
      el: ".swiper-pagination",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    autoplay: {
      delay: 5000,
    },
  });
</script>
```

---

## Componentes Bootstrap Utilizados

### Cards

```html
<div class="card">
  <div class="card-img-top"></div>
  <div class="card-body">
    <h5 class="card-title">Título</h5>
    <p class="card-text">Texto</p>
  </div>
  <div class="card-footer"></div>
</div>
```

### Grid System

```html
<div class="row g-4">
  <div class="col-lg-4 col-md-6 col-sm-12"></div>
  <div class="col-lg-4 col-md-6 col-sm-12"></div>
  <div class="col-lg-4 col-md-6 col-sm-12"></div>
</div>
```

### Badges

```html
<span class="badge bg-custom">Agendar</span>
```

### Alerts

```html
<div class="alert alert-warning alert-dismissible fade show" role="alert">
  Conteúdo do alerta
  <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
</div>
```

---

## Breakpoints Responsivos (Bootstrap)

- **xs**: < 576px (smartphones)
- **sm**: ≥ 576px (tablets pequenos)
- **md**: ≥ 768px (tablets)
- **lg**: ≥ 992px (desktops pequenos)
- **xl**: ≥ 1200px (desktops)
- **xxl**: ≥ 1400px (desktops grandes)

**Exemplo**:

```html
<div class="col-lg-4 col-md-6 col-sm-12">
  <!-- 4 colunas em desktops, 6 em tablets, 12 em móvel -->
</div>
```

---

## Classes Customizadas Criadas

### `.card`

Estilização customizada dos cards com transições suaves

### `.overlay-card`

Overlay semitransparente que aparece ao hover

### `.icon-overlay`

Ícone que aparece no centro do card ao hover com animação de escala

### `.bg-custom`

Badge com cor personalizada (#832e52)

### `.shadow-lg`

Sombra padrão Bootstrap com customizações

---

## Performance e Otimizações

- ✅ CDNs otimizadas (cdnjs)
- ✅ Animações ao scroll (AOS) - carregamento lazy
- ✅ Bootstrap minificado
- ✅ Font Awesome otimizado
- ✅ CSS e JS organizados e modular

---

## Como Adicionar Mais Componentes

### Exemplo: Adicionar Tooltip do Bootstrap

```html
<button class="btn" data-bs-toggle="tooltip" title="Dica">
  Botão com Dica
</button>
```

### Exemplo: Adicionar Animação AOS

```html
<div data-aos="fade-right" data-aos-duration="1500">Conteúdo com animação</div>
```

### Exemplo: Adicionar Novo Ícone

```html
<i class="fas fa-seu-icone"></i>
```

Procurar em: https://fontawesome.com/icons

---

## Compatibilidade

- ✅ Chrome (últimas 2 versões)
- ✅ Firefox (últimas 2 versões)
- ✅ Safari (últimas 2 versões)
- ✅ Edge (últimas 2 versões)
- ✅ Mobile browsers

---

## Recursos Adicionais

- [Bootstrap Docs](https://getbootstrap.com/docs)
- [Font Awesome Icons](https://fontawesome.com/icons)
- [AOS Documentation](https://michalsnik.github.io/aos/)
- [Swiper API](https://swiperjs.com/swiper-api)

---

**Última Atualização**: 26/03/2026
