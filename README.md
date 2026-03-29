# 🚀 Hugo Montero Bravo — Portafolio Profesional

Portafolio digital profesional, moderno y responsive.

---

## 📁 Estructura de archivos

```
hugo-portfolio/
│
├── index.html            ← Página principal (HTML5 semántico + SEO)
├── css/
│   └── style.css         ← Estilos avanzados (CSS Variables, Grid, Flexbox)
├── js/
│   └── script.js         ← JS ES6+ (typed, skill bars, form, counters)
├── img/
│   └── foto.jpg          ← ← ← COLOCA AQUÍ TU FOTO PROFESIONAL
└── cv/
    └── Hugo_Montero_CV.pdf  ← ← ← COLOCA AQUÍ TU CV EN PDF
```

---

## 🛠 Instrucciones de uso

### Paso 1 — Abrir en VS Code
Abre la carpeta `hugo-portfolio/` directamente en VS Code.

### Paso 2 — Agregar tu foto
- Coloca tu foto en `img/foto.jpg`
- En `index.html`, busca el comentario:
  ```html
  <!-- Reemplaza con: <img src="img/foto.jpg" alt="Hugo Montero Bravo"> -->
  ```
- Reemplaza la línea siguiente (`<div class="photo-initials"...`) con:
  ```html
  <img src="img/foto.jpg" alt="Hugo Montero Bravo" loading="lazy" />
  ```

### Paso 3 — Agregar tu CV
- Coloca tu CV en `cv/Hugo_Montero_CV.pdf`
- El botón "Descargar CV" ya está configurado para esa ruta.

### Paso 4 — Actualizar datos personales
En `index.html`, busca y actualiza:
- Tu email real (busca `hugo@email.com`)
- Tu URL de GitHub (busca `github.com/hugomontero`)
- Tu URL de LinkedIn (busca `/in/hugo-montero-bravo`)
- Los links a credenciales de freeCodeCamp y Platzi

### Paso 5 — Previsualizar
Usa la extensión **Live Server** de VS Code y abre `index.html`.

---

## 🌐 Desplegar en GitHub Pages

1. Crea un repo en GitHub (ej: `hugomontero.github.io`)
2. Sube todos los archivos
3. Ve a **Settings > Pages > Branch: main > / (root)**
4. En 1-2 minutos estará en línea ✅

---

## 🔗 Integración con .NET 10 / Razor Pages

Para integrarlo en tu proyecto ASP.NET Core:

1. Copia el contenido de `index.html` → `Pages/Index.cshtml`
2. Copia `css/style.css` → `wwwroot/css/style.css`
3. Copia `js/script.js` → `wwwroot/js/script.js`
4. En `script.js`, busca la sección "INTEGRACIÓN CON BACKEND" y descomenta el `fetch()` apuntando a tu endpoint Razor Page o API Controller
5. Agrega tu `_Layout.cshtml` con el navbar si lo prefieres separado

### Endpoint de contacto (ejemplo Razor Page):

```csharp
// Pages/Contact.cshtml.cs
public class ContactModel : PageModel
{
    [BindProperty]
    public ContactDto ContactForm { get; set; }

    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return BadRequest();
        // Lógica de envío (SMTP, etc.)
        return new JsonResult(new { success = true });
    }
}
```

---

## ✅ Funcionalidades incluidas

- [x] Navbar fijo con efecto scroll + active link detection
- [x] Typed text animado (5 frases rotativas)
- [x] Hero con anillos giratorios y chips flotantes
- [x] Contadores animados (Intersection Observer)
- [x] Barras de progreso con animación al hacer scroll
- [x] Cards de proyectos con hover 3D
- [x] Timeline de formación/experiencia
- [x] Sección de certificaciones (reales: INFOTEC, freeCodeCamp, Platzi)
- [x] Formulario con validación JS completa
- [x] Botón flotante "volver arriba"
- [x] SEO básico (meta tags, OG tags)
- [x] Totalmente responsive (mobile-first)
- [x] Accesibilidad (aria-labels, roles, focus-visible)
- [x] Año del footer dinámico

---

## 🎨 Paleta de colores

| Token            | Valor       | Uso                    |
|------------------|-------------|------------------------|
| `--clr-bg`       | `#080c14`   | Fondo principal        |
| `--clr-accent`   | `#3b82f6`   | Azul eléctrico         |
| `--clr-secondary`| `#06b6d4`   | Cian / gradientes      |
| `--clr-surface`  | `#111a2e`   | Cards y superficies    |
| `--clr-text`     | `#e2e8f0`   | Texto principal        |

---

*Desarrollado por Hugo Montero Bravo · 2025*
