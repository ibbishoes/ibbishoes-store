import React, { useState, useEffect } from 'react';
import { GetData } from '../utils/api';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const [faqsData, settingsData] = await Promise.all([
        GetData('/faqs'),
        GetData('/settings')
      ]);

      console.log('FAQs recibidas:', faqsData);

      // Agrupar FAQs por categoría
      const groupedFaqs = (faqsData.faqs || []).reduce((acc, faq) => {
        const category = faq.category || 'General';
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push({ 
          question: faq.question || '', 
          answer: faq.answer || '' 
        });
        return acc;
      }, {});

      // Convertir a formato de array y ordenar por categoría
      const faqsArray = Object.keys(groupedFaqs)
        .sort()
        .map(category => ({
        category,
        questions: groupedFaqs[category]
      }));

      console.log('FAQs agrupadas:', faqsArray);
      setFaqs(faqsArray);
      setSettings(settingsData.settings);
    } catch (error) {
      console.error('Error loading FAQs:', error);
      // Si hay error, usar array vacío en lugar de los FAQs hardcodeados
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  const oldFaqs = [
    {
      category: 'Compras y Pedidos',
      questions: [
        {
          question: '¿Cómo puedo realizar un pedido?',
          answer: 'Este es un catálogo de muestra para demostración. Actualmente no procesamos pedidos reales. En una implementación real, podrías agregar productos al carrito y proceder al checkout.'
        },
        {
          question: '¿Qué métodos de pago aceptan?',
          answer: 'En un escenario real, aceptaríamos tarjetas de crédito/débito, PayPal, transferencias bancarias y otros métodos de pago populares en tu región.'
        },
        {
          question: '¿Puedo cancelar o modificar mi pedido?',
          answer: 'Normalmente, podrías modificar o cancelar tu pedido dentro de las primeras 24 horas después de realizado, siempre que no haya sido enviado.'
        },
        {
          question: '¿Emiten factura?',
          answer: 'Sí, para cada compra se emite una factura electrónica que se envía automáticamente a tu correo electrónico.'
        }
      ]
    },
    {
      category: 'Envíos y Entregas',
      questions: [
        {
          question: '¿Cuánto tiempo tarda el envío?',
          answer: 'Los tiempos de envío varían según tu ubicación: \n- Envío estándar: 5-7 días hábiles\n- Envío express: 2-3 días hábiles\n- Envío mismo día (ciudades seleccionadas): dentro de 24 horas'
        },
        {
          question: '¿Cuál es el costo del envío?',
          answer: 'El envío es GRATIS en compras superiores a $50. Para compras menores, el costo varía entre $5 y $10 según la ubicación y el peso del paquete.'
        },
        {
          question: '¿Hacen envíos internacionales?',
          answer: 'Actualmente realizamos envíos a toda la región. Para envíos internacionales, contáctanos para obtener una cotización personalizada.'
        },
        {
          question: '¿Cómo puedo rastrear mi pedido?',
          answer: 'Una vez que tu pedido sea enviado, recibirás un número de seguimiento por correo electrónico para que puedas rastrear tu paquete en tiempo real.'
        }
      ]
    },
    {
      category: 'Devoluciones y Cambios',
      questions: [
        {
          question: '¿Cuál es su política de devoluciones?',
          answer: 'Aceptamos devoluciones dentro de los 30 días posteriores a la recepción del producto. El artículo debe estar sin usar, en su empaque original y con todas las etiquetas.'
        },
        {
          question: '¿Cómo inicio una devolución?',
          answer: 'Puedes iniciar una devolución desde tu cuenta en la sección "Mis Pedidos". Selecciona el artículo que deseas devolver y sigue las instrucciones.'
        },
        {
          question: '¿Quién paga el envío de devolución?',
          answer: 'Si la devolución es por un defecto o error de nuestra parte, nosotros cubrimos el costo del envío. En otros casos, el cliente asume el costo del envío de devolución.'
        },
        {
          question: '¿Cuándo recibiré mi reembolso?',
          answer: 'Una vez que recibamos y verifiquemos el producto devuelto, procesaremos tu reembolso en 5-10 días hábiles. El dinero aparecerá en tu método de pago original.'
        }
      ]
    },
    {
      category: 'Productos y Stock',
      questions: [
        {
          question: '¿Los productos son originales?',
          answer: 'Sí, todos nuestros productos son 100% originales y vienen con garantía del fabricante. Trabajamos directamente con distribuidores autorizados.'
        },
        {
          question: '¿Qué hago si un producto está agotado?',
          answer: 'Puedes activar la notificación de "Avisar cuando esté disponible" y te enviaremos un correo cuando el producto vuelva a estar en stock.'
        },
        {
          question: '¿Los colores y tamaños son exactos?',
          answer: 'Hacemos nuestro mejor esfuerzo para mostrar colores precisos, pero pueden variar ligeramente según tu pantalla. Las medidas de talla están detalladas en cada producto.'
        },
        {
          question: '¿Ofrecen garantía en los productos?',
          answer: 'Todos los productos electrónicos incluyen garantía del fabricante. Los demás artículos tienen una garantía de satisfacción de 30 días.'
        }
      ]
    },
    {
      category: 'Cuenta y Seguridad',
      questions: [
        {
          question: '¿Es seguro comprar en su sitio?',
          answer: 'Absolutamente. Utilizamos encriptación SSL y cumplimos con los estándares de seguridad PCI DSS para proteger tu información personal y financiera.'
        },
        {
          question: '¿Necesito crear una cuenta para comprar?',
          answer: 'No es obligatorio, pero crear una cuenta te permite rastrear pedidos, guardar direcciones, acceder a ofertas exclusivas y gestionar devoluciones más fácilmente.'
        },
        {
          question: '¿Cómo cambio mi contraseña?',
          answer: 'Ve a "Mi Cuenta" > "Configuración" > "Cambiar Contraseña". También puedes usar la opción "Olvidé mi contraseña" en el login.'
        },
        {
          question: '¿Qué hacen con mis datos personales?',
          answer: 'Protegemos tu privacidad. Solo usamos tus datos para procesar pedidos y mejorar tu experiencia. Nunca vendemos tu información a terceros. Lee nuestra Política de Privacidad para más detalles.'
        }
      ]
    }
  ];

  const toggleQuestion = (categoryIndex, questionIndex) => {
    const index = `${categoryIndex}-${questionIndex}`;
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-page">
      <div className="container">
        <div className="faq-header">
          <h1>Preguntas Frecuentes</h1>
          <p>Encuentra respuestas a las preguntas más comunes sobre nuestros productos y servicios</p>
        </div>

        <div className="faq-content">
          {faqs.length === 0 ? (
            <div className="no-faqs">
              <p>No hay preguntas frecuentes disponibles en este momento.</p>
              <p>Por favor, contacta a nuestro equipo de soporte si tienes alguna pregunta.</p>
            </div>
          ) : (
            faqs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="faq-category">
              <h2 className="faq-category-title">{category.category}</h2>
              <div className="faq-list">
                  {category.questions && category.questions.length > 0 ? (
                    category.questions.map((item, questionIndex) => (
                  <div
                    key={questionIndex}
                    className={`faq-item ${openIndex === `${categoryIndex}-${questionIndex}` ? 'faq-item-open' : ''}`}
                  >
                    <button
                      className="faq-question"
                      onClick={() => toggleQuestion(categoryIndex, questionIndex)}
                    >
                      <span>{item.question}</span>
                      <span className="faq-icon">
                        {openIndex === `${categoryIndex}-${questionIndex}` ? '−' : '+'}
                      </span>
                    </button>
                    <div className="faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                    ))
                  ) : (
                    <p>No hay preguntas en esta categoría.</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="faq-contact">
          <div className="faq-contact-card">
            <h3>¿No encontraste lo que buscabas?</h3>
            <p>Nuestro equipo de soporte está listo para ayudarte</p>
            <div className="faq-contact-buttons">
              <a href="/contact" className="btn btn-primary">
                Contactar Soporte
              </a>
              {settings?.contact?.phone && (
                <a href={`tel:${settings.contact.phone}`} className="btn btn-secondary">
                  {settings.contact.phone}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
