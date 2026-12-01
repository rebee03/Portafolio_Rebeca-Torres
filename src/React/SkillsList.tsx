import { useState } from "react";

const CategoryIcons = {
  "Desarrollo Full-Stack": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] flex-shrink-0"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="M6 8h.01" />
      <path d="M10 8h.01" />
      <path d="M14 8h.01" />
    </svg>
  ),
  "Cloud, Seguridad & DevOps": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] flex-shrink-0"
    >
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  ),
  "Sistemas, Redes & Compiladores": (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-[var(--sec)] flex-shrink-0"
    >
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" x2="20" y1="19" y2="19" />
    </svg>
  ),
};

const SkillsList = () => {
  const [openItem, setOpenItem] = useState<string | null>(
    "Desarrollo Full-Stack"
  );

  const skills: Record<keyof typeof CategoryIcons, string[]> = {
    "Desarrollo Full-Stack": [
      "Interfaces modernas con React, TypeScript, Redux Toolkit y Tailwind CSS",
      "Diseño e integración de APIs REST con Node.js, Python (Flask) y Go",
      "Bases de datos relacionales (PostgreSQL / MySQL) y pruebas E2E con Cypress",
    ],
    "Cloud, Seguridad & DevOps": [
      "Identidad y seguridad en AWS: IAM, Amazon Cognito, JWT y Biometría (Rekognition)",
      "Arquitecturas multi-cloud en AWS y Azure (EC2/VMs, S3/Blob, RDS, Load Balancers, Lambda/Functions)",
      "Contenerización con Docker, Docker Compose y pipelines CI/CD en GitHub Actions",
    ],
    "Sistemas, Redes & Compiladores": [
      "Administración de entornos Linux, Bash y mantenimiento de hardware/software",
      "Diseño de compiladores e intérpretes (ANTLR4, AST, tabla de símbolos)",
      "Infraestructura de redes empresariales Cisco (EIGRP, VLANs, VTP, DHCP Relay, ACLs)",
    ],
  };

  const toggleItem = (item: string) => {
    setOpenItem(openItem === item ? null : item);
  };

  return (
    <div className="text-left pt-3 md:pt-9 w-full lg:w-auto">
      <h2 className="text-sm uppercase tracking-widest text-[var(--sec)] mb-1 font-medium">
        Especialidades
      </h2>
      <h3 className="text-[var(--white)] text-3xl md:text-4xl font-semibold md:mb-6">
        ¿Qué hago?
      </h3>
      <ul className="space-y-4 mt-4 text-lg">
        {(Object.entries(skills) as [keyof typeof CategoryIcons, string[]][]).map(
          ([category, items]) => (
            <li key={category} className="w-full">
              <div
                onClick={() => toggleItem(category)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleItem(category);
                  }
                }}
                className="md:w-[440px] w-full bg-[#1414149c] rounded-2xl text-left hover:border-[#a476ff50] transition-all border border-[var(--white-icon-tr)] cursor-pointer overflow-hidden"
              >
                <div className="flex items-center gap-3 p-4">
                  {CategoryIcons[category]}
                  <div className="flex items-center gap-2 flex-grow justify-between min-w-0">
                    <span className="block truncate text-[var(--white)] text-base md:text-lg font-medium">
                      {category}
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className={`w-6 h-6 text-[var(--white-icon)] transform transition-transform flex-shrink-0 ${
                        openItem === category ? "rotate-180 text-[var(--sec)]" : ""
                      }`}
                    >
                      <path d="M11.9999 13.1714L16.9497 8.22168L18.3639 9.63589L11.9999 15.9999L5.63599 9.63589L7.0502 8.22168L11.9999 13.1714Z"></path>
                    </svg>
                  </div>
                </div>

                <div
                  className={`transition-all duration-300 px-4 ${
                    openItem === category
                      ? "max-h-[500px] pb-4 opacity-100"
                      : "max-h-0 opacity-0"
                  }`}
                >
                  <ul className="space-y-2 text-[var(--white-icon)] text-sm leading-relaxed">
                    {items.map((item, index) => (
                      <li key={index} className="flex items-start gap-2.5">
                        <span className="text-[var(--sec)] mt-0.5">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default SkillsList;
