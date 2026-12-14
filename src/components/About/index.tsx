import React, { useState } from 'react';
import { AnimatePresence, type Variants } from 'framer-motion';
import { Code, Palette, Zap, Globe } from 'lucide-react';

import {
  SiSpringboot,
  SiMysql,
  SiOpenjdk,
  SiDocker,
  SiJest,
} from 'react-icons/si';

// 1. Importar os ícones de tecnologia da react-icons
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaSass,
  FaFigma,
  FaDatabase, // para banco de dados genérico
} from 'react-icons/fa';

import {
  SiTypescript,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiStyledcomponents,
  SiTestinglibrary,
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
  const [activeStack, setActiveStack] = useState<'frontend' | 'backend' | 'studying'>(
    'frontend'
  );

  /**
   * Estatísticas do desenvolvedor
   */
  const stats: Stat[] = [
    { number: '8', label: 'Projetos publicados' },
    { number: '144h', label: 'Voluntariado front-end (Lacrei Saúde)' },
    { number: '1', label: 'Formação EBAC concluída' },
    { number: 'ADS', label: 'em andamento (Estácio)' },
  ];

  /**
   * Tecnologias conhecidas com os novos ícones
   */
  const technologiesFront: Technology[] = [
    { name: 'React', icon: FaReact },
    { name: 'TypeScript', icon: SiTypescript },
    { name: 'JavaScript', icon: SiJavascript },
    { name: 'HTML5', icon: FaHtml5 },
    { name: 'CSS3', icon: FaCss3Alt },
    { name: 'Styled Components', icon: SiStyledcomponents },
    { name: 'SASS', icon: FaSass },
    { name: 'Tailwind CSS', icon: SiTailwindcss },
    { name: 'Git', icon: FaGitAlt },
    { name: 'GitHub', icon: FaGithub },
    { name: 'Vercel', icon: SiVercel },
    { name: 'Figma', icon: FaFigma },
    { name: 'Jest', icon: SiJest },
    { name: 'Testing Library', icon: SiTestinglibrary },
  ];

  const technologiesBack: Technology[] = [
    { name: 'Java', icon: SiOpenjdk },
    { name: 'Lógica de Programação', icon: Code },
    { name: 'Estrutura de Dados', icon: FaDatabase },
    { name: 'APIs REST', icon: FaDatabase },
    { name: 'SQL (básico)', icon: FaDatabase },
  ];

  const technologiesStudying: Technology[] = [
    { name: 'Spring Boot', icon: SiSpringboot },
    { name: 'Next.js', icon: SiNextdotjs },
    { name: 'Docker', icon: SiDocker },
    { name: 'MySQL', icon: SiMysql },
  ];

  /**
   * Habilidades principais
   */
  const skills: Skill[] = [
    {
      icon: Code,
      title: 'Front-End & Design Systems',
      description:
        'Desenvolvimento front-end com React e TypeScript, com foco em componentes reutilizáveis (Atomic Design), acessibilidade (WCAG) e interfaces responsivas. Experiência prática em Design System como voluntário na Lacrei Saúde.',
    },
    {
      icon: Palette,
      title: 'Back-End & Integrações',
      description:
        'Estudos de back-end com Java e Spring Boot (noções básicas) e conceitos de APIs REST. No front-end, consumo de APIs públicas nos meus projetos, como NASA e Spotify no Visualizador APOD. Banco de dados em estudo na faculdade e nos cursos.',
    },
    {
      icon: Zap,
      title: 'Qualidade & Testes',
      description:
        'Preocupação com código limpo e organizado. Testes unitários com Jest e Testing Library nos meus projetos e na Lacrei Saúde, onde também participei da auditoria de Design Tokens do Design System.',
    },
    {
      icon: Globe,
      title: 'Deploy & Ferramentas',
      description:
        'Publicação dos meus projetos na Vercel e no GitHub Pages, versionamento com Git e GitHub e organização do código com ESLint e Prettier. Em estudo: Docker e automação com GitHub Actions.',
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
    { id: 'studying', name: 'Em estudo', data: technologiesStudying },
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
            Sou estudante de Análise e Desenvolvimento de Sistemas (ADS) na
            Estácio, com conclusão prevista para 2028, e desenvolvedor Full
            Stack em formação — concluí o curso Desenvolvedor Full Stack Java
            da EBAC em 2025. Busco minha primeira oportunidade de estágio em
            programação.
            <br />
            <br />
            Na prática, construo projetos próprios com React, TypeScript e
            JavaScript, todos publicados com código aberto no GitHub, e atuei
            como desenvolvedor front-end voluntário na Lacrei Saúde,
            trabalhando com acessibilidade (WCAG), Atomic Design e Design
            System em um contexto real. No back-end, estou estudando Java e
            Spring Boot, ainda em noções básicas.
            <br />
            <br />
            Antes da área de tecnologia, trabalhei com rotinas
            administrativas e fiscais, e-commerce, cadastro de produtos,
            gestão de pedidos e atendimento ao cliente — experiência que me
            deu visão de processo, organização e comunicação com áreas de
            negócio. Inglês intermediário.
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
                    setActiveStack(stack.id as 'frontend' | 'backend' | 'studying')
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