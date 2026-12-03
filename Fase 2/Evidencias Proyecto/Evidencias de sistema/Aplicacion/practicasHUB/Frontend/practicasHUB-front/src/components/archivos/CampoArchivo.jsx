import { useEffect, useId, useRef, useState } from 'react';
import { Boton, Modal } from '../ui';
import { LIMITES_ARCHIVO } from '../../utils/constants';
import { extensionDe, formatearTamano, validarArchivo } from '../../utils/archivos';
import VistaPrevia from './VistaPrevia';


const CampoArchivo = ({
  etiqueta = 'Archivo',
  ayuda = null,
  obligatorio = false,
  valor = null,
  alCambiar,
  bloqueado = false,
  motivoBloqueo = null,
  errorExterno = null,
}) => {
  const idCampo = useId();
  const idAyuda = `${idCampo}-ayuda`;
  const idError = `${idCampo}-error`;
  const entrada = useRef(null);
  const [error, setError] = useState(null);
  // Vista previa del archivo elegido, antes de subirlo: una URL local que se libera al cerrar.
  const [previa, setPrevia] = useState(null);

  useEffect(() => () => { if (previa) URL.revokeObjectURL(previa.url); }, [previa]);

  const verArchivo = () => {
    const archivo = valor?._archivo ?? valor;
    if (typeof Blob === 'undefined' || !(archivo instanceof Blob)) return;
    const nombre = archivo.name ?? valor.nombre ?? 'archivo';
    setPrevia({
      nombre,
      extension: extensionDe(nombre),
      tamanoBytes: archivo.size ?? 0,
      url: URL.createObjectURL(archivo),
    });
  };

  const mensajeError = errorExterno ?? error;

  const alSeleccionar = (evento) => {
    const archivo = evento.target.files?.[0] ?? null;

    if (!archivo) {
      setError(null);
      return;
    }

    const resultado = validarArchivo(archivo);
    if (!resultado.ok) {
      setError(resultado.mensaje);
      // Se descarta la selección pero NO se toca el resto del formulario).
      evento.target.value = '';
      alCambiar?.(null);
      return;
    }

    setError(null);
    alCambiar?.(archivo);
  };

  const quitar = () => {
    setError(null);
    if (entrada.current) entrada.current.value = '';
    alCambiar?.(null);
  };

  const aceptados = LIMITES_ARCHIVO.EXTENSIONES.map((ext) => `.${ext}`).join(',');

  return (
    <div className="ph-campo">
      <span className="ph-campo__etiqueta" id={`${idCampo}-etiqueta`}>
        {etiqueta}
        {obligatorio && (
          <>
            {' '}
            <span className="ph-campo__obligatorio" aria-hidden="true">*</span>
            <span className="ph-solo-lectores">(obligatorio)</span>
          </>
        )}
      </span>

      {valor ? (
        <div className="ph-archivo-elegido">
          <span className="ph-archivo-elegido__datos">
            <strong>{valor.name ?? valor.nombre}</strong>
            <span className="ph-campo__ayuda">
              {formatearTamano(valor.size ?? valor.tamanoBytes)}
            </span>
          </span>
          <span className="ph-archivo-acciones">
            <Boton variante="tenue" tamano="pequeno" onClick={verArchivo}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              Ver
              <span className="ph-solo-lectores">{` ${valor.name ?? valor.nombre}`}</span>
            </Boton>
            <Boton
              variante="secundario"
              tamano="pequeno"
              bloqueado={bloqueado}
              motivoBloqueo={motivoBloqueo}
              mostrarMotivo={false}
              onClick={quitar}
            >
              Quitar
            </Boton>
          </span>
        </div>
      ) : (
        <>
          <input
            ref={entrada}
            id={idCampo}
            className="ph-archivo-entrada"
            type="file"
            accept={aceptados}
            disabled={bloqueado}
            aria-describedby={[ayuda ? idAyuda : null, mensajeError ? idError : null]
              .filter(Boolean).join(' ') || undefined}
            aria-invalid={Boolean(mensajeError)}
            onChange={alSeleccionar}
          />
          {bloqueado && motivoBloqueo && (
            <span className="ph-campo__ayuda">{motivoBloqueo}</span>
          )}
        </>
      )}

      <span id={idAyuda} className="ph-campo__ayuda">
        {ayuda ?? `Hasta 40 MB. Se admiten ${LIMITES_ARCHIVO.EXTENSIONES.join(', ')}.`}
      </span>

      {previa && (
        <Modal
          titulo="Vista previa antes de subir"
          apoyo={previa.nombre}
          alCerrar={() => setPrevia(null)}
          amplio
        >
          <VistaPrevia archivo={previa} alto={520} conDescarga={false} />
        </Modal>
      )}

      {mensajeError && (
        <span id={idError} className="ph-campo__error" role="alert">
          <span aria-hidden="true">⚠</span>
          {mensajeError}
        </span>
      )}
    </div>
  );
};

export default CampoArchivo;
