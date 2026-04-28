import React, { useEffect } from 'react';

function App() {
  useEffect(() => {
    const cursor = document.getElementById('cursor');
    const cursorRing = document.getElementById('cursor-ring');

    const onMouseMove = (e) => {
      if (cursor && cursorRing) {
        cursor.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
        cursorRing.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onMouseDown = () => {
      if (cursorRing) {
        cursorRing.style.transform += ' scale(0.8)';
      }
    };

    const onMouseUp = () => {
      if (cursorRing) {
        cursorRing.style.transform = cursorRing.style.transform.replace(' scale(0.8)', '');
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    // Hover effect for links/buttons
    const interactiveElements = document.querySelectorAll('button, a');
    const onMouseEnter = () => {
      if (cursorRing) {
        cursorRing.style.borderColor = 'white';
        cursorRing.style.width = '60px';
        cursorRing.style.height = '60px';
        cursorRing.style.marginTop = '-26px';
        cursorRing.style.marginLeft = '-26px';
      }
    };
    const onMouseLeave = () => {
      if (cursorRing) {
        cursorRing.style.borderColor = '#c8ff00';
        cursorRing.style.width = '40px';
        cursorRing.style.height = '40px';
        cursorRing.style.marginTop = '-16px';
        cursorRing.style.marginLeft = '-16px';
      }
    };

    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', onMouseEnter);
      el.addEventListener('mouseleave', onMouseLeave);
    });

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      interactiveElements.forEach(el => {
        el.removeEventListener('mouseenter', onMouseEnter);
        el.removeEventListener('mouseleave', onMouseLeave);
      });
    };
  }, []);

  return (
    <div className="text-on-surface font-body selection:bg-primary selection:text-background min-h-screen bg-background">
      <div className="noise-overlay"></div>
      <div className="custom-cursor hidden md:block" id="cursor"></div>
      <div className="custom-cursor-ring hidden md:block" id="cursor-ring"></div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#080808]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4 max-w-full">
        <div className="text-2xl font-black text-[#f5f5f3] tracking-tighter font-display uppercase">JE.</div>
        <div className="hidden md:flex gap-10 items-center">
          <a className="text-[#888888] font-label uppercase text-xs hover:text-[#f5f5f3] transition-colors duration-300" href="#metodologia">Metodologia</a>
          <a className="text-[#888888] font-label uppercase text-xs hover:text-[#f5f5f3] transition-colors duration-300" href="#dashboard">Dashboard</a>
          <a className="text-[#888888] font-label uppercase text-xs hover:text-[#f5f5f3] transition-colors duration-300" href="#sobre">Especialista</a>
          <a className="text-[#888888] font-label uppercase text-xs hover:text-[#f5f5f3] transition-colors duration-300" href="#passo-a-passo">Passo a Passo</a>
          <button className="bg-primary text-background px-6 py-2 font-label font-bold uppercase tracking-tight text-sm scale-95 active:duration-150 transition-transform">Get Access</button>
        </div>
        <div className="md:hidden">
          <span className="material-symbols-outlined text-primary">menu</span>
        </div>
      </nav>

      {/* SEÇÃO 1: HERO */}
      <header className="relative min-h-screen flex items-center pt-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img alt="Portrait" className="w-full h-full object-cover object-center image-editorial-filter opacity-40 mix-blend-luminosity" src="https://ik.imagekit.io/otje6jd5l/Design%20sem%20nome%20-%202026-03-27T174249.714.png" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <span className="font-label text-primary uppercase tracking-[0.3em] text-xs mb-6 block">Inteligência Operacional</span>
            <h1 className="font-display text-5xl md:text-[6rem] lg:text-[7rem] leading-[0.85] text-on-surface uppercase mb-8 tracking-tighter">
              DONO DE NEGÓCIO, PARE DE PERDER <span className="text-primary italic font-editorial lowercase tracking-normal">vendas</span> POR DESORGANIZAÇÃO COMERCIAL.
            </h1>
            <p className="text-xl md:text-2xl text-on-surface-variant font-body max-w-2xl mb-12 leading-relaxed">
              Transforme sua equipe em uma máquina de conversão. Implemente automações, cadências e um CRM inteligente para aumentar drasticamente suas taxas de atendimento, agendamento, comparecimento e fechamento.
            </p>
            <div className="flex flex-col md:flex-row gap-6">
              <button className="bg-primary text-background px-10 py-5 font-label font-bold uppercase tracking-tight text-lg hover:bg-on-surface transition-colors">
                QUERO OTIMIZAR MEU COMERCIAL
              </button>
              <button className="border border-surface-container-high text-on-surface px-10 py-5 font-label font-bold uppercase tracking-tight text-lg hover:bg-on-surface hover:text-background transition-colors">
                VER METODOLOGIA
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* SEÇÃO 2: METODOLOGIA */}
      <section className="py-32 bg-background relative border-t border-surface-container-high" id="metodologia">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
            <div className="max-w-4xl">
              <span className="font-label text-on-surface-variant uppercase text-xs mb-4 block tracking-widest">O Ecossistema</span>
              <h2 className="font-display text-5xl md:text-7xl uppercase leading-none">ARQUITETURA DE <br /><span className="text-primary">ALTA CONVERSÃO</span></h2>
            </div>
            <p className="font-label text-on-surface-variant text-sm md:text-right max-w-xs uppercase leading-relaxed font-bold">
              O método validado para estruturar o seu comercial de ponta a ponta.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-surface-container-high">
            <div className="bg-background p-12 hover:bg-surface-container-lowest transition-colors group">
              <span className="font-display text-9xl text-primary opacity-20 group-hover:opacity-100 transition-opacity block mb-8">D</span>
              <h3 className="font-display text-2xl uppercase mb-6">DIAGNÓSTICO</h3>
              <p className="text-on-surface-variant mb-8 leading-relaxed">Mapeamento completo do seu funil atual. Identificamos os gargalos onde sua empresa está perdendo dinheiro hoje: seja na demora do primeiro atendimento ou na falta de follow-up.</p>
            </div>
            <div className="bg-background p-12 hover:bg-surface-container-lowest transition-colors group">
              <span className="font-display text-9xl text-primary opacity-20 group-hover:opacity-100 transition-opacity block mb-8">O</span>
              <h3 className="font-display text-2xl uppercase mb-6">OTIMIZAÇÃO</h3>
              <p className="text-on-surface-variant mb-8 leading-relaxed">Implementação de ferramentas de CRM e automações. Criamos réguas de relacionamento para que nenhum lead esfrie e o trabalho manual da sua equipe seja reduzido.</p>
            </div>
            <div className="bg-background p-12 hover:bg-surface-container-lowest transition-colors group">
              <span className="font-display text-9xl text-primary opacity-20 group-hover:opacity-100 transition-opacity block mb-8">R</span>
              <h3 className="font-display text-2xl uppercase mb-6">ROTINA E CADÊNCIA</h3>
              <p className="text-on-surface-variant mb-8 leading-relaxed">Estruturação do dia a dia do seu time de vendas internas (Inside Sales). Cadências claras de prospecção: seus vendedores saberão exatamente quem, quando e por onde contatar.</p>
            </div>
            <div className="bg-background p-12 hover:bg-surface-container-lowest transition-colors group">
              <span className="font-display text-9xl text-primary opacity-20 group-hover:opacity-100 transition-opacity block mb-8">C</span>
              <h3 className="font-display text-2xl uppercase mb-6">CONVERSÃO E CONTROLE</h3>
              <p className="text-on-surface-variant mb-8 leading-relaxed">Acompanhamento de metas e gestão guiada por dados. Monitoramos de perto as taxas para garantir que os agendamentos virem contratos assinados e dinheiro no caixa.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: COMPARAÇÃO */}
      <section className="py-32 bg-surface-container-lowest border-t border-surface-container-high">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="font-display text-5xl md:text-6xl uppercase mb-16 text-center">
            A MESMA EMPRESA. <br />
            <span className="text-primary italic font-editorial lowercase tracking-normal">Resultados completamente diferentes.</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-12 border border-red-500/20 bg-background relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50"></div>
              <ul className="space-y-8 relative z-10">
                <li className="flex gap-4 items-start">
                  <span className="text-red-500 font-bold mt-1 text-xl">[X]</span>
                  <p className="text-on-surface-variant text-lg">Leads esfriam pela demora no primeiro atendimento.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-red-500 font-bold mt-1 text-xl">[X]</span>
                  <p className="text-on-surface-variant text-lg">Alta taxa de "no-show" (clientes não comparecem às reuniões/consultas).</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-red-500 font-bold mt-1 text-xl">[X]</span>
                  <p className="text-on-surface-variant text-lg">Vendedores esquecem de fazer follow-up com quem não fechou.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-red-500 font-bold mt-1 text-xl">[X]</span>
                  <p className="text-on-surface-variant text-lg">Gestor não tem visibilidade das métricas e das taxas de conversão.</p>
                </li>
              </ul>
            </div>
            <div className="p-12 border border-primary/20 bg-background relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-primary"></div>
              <ul className="space-y-8 relative z-10">
                <li className="flex gap-4 items-start">
                  <span className="text-primary font-bold mt-1 text-xl">[✓]</span>
                  <p className="text-on-surface text-lg">Atendimento inicial imediato com auxílio de automações.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary font-bold mt-1 text-xl">[✓]</span>
                  <p className="text-on-surface text-lg">Cadências de lembretes que garantem o comparecimento do lead.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary font-bold mt-1 text-xl">[✓]</span>
                  <p className="text-on-surface text-lg">Follow-up estruturado, previsível e guiado ativamente pelo CRM.</p>
                </li>
                <li className="flex gap-4 items-start">
                  <span className="text-primary font-bold mt-1 text-xl">[✓]</span>
                  <p className="text-on-surface text-lg">Dashboard claro com previsibilidade de vendas e metas sendo batidas.</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: DASHBOARD / MÉTRICAS */}
      <section className="py-32 bg-background border-t border-surface-container-high" id="dashboard">
        <div className="container mx-auto px-6">
          <h2 className="font-display text-5xl uppercase mb-16 text-center">
            ONDE NOSSA <span className="text-primary">LUPA VAI ESTAR</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-10 border border-surface-container-high bg-surface-container-lowest hover:border-primary transition-colors flex flex-col justify-between h-80 group">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary transition-colors mb-4">timer</span>
              <div>
                <h4 className="font-display text-2xl uppercase mb-4">Taxa de Atendimento (SLA)</h4>
                <p className="text-on-surface-variant font-label text-sm uppercase">Tempo de resposta do seu time comercial ao receber um novo lead. Velocidade é crucial para não perder o timing da venda.</p>
              </div>
            </div>
            <div className="p-10 border border-surface-container-high bg-surface-container-lowest hover:border-primary transition-colors flex flex-col justify-between h-80 group">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary transition-colors mb-4">calendar_month</span>
              <div>
                <h4 className="font-display text-2xl uppercase mb-4">Taxa de Agendamento</h4>
                <p className="text-on-surface-variant font-label text-sm uppercase">Qual porcentagem dos contatos realizados realmente se transforma em uma reunião, avaliação ou visita agendada.</p>
              </div>
            </div>
            <div className="p-10 border border-surface-container-high bg-surface-container-lowest hover:border-primary transition-colors flex flex-col justify-between h-80 group">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary transition-colors mb-4">how_to_reg</span>
              <div>
                <h4 className="font-display text-2xl uppercase mb-4">Taxa de Comparecimento (Show-up)</h4>
                <p className="text-on-surface-variant font-label text-sm uppercase">O fim dos "furos". Medimos e otimizamos quantos dos leads agendados efetivamente aparecem para a negociação.</p>
              </div>
            </div>
            <div className="p-10 border border-surface-container-high bg-surface-container-lowest hover:border-primary transition-colors flex flex-col justify-between h-80 group">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant group-hover:text-primary transition-colors mb-4">insights</span>
              <div>
                <h4 className="font-display text-2xl uppercase mb-4">Taxa de Conversão Final</h4>
                <p className="text-on-surface-variant font-label text-sm uppercase">A métrica de ouro. Quantos desses comparecimentos se transformam em clientes pagantes e contratos assinados.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: SOBRE O ESPECIALISTA */}
      <section className="py-40 bg-surface-container-lowest overflow-hidden border-t border-surface-container-high" id="sobre">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="w-full lg:w-1/2 relative">
              <div className="aspect-[4/5] relative overflow-hidden">
                <img alt="João Emílio" className="w-full h-full object-cover image-editorial-filter" src="https://ik.imagekit.io/otje6jd5l/Design%20sem%20nome%20-%202026-03-27T022908.537.png" />
              </div>
            </div>
            <div className="w-full lg:w-1/2">
              <h2 className="font-display text-7xl uppercase mb-4 leading-tight">João Emílio</h2>
              <span className="font-label text-primary uppercase text-sm tracking-widest mb-12 block border-y border-surface-container-high py-4">Especialista em Otimização Comercial e Tecnologia para Vendas</span>
              <div className="space-y-6 text-xl text-on-surface-variant leading-relaxed">
                <p>
                  "Meu trabalho não é te ensinar técnicas motivacionais de vendas. Meu trabalho é implementar processo e tecnologia.
                </p>
                <p>
                  Eu atuo diretamente na inteligência comercial de negócios que dependem de Inside Sales — como consultórios odontológicos, escritórios de advocacia, escolas de idiomas e empresas de serviços.
                </p>
                <p>
                  O objetivo é um só: parar de rasgar o dinheiro que você investe em marketing. Através da configuração de CRMs, criação de automações e acompanhamento das métricas de atendimento e cadência, eu faço o seu time comercial ter tudo o que precisa para alcançar as metas de forma previsível e escalável."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: PASSO A PASSO */}
      <section className="py-32 bg-background border-t border-surface-container-high" id="passo-a-passo">
        <div className="container mx-auto px-6">
          <div className="mb-24 md:text-center max-w-3xl mx-auto">
            <h2 className="font-display text-6xl uppercase mb-6">COMO ACONTECE</h2>
            <p className="font-label text-on-surface-variant uppercase tracking-widest">O passo a passo da nossa implementação:</p>
          </div>
          
          <div className="space-y-16 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-start relative group">
              <div className="font-display text-7xl text-primary opacity-20 group-hover:opacity-100 transition-opacity w-24 shrink-0">01.</div>
              <div className="pt-2">
                <h3 className="font-display text-3xl uppercase mb-4 text-on-surface">IMERSÃO</h3>
                <p className="text-on-surface-variant text-xl leading-relaxed">Mapeamento profundo do seu processo atual, entendendo a jornada do lead desde a captura até a assinatura do contrato.</p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 items-start relative group">
              <div className="font-display text-7xl text-primary opacity-20 group-hover:opacity-100 transition-opacity w-24 shrink-0">02.</div>
              <div className="pt-2">
                <h3 className="font-display text-3xl uppercase mb-4 text-on-surface">SETUP TECNOLÓGICO</h3>
                <p className="text-on-surface-variant text-xl leading-relaxed">Configuração do seu CRM, integração de canais de atendimento (WhatsApp, e-mail) e programação das automações de cadência.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start relative group">
              <div className="font-display text-7xl text-primary opacity-20 group-hover:opacity-100 transition-opacity w-24 shrink-0">03.</div>
              <div className="pt-2">
                <h3 className="font-display text-3xl uppercase mb-4 text-on-surface">TREINAMENTO DO TIME</h3>
                <p className="text-on-surface-variant text-xl leading-relaxed">Capacitação da sua equipe comercial para dominar a ferramenta, respeitar as cadências de follow-up e focar em fechamento.</p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start relative group">
              <div className="font-display text-7xl text-primary opacity-20 group-hover:opacity-100 transition-opacity w-24 shrink-0">04.</div>
              <div className="pt-2">
                <h3 className="font-display text-3xl uppercase mb-4 text-on-surface">ACOMPANHAMENTO E METAS</h3>
                <p className="text-on-surface-variant text-xl leading-relaxed">Monitoramento diário das taxas (SLA, Agendamento, Comparecimento e Conversão) com ajustes finos contínuos para bater a meta.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: PROVA SOCIAL */}
      <section className="py-32 bg-surface-container-lowest border-t border-surface-container-high" id="depoimentos">
        <div className="container mx-auto px-6">
          <div className="mb-20 text-center max-w-4xl mx-auto">
            <h2 className="font-display text-5xl uppercase mb-6 leading-tight">QUEM PASSOU PELA <span className="text-primary italic font-editorial lowercase tracking-normal">otimização comercial</span></h2>
            <p className="font-label text-on-surface-variant uppercase tracking-widest text-sm">Resultados de quem já implementou nossos processos:</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-12 border border-surface-container-high bg-background flex flex-col justify-between hover:border-primary transition-colors">
              <div className="mb-8 font-label text-sm uppercase tracking-widest text-on-surface-variant border-b border-surface-container-high pb-4">
                Clínica Odontológica
              </div>
              <p className="text-lg text-on-surface italic mb-12 font-editorial leading-relaxed">
                "Estávamos perdendo muitos pacientes que marcavam e não iam. Com a cadência de lembretes e o CRM, dobramos nossa taxa de comparecimento (show-up)."
              </p>
              <div className="mt-auto">
                <span className="font-display text-4xl text-primary block mb-2">+50%</span>
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">no Comparecimento</span>
              </div>
            </div>
            
            <div className="p-12 border border-surface-container-high bg-background flex flex-col justify-between hover:border-primary transition-colors">
              <div className="mb-8 font-label text-sm uppercase tracking-widest text-on-surface-variant border-b border-surface-container-high pb-4">
                Escritório de Advocacia
              </div>
              <p className="text-lg text-on-surface italic mb-12 font-editorial leading-relaxed">
                "Antes os contatos ficavam perdidos no WhatsApp. Agora temos um funil claro, follow-up automatizado e previsibilidade de novos contratos mensais."
              </p>
              <div className="mt-auto">
                <span className="font-display text-4xl text-primary block mb-2">MINUTOS</span>
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">SLA de atendimento reduzido</span>
              </div>
            </div>

            <div className="p-12 border border-surface-container-high bg-background flex flex-col justify-between hover:border-primary transition-colors">
              <div className="mb-8 font-label text-sm uppercase tracking-widest text-on-surface-variant border-b border-surface-container-high pb-4">
                Escola de Idiomas
              </div>
              <p className="text-lg text-on-surface italic mb-12 font-editorial leading-relaxed">
                "O time comercial finalmente sabe para quem ligar todos os dias. Nossas matrículas aumentaram drasticamente só organizando a casa."
              </p>
              <div className="mt-auto">
                <span className="font-display text-4xl text-primary block mb-2">+40%</span>
                <span className="font-label text-xs uppercase tracking-widest text-on-surface-variant">em Conversão Final</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 8: ESCASSEZ E OFERTA */}
      <section className="py-32 bg-background border-t border-surface-container-high relative overflow-hidden">
        <div className="absolute inset-0 bg-primary opacity-5"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-5xl md:text-7xl uppercase mb-6 leading-none">A IMPLEMENTAÇÃO É EXCLUSIVA.</h2>
            <p className="font-label text-primary text-lg md:text-xl uppercase tracking-widest mb-12">Não é um curso, é a construção da sua máquina de vendas.</p>
            
            <p className="text-xl text-on-surface-variant leading-relaxed max-w-3xl mx-auto mb-16">
              O trabalho de Otimização Comercial exige tempo, dedicação e acompanhamento lado a lado com a sua equipe e os seus processos. Para garantir a excelência e os resultados de cada projeto, eu trabalho com um limite rígido de clientes simultâneos.
            </p>
            
            <div className="inline-block border border-primary/30 px-10 py-6 mb-12 bg-background shadow-2xl shadow-primary/10">
              <span className="font-display text-4xl text-primary uppercase">APENAS <span className="text-on-surface">03 VAGAS</span> PARA ESTE MÊS</span>
            </div>
            
            <div>
              <button className="bg-primary text-background px-12 py-6 font-label font-bold uppercase tracking-widest text-xl hover:scale-105 transition-transform shadow-[0_0_40px_rgba(200,255,0,0.3)] hover:shadow-[0_0_60px_rgba(200,255,0,0.5)]">
                QUERO GARANTIR MINHA VAGA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 9: FAQ */}
      <section className="py-32 bg-surface-container-lowest border-t border-surface-container-high">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-display text-4xl md:text-5xl uppercase mb-16 text-center">PERGUNTAS FREQUENTES SOBRE A <span className="text-primary">OTIMIZAÇÃO COMERCIAL</span>:</h2>
          
          <div className="space-y-4">
            <details className="group border border-surface-container-high bg-background p-8 [&_summary::-webkit-details-marker]:hidden cursor-pointer hover:border-primary transition-colors">
              <summary className="flex items-center justify-between font-display text-2xl uppercase">
                <h3 className="pr-4">1. Isso serve para o meu nicho de mercado?</h3>
                <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="mt-6 text-on-surface-variant text-lg leading-relaxed border-t border-surface-container-high pt-6">
                Se o seu negócio capta leads e depende de uma equipe de vendas internas (Inside Sales) para fechar negócios — seja você uma clínica, um escritório, uma escola ou empresa B2B —, a otimização foi feita exatamente para você.
              </p>
            </details>

            <details className="group border border-surface-container-high bg-background p-8 [&_summary::-webkit-details-marker]:hidden cursor-pointer hover:border-primary transition-colors">
              <summary className="flex items-center justify-between font-display text-2xl uppercase">
                <h3 className="pr-4">2. E se minha equipe tiver resistência para usar o CRM?</h3>
                <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="mt-6 text-on-surface-variant text-lg leading-relaxed border-t border-surface-container-high pt-6">
                Esse é um problema comum que resolvemos na etapa de Treinamento. Nós configuramos a ferramenta para ser intuitiva e criamos processos que facilitam a vida do vendedor, fazendo com que a adesão seja natural.
              </p>
            </details>

            <details className="group border border-surface-container-high bg-background p-8 [&_summary::-webkit-details-marker]:hidden cursor-pointer hover:border-primary transition-colors">
              <summary className="flex items-center justify-between font-display text-2xl uppercase">
                <h3 className="pr-4">3. Em quanto tempo começo a ver resultados?</h3>
                <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="mt-6 text-on-surface-variant text-lg leading-relaxed border-t border-surface-container-high pt-6">
                A partir da primeira semana de setup, a organização das cadências e a velocidade do primeiro atendimento (SLA) já apresentam melhoras significativas, impactando diretamente o número de agendamentos.
              </p>
            </details>

            <details className="group border border-surface-container-high bg-background p-8 [&_summary::-webkit-details-marker]:hidden cursor-pointer hover:border-primary transition-colors">
              <summary className="flex items-center justify-between font-display text-2xl uppercase">
                <h3 className="pr-4">4. Vocês fornecem a ferramenta de CRM?</h3>
                <span className="material-symbols-outlined text-primary group-open:rotate-180 transition-transform">expand_more</span>
              </summary>
              <p className="mt-6 text-on-surface-variant text-lg leading-relaxed border-t border-surface-container-high pt-6">
                Nós fazemos a curadoria, a indicação e o setup completo da melhor ferramenta de mercado adequada ao tamanho e orçamento da sua operação (RD Station CRM, Pipedrive, Kommo, etc).
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10: FOOTER (CTA Final e Rodapé) */}
      <section className="relative py-48 bg-background flex items-center justify-center text-center overflow-hidden border-t border-surface-container-high">
        <div className="absolute inset-0 opacity-20">
          <img alt="Final CTA Background" className="w-full h-full object-cover" src="https://ik.imagekit.io/otje6jd5l/Design%20sem%20nome%20-%202026-03-27T022232.102.png" />
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-5xl md:text-6xl uppercase leading-none mb-16">
              A CONVERSÃO QUE VOCÊ SEMPRE BUSCOU, COM A PREVISIBILIDADE QUE SEU COMERCIAL <span className="text-primary italic font-editorial lowercase tracking-normal">nunca teve.</span>
            </h2>
            <div className="flex justify-center">
              <button className="bg-primary text-background px-12 py-6 font-label font-bold uppercase tracking-widest text-xl hover:scale-105 transition-transform">
                QUERO ESCALAR MINHAS VENDAS AGORA
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Bottom */}
      <footer className="bg-[#080808] w-full py-12 px-6 border-t border-[#2a2a2a] relative z-20">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-[#f5f5f3] font-bold font-display text-3xl">JE.</div>
          <div className="flex flex-wrap justify-center gap-8">
            <a className="text-[#888888] font-label text-[10px] uppercase tracking-widest hover:text-[#c8ff00] transition-opacity" href="#">Privacy Policy</a>
            <a className="text-[#888888] font-label text-[10px] uppercase tracking-widest hover:text-[#c8ff00] transition-opacity" href="#">Terms of Service</a>
            <a className="text-[#888888] font-label text-[10px] uppercase tracking-widest hover:text-[#c8ff00] transition-opacity" href="#">LinkedIn</a>
            <a className="text-[#888888] font-label text-[10px] uppercase tracking-widest hover:text-[#c8ff00] transition-opacity" href="#">Instagram</a>
          </div>
          <p className="text-[#888888] font-label text-[10px] uppercase tracking-widest opacity-80">
            © 2024 João Emílio. Otimização Comercial.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
