# MAGOYA RESTAURANT — BRIEF DE REWORK COMPLETO (para Claude Code)

> Reconstrucción total del sitio de **Magoya**, restaurante japonés en Chester, NY.
> Sitio estático multi-página, sin build step, listo para subir por FTP a Hostinger.
> Estética: **Editorial Dark Warm**, cinematográfica. Hero de video full-screen +
> storytelling por scroll con GSAP. Todo el copy de la página EN INGLÉS (el
> restaurante está en NY). Este archivo es la fuente de verdad: seguilo al pie.

---

## 0. CÓMO USAR ESTE BRIEF
- Construir TODO lo descrito en la sección 3 (estructura de archivos).
- El contenido real (NAP, horarios, menú completo) está en la sección 8. NO inventar
  platos ni precios: usar los de acá.
- Las fotos son placeholders de Unsplash (sushi/sashimi/interior japonés oscuro y
  cálido) hasta que el cliente pase las reales. Al final, listar qué fotos faltan y
  dónde va cada una.
- El video de sushi provisto va en `/assets/video/hero.mp4` (recortar watermark "AI").

---

## 1. OBJETIVO Y ALCANCE
Sitio multi-página con estas 7 páginas:
- `index.html` — Home (hero video + narrativa scroll)
- `menu.html` — Menú completo (todas las categorías)
- `about.html` — Chef Kenny + filosofía
- `todays-special.html` — Especiales (editable a mano por el cliente)
- `gallery.html` — Galería de fotos
- `catering.html` — Catering / off-premises
- `contact.html` — Contacto + mapa + horarios + form

NO incluir Franchise ni News & Events (contenido muerto de 2014/2020).

---

## 2. STACK TÉCNICO
- HTML5 semántico + CSS vanilla (variables CSS) + JS vanilla (ES modules).
- GSAP 3 + ScrollTrigger (CDN).
- Lenis smooth scroll (CDN).
- Lucide icons (CDN web).
- Fuentes Google: **Cormorant Garamond** (300–600) para display/títulos +
  **Inter** (300–600) para UI y cuerpo. `preconnect` a fonts.
- Sin frameworks CSS pesados. Liquid-glass y animaciones en CSS propio.
- Rutas relativas (que abra con doble click y funcione en Hostinger sin config).

---

## 3. ESTRUCTURA DE ARCHIVOS
```
/index.html
/menu.html
/about.html
/todays-special.html
/gallery.html
/catering.html
/contact.html
/robots.txt
/sitemap.xml
/assets/css/style.css          (sistema de diseño global + componentes)
/assets/js/lib/                 (lenis, gsap, scrolltrigger si se vendorizan; o CDN)
/assets/js/main.js             (init Lenis + GSAP + navbar + mobile menu, en TODAS las páginas)
/assets/js/home.js             (animaciones específicas del home: hero + story-scroll)
/assets/js/menu.js             (scroll-spy de categorías del menú)
/assets/video/hero.mp4         (video de sushi provisto — recortar watermark AI)
/assets/img/poster.jpg         (frame del video: poster + fallback mobile)
/assets/img/... (placeholders Unsplash)
/assets/favicon/...            (generar favicon simple con la "M")
```
Poster desde el video: `ffmpeg -i hero.mp4 -vf "crop=in_w:in_h-40:0:40" -frames:v 1 poster.jpg`

---

## 4. SISTEMA DE DISEÑO

### Paleta (derivada del video: vela cálida, mármol oscuro, madera)
```css
--bg:        #0b0908;  /* carbón cálido casi negro */
--bg-2:      #16110d;
--surface:   #1e1712;
--text:      #f4ede3;  /* blanco cálido */
--muted:     #a89a88;  /* gris cálido, subtítulos */
--amber:     #c9852f;  /* ámbar de la vela — acento principal */
--amber-2:   #e0a24a;
--accent-red:#8a2b22;  /* rojo atún/soja, uso muy puntual */
--hairline:  rgba(201,133,47,0.18);
```
Fondo base warm-black. Único elemento en color sólido llamativo = botón CTA
primario (blanco cálido `--text`, texto `--bg`). Todo lo demás: glass o texto.

### Tipografía
- Títulos: Cormorant Garamond. Grandes, `letter-spacing:-0.02em`, `line-height:0.95`.
  Usar itálica para acentos (ej. "where East meets West").
- Cuerpo/UI: Inter. `line-height:1.6`, `--muted` para secundario.
- Escala fluida con `clamp()`. Hero title hasta ~`clamp(2.5rem, 7vw, 6.5rem)`.

### Espaciado y reglas
- Espaciado editorial generoso, mucho aire, hairlines finas (`--hairline`).
- Grillas asimétricas, no columnas idénticas.

### REGLAS ANTI-AI-LOOK (no negociables)
- CERO emojis en la UI.
- CERO grillas de "cards" idénticas con íconos redonditos.
- CERO hero centrado por defecto — el contenido del hero va abajo-izquierda.
- CERO paleta genérica azul/violeta SaaS — solo warm dark ámbar/carbón.
- Jerarquía tipográfica real (contraste serif display vs sans UI).
- Íconos Lucide finos y sobrios, tamaño chico, color `--amber`, solo donde suman.

---

## 5. COMPONENTES GLOBALES (idénticos en todas las páginas)

### 5.1 Navbar (z-50)
- `justify-between`, padding `px 4→12 / py 4→6`.
- Izquierda: logo texto "MAGOYA" en Cormorant, `letter-spacing:0.15em`.
- Centro (solo ≥lg): links → About · Menu · Today's Special · Gallery · Catering ·
  Contact. `text-sm`, hover color `--amber`, transición suave.
- Derecha (≥sm): botón "Reserve" pill liquid-glass + círculo liquid-glass con
  Lucide MapPin (link a Google Maps).
- Hamburguesa (<lg): círculo liquid-glass, transición animada Menu↔X
  (rotate-180 + opacity + scale, 500ms ease-out).
- En el home la navbar arranca transparente sobre el video; en el resto de páginas
  va con fondo `rgba(11,9,8,.85)` + `backdrop-filter:blur(10px)` y hairline inferior.
- Marcar el link activo de la página actual (subrayado amber).

### 5.2 Mobile menu (<lg)
- Dropdown absoluto bajo la navbar (`top ~72px`), z-40.
- Abre: `translate-y-0 / opacity-100`. Cierra: `-translate-y-4 / opacity-0 /
  pointer-events-none`, 500ms.
- Fondo `rgba(11,9,8,.96)` + blur, hairline arriba/abajo.
- 6 links en columna con stagger (translate-x, 50ms c/u).
- <sm: sumar botón "Reserve" + "Directions" abajo con border-top.

### 5.3 Clase `.liquid-glass` (CSS exacto)
```css
.liquid-glass{
  background: rgba(255,255,255,0.01);
  background-blend-mode: luminosity;
  backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
  border: none; box-shadow: inset 0 1px 1px rgba(255,255,255,0.1);
  position: relative; overflow: hidden;
}
.liquid-glass::before{
  content:""; position:absolute; inset:0; border-radius:inherit; padding:1.4px;
  background: linear-gradient(180deg,
    rgba(255,255,255,.45) 0%, rgba(255,255,255,.15) 20%,
    rgba(255,255,255,0) 40%, rgba(255,255,255,0) 60%,
    rgba(255,255,255,.15) 80%, rgba(255,255,255,.45) 100%);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude; pointer-events:none;
}
```

### 5.4 Animación `blur-fade-up`
```css
@keyframes blurFadeUp{
  from{opacity:0; filter:blur(20px); transform:translateY(40px);}
  to  {opacity:1; filter:blur(0);    transform:translateY(0);}
}
.animate-blur-fade-up{opacity:0; animation:blurFadeUp 1s ease-out forwards;}
```
- En el hero: disparar al cargar, con `animation-delay` inline escalonado.
- En el resto: disparar cuando el elemento entra al viewport (ScrollTrigger batch o
  IntersectionObserver). Respetar `prefers-reduced-motion` (mostrar sin animar).

### 5.5 Init global (`main.js`)
- Lenis smooth scroll + `lenis.on('scroll', ScrollTrigger.update)` +
  `gsap.ticker.add(t=>lenis.raf(t*1000))` + `gsap.ticker.lagSmoothing(0)`.
- Registrar ScrollTrigger. Cleanup correcto.
- Toggle navbar/mobile-menu. Scroll suave en anclas.
- Si `prefers-reduced-motion: reduce` → NO instanciar Lenis, sin pin ni rotaciones.

### 5.6 Footer (todas las páginas)
- Logo "MAGOYA" serif + tagline corta.
- Columnas: navegación (las 6 páginas), NAP (dirección, tel, fax), horarios resumidos.
- Redes: placeholders (Facebook, Instagram, Yelp).
- Hairline top amber. `© 2025 Magoya. All rights reserved.`
- Warm dark, minimalista.

---

## 6. ANIMACIONES DE SCROLL

### 6.1 Story-scroll (secciones que rotan y se pinnean) — home y about
Técnica GSAP en vanilla:
- Contenedor `<main>` con varias `<section data-flow-section>` apiladas
  (`min-h-screen`, `overflow-hidden`). Cada una tiene un inner `.flow-inner`
  (`flex-col justify-between`, padding `px-[4vw]`, `transform-origin:bottom left`,
  `will-change:transform`).
- Por cada section (índice i):
  - `gsap.set(section,{zIndex:i+1})`.
  - Si i>0: inner arranca en `rotation:30` (origin bottom left) → anima a `0` con
    `scrollTrigger:{trigger:section, start:"top bottom", end:"top 25%", scrub:true}`.
  - Si i<última: `ScrollTrigger.create({trigger:section, start:"bottom bottom",
    end:"bottom top", pin:true, pinSpacing:false})`.
  - `ScrollTrigger.refresh()` al final.
- `prefers-reduced-motion` → secciones normales apiladas, sin rotación ni pin.
- Re-piel a paleta warm dark (NO naranja/azul). Títulos display gigantes
  (`clamp(3.5rem,12vw,14rem)`), labels chicos en mayúscula, hairlines entre bloques.

### 6.2 Parallax liviano — signature dishes / imágenes
NO usar parallax por capas (no hay assets recortados). En su lugar: fotos grandes con
`gsap.to(img,{yPercent:±10, ease:"none", scrollTrigger:{scrub:true}})`. Sutil.

### 6.3 Galería strip — home
Tira horizontal de fotos con scroll horizontal ligado al vertical
(`gsap x + ScrollTrigger`) o marquee lento. En `gallery.html` es grid completo.

---

## 7. PÁGINAS

### 7.1 `index.html` (HOME)
**A) HERO** — full viewport (`100svh`), sin scroll interno.
- Video fondo: `<video>` fixed z-0 `object-cover` w/h 100%, `autoplay muted loop
  playsinline preload="metadata" poster="assets/img/poster.jpg"`.
  En <640px o `prefers-reduced-motion`/`prefers-reduced-data` → ocultar video, mostrar
  solo el poster como background (ahorro de datos).
- Overlay blur inferior (SIN gradiente oscuro): div fixed z-1 pointer-events-none,
  `backdrop-filter:blur(20px)` + `mask-image:linear-gradient(to top, black 0%,
  transparent 45%)` (con `-webkit-`). Solo blur; legibilidad con blur + leve
  text-shadow.
- Navbar (5.1) transparente sobre el video.
- Contenido anclado abajo-izquierda (`flex-1 justify-end`, `px 4→12 pb 8→16`, z-10):
  - Fila metadata (blur-fade-up 300ms), íconos Lucide en amber:
    · MapPin + "Chester, NY"
    · UtensilsCrossed + "Sushi · Sashimi · Japanese Kitchen"
    · ChefHat + "Chef Kenny · 25+ years"
  - Título (serif, blur-fade-up 400ms):
    "The art of Japanese dining," / *"where East meets West."* (2ª línea itálica amber-2)
  - Descripción (`--muted`, max-w-2xl, blur-fade-up 500ms):
    "Hand-crafted sushi, sashimi and Japanese entrées from Chef Kenny — twenty-five
    years of fusing Eastern tradition with Western technique in the heart of the
    Hudson Valley."
  - CTAs: "View Menu" (sólido, → menu.html, blur-fade-up 600ms) +
    "Reserve a Table" (liquid-glass, blur-fade-up 700ms — ver 7.8 CTAs).
  - Derecha/abajo: indicador "Scroll to explore" + Lucide ChevronDown con bounce sutil
    (blur-fade-up 800ms).

**B) STORY-SCROLL (6.1)** — 3 beats:
- A · fondo `--bg`: label "01 — The chef" · título "Kenny." · párrafo:
  "Twenty-five years behind the counter. Chef and owner Kenny built Magoya on a single
  belief — that Japanese cooking is a craft, not a formula. Every cut, every grain of
  rice, every plate leaves his hands with intention."
- B · fondo `--surface`: label "02 — The philosophy" · título "East meets West." ·
  párrafo: "Eastern tradition, Western technique. Magoya's kitchen borrows from both
  worlds to create dishes you won't find anywhere else in the valley." + fila de 3
  (solo tipografía + hairline, sin cards ni íconos):
  "Sushi & Sashimi" / "The freshest cuts, cut to order." —
  "Robata & Teriyaki" / "Fire, smoke, and Western flavor." —
  "Signature Rolls" / "Kenny's own East–West creations."
- C · fondo `--bg-2` (foto de plato a sangre detrás con blur inferior):
  label "03 — The table" · título "Come hungry." · párrafo:
  "Dine in, order takeout, or bring Magoya to your next event. We're at 41 Brookside
  Ave, Chester NY — open for lunch and dinner." + CTA "See the full menu" (→menu.html)
  + "Get directions" (Maps).

**C) SIGNATURE DISHES** — grid editorial asimétrico + parallax liviano (6.2). 6 platos
estrella con foto, nombre serif, 1 línea, precio:
- Magoya Roll $14.95 — "Our namesake: yellowtail, salmon, crab, avocado & house sauce."
- Chester Roll $15.95 — "Real crab, masago, spicy mayo, topped with tempura flake."
- Dragon Roll $13.95 — "Crab, avocado, cucumber, crowned with eel."
- Spider Roll $13.95 — "Whole soft-shell crab, masago, cucumber, avocado."
- Hwe Dup-Bap $22.95 — "Fresh sashimi & vegetables over rice, special sauce."
- Tuna Lover $32.95 — "Tuna sushi, sashimi and a spicy tuna roll for the purist."
CTA al final: "Explore the full menu" → menu.html.

**D) GALLERY STRIP (6.3)** → link a gallery.html.

**E) LOCATION TEASER** — dirección + horarios resumidos + "Get directions" + tel.

**F) FOOTER (5.6).**

### 7.2 `menu.html` (MENÚ COMPLETO)
- Header chico de página (título "Menu" serif + bajada) sobre `--bg`.
- **Nav de categorías sticky** (chips liquid-glass o texto con hairline) con
  **scroll-spy** (`menu.js`): resalta la categoría visible. En mobile scroll horizontal.
- Secciones = las categorías de la sección 8.2, en orden. Cada ítem:
  nombre (Inter medium) · precio (tabular, alineado a la derecha con dot-leader sutil) ·
  descripción (`--muted`, más chica). Layout 2 columnas en desktop, 1 en mobile.
  NADA de cards; filas editoriales con hairline entre ítems.
- Notas de categoría (ej. "Served with soup") como subtítulo bajo el título de sección.
- Barra CTA fija abajo o al cierre: "Reserve a Table" + "Order Online" (ver 7.8).
- Aviso legal chico: "Prices and availability subject to change."

### 7.3 `about.html` (CHEF KENNY)
- Hero chico: foto del chef (placeholder) + título "Chef Kenny".
- Story-scroll (6.1) o secciones editoriales con reveal:
  - Origen: japonés viviendo en el Hudson Valley, +25 años de experiencia.
  - Filosofía East-West (reusar copy del home, ampliado).
  - "The Magoya style": platos propios, selección de vinos, sake y cerveza.
  - Cierre: "Dine in, take out, or let us cater your event." + CTA a menu/contact.
- Sin inventar biografía específica; mantenerse en los hechos de la sección 8.

### 7.4 `todays-special.html` (ESPECIALES — editable a mano)
- Página editorial tipo "pizarra" cálida. Bloque claramente comentado en el HTML
  (`<!-- EDIT SPECIALS HERE -->`) para que el cliente agregue/edite ítems fácil.
- Estructura: título "Today's Specials" + fecha editable + lista de 3–6 ítems
  (nombre, precio, descripción). Placeholder de ejemplo con 3 ítems.
- Nota: se actualiza manualmente (sitio estático). Dejarlo obvio y simple de editar.

### 7.5 `gallery.html` (GALERÍA)
- Grid justificado / masonry con fotos placeholder (interior, platos, chef, barra).
- Lightbox simple opcional (vanilla, accesible con teclado) o link a Instagram.
- Reveal `blur-fade-up` en scroll. Carga lazy.

### 7.6 `catering.html` (CATERING)
- Hero chico: "Catering & Off-Premises".
- Copy: "Magoya specializes in take-out and off-premises catering for events of any
  size — from office lunches to private celebrations across the Hudson Valley."
- Destacar **Box Combinations** (sección 8.2) como opción de catering + party platters
  (genérico, sin inventar precios que no tengo).
- CTA: "Request a quote" → contact.html (o tel). Sin inventar paquetes con precios.

### 7.7 `contact.html` (CONTACTO)
- Dos columnas (desktop):
  - Izq: NAP completo (dirección, tel, fax), **horarios** (tabla, sección 8.1),
    "Get directions" → Maps, indicaciones (from I-87 S / from RT-17 / from RT-17 W).
  - Der: form de contacto (name, email, phone, message) — maquetado, listo para
    Formspree (dejar `action` como placeholder comentado). Inputs con estética
    liquid-glass sutil, labels accesibles, validación básica.
- Mapa embed (iframe Google Maps) centrado en `41.352623, -74.277283`.
- Fondo `--bg-2`.

### 7.8 CTAs (reservas / pedidos) — "listos para integrar después"
- **"Reserve a Table"**: por ahora abre `tel:+18454697874` (o un modal simple
  "Call us to reserve"), pero construido como componente aislado con comentario
  `<!-- TODO: swap for OpenTable/Resy embed -->` para integrar reservas online luego.
- **"Order Online"**: dejar el botón listo; puede apuntar ya al Grubhub existente
  (`https://www.grubhub.com/restaurant/magoya-japanese-restaurant-41-brookside-ave-chester/1307865`)
  o quedar como placeholder si el cliente prefiere otro sistema. Comentar la decisión.
- Ambos como componentes reutilizables (mismo markup en todas las páginas).

---

## 8. CONTENIDO / DATOS REALES

### 8.1 NAP + horarios
- **Nombre:** Magoya (Japanese Restaurant)
- **Dirección:** 41 Brookside Ave, Chester, NY 10918
- **Tel:** (845) 469-7874 · **Fax:** (845) 469-7743
- **Coords:** 41.352623, -74.277283
- **Maps:** https://maps.app.goo.gl/BztBBGowsiQV2HUU9
- **Horarios** (CONFIRMAR con el cliente — los directorios varían):
  Mon 12:00–21:30 · Tue Closed · Wed 12:00–21:30 · Thu 12:00–21:30 ·
  Fri 12:00–22:00 · Sat 12:00–22:00 · Sun 12:00–21:00
- Detalles: dine-in, takeout, off-premises catering; fine wines, sake & beer.

### 8.2 MENÚ COMPLETO (usar tal cual)

**Appetizers**
- Shumai $6.95 — Japanese style dumplings, steamed or fried.
- Gyoza $6.95 — 5 pcs beef & vegetable dumplings, deep fried.
- Edamame $4.95 — Half-boiled fresh soy beans.
- Yakidori $8.95 — Skewers of chicken broiled in teriyaki sauce.
- Negimayaki $10.95 — Scallion rolled in thinly sliced beef, teriyaki sauce.
- Sunomono $10.95 — Assortment of sashimi in vinegar sauce.
- Shrimp Tempura $9.95 — Lightly fried 2 shrimp & 3 vegetables.
- Soft Shell Crab $10.95 — Lightly fried soft-shell crab, house special sauce.
- Dynamite $15.95 — Scallops or green mussels, masago, onion, spicy sauce.
- Oshitashi $6.95 — Steamed spinach with ponzu sauce.
- Tuna Tarta $13.95 — Tuna, masago, mango, onion, olive oil, spicy sauce.
- Cucumber Naruto $12.95 — Tuna, salmon & avocado wrapped in cucumber, special sauce (no rice).
- Seafood Pancake $17.95 — Seafood, scallion & vegetables in wheat flour.
- Vegetable Pancake $15.95 — Scallion & vegetables in wheat flour.
- Tuna Tataki $13.95 — Seared tuna, ponzu sauce.
- Beef Tataki $14.95 — Seared beef, ponzu sauce.
- Salmon Kado $13.95 — Spicy salmon, avocado, masago, scallion.
- Oshinko $6.95 — Assorted Japanese pickled radishes & vegetables.
- Agedashi Tofu $5.95 — Lightly fried bean curd, special sauce.
- Seasoned and Roasted Seaweed $3.95
- Usuzukuri $13.95 — Thin-sliced white fish, house ponzu sauce.
- Orange Bowl $13.95 — Salmon, masago, scallion, spicy sesame oil.
- Hamachi Kama $14.95 — Oven-roasted yellowtail neck.
- Sashimi (appetizer) $9.95 — 9 pieces.
- Sushi (appetizer) $7.95 — 3 pieces.
- Tuna Kado $13.95 — Spicy tuna, avocado, masago & scallion.

**Soup**
- Miso Soup $2.50 — Soy bean with tofu, seaweed & scallion.
- Dumpling Soup $5.95 — Clear soup with dumpling & vegetables.
- Clam Soup $5.95 — Clear soup with clam, tofu & vegetables.
- Seaweed Soup $5.95 — Clear soup with seaweed, shrimp & scallion.
- Lobster Soup $6.95 — Lobster, tofu, mushroom, fish cake & scallion.

**Salad**
- Green Salad $4.95 — Fresh vegetable.
- Avocado Salad $5.95 — Green salad & avocado.
- Seaweed Salad $6.95 — Mixed seaweed.
- Tofu Salad $6.95 — Green salad & tofu.
- Triple Green Salad $8.95 — Green salad with seaweed, hijiki & masago.
- Spicy Salad $9.95 — Green salad & fresh fish, house spicy sauce.
- Baby Octopus Salad $9.95 — Green salad with baby octopus.
- Ika Sansai Salad $9.95 — Marinated broiled squid & mountain vegetables.
- Spicy Crab Meat Salad $9.95 — Crab, masago, cucumber, seaweed noodle, spicy mayo.

**Noodle**
- Tempura Udon $13.95 — Thick noodle with shrimp tempura in soup.
- Nabeyaki Udon $15.95 — Thick noodle with chicken & mountain vegetables in soup.
- Sansai Udon $13.95 — Thick noodle with mountain vegetables in soup.
- Seafood Udon $16.95 — Thick noodle with seafood & vegetables in soup.
- Yaki Udon $13.95 — Sautéed noodles with chicken & vegetables.

**Donburi** (served with soup; vegetable & egg over rice in special sauce)
- Chicken $13.95 · Vegetables $11.95 · Bulgoki $15.95 · Shrimp $15.95 · Seafood $16.95

**House Special** (served with soup)
- Bibim-Bap $15.95 — Korean-style mixed vegetables, beef, egg, rice, spicy sauce on side.
- Seaweed Bibim-Bap $17.95 — Seaweed noodle & rice, spicy sauce on side.
- Stone Pot Bibim-Bap $17.95 — Bibim-bap in a sizzling stone pot.
- Hwe Dup-Bap $22.95 — Fresh sashimi & vegetables with rice & special sauce.
- Bulgoki $22.95 — Broiled tenderloin of beef, chef's seasonings.
- Spicy Tofu $13.95 — Soft bean curd with seafood & vegetables in spicy soup, rice.

**Sushi Bar Special** (served with soup)
- Unagi Don $28.95 — Broiled eel in special sauce over sushi rice.
- Tuna Don $26.95 — Sliced fresh tuna over sushi rice.
- Salmon Don $26.95 — Sliced fresh salmon over sushi rice.
- Chirashi $26.95 — Sliced fresh raw fish over sushi rice.

**Teriyaki** (served with rice; broiled with house teriyaki sauce)
- Chicken Teriyaki $17.95 · Salmon Teriyaki $19.95 · Beef Teriyaki $22.95 ·
  Shrimp Teriyaki $20.95 · Scallop Teriyaki $24.95 · Tofu Teriyaki $16.95 ·
  Chicken and Shrimp $21.95 · Lobster Teriyaki $32.95 · Salmon Asparagus $22.95 ·
  Salmon and Shrimp Teriyaki $22.95 · Vegetable Teriyaki $15.95 · Negimayaki $22.95 ·
  SSS Teriyaki $24.95 (shrimp, scallop, salmon).

**Tempura** (served with rice)
- Shrimp Tempura $19.95 — 5 shrimp & 4 vegetables.
- Vegetable Tempura $15.95 — 10 vegetables.
- Soft Shell Crab $21.95 — 3 soft-shell crab, special sauce.
- Chicken Tempura $17.95 — 5 chicken & 4 vegetables.
- Mixed Tempura $20.95 — 3 shrimp, 2 chicken, 2 crab stick & 4 vegetables.
- Salmon Tempura $18.95 — 5 salmon & 4 vegetables.

**Special Rolls**
- #1 Magoya Roll $14.95 — Yellowtail, salmon, tamago, hijiki, crab, avocado, yamagobo, masago, lettuce, cucumber, house sauce.
- #2 Chester Roll $15.95 — Real crab, masago, scallion, spicy mayo, topped with tempura flake.
- #3 Spider Roll $13.95 — Whole soft-shell crab, masago, cucumber, avocado, house sauce.
- #4 Tiger Roll $15.95 — Crab, avocado, cucumber, hijiki, with shrimp & avocado, house sauce.
- #5 Yama Roll $15.95 — Shrimp tempura, hijiki, avocado, topped with spicy tuna, masago, tempura flake.
- #6 American Dream Roll $15.95 — Shrimp tempura, cream cheese, topped with spicy salmon & tempura flake.
- #7 Beach Roll $11.95 — Shrimp tempura, avocado, topped with masago, spicy mayo.
- #8 Tuna Fashion Roll $15.95 — Spicy tuna, tempura flake, with tuna, avocado, masago.
- #9 Salmon Fashion Roll $15.95 — Spicy salmon, tempura flake, with salmon, avocado, masago.
- #10 Touch Down Roll $19.95 — Soft-shell crab, scallion, masago, spicy sauce, topped with tuna & salmon.
- #11 Volcano Roll $15.95 — Cooked yellowtail, asparagus, hijiki, topped with spicy tuna & masago.
- #12 Caribbean Roll $12.95 — Tuna avocado, topped with banana tempura, special sauce.
- #13 Mango Roll $13.95 — Smoked salmon, asparagus, cucumber, topped with fresh mango, special sauce.
- #14 Rose Roll $12.95 — Spicy tuna, crab, masago, avocado wrapped in mango (no rice).
- #15 Cucumber Naruto $12.95 — Tuna, radish, salmon, avocado wrapped in cucumber (no rice).
- #16 Dynamite Roll $15.95 — Apple, asparagus, cucumber, topped with grilled crab, masago, scallion, spicy mayo.
- #17 Rainbow Roll $13.95 — Crab, avocado, cucumber, topped with white fish, tuna, salmon.
- #18 Sumo Roll $14.95 — Asparagus, cucumber, cream cheese, topped with smoked salmon & avocado.
- #19 Samurai Roll $18.95 — California roll topped with spicy tuna, masago, scallion, spicy mayo, fried onion.
- #20 Baked Lobster Roll $18.95 — Baked lobster, topped with spicy tuna, masago, scallion, spicy mayo.
- #21 Sweet Potato Ball Roll $13.95 — Shrimp, lettuce, cucumber, avocado, topped with mashed sweet potato & crunch, special sauce.
- #22 Tropical Roll $16.95 — Deep-fried eel, asparagus, avocado, topped with baked fish, crab, masago, scallion, special sauce.
- #23 Fantastic Roll $15.95 — Banana tempura roll topped with spicy tuna & masago, special sauce.

**Roll**
- California Roll $5.95 · Tuna Roll $5.95 · Salmon Roll $5.95 · Salmon Skin Roll $5.95 ·
  Alaskan Roll $6.95 · Eel & Avocado Roll $8.95 · Shrimp Tempura Roll $8.95 ·
  Philadelphia Roll $6.95 · Yellowtail Roll $6.95 · Spicy Tuna Roll $6.95 ·
  Spicy Salmon Roll $6.95 · Boston Roll $6.95 · AAC Roll $4.95 · Bulgoki Roll $6.95 ·
  Chicken Tempura Roll $7.95 · Hijiki & Asparagus Roll $5.95 · New York Roll $6.95.

**Dragon Series**
- Dragon Roll $13.95 — Crab, avocado, cucumber, masago, topped with eel, special sauce.
- Red Dragon Roll $15.95 — Eel & avocado, topped with spicy tuna.
- Green Dragon Roll $13.95 — Eel, crab, cucumber, topped with avocado & masago.
- White Dragon Roll $13.95 — Eel, cucumber, tobiko, scallion, topped with spicy white tuna & tempura flake.
- Black Dragon Roll $13.95 — Eel, avocado, cucumber, topped with hijiki & special flakes.
- Tuna Dragon Roll $15.95 — Eel, avocado, topped with tuna & masago.
- Salmon Dragon Roll $15.95 — Eel, avocado, topped with salmon & masago.
- King Dragon Roll $21.95 — Spicy tuna, tempura flake, topped with whole eel.

**Box Combination** (served with soup)
- Box Combo A $23.95 — Chicken teriyaki, tempura, California roll, gyoza, shumai & salad.
- Box Combo B $28.95 — Bulgoki, tempura, California roll, gyoza, shumai & salad.
- Box Combo C $26.95 — Negimayaki, tempura, California roll, gyoza, shumai & salad.
- Box Combo D $28.95 — Sushi & sashimi, tempura, California roll, gyoza, shumai & salad.
- Box Combo E $32.95 — Sushi, eel steak, tempura, spicy tuna roll, gyoza, shumai & salad.

**Katsu** (served with rice; cutlet with special sauce)
- Chicken Breast Katsu $17.95 · Shrimp Katsu $20.95 · White Fish Katsu $16.95 ·
  Beef Katsu $22.95 · Salmon Katsu $19.95 · Pork Katsu $18.95.

**Sushi and Sashimi** (served with soup or salad)
- Sushi $22.95 — Assorted sliced fresh fish with sushi rice.
- Sashimi $24.95 — Variety of sliced raw fish.
- Sushi & Sashimi Combination $25.95.
- Tuna Lover $32.95 — 4 tuna sushi, 6 tuna sashimi, 1 spicy tuna roll, avocado & tuna on top.
- Salmon Lover $32.95 — 4 salmon sushi, 6 salmon sashimi, roll, avocado & salmon on top.

**A la Carte** (per piece)
- White Fish $2.95 · Salmon Cake $2.95 · Yellowtail (Hamachi) $3.50 · Shrimp (Ebi) $2.95 ·
  Squid (Ika) $2.95 · Scallop (Hotate) $4.50 · Salmon Roe (Ikura) $4.50 ·
  Smelt Roe (Masago) $3.50 · Custard (Tamago) $2.00 · Tuna (Maguro) $2.95 ·
  White Tuna $3.50 · Smoked Salmon $3.50 · Mackerel (Saba) $2.95 · Eel (Unagi) $3.95 ·
  Octopus (Tako) $2.95 · Flying Fish Roe (Tobiko) $3.95.

---

## 9. SEO + PERFORMANCE + ACCESIBILIDAD
- `<title>` y `meta description` únicos por página. Open Graph + Twitter card
  (usar poster.jpg como imagen social).
- **JSON-LD `Restaurant` schema** en index (NAP, geo 41.352623/-74.277283, telephone,
  openingHoursSpecification según 8.1, servesCuisine "Japanese", priceRange "$$",
  hasMenu → menu.html, sameAs → Facebook/Yelp/Grubhub). Clave para SEO local.
- `robots.txt` + `sitemap.xml` con las 7 URLs.
- `preconnect` a Google Fonts; `defer` en GSAP/Lenis; `loading="lazy"` en imágenes;
  video `preload="metadata"`. Comprimir video/imágenes.
- Semántica: un solo `<h1>` por página, landmarks (`header/nav/main/footer`), `alt`
  en toda imagen, foco visible, contraste AA, `prefers-reduced-motion` respetado en
  TODAS las animaciones. Navegación por teclado en menú y lightbox.
- Responsive: <640 (mobile, video→poster, nav hamburguesa), <1024 (tablet, sin links
  centrales), ≥1024 (desktop completo).

---

## 10. ENTREGABLE / CHECKLIST
- [ ] Las 7 páginas funcionando con rutas relativas (abren por doble click).
- [ ] Navbar/footer/CTAs idénticos y consistentes en todas.
- [ ] Hero con video + blur inferior + blur-fade-up escalonado.
- [ ] Story-scroll (rotación + pin) funcionando en home y about, con fallback reduced-motion.
- [ ] Menú completo con scroll-spy de categorías.
- [ ] Contact con form (Formspree-ready) + mapa embed + horarios.
- [ ] JSON-LD, sitemap, robots, meta tags.
- [ ] Sin errores en consola. Lighthouse decente (perf/a11y/SEO).

## 11. ASSETS QUE FALTAN (listar al final del build)
Indicar exactamente qué fotos reales reemplazar y su ruta:
- Foto del chef Kenny (about hero + home story).
- Fotos de los 6 signature dishes (home).
- 8–12 fotos para la galería (interior, barra de sushi, platos, ambiente).
- Poster limpio del hero (sin watermark AI).
- Logo si existe (si no, se usa el texto "MAGOYA").
- Confirmar horarios definitivos y sistema de reservas/pedidos a integrar.
