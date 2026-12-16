import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

import {
  Send,
  MapPin,
  Laptop,
  LoaderCircle,
  CheckCircle,
} from "lucide-react";

import type {
  ContactFields,
  SubmissionStatus,
} from "../types/contact";

import { socialNetworks } from "../data/socialNetworks";
import MotionTransition from "./MotionTransition";

const initialFields: ContactFields = {
  name: "",
  email: "",
  message: "",
};

function Contact() {

  const [fields, setFields] =
    useState<ContactFields>(initialFields);

  const [status, setStatus] =
    useState<SubmissionStatus>("idle");

  const [errorMessage, setErrorMessage] = useState("");

  const formId = import.meta.env.VITE_FORMSPREE_ID;

  // Un único manejador permite actualizar diferentes campos
  // utilizando el atributo name de cada elemento.

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {

    const { name, value } = event.target;

    setFields((prev) => ({
      ...prev,
      [name]: value,
    }));

    setStatus("idle");
    setErrorMessage("");
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (status === "sending") return;

    if (!formId || formId === "TU_FORM_ID") {
      setErrorMessage("El servicio de contacto aún no está configurado.");
      setStatus("error");
      return;
    }

    if (!fields.name.trim() || fields.message.trim().length < 10) {
      setErrorMessage("Completá tu nombre y un mensaje de al menos 10 caracteres.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMessage("");

    try {

      const response = await fetch(
        `https://formspree.io/f/${formId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: fields.name.trim(),
            email: fields.email.trim(),
            message: fields.message.trim(),
          }),
        }
      );

      // fetch no lanza automáticamente una excepción
      // ante respuestas HTTP 400 o 500.

      if (!response.ok) {
        throw new Error("No se pudo enviar el mensaje.");
      }

      setStatus("success");
      setFields(initialFields);

    } catch (error) {

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Ocurrió un error inesperado."
      );

      setStatus("error");
    }
  };

  const inputStyle = `
    w-full bg-white/5 border border-white/10
    rounded-xl px-4 py-3 text-white
    placeholder:text-gray-500
    focus:outline-none focus:border-secondary
    transition-colors
  `;

  return (
    <section
      id="contacto"
      className="min-h-screen flex items-center px-6 py-20"
    >

      <div className="w-full max-w-6xl mx-auto
                      grid grid-cols-1 lg:grid-cols-2
                      items-center gap-12">

        <MotionTransition direction="left" onScroll>

          <h2 className="text-5xl font-bold mb-6">
            Contacta<span className="text-secondary">me</span>
          </h2>

          <h3 className="text-2xl font-semibold mb-4">
            ¿Tenés un proyecto en mente?
          </h3>

          <p className="text-gray-400 leading-relaxed mb-8">
            Contame qué necesitás y trabajemos juntos
            para encontrar una solución tecnológica
            adaptada a tu proyecto.
          </p>

          <div className="space-y-6 mb-8">

            <div className="flex items-center gap-4">
              <MapPin size={28} className="text-secondary" />

              <div>
                <h4 className="font-semibold">Ubicación</h4>
                <p className="text-gray-400">
                  Santa Fe, Argentina
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Laptop size={28} className="text-secondary" />

              <div>
                <h4 className="font-semibold">Modalidad</h4>
                <p className="text-gray-400">
                  Disponible para proyectos remotos
                </p>
              </div>
            </div>

          </div>

          <div className="flex items-center gap-6">

            {socialNetworks.map(({ id, icon: Icon, name, url }) => (
              <a
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="text-white hover:text-secondary
                           transition-colors"
              >
                <Icon size={28} />
              </a>
            ))}

          </div>

        </MotionTransition>

        <MotionTransition
          direction="right"
          onScroll
          delay={0.2}
        >

          <form
            onSubmit={handleSubmit}
            className="bg-darkBg/70 border border-white/10
                       rounded-2xl p-6 md:p-8"
          >

            <fieldset
              disabled={status === "sending"}
              className="space-y-5"
            >

              <div>
                <label
                  htmlFor="name"
                  className="block mb-2 font-medium"
                >
                  Nombre
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  value={fields.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  autoComplete="name"
                  required
                  maxLength={100}
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block mb-2 font-medium"
                >
                  Correo electrónico
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  value={fields.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  autoComplete="email"
                  required
                  className={inputStyle}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block mb-2 font-medium"
                >
                  Mensaje
                </label>

                <textarea
                  id="message"
                  name="message"
                  value={fields.message}
                  onChange={handleChange}
                  placeholder="Contame sobre tu proyecto..."
                  rows={5}
                  minLength={10}
                  maxLength={3000}
                  required
                  className={`${inputStyle} resize-y`}
                />
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full flex items-center
                           justify-center gap-3
                           bg-secondary rounded-xl py-3
                           font-semibold cursor-pointer
                           hover:bg-orange-600
                           disabled:opacity-50
                           disabled:cursor-not-allowed
                           transition-colors"
              >

                {status === "sending" ? (
                  <>
                    <LoaderCircle
                      size={20}
                      className="animate-spin"
                    />
                    Enviando...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Enviar mensaje
                  </>
                )}

              </button>

            </fieldset>

            <div aria-live="polite">

              {status === "success" && (
                <div className="flex items-center gap-3
                                bg-green-500/10
                                text-green-400 p-4
                                rounded-xl mt-5">

                  <CheckCircle size={22} />
                  ¡Tu consulta fue enviada correctamente!

                </div>
              )}

              {status === "error" && (
                <p className="bg-red-500/10 text-red-400
                              p-4 rounded-xl mt-5">
                  {errorMessage}
                </p>
              )}

            </div>

            <p className="text-xs text-gray-400 mt-4">
              Los datos del formulario se procesan mediante
              Formspree para responder a tu consulta.
            </p>

          </form>

        </MotionTransition>

      </div>

    </section>
  );
}

export default Contact;