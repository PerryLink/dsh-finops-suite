# dsh-finops-suite

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

Paquete de solo instalación de operaciones financieras para DeepSeek Harness (DSH). Instala y fija las versiones de `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` y `dsh-travel-recon` en un solo comando, con scripts opcionales para añadir `dsh-fin-statement` desde un commit fijado en GitHub.

![dsh-finops-suite tool card](docs/assets/dsh-finops-suite-tool-card-2026-12-13.png)

## Descripción general

`dsh-finops-suite` fija cuatro complementos financieros clave en `package.json#dependencies` e inserta las cuatro filas en tu perfil DSH mediante `cordis.patch.yml`. Como paquete de solo instalación, la suite no expone herramientas, comandos, ranuras de UI ni claves de configuración: no realiza lecturas de documentos, llamadas de red ni invocaciones a modelos por sí misma; todo el trabajo operativo se ejecuta dentro de los complementos miembros.

## Inicio rápido

1. Instala el paquete de 4 complementos en tu perfil DSH:

```bash
dsh plugin --profile <profile> add dsh-finops-suite
```

2. Verifica el registro en el perfil y ejecuta la autocomprobación sin conexión de resolución 4/4 de miembros:

```bash
dsh --profile <profile> --dump-config | grep dsh-finops-suite
# Windows PowerShell
dsh --profile <profile> --dump-config | Select-String dsh-finops-suite
node samples/quickstart/run.mjs --check
```

3. Opcionalmente instala el 5.º componente (`dsh-fin-statement`, fijado en `fin-close.json`):

```bash
./install-fin-close.sh --profile <profile>
# Windows PowerShell
./install-fin-close.ps1 -Profile <profile>
```

![dsh-finops-suite quickstart output](docs/assets/quickstart.png)

## Capacidades principales

- **Instalación de paquete en un comando**: Instala juntos `dsh-einvoice`, `dsh-bankrec`, `dsh-ap-three-way` y `dsh-travel-recon`.
- **Fijación exacta de versiones**: Bloquea los cuatro miembros en `package.json#dependencies` y falla explícitamente con `E_SUITE_VERSION_MISMATCH` ante desvíos de versión.
- **Verificación cruzada de manifiesto y parche**: Comprueba alineación 1 a 1 entre filas de `cordis.patch.yml` y `dependencies` (`E_SUITE_PATCH_MISMATCH` ante discrepancias o duplicados).
- **Autocomprobación de inicio rápido sin conexión**: `node samples/quickstart/run.mjs` lee solo los archivos sintéticos `profile.json`, `package.json` y `cordis.patch.yml` para verificar resolución 4/4 con `--json` y comparación dorada `--check`.
- **Ciclo de vida independiente de miembros**: Desinstalar la suite elimina solo la entrada del paquete dejando intactos los complementos miembros instalados.

## Cómo funciona

![dsh-finops-suite workflow diagram](docs/assets/dsh-finops-suite-flow-v5-light.svg)

Durante la instalación, DSH resuelve las cuatro dependencias fijadas y aplica `cordis.patch.yml`. La autocomprobación sin conexión valida la legibilidad del manifiesto (`E_SUITE_MANIFEST_MISSING`), la paridad parche-dependencia (`E_SUITE_PATCH_MISMATCH`) y las versiones fijadas exactas (`E_SUITE_VERSION_MISMATCH`), confirmando 4/4 miembros resueltos sin red, sin escrituras en disco y sin herramientas a nivel de suite.

## Comandos, herramientas e interfaz

La suite en sí **no** registra herramientas, comandos ni interfaz Web (la captura superior muestra salida real del miembro `dsh-travel-recon`). Miembros fijados del paquete:

| Complemento miembro | Versión fijada | Rol |
| --- | --- | --- |
| `dsh-einvoice` | `0.3.2` | Ingesta, análisis y archivado sin conexión de facturas electrónicas `.ofd` / `.xml` |
| `dsh-bankrec` | `0.2.2` | Conciliación entre extracto bancario y libro mayor |
| `dsh-ap-three-way` | `0.2.3` | Conciliación tripartita de orden de compra, recepción y factura |
| `dsh-travel-recon` | `0.2.2` | Conciliación de solicitud de viaje, itinerario y reembolso |

Consulta [docs/configuration.md](docs/configuration.md) para ver el `cordis.patch.yml` completo, scripts del 5.º componente opcional y códigos de error.

## Configuración

Este paquete no define claves Schemastery `Config` ni variables de entorno de ejecución. Configura cada complemento miembro según su propio README; consulta [docs/configuration.md](docs/configuration.md) para detalles de ensamblaje del paquete.

## Límites de seguridad, permisos y limitaciones conocidas

- **Superficie cero de herramientas y autocomprobación sin conexión**: No lee documentos de clientes, escribe cero archivos y realiza cero llamadas de red o a modelos.
- **Actualización como conjunto bloqueado**: Actualizar un solo miembro por separado dispara `E_SUITE_VERSION_MISMATCH`; espera una nueva versión fijada de la suite para actualizarlos juntos.
- **5.º componente opcional**: `dsh-fin-statement` se instala mediante scripts separados desde un commit fijado en GitHub en lugar de `dependencies` de npm (evitando `ERR_PNPM_EXOTIC_SUBDEP` de pnpm 12); `DIAGNOSTIC.md` es solo una plantilla piloto sin datos de clientes.

## Compatibilidad

<!-- automd:compat -->
Node >=24.9.0 <25 | DSH >=0.4.0-rc.1 <0.5.0-0 | License: Apache-2.0
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> Descargas acumuladas en npm: **5,534** (2026-10-31 a 2026-12-21, [API oficial](https://api.npmjs.org/downloads/point/2026-10-31:2026-12-21/dsh-finops-suite); conteo bruto de npm incl. CI/espejos/bots)
<!-- /automd:npm-downloads -->

ESM puro sin paso de compilación; depende de los cuatro paquetes miembros fijados exactos listados arriba.

## Extensiones y uso avanzado

- **Pila de cierre mensual de 5 complementos**: Ejecuta `install-fin-close.sh` / `install-fin-close.ps1` para añadir `dsh-fin-statement`, y combínalo con `dsh-finclose-workbench` y `dsh-fin-sources`.
- **Múltiples canales de instalación**: Admite npm, GitHub (`github:PerryLink/dsh-finops-suite`), archivo tarball local (`pnpm pack`) y `dsh1024`.

## Preguntas frecuentes

**¿Desinstalar `dsh-finops-suite` elimina los cuatro complementos miembros?**
No. Quitar la suite solo elimina la entrada de la suite; desinstala cada paquete miembro por separado si ya no lo necesitas.

**¿Por qué `dsh-fin-statement` no está incluido en `dependencies`?**
pnpm 12 activa `blockExoticSubdeps` de forma predeterminada, lo que bloquea subdependencias git dentro de paquetes npm (`ERR_PNPM_EXOTIC_SUBDEP`). Proveer scripts de instalación independientes mantiene el paquete npm limpiamente instalable.

**¿Puede la suite procesar directamente mis facturas o extractos bancarios?**
No. La suite solo instala y fija los paquetes miembros; usa las herramientas de cada complemento miembro para la conciliación real.

## Ecosistema e interoperabilidad

`dsh-finops-suite` es el paquete de distribución en un comando para la suite de operaciones financieras DSH de PerryLink, trabajando junto con `dsh-fin-statement`, `dsh-finclose-workbench`, `dsh-fin-sources` y `dsh-deliverables`. Consulta [docs/family.md](docs/family.md) para ver el catálogo completo.

## Desarrollo y licencia

```bash
npm test
npm run check
```

Publicado bajo la licencia [Apache-2.0](LICENSE). Paquete comunitario, no afiliado a DeepSeek.

<!-- automd:footer -->
