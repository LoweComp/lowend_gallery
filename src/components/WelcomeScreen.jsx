import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Thermometer, ChevronDown, Flame, CheckCircle2, ShieldAlert, Clock, Calendar, Timer, MapPin, Ticket } from 'lucide-react';
import bgImage from '../assets/HANDS_UP.jpg'; 
import bgVideo from '../assets/Gallery_BG.mp4';

function ScrollIndicator() {
  return (
    <motion.div
      className="flex flex-col items-center gap-2 text-zinc-400 text-xs tracking-widest uppercase font-mono mt-8 mb-4"
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 1.8 }}
    >
      <span>Role para explorar</span>
      <ChevronDown className="w-5 h-5 text-lowend-orange" />
    </motion.div>
  );
}

export default function WelcomeScreen({ onEnter }) {
  const [videoTerminou, setVideoTerminou] = useState(false);
  // Timer da Próxima Edição (14/11/26 - 21:00:00)
 const [timeLeft, setTimeLeft] = useState({ days: '00', hours: '00', minutes: '00', seconds: '00' });
  useEffect(() => {
    const targetDate = new Date('2026-11-14T21:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
        setTimeLeft({ days: '00', hours: '00', minutes: '00', seconds: '00' });
      } else {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        setTimeLeft({
          days: days.toString().padStart(2, '0'),
          hours: hours.toString().padStart(2, '0'),
          minutes: minutes.toString().padStart(2, '0'),
          seconds: seconds.toString().padStart(2, '0')
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="relative min-h-[260vh] bg-lowend-darkest text-white selection:bg-lowend-orange selection:text-black">
    
      <div className="fixed inset-0 z-0 bg-lowend-darkest">
        {/* Animação de Fundo */}
        <video
          src={bgVideo}
          autoPlay
          muted
          playsInline
          onEnded={() => setVideoTerminou(true)}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Imagem aparece quando termina o video */}
        <motion.img
          src={bgImage}
          alt="LOWEND Desert"
          initial={{ opacity: 0 }}
          animate={{ opacity: videoTerminou ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-lowend-darkest/95 z-10"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center justify-between min-h-screen pt-12 pb-12 px-4 text-center">
        
        {/* SEÇÃO 1 */}
        <div className="flex flex-col items-center justify-between min-h-[85vh] max-w-3xl w-full pt-6">
          
          {/* Widget de Temperatura */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-3 px-6 py-2.5 rounded-full bg-black/70 backdrop-blur-md border border-lowend-orange/30 text-xs md:text-sm uppercase tracking-widest text-lowend-glow shadow-[0_0_20px_rgba(255,77,0,0.25)] mb-8"
          >
            <Thermometer className="w-4 h-4 text-lowend-orange animate-pulse" />
            <span className="font-mono font-bold text-white">43°C</span>
            <span className="text-zinc-600">|</span>
            <span className="flex items-center gap-1 text-lowend-orange font-semibold">
              <Flame className="w-3.5 h-3.5" /> CLIMA EXTREMO
            </span>
          </motion.div>

          {/* Título */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-4 my-auto"
          >
            <p className="text-lowend-orange text-xs md:text-sm tracking-[0.4em] uppercase font-mono">
              [ O DESERTO NAS NUVENS ]
            </p>
            <h1 className="text-5xl md:text-8xl font-black uppercase tracking-tighter drop-shadow-[0_0_25px_rgba(255,77,0,0.5)]">
              LOWEND
            </h1>
            <p className="text-zinc-300 text-sm md:text-lg tracking-widest max-w-md mx-auto">
              NUNCA FOI UMA MIRAGEM!
            </p>
          </motion.div>

          <ScrollIndicator />
        </div>

        {/* SEÇÃO 2: PRÓXIMA EDIÇÃO */}
        <div className="flex flex-col items-center justify-center min-h-[75vh] max-w-4xl my-16 w-full px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="w-full backdrop-blur-md bg-black/80 p-8 md:p-12 rounded-2xl border border-lowend-orange/40 shadow-[0_0_40px_rgba(255,77,0,0.15)] text-left flex flex-col md:flex-row justify-between gap-10 font-mono"
          >
            {/* Esquerda: Textos e Botões */}
            <div className="flex-1 flex flex-col justify-between space-y-8">
              <span className="text-xs md:text-sm text-lowend-orange uppercase tracking-[0.3em] font-bold">
                PRÓXIMA EDIÇÃO
              </span>

              <h3 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter font-sans leading-none drop-shadow-[0_0_15px_rgba(255,77,0,0.3)]">
                LOWEND CARNAVAL
              </h3>

              <div className="flex flex-wrap gap-4">
                {/* Botão que leva ao Instagram */}
                <a 
                  href="https://www.instagram.com/lowend.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-lowend-glow text-lowend-glow hover:bg-lowend-glow hover:text-black transition-all rounded text-xs md:text-sm font-bold uppercase tracking-widest cursor-pointer w-full md:w-auto"
                >
                  <MapPin className="w-4 h-4" /> SIGA SEU CHAMADO
                </a>
                
                {/* Botão de Ingressos 
                <a
                  href="https://www.sympla.com.br/evento/lowend-2-0-nas-nuvens/3603402"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-lowend-orange/10 border border-lowend-orange text-lowend-orange hover:bg-lowend-orange hover:text-black transition-all rounded text-xs md:text-sm font-bold uppercase tracking-widest shadow-[0_0_15px_rgba(255,77,0,0.2)] cursor-pointer w-full md:w-auto"
                >
                  <Ticket className="w-4 h-4" /> INGRESSOS
                </a>*/}
              </div>
            </div>
      
            {/* Direita: Status / Radar Carnaval 2027 */}
            <div className="flex-1 flex flex-col items-start md:items-end justify-between space-y-8 border-t md:border-t-0 md:border-l border-zinc-800 pt-8 md:pt-0 md:pl-10">
              {/* Título superior (mesma altura e tamanho de PRÓXIMA EDIÇÃO) */}
              <span className="text-xs md:text-sm font-bold text-lowend-orange uppercase tracking-[0.3em] text-left md:text-right drop-shadow-[0_0_10px_rgba(255,77,0,0.5)]">
                UMA NOVA EXPERIÊNCIA TE ESPERA
              </span>

              {/* Destaque da Data (centralizado na altura do LOWEND CARNAVAL) */}
              <div className="flex items-center gap-3 text-4xl md:text-5xl font-black tracking-wider">
                <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                  FEV
                </span>
                <span className="text-zinc-600">//</span>
                <span className="text-lowend-glow drop-shadow-[0_0_20px_rgba(255,77,0,0.5)]">
                  2027
                </span>
              </div>

              {/* Status pulsante estilo radar (mesma altura do botão SIGA SEU CHAMADO) */}
              <div className="flex items-center justify-center gap-2.5 px-5 py-3 rounded bg-lowend-orange/10 border border-lowend-orange/30 w-full md:w-auto">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lowend-orange opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-lowend-orange"></span>
                </span>
                <span className="text-xs md:text-sm text-lowend-orange uppercase tracking-[0.25em] font-bold">
                  AGUARDANDO COORDENADAS
                </span>
              </div>
            </div>
          </motion.div>

          {/* Grid de Informações Inferior */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: false }}
            className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-4 font-mono"
          >
            <div className="p-4 md:p-5 bg-black/60 backdrop-blur-md rounded-xl border border-zinc-800/80 flex flex-col justify-center">
              <span className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-widest mb-1">DATA</span>
              <span className="text-base md:text-xl font-bold text-white tracking-wider">??.02.27</span>
            </div>
            <div className="p-4 md:p-5 bg-black/60 backdrop-blur-md rounded-xl border border-zinc-800/80 flex flex-col justify-center">
              <span className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-widest mb-1">HORÁRIO</span>
              <span className="text-base md:text-xl font-bold text-white tracking-wider">???</span>
            </div>
            <div className="p-4 md:p-5 bg-black/60 backdrop-blur-md rounded-xl border border-zinc-800/80 flex flex-col justify-center">
              <span className="text-zinc-500 text-[10px] md:text-xs uppercase tracking-widest mb-1">LOCAL</span>
              <span className="text-base md:text-xl font-bold text-white tracking-wider">???</span>
            </div>
          </motion.div>

          <ScrollIndicator />
        </div>

        {/* SEÇÃO 3 */}
        <div className="flex flex-col items-center justify-center min-h-[75vh] max-w-4xl my-12 w-full px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="w-full backdrop-blur-md bg-black/80 p-6 md:p-10 rounded-2xl border border-lowend-orange/30 shadow-[0_0_30px_rgba(255,77,0,0.15)] text-left space-y-8 font-mono"
          >
            {/* Cabeçalho */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-4">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-lowend-orange animate-pulse" />
                <span className="text-xs uppercase tracking-widest text-lowend-orange font-bold">
                  RELATÓRIO DE CAMPO
                </span>
              </div>
              <span className="text-xs text-zinc-500 uppercase tracking-widest">
                [ HISTÓRICO // 2026 ]
              </span>
            </div>

            {/* 1ª e 2ª Edição Alinhadas Lateralmente */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {/* 1ª Edição */}
              <div className="flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <span className="text-xs text-zinc-400 uppercase tracking-[0.3em]">
                    1ª EDIÇÃO
                  </span>
                  <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-wider font-sans leading-tight">
                    LOWEND - O COMEÇO
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400 uppercase tracking-widest pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>STATUS: CONCLUÍDO</span>
                </div>
              </div>

              {/* 2ª Edição */}
              <div className="flex flex-col justify-between space-y-3 border-t md:border-t-0 md:border-l border-zinc-800 pt-6 md:pt-0 md:pl-10">
                <div className="space-y-1">
                  <span className="text-xs text-zinc-400 uppercase tracking-[0.3em]">
                    2ª EDIÇÃO
                  </span>
                  <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-wider font-sans leading-tight">
                    LOWEND - AURORA
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-emerald-400 uppercase tracking-widest pt-1">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>STATUS: CONCLUÍDO</span>
                </div>
              </div>
            </div>

            {/* Grid com Métricas Consolidadas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4 py-2">
              <div className="p-4 bg-zinc-950/80 rounded border border-zinc-800/80 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] md:text-xs uppercase mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-lowend-orange" />
                  <span>LOTAÇÃO</span>
                </div>
                <span className="text-base md:text-xl font-bold text-white">2 SOLD OUTS</span>
              </div>

              <div className="p-4 bg-zinc-950/80 rounded border border-zinc-800/80 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] md:text-xs uppercase mb-1">
                  <Clock className="w-3.5 h-3.5 text-lowend-orange" />
                  <span>IMERSÃO TOTAL</span>
                </div>
                <span className="text-base md:text-xl font-bold text-white">20HS DE FESTA</span>
              </div>

              <div className="p-4 bg-zinc-950/80 rounded border border-zinc-800/80 flex flex-col justify-center">
                <div className="flex items-center gap-1.5 text-zinc-400 text-[10px] md:text-xs uppercase mb-1">
                  <MapPin className="w-3.5 h-3.5 text-lowend-orange" />
                  <span>EXPERIÊNCIA</span>
                </div>
                <span className="text-base md:text-xl font-bold text-white">2 AMBIENTES</span>
              </div>
            </div>

            {/* Barra de Carregamento */}
            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-end text-xs">
                <span className="text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  REGISTROS FORAM SALVOS
                </span>
                <span className="text-lowend-glow font-bold text-sm">100%</span>
              </div>

              {/* Trilho da Barra */}
              <div className="w-full h-3 bg-zinc-900 rounded-full overflow-hidden border border-zinc-800 p-0.5">
                <motion.div
                  className="h-full bg-gradient-to-r from-lowend-red via-lowend-orange to-lowend-glow rounded-full"
                  initial={{ width: "0%" }}
                  whileInView={{ width: "100%" }}
                  transition={{ duration: 1.8, ease: "easeOut" }}
                  viewport={{ once: false }}
                />
              </div>
            </div>
          </motion.div>

          <ScrollIndicator />
        </div>

        {/* SEÇÃO 4 */}
        <div className="flex flex-col items-center justify-center min-h-[50vh] max-w-2xl pb-16 pt-8 px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: false }}
            className="space-y-8 w-full text-center"
          >
            <h3 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-white">
              Pronto para as fotos?
            </h3>
            
            <p className="text-zinc-400 text-xs md:text-sm tracking-wider font-mono">
              SUA JORNADA FOI DOCUMENTADA. ESCOLHA O REGISTRO:
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6 pt-2">
              <motion.button
                onClick={() => onEnter('edicao1')}
                className="w-full sm:w-auto px-8 py-4 border-2 border-lowend-orange bg-lowend-orange/10 hover:bg-lowend-orange hover:text-black text-lowend-glow font-extrabold tracking-[0.2em] uppercase transition-all duration-300 rounded-lg shadow-[0_0_30px_rgba(255,77,0,0.4)] text-xs md:text-sm cursor-pointer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                1ª Edição
              </motion.button>

              <motion.button
                onClick={() => onEnter('edicao2')}
                className="w-full sm:w-auto px-8 py-4 border-2 border-lowend-orange bg-lowend-orange/10 hover:bg-lowend-orange hover:text-black text-lowend-glow font-extrabold tracking-[0.2em] uppercase transition-all duration-300 rounded-lg shadow-[0_0_30px_rgba(255,77,0,0.4)] text-xs md:text-sm cursor-pointer"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                2ª Edição
              </motion.button>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}