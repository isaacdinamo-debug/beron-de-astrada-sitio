# Cómo publicar el sitio (y que se actualice solo)

Hoy el sitio **no está publicado**. Todo está listo para que, con cada `git push` a `main`, se reconstruya y se publique solo. Para activarlo hay que hacer estos pasos una sola vez.

## Qué conviene usar: Cloudflare Pages

El repo es **privado**. GitHub Pages solo publica repos privados con un plan pago (GitHub Pro, Team o Enterprise). **Cloudflare Pages** es gratis también con repos privados, tiene ancho de banda sin límite, certificado HTTPS automático y conecta bien un dominio `.com.ar`. Por eso es la opción recomendada.

Hay dos maneras de conectarlo. La **A** es la más simple y es la recomendada.

## Opción A (recomendada): conectar el repo desde Cloudflare

No hace falta tocar nada en GitHub ni cargar secretos.

1. Creá una cuenta gratis en <https://dash.cloudflare.com> (o entrá con la que tengas).
2. Andá a **Workers & Pages → Create → Pages → Connect to Git**.
3. Autorizá a Cloudflare en GitHub y elegí **solo** el repo `beron-de-astrada-sitio`.
4. Completá la configuración de la construcción:
   - **Project name:** `el-heroe-olvidado`
   - **Production branch:** `main`
   - **Framework preset:** None
   - **Build command:** `node scripts/build.mjs`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION` = `20`
5. Tocá **Save and Deploy**. En uno o dos minutos el sitio queda en `https://el-heroe-olvidado.pages.dev`.
6. Desde ahí, **cada `git push` a `main` reconstruye y publica**. Las otras ramas generan vistas previas con su propia dirección, útiles para revisar antes de aprobar.

## Opción B: con GitHub Actions

Sirve si preferís que la publicación quede escrita en el repo. El workflow ya está preparado en `infra/publicar-cloudflare-pages.yml`, fuera de `.github/workflows/` para que no se ejecute.

1. En Cloudflare, creá el proyecto vacío: **Workers & Pages → Create → Pages → Upload assets**, con el nombre `el-heroe-olvidado`.
2. Creá un token en **My Profile → API Tokens → Create Token → Custom token**, con el permiso **Account · Cloudflare Pages · Edit**. Copiá también tu **Account ID** (está en la columna derecha del panel).
3. En GitHub: **Settings → Secrets and variables → Actions → New repository secret**. Cargá `CLOUDFLARE_API_TOKEN` y `CLOUDFLARE_ACCOUNT_ID`.
4. Activá el workflow:
   ```
   mkdir -p .github/workflows
   git mv infra/publicar-cloudflare-pages.yml .github/workflows/publicar.yml
   git commit -m "Activar la publicación automática"
   git push
   ```
5. En la pestaña **Actions** de GitHub vas a ver cada publicación. No uses A y B a la vez.

## Conectar el dominio `.com.ar`

Al 1/12/2026, `elheroeolvidado.com.ar`, `beronastrada.com.ar` y `berondeastrada.com.ar` figuraban **libres** en NIC Argentina. No se registró ninguno.

1. **Registrá el dominio** en <https://nic.ar>. Hace falta entrar con **clave fiscal de AFIP/ARCA (nivel 2 o más)** y pagar el arancel anual. El titular conviene que sea quien vaya a ser dueño legal del proyecto.
2. **Agregá el dominio a Cloudflare:** en el panel, **Add a domain**, escribí el dominio y elegí el plan Free. Cloudflare te da dos *nameservers* (del tipo `xxx.ns.cloudflare.com`).
3. **Delegá el dominio:** en NIC Argentina, en **Mis dominios → Delegar**, reemplazá los servidores DNS por los dos de Cloudflare. La delegación puede tardar unas horas.
4. **Asociá el dominio al sitio:** en Cloudflare, **Workers & Pages → el-heroe-olvidado → Custom domains → Set up a custom domain**. Agregá `elheroeolvidado.com.ar` y también `www.elheroeolvidado.com.ar`. Cloudflare crea los registros y el certificado HTTPS solo.
5. Si elegís otro dominio, cambiá `dominio` en `content/sitio.json`.

Conviene registrar también los otros dos y redirigirlos al principal (en Cloudflare: **Rules → Redirect Rules**), para que nadie los ocupe.

## Antes de abrir el sitio al público

En `content/sitio.json`:

- `"indexar": false` → pasalo a `true` para que los buscadores puedan indexarlo. Mientras sea `false`, cada página lleva `noindex`.
- Completá todo lo marcado `TODO`: redes, correo de contacto, servicio de suscripción y subtítulos del teaser. En `content/libros.json`, los enlaces de compra y la tapa del tomo 2.

## Conectar la suscripción

El formulario de **Redes y contacto** ya manda los campos `email` y `localidad` por `POST`. Para conectarlo:

1. Elegí un servicio (por ejemplo Buttondown, Brevo o Mailchimp; los tres tienen plan gratis) y creá una lista.
2. Copiá la dirección del formulario que te da el servicio (su *form action*).
3. En `content/sitio.json`, poné esa dirección en `suscripcion.action` y el nombre del servicio en `suscripcion.servicio`. Si el servicio usa otro nombre de campo, ajustalo en `scripts/build.mjs` (pieza `suscripcion`).
4. `git push`. El botón se habilita solo cuando `action` deja de ser `TODO`.

## Cómo se cambia el contenido

Todo el texto está en `content/`: las páginas en `content/paginas/*.md` y los datos en `content/*.json`. Editás, hacés `git push` y el sitio se publica solo. Las imágenes van en `public/img/` y los videos en `public/media/`. Los capítulos completos se van a alojar en YouTube, no en el repo.
