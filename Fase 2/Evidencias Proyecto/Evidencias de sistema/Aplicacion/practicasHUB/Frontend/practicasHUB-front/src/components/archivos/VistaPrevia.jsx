import { useEffect, useState } from 'react';
import { Aviso } from '../ui';
import DescargarArchivo from './DescargarArchivo';
import {
  etiquetaFormato, formatearTamano, modoVistaPrevia, urlVisorOffice,
} from '../../utils/archivos';

/**
 * Vista previa de un archivo.
 *
 * **Decisión A-07.** El manual pide «previsualizar» sin decir qué ocurre con los formatos
 * de Office, y el navegador no los sabe mostrar: haría falta un conversor en el servidor
 * o un visor externo, que el MVP no tiene. Así que:
 *
 *   PDF            -> incrustado
 *   JPG, PNG       -> imagen
 *   TXT            -> texto en línea
 *   Office         -> visor web de Office (necesita la URL pública del archivo)
 *   otros, o sin URL pública -> ficha con nombre, formato y Descargar
 *
 * La ficha no es un error ni un hueco: es la vista previa de ese formato. Por eso el
 * bloque se ve igual de acabado en los dos casos, y la acción de descargar está siempre.
 * Conviene dejarlo escrito en el manual para que no se lea como función a medias.
 */

/** Previsualización de texto plano: se lee el contenido y se muestra tal cual. */
const VistaTexto = ({ archivo }) => {
  const [estado, setEstado] = useState({ cargando: true, texto: '', error: null });

  useEffect(() => {
    let vigente = true;

    fetch(archivo.url)
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(String(respuesta.status));
        return respuesta.text();
      })
      .then((texto) => {
        if (vigente) setEstado({ cargando: false, texto: texto.slice(0, 4000), error: null });
      })
      .catch(() => {
        if (vigente) {
          setEstado({ cargando: false, texto: '', error: 'No se pudo leer el archivo.' });
        }
      });

    return () => { vigente = false; };
  }, [archivo.url]);

  if (estado.cargando) return <p className="ph-campo__ayuda">Cargando el contenido…</p>;
  if (estado.error) return <Aviso tono="error">{estado.error}</Aviso>;

  return <pre className="ph-vista-previa__texto">{estado.texto}</pre>;
};

// `conDescarga={false}` para un archivo que todavía no se sube (se ve desde el computador).
const VistaPrevia = ({ archivo, alto = 440, conDescarga = true }) => {
  if (!archivo) return null;

  const modo = archivo.url ? modoVistaPrevia(archivo) : 'ficha';

  return (
    <div className="ph-vista-previa">
      <div className="ph-vista-previa__cabecera">
        <span className="ph-vista-previa__datos">
          <strong>{archivo.nombre}</strong>
          <span className="ph-campo__ayuda">
            {/* El backend no guarda el tamaño: si no se conoce, no se muestra «0 B». */}
            {archivo.tamanoBytes > 0
              ? `${etiquetaFormato(archivo)} · ${formatearTamano(archivo.tamanoBytes)}`
              : etiquetaFormato(archivo)}
          </span>
        </span>
        {conDescarga && <DescargarArchivo archivo={archivo} conVistaPrevia={false} />}
      </div>

      <div className="ph-vista-previa__lienzo">
        {modo === 'pdf' && (
          <object
            className="ph-vista-previa__marco"
            data={archivo.url}
            type="application/pdf"
            style={{ height: alto }}
            aria-label={`Vista previa de ${archivo.nombre}`}
          >
            {/* Si el navegador no incrusta PDF, queda la alternativa de siempre. */}
            <p className="ph-campo__ayuda">
              Tu navegador no puede mostrar este PDF aquí. Usa el botón Descargar.
            </p>
          </object>
        )}

        {modo === 'imagen' && (
          <img
            className="ph-vista-previa__imagen"
            src={archivo.url}
            alt={`Vista previa de ${archivo.nombre}`}
            style={{ maxHeight: alto }}
          />
        )}

        {modo === 'texto' && <VistaTexto archivo={archivo} />}

        {modo === 'office' && (
          <iframe
            className="ph-vista-previa__marco"
            src={urlVisorOffice(archivo.url)}
            style={{ height: alto }}
            title={`Vista previa de ${archivo.nombre}`}
          />
        )}

        {modo === 'ficha' && (
          <div className="ph-vista-previa__ficha">
            <p className="ph-estado__titulo">{etiquetaFormato(archivo)}</p>
            <p className="ph-estado__apoyo">
              {!conDescarga
                ? 'Este formato no se puede mostrar antes de subirlo. Los documentos de Word, Excel y PowerPoint se pueden ver con «Ver» una vez publicados.'
                : archivo.url
                ? 'Este formato no se puede mostrar dentro del navegador. Descárgalo para revisarlo.'
                : 'El contenido de este archivo no está disponible tras recargar la página; es una limitación de los datos simulados.'}
            </p>
            {conDescarga && (
              <DescargarArchivo archivo={archivo} etiqueta="Descargar para revisar" tamano="normal" conVistaPrevia={false} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VistaPrevia;
