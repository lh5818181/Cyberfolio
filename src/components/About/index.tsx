import React, { useState } from 'react';
import { AnimatePresence, type Variants } from 'framer-motion';
import { Code, Palette, Zap, Globe } from 'lucide-react';

import {
  SiSpringboot,
  SiMysql,
  SiMongodb,
  SiPostgresql,
  SiOpenjdk,
  SiPhp,
  SiCplusplus,
  SiSharp,
  SiDocker,
} from 'react-icons/si';
import { GiTestTubes } from 'react-icons/gi'; // para testes (JUnit, Mockito)

// 1. Importar os ícones de tecnologia da react-icons
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaSass,
  FaFigma,
  FaDatabase, // para JDBC e bancos genéricos
} from 'react-icons/fa';

import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiStyledcomponents,
  SiTestinglibrary,
  SiCypress,
  SiVercel,
} from 'react-icons/si';

import {
  AboutContainer,
  AboutContent,
  TextContent,
  SectionTitle,
  Description,
  StatsContainer,
  StatItem,
  StatNumber,
  StatLabel,
  SkillsContent,
  SkillsTitle,
  TechGrid,
  TechItem,
  TechIcon,
  TechName,
  SkillCards,
  SkillCard,
  SkillHeader,
  SkillIcon,
  SkillTitle,
  SkillDescription,
  TechContainer,
  TabContentContainer,
  TabsContainer,
  TabButton,
} from './styles';

/**
 * Interface para estatísticas
 */
interface Stat {
  number: string;
  label: string;
}

/**
 * Interface para tecnologias (atualizada para usar componentes de ícone)
 */
interface Technology {
  name: string;
  icon: React.ComponentType<{ size?: number }>;
}

/**
 * Interface para habilidades
 */
interface Skill {
  icon: React.ComponentType<{ size?: number }>;
  title: string;
  description: string;
}

/**
 * Props do componente About
 */
interface AboutProps {
  className?: string;
}

/**
 * Componente About
 *
 * Seção sobre o desenvolvedor com:
 * - Descrição pessoal e profissional
 * - Estatísticas de experiência
 * - Grid de tecnologias conhecidas
 * - Cards de habilidades principais
 * - Animações de entrada escalonadas
 */
const About: React.FC<AboutProps> = ({ className }) => {
  // Novo estado para controlar a aba ativa
  const [activeStack, setActiveStack] = useState<'frontend' | 'backend'>(
    'frontend'
  );

  /**
   * Estatísticas do desenvolvedor
   */
  const stats: Stat[] = [
    { number: '1000+', label: 'Horas de Código' },
    { number: '10+', label: 'Projetos de Estudo' },
    { number: '2', label: 'Formações Concluídas' },
    { number: '100%', label: 'Aprendizado Contínuo' },
  ];

  /**
   * Tecnologias conhecidas com os novos ícones
   */
  const technologiesFront: Technology[] = [
    { name: 'React', icon: FaReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'Next.js', icon: SiNextdotjs },
    { name: 'HTML5', icon: FaHtml5 },
    { name: 'CSS3', icon: FaCss3Alt },
    { name: 'Git', icon: FaGitAlt },
    { name: 'Github', icon: FaGithub },
    { name: 'SASS', icon: FaSass },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Styled Components', icon: SiStyledcomponents },
    { name: 'Testing Library', icon: SiTestinglibrary },
    { name: 'Cypress', icon: SiCypress },
    { name: 'Vercel', icon: SiVercel },
    { name: 'Figma', icon: FaFigma },
  ];

  const technologiesBack: Technology[] = [
    { name: 'Java', icon: SiOpenjdk },
    { name: 'Lógica de Programação', icon: Code },
    { name: 'Estrutura de Dados', icon: FaDatabase },
    { name: 'Spring Boot', icon: SiSpringboot },
    { name: 'APIs RESTful', icon: FaDatabase },
    { name: 'MySQL', icon: SiMysql },
    { name: 'JDBC', icon: FaDatabase },
    { name: 'JUnit', icon: GiTestTubes },
    { name: 'Mockito', icon: GiTestTubes },
    { name: 'MongoDB', icon: SiMongodb },
    { name: 'PostgreSQL', icon: SiPostgresql },
    { name: 'PHP', icon: SiPhp },
    { name: 'C++', icon: SiCplusplus },
    { name: 'C#', icon: SiSharp },
    { name: 'Docker', icon: SiDocker },
  ];

  /**
   * Habilidades principais
   */
  const skills: Skill[] = [
    {
      icon: Code,
      title: 'Front-End & Design Systems',
      description:
        'Especialista em React e TypeScript, com foco em arquitetura modular (Atomic Design) e acessibilidade (WCAG). Experiência real na evolução de Design Systems e criação de interfaces responsivas com foco em UX e performance.',
    },
    {
      icon: Palette,
      title: 'Back-End & Integrações',
      description:
        'Desenvolvimento de APIs RESTful utilizando Java e Spring Boot. Experiência na integração segura de dados no Front-End, consumo de serviços complexos e manipulação de bancos de dados SQL e NoSQL.',
    },
    {
      icon: Zap,
      title: 'Qualidade & Estabilização',
      description:
        'Foco em Clean Code e redução de débito técnico. Atuação em auditoria de Design Tokens e implementação de testes automatizados (Jest, Testing Library, JUnit e Mockito) para garantir estabilidade em ambientes de produção.',
    },
    {
      icon: Globe,
      title: 'DevOps & Performance',
      description:
        'Automação de fluxos com CI/CD (GitHub Actions) e otimização de entrega de mídias via Cloudinary CDN. Gestão de deploys em ambientes de Staging/Produção e familiaridade com Docker e infraestrutura escalável.',
    },
  ];

  /**
   * Variantes de animação para o container principal
   */
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  /**
   * Variantes de animação para itens individuais
   */
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  /**
   * Variantes de animação para estatísticas
   */
  const statVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: (index: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        type: 'spring',
        stiffness: 300,
        damping: 20,
      },
    }),
  };

  /**
   * Variantes de animação para tecnologias
   */
  const techVariants: Variants = {
    hidden: { opacity: 0, scale: 0 },
    visible: (index: number) => ({
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        delay: index * 0.05,
        type: 'spring',
        stiffness: 300,
        damping: 20,
      },
    }),
  };

  /**
   * Variantes de animação para cards de habilidades
   */
  const skillCardVariants: Variants = {
    hidden: { opacity: 0, x: -30 },
    visible: (index: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        delay: index * 0.1,
        ease: 'easeOut',
      },
    }),
  };

  // Nova Definição das Stacks para o sistema de abas
  const STACKS = [
    { id: 'frontend', name: 'Front End', data: technologiesFront },
    { id: 'backend', name: 'Back End', data: technologiesBack },
    // Adicione outras stacks se necessário (ex: 'devops')
  ];

  return (
    <AboutContainer id="about" className={className}>
      <AboutContent>
        {/* Conteúdo textual e estatísticas */}
        <TextContent
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SectionTitle variants={itemVariants}>Sobre Mim</SectionTitle>

          <Description variants={itemVariants}>
            Sou Desenvolvedor Full-Stack, formado nos cursos de Front-End e
            Back-End Java pela EBAC, e graduando em Análise e Desenvolvimento
            de Sistemas pela Estácio. Minha trajetória combina fundamentação
            acadêmica (redes, banco de dados, arquitetura de computadores,
            segurança da informação) com prática de mercado — atuei como
            desenvolvedor front-end voluntário no projeto Lacrei Saúde, onde
            apliquei acessibilidade (WCAG) e Atomic Design em um contexto
            real.
            <br />
            <br />
            Tenho facilidade para aprender novas stacks rapidamente: já
            construí aplicações com React, Next.js e Java/Spring Boot, além de
            experiência inicial com PHP, C++ e C#, sempre buscando entender a
            fundo como as coisas funcionam antes de escalar em complexidade.
          </Description>

          {/* Estatísticas */}
          <StatsContainer variants={itemVariants}>
            {stats.map((stat, index) => (
              <StatItem
                key={stat.label}
                variants={statVariants}
                custom={index}
                whileHover={{
                  scale: 1.05,
                  transition: { type: 'spring', stiffness: 300, damping: 20 },
                }}
              >
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatItem>
            ))}
          </StatsContainer>
        </TextContent>

        {/* Habilidades e tecnologias */}
        <SkillsContent
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <SkillsTitle variants={itemVariants}>
            Tecnologias & Ferramentas
          </SkillsTitle>

          <TechContainer variants={itemVariants}>
            {/* Botões das Abas */}
            <TabsContainer>
              {STACKS.map((stack) => (
                <TabButton
                  key={stack.id}
                  $isActive={activeStack === stack.id}
                  onClick={() =>
                    setActiveStack(stack.id as 'frontend' | 'backend')
                  }
                >
                  {stack.name}
                </TabButton>
              ))}
            </TabsContainer>

            {/* Conteúdo das Abas (Animado) */}
            <TabContentContainer>
              <AnimatePresence mode="wait">
                {STACKS.map(
                  (stack) =>
                    activeStack === stack.id && (
                      <TechGrid
                        key={stack.id}
                        // Animações de entrada e saída
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                      >
                        {stack.data.map((tech, index) => {
                          const IconComponent = tech.icon;
                          return (
                            <TechItem
                              key={tech.name}
                              variants={techVariants}
                              custom={index}
                              whileHover={{
                                scale: 1.1,
                                rotate: 5,
                                transition: {
                                  type: 'spring',
                                  stiffness: 300,
                                  damping: 20,
                                },
                              }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <TechIcon>
                                <IconComponent size={20} />
                              </TechIcon>
                              <TechName>{tech.name}</TechName>
                            </TechItem>
                          );
                        })}
                      </TechGrid>
                    )
                )}
              </AnimatePresence>
            </TabContentContainer>
          </TechContainer>

          <SkillsTitle variants={itemVariants}>
            Principais Habilidades
          </SkillsTitle>

          {/* Cards de habilidades */}
          <SkillCards>
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <SkillCard
                  key={skill.title}
                  variants={skillCardVariants}
                  custom={index}
                  whileHover={{
                    scale: 1.02,
                    transition: { type: 'spring', stiffness: 300, damping: 20 },
                  }}
                >
                  <SkillHeader>
                    <SkillIcon>
                      <IconComponent size={20} />
                    </SkillIcon>
                    <SkillTitle>{skill.title}</SkillTitle>
                  </SkillHeader>
                  <SkillDescription>{skill.description}</SkillDescription>
                </SkillCard>
              );
            })}
          </SkillCards>
        </SkillsContent>
      </AboutContent>
    </AboutContainer>
  );
};

export default About;