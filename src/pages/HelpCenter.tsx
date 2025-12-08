import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ChevronRight, FileText, ArrowLeft, Clock, ThumbsUp, ThumbsDown, Share2, Plus, Minus, XCircle } from 'lucide-react';
import { HELP_CATEGORIES, HELP_ARTICLES } from '../constants';
import { HelpArticle } from '../types';
import Link from '../components/Link';

const HelpCenter: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<HelpArticle | null>(null);
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(0);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const faqArticles = HELP_ARTICLES.filter((a) => a.category === 'faq');
  const faqEntries = [
    {
      question: 'Warum sehe ich keinen Durchschnitt?',
      answer: 'Stelle sicher, dass Noten erfasst sind und das Fach kein Wahlfach ist. Wahlfächer erscheinen im Fach-Detail, fließen aber nicht in den Gesamt-Durchschnitt ein.'
    },
    {
      question: 'Wie nutze ich den Offline-Modus?',
      answer: 'Bis zu 3 Tage nach deinem letzten Online-Stand kannst du offline weiterarbeiten. Aktiviere den Modus unter Einstellungen ▸ Offline-Modus oder über den Hinweis bei fehlender Verbindung; Änderungen werden beim nächsten Online-Start synchronisiert.'
    },
    {
      question: 'Kann ich Halbjahre oder Fächer sortieren oder streichen?',
      answer: 'Fächer sortierst du über „Sortieren“ oder per Drag & Drop im eigenen Sortiermodus. Halbjahre streichst du in der Ansicht „Abschlussnote“.'
    },
    {
      question: 'Wie ändere ich die Erinnerung für Hausaufgaben?',
      answer: 'Unter Einstellungen ▸ Hausaufgaben-Erinnerung stellst du die Uhrzeit ein. Es werden nur offene Aufgaben mit Datum erinnert.'
    },
    {
      question: 'Wie teile ich Daten mit Mitschülerinnen und Mitschülern?',
      answer: 'Lege unter Einstellungen ▸ Gruppen eine Gruppe an oder tritt mit einem Code bei. Gruppen-Hausaufgaben und -Termine werden synchronisiert; Erinnerungen/Erledigt-Status bleiben pro Nutzer.'
    },
    {
      question: 'Was bedeutet der Ferien-Hinweis?',
      answer: 'Er zeigt Ferien in Bayern an, die innerhalb der nächsten 7 Tage beginnen. Du kannst ihn in Einstellungen ▸ Darstellung & Animationen mit „Ferien-Hinweis“ ein- oder ausblenden.'
    }
  ];
  const filteredArticles = HELP_ARTICLES.filter(article => {
    if (!normalizedQuery) return false;
    const titleMatch = article.title.toLowerCase().includes(normalizedQuery);
    const contentText = article.content.replace(/<[^>]+>/g, ' ').toLowerCase();
    const contentMatch = contentText.includes(normalizedQuery);
    return titleMatch || contentMatch;
  });

  const handleArticleClick = (article: HelpArticle) => {
    setActiveArticle(article);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setActiveArticle(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 selection:text-blue-200">
      <Navbar />
      
      <main className="pt-20 min-h-screen flex flex-col">
        {/* Help Center Header */}
        <div className="bg-slate-900 border-b border-slate-800 py-4 px-6">
            <div className="max-w-7xl mx-auto flex items-center gap-2 text-sm text-slate-400">
                <span onClick={handleBack} className="hover:text-white cursor-pointer transition-colors">Hilfe Center</span>
                {activeArticle && (
                    <>
                        <ChevronRight size={14} />
                        <span className="text-blue-400 truncate max-w-[200px]">{activeArticle.title}</span>
                    </>
                )}
            </div>
        </div>

        <AnimatePresence mode="wait">
            {!activeArticle ? (
                /* LIST VIEW */
                <motion.div
                    key="list-view"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                >
                    <section className="relative py-20 overflow-hidden border-b border-slate-900">
                        {/* Background Blobs */}
                        <div className="absolute top-0 left-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl animate-blob -z-10" />
                        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-blob animation-delay-2000 -z-10" />

                        <div className="max-w-4xl mx-auto px-6 text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                            >
                                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/50 border border-slate-700 mb-6">
                                <span className="text-xs font-medium text-blue-400">Support Center</span>
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold font-display mb-8">
                                Wie können wir dir helfen?
                                </h1>
                                
                                {/* Search Bar */}
                                <div className="relative max-w-2xl mx-auto group z-20">
                                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-30 transition-opacity"></div>
                                <div className="relative bg-slate-900 border border-slate-700 rounded-2xl flex items-center p-2 shadow-2xl">
                                    <Search className="ml-4 text-slate-500 w-6 h-6" />
                                    <input 
                                    type="text" 
                                    placeholder="Suche nach Themen, Fragen oder Artikeln..." 
                                    className="w-full bg-transparent border-none focus:ring-0 focus:outline-none text-white px-4 py-3 placeholder:text-slate-500 text-lg"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    {searchQuery && (
                                      <button
                                        type="button"
                                        onClick={() => setSearchQuery('')}
                                        className="mr-2 flex items-center justify-center p-2 rounded-full text-slate-500 hover:text-white hover:bg-slate-800/80 transition-colors"
                                        aria-label="Suche leeren"
                                      >
                                        <XCircle size={20} />
                                      </button>
                                    )}
                                </div>
                                </div>
                            </motion.div>
                        </div>
                    </section>

                    {/* Content Section */}
                    <div className="max-w-7xl mx-auto px-6 py-20">
                    
                    {searchQuery ? (
                        /* Search Results */
                        <div className="max-w-3xl mx-auto">
                        <h3 className="text-xl font-bold text-white mb-6">Suchergebnisse für "{searchQuery}"</h3>
                        <div className="space-y-4">
                            {filteredArticles.length > 0 ? (
                            filteredArticles.map((article, idx) => (
                                <motion.div 
                                key={idx}
                                onClick={() => handleArticleClick(article)}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.05 }}
                                className="group flex items-center justify-between p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-900 transition-all cursor-pointer"
                                >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-blue-400 transition-colors">
                                    <FileText size={18} />
                                    </div>
                                    <span className="font-medium text-slate-200 group-hover:text-white transition-colors">{article.title}</span>
                                </div>
                                <ChevronRight className="text-slate-600 group-hover:text-blue-400 transition-colors" />
                                </motion.div>
                            ))
                            ) : (
                            <div className="space-y-3 text-center text-slate-400">
                              <p>Keine Artikel gefunden.</p>
                              <Link href="/#contact" className="inline-flex items-center justify-center px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors">
                                Kontakt aufnehmen
                              </Link>
                            </div>
                            )}
                        </div>
                        </div>
                    ) : (
                        <>
                        {/* Categories Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
                            {HELP_CATEGORIES.map((cat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={() => handleArticleClick(HELP_ARTICLES.find(a => a.category === cat.slug) || HELP_ARTICLES[0])}
                                className="glass-card p-6 rounded-3xl hover:bg-slate-800/80 transition-all cursor-pointer group border border-white/5 hover:border-blue-500/20"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-700 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:border-blue-500/30 transition-all">
                                <cat.icon className="w-6 h-6 text-blue-400" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{cat.title}</h3>
                                <p className="text-sm text-slate-400 leading-relaxed">
                                {cat.description}
                                </p>
                            </motion.div>
                            ))}
                        </div>

                        {/* Popular Articles */}
                        <div className="max-w-3xl mx-auto">
                            <h2 className="text-2xl font-bold font-display text-white mb-8 text-center">Häufig gesucht</h2>
                            <div className="space-y-4">
                            {HELP_ARTICLES.slice(0, 5).map((article, idx) => (
                                <motion.div 
                                key={idx}
                                onClick={() => handleArticleClick(article)}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group flex items-center justify-between p-5 rounded-xl bg-slate-900/30 border border-slate-800/50 hover:border-slate-700 hover:bg-slate-900 transition-all cursor-pointer"
                                >
                                <div className="flex items-center gap-4">
                                    <div className="text-slate-500 group-hover:text-blue-400 transition-colors">
                                    <FileText size={20} />
                                    </div>
                                    <span className="text-slate-300 group-hover:text-white transition-colors">{article.title}</span>
                                </div>
                                <div className="flex items-center gap-4 text-xs text-slate-500">
                                    <span>{article.views} Aufrufe</span>
                                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </div>
                                </motion.div>
                            ))}
                            </div>

                            {/* Full list of topics */}
                            <div className="mt-16">
                              <h2 className="text-2xl font-bold font-display text-white mb-6 text-center">Alle Themen</h2>
                              <div className="space-y-3">
                                {HELP_ARTICLES.map((article, idx) => (
                                  <motion.div
                                    key={idx}
                                    onClick={() => handleArticleClick(article)}
                                    initial={{ opacity: 0, y: 10 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="flex items-center justify-between p-4 rounded-xl bg-slate-900/40 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-900 transition-all cursor-pointer group"
                                  >
                                    <div className="flex items-center gap-3">
                                      <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-blue-400 transition-colors">
                                        <FileText size={16} />
                                      </div>
                                      <span className="text-slate-200 group-hover:text-white transition-colors">{article.title}</span>
                                    </div>
                                    <ChevronRight size={16} className="text-slate-600 group-hover:text-blue-400 transition-colors group-hover:translate-x-1" />
                                  </motion.div>
                                ))}
                              </div>
                            </div>

                            {/* FAQ Section styled like home FAQ */}
                            {faqEntries.length > 0 && (
                              <div className="mt-16 max-w-3xl mx-auto">
                                <div className="text-center mb-8">
                                  <h2 className="text-3xl font-bold text-white mb-2">FAQ & Tipps</h2>
                                  <p className="text-slate-400">Häufige Fragen zum Noten Manager.</p>
                                </div>
                                <div className="space-y-4">
                                  {faqEntries.map((faq, index) => (
                                    <motion.div
                                      key={index}
                                      initial={{ opacity: 0, y: 10 }}
                                      whileInView={{ opacity: 1, y: 0 }}
                                      viewport={{ once: true }}
                                      transition={{ delay: index * 0.08 }}
                                      className={`border rounded-2xl overflow-hidden transition-colors duration-300 ${
                                        faqOpenIndex === index
                                          ? 'bg-slate-900/80 border-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.1)]'
                                          : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                                      }`}
                                    >
                                      <button
                                        onClick={() => setFaqOpenIndex(faqOpenIndex === index ? null : index)}
                                        className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                                      >
                                        <span className={`font-medium text-xl transition-colors ${faqOpenIndex === index ? 'text-white' : 'text-slate-300'}`}>
                                          {faq.question}
                                        </span>
                                        <div className={`flex-shrink-0 ml-4 p-2 rounded-full transition-all duration-300 ${faqOpenIndex === index ? 'bg-blue-500 text-white rotate-180' : 'bg-slate-800 text-slate-400'}`}>
                                          {faqOpenIndex === index ? <Minus size={16} /> : <Plus size={16} />}
                                        </div>
                                      </button>
                                      <AnimatePresence>
                                        {faqOpenIndex === index && (
                                          <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25, ease: 'easeInOut' }}
                                          >
                                            <div className="px-6 pb-6 pr-12 text-slate-400 text-lg leading-relaxed border-t border-white/5 pt-4">
                                              {faq.answer}
                                            </div>
                                          </motion.div>
                                        )}
                                      </AnimatePresence>
                                    </motion.div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="mt-12 text-center">
                            <p className="text-slate-400 mb-4">Nicht gefunden wonach du suchst?</p>
                            <Link href="/#contact" className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold transition-colors">
                                Kontakt aufnehmen
                            </Link>
                            </div>
                        </div>
                        </>
                    )}
                    </div>
                </motion.div>
            ) : (
                /* DETAIL VIEW */
                <motion.div
                    key="detail-view"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.3 }}
                    className="max-w-4xl mx-auto px-6 py-12"
                >
                    <button onClick={handleBack} className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center group-hover:border-slate-600">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/>
                        </div>
                        <span className="text-sm font-medium">Zurück zur Übersicht</span>
                    </button>

                    <article className="bg-slate-900/40 border border-white/5 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-full h-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-50"></div>
                         
                         <header className="mb-10 border-b border-slate-800 pb-8">
                             <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-blue-400 mb-4">
                                 <span className="bg-blue-500/10 px-3 py-1 rounded-full border border-blue-500/20">{activeArticle.category}</span>
                             </div>
                             <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 font-display leading-[1.45]">{activeArticle.title}</h1>
                             <div className="flex items-center gap-6 text-sm text-slate-500">
                                 <div className="flex items-center gap-2">
                                     <Clock size={16} />
                                     <span>Aktualisiert: {activeArticle.lastUpdated}</span>
                                 </div>
                                 <div className="flex items-center gap-2">
                                     <FileText size={16} />
                                     <span>{activeArticle.views} Aufrufe</span>
                                 </div>
                             </div>
                         </header>

                         {/* CONTENT AREA */}
                         <div 
                            className="help-article-content text-slate-300"
                            dangerouslySetInnerHTML={{ __html: activeArticle.content }}
                         />
                         
                         {/* Footer / Feedback */}
                         <div className="mt-16 pt-10 border-t border-slate-800">
                            <h4 className="text-white font-bold mb-4">War dieser Artikel hilfreich?</h4>
                            <div className="flex gap-4">
                                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-green-500/20 hover:text-green-400 text-slate-400 transition-colors">
                                    <ThumbsUp size={18} /> Ja
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-400 text-slate-400 transition-colors">
                                    <ThumbsDown size={18} /> Nein
                                </button>
                                <button className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-slate-800 text-slate-500 hover:text-white transition-colors">
                                    <Share2 size={18} /> Teilen
                                </button>
                            </div>
                         </div>
                    </article>

                    {/* Related Articles (Mockup based on random slice) */}
                    <div className="mt-12">
                        <h3 className="text-xl font-bold text-white mb-6">Das könnte dich auch interessieren</h3>
                        <div className="grid md:grid-cols-2 gap-4">
                            {HELP_ARTICLES.filter(a => a.slug !== activeArticle.slug).slice(0, 2).map((rel, i) => (
                                <div 
                                    key={i} 
                                    onClick={() => handleArticleClick(rel)}
                                    className="p-5 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-slate-600 cursor-pointer transition-all flex items-center justify-between group"
                                >
                                    <span className="text-slate-300 font-medium group-hover:text-blue-300 transition-colors">{rel.title}</span>
                                    <ChevronRight size={16} className="text-slate-600 group-hover:text-blue-400" />
                                </div>
                            ))}
                        </div>
                    </div>

                </motion.div>
            )}
        </AnimatePresence>

      </main>

      <Footer />
    </div>
  );
};

export default HelpCenter;
