import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { SEO } from '../components/SEO';

export default function LegalPage() {
  const { type } = useParams<{ type: string }>();

  const legalContent: Record<string, { title: string; content: React.ReactNode }> = {
    'aviso-legal': {
      title: 'Aviso Legal',
      content: (
        <div className="space-y-6">
          <p>En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSICE), se exponen los siguientes datos identificativos del titular del sitio web:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Titular:</strong> SeguroGuía (Proyecto Informativo)</li>
            <li><strong>Email:</strong> Próximamente</li>
            <li><strong>Actividad:</strong> Portal de información y divulgación sobre seguros.</li>
          </ul>
          <h2 className="text-xl font-bold text-gray-900 mt-8">1. Condiciones de Uso</h2>
          <p>El acceso y uso de este sitio web atribuye la condición de usuario, que acepta, desde dicho acceso y/o uso, las presentes condiciones de uso. El sitio web proporciona acceso a multitud de informaciones, servicios o datos pertenecientes a SeguroGuía.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">2. Exclusión de Responsabilidad</h2>
          <p>SeguroGuía no se hace responsable, en ningún caso, de los daños y perjuicios de cualquier naturaleza que pudieran ocasionar, a título enunciativo: errores u omisiones en los contenidos, falta de disponibilidad del portal o la transmisión de virus o programas maliciosos o lesivos en los contenidos, a pesar de haber adoptado todas las medidas tecnológicas necesarias para evitarlo.</p>
          <p>La información contenida en este sitio es meramente informativa y no constituye asesoramiento legal o profesional vinculante.</p>
        </div>
      )
    },
    'politica-privacidad': {
      title: 'Política de Privacidad',
      content: (
        <div className="space-y-6">
          <p>SeguroGuía informa a los usuarios del sitio web sobre su política respecto del tratamiento y protección de los datos de carácter personal de los usuarios y clientes que puedan ser recabados por la navegación o contratación de servicios a través de su sitio web.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">1. Finalidad del tratamiento de datos</h2>
          <p>Los datos recabados a través de los formularios de contacto se utilizarán exclusivamente para responder a las consultas planteadas por los usuarios. No se realizarán perfiles automatizados ni se cederán datos a terceros sin consentimiento expreso, salvo obligación legal.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">2. Derechos de los usuarios</h2>
          <p>El usuario podrá ejercer sus derechos de acceso, rectificación, cancelación y oposición enviando un email a Próximamente adjuntando copia de su DNI.</p>
        </div>
      )
    },
    'politica-cookies': {
      title: 'Política de Cookies',
      content: (
        <div className="space-y-6">
          <p>Este sitio web utiliza cookies propias y de terceros para mejorar la experiencia de navegación del usuario y realizar análisis estadísticos sobre su uso.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">1. ¿Qué son las cookies?</h2>
          <p>Las cookies son pequeños archivos de texto que se almacenan en el navegador del usuario al visitar un sitio web. Permiten recordar preferencias y analizar el comportamiento del usuario para mejorar el servicio.</p>
          <h2 className="text-xl font-bold text-gray-900 mt-8">2. Tipos de cookies utilizadas</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Cookies técnicas:</strong> Necesarias para el funcionamiento del sitio.</li>
            <li><strong>Cookies de análisis:</strong> Permiten cuantificar el número de usuarios y realizar la medición y análisis estadístico de la utilización que hacen los usuarios del servicio ofertado.</li>
          </ul>
          <p>El usuario puede configurar su navegador para rechazar todas las cookies o para recibir un aviso en pantalla de la recepción de cada cookie.</p>
        </div>
      )
    }
  };

  const page = legalContent[type || ''];

  if (!page) {
    return <Navigate to="/404" />;
  }

  return (
    <div className="py-12 md:py-20">
      <SEO 
        title={page.title} 
        description={`Consulta nuestro ${page.title} para conocer tus derechos y nuestras responsabilidades.`} 
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-12">{page.title}</h1>
        <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
          {page.content}
        </div>
      </div>
    </div>
  );
}
