import { useState } from 'react';
import { Boton, Modal } from '../ui';
import { formatearTamano } from '../../utils/archivos';
import VistaPrevia from './VistaPrevia';

/** Ícono de ojo para «Vista previa». */
const Ojo = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

// Descargar un archivo. Por defecto va acompañado de «Ver», que abre la vista previa sin
// descargarlo. VistaPrevia lo usa con `conVistaPrevia={false}` para no abrir una dentro de otra.

const DescargarArchivo = ({
  archivo, etiqueta = 'Descargar', tamano = 'pequeno', conVistaPrevia = true,
}) => {
  const [viendo, setViendo] = useState(false);
  if (!archivo) return null;

  // Un archivo subido en esta sesión usa una URL de objeto que no sobrevive a recargar.
  const sinUrl = !archivo.url;

  if (sinUrl) {
    return (
      <Boton
        variante="secundario"
        tamano={tamano}
        bloqueado
        motivoBloqueo="El contenido de este archivo no está disponible tras recargar la página. Es una limitación de los datos simulados."
      >
        {etiqueta}
      </Boton>
    );
  }

  const descargar = (
    <a
      className={`ph-boton ph-boton--secundario${tamano === 'pequeno' ? ' ph-boton--pequeno' : ''}`}
      href={archivo.url}
      download={archivo.nombre}
    >
      {etiqueta}
      <span className="ph-solo-lectores">
        {archivo.tamanoBytes > 0 ? ` ${archivo.nombre}, ${formatearTamano(archivo.tamanoBytes)}` : ` ${archivo.nombre}`}
      </span>
    </a>
  );

  if (!conVistaPrevia) return descargar;

  return (
    <span className="ph-archivo-acciones">
      <Boton variante="tenue" tamano={tamano} onClick={() => setViendo(true)}>
        <Ojo />
        Ver
        <span className="ph-solo-lectores">{` ${archivo.nombre}`}</span>
      </Boton>
      {descargar}
      {viendo && (
        <Modal titulo="Vista previa" apoyo={archivo.nombre} alCerrar={() => setViendo(false)} amplio>
          <VistaPrevia archivo={archivo} alto={560} />
        </Modal>
      )}
    </span>
  );
};

export default DescargarArchivo;
